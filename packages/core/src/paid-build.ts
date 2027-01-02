import { db } from '@easyrender/db';
import { BUILD_QUALITY_CREDITS, type BuildQuality, isBuildQuality } from '@easyrender/harness';
import { AppError, notFound } from './errors';
import { startBuild } from './renders-build';
import { type Actor, assertNoTilesDrawing, canAccess, findRender } from './renders-shared';
import { reportError } from './report';
import { isServiceEmailLocale } from './service-email-locale';

// "Create my 3D model for €5": one payment that buys a pack and spends part of it on this model.
// The order is agreed when checkout opens, travels in the Stripe session's metadata (written here,
// read back from the signed webhook, never from the browser) and is carried out once, by the
// webhook delivery that moves the purchase to paid. See `onCheckoutCompleted` in billing.ts.
export type PaidBuild = {
  renderId: string;
  quality: BuildQuality;
  /** The most this build may spend: what the buyer was told when they paid. */
  maxCredits: number;
  locale?: unknown;
};

/**
 * The model this checkout pays for, or null when it only sells credits. Throws when the order could
 * not be carried out, so nobody pays for a model that cannot start.
 */
export async function resolvePaidBuild(
  input: { build?: unknown; quality?: unknown },
  order: { actor: Actor; returnPath: string | null; packCredits: number | null; locale?: unknown },
): Promise<PaidBuild | null> {
  if (input.build !== true) return null;
  const renderId = order.returnPath?.startsWith('/r/') ? order.returnPath.slice('/r/'.length) : '';
  const quality = input.quality ?? 'low';
  if (!renderId || order.packCredits === null || !isBuildQuality(quality))
    throw new AppError('This checkout cannot start a 3D model', 400, 'bad_build');
  const render = await findRender(renderId);
  if (!render || !canAccess(render, order.actor)) throw notFound();
  if (render.status !== 'preview_ready')
    throw new AppError('This render cannot be built', 409, 'bad_state');
  await assertNoTilesDrawing(db(), renderId);
  const maxCredits = Math.max(0, BUILD_QUALITY_CREDITS[quality] - render.credits);
  const user = await db().user.findUnique({
    where: { id: order.actor.userId ?? '' },
    select: { credits: true },
  });
  // The page offered a pack for the balance it saw. If that changed, the button is out of date.
  if (!user || user.credits + order.packCredits < maxCredits)
    throw new AppError(
      'Pricing changed. Refresh the page before checking out.',
      409,
      'pricing_changed',
    );
  return { renderId, quality, maxCredits, locale: order.locale };
}

export const paidBuildMetadata = (build: PaidBuild | null): Record<string, string> =>
  build
    ? {
        build_render_id: build.renderId,
        build_quality: build.quality,
        build_max_credits: String(build.maxCredits),
      }
    : {};

export function paidBuildFromMetadata(
  metadata: Record<string, string> | null | undefined,
): PaidBuild | null {
  const renderId = metadata?.build_render_id;
  const quality = metadata?.build_quality;
  const maxCredits = Number(metadata?.build_max_credits);
  if (!renderId || !isBuildQuality(quality) || !Number.isSafeInteger(maxCredits)) return null;
  return { renderId, quality, maxCredits, locale: metadata?.ui_locale };
}

/**
 * Starts the model a payment was for, as its build button would: the same charge, ledger row,
 * guards and refund. It never throws, because the credits are already the buyer's: if the build is
 * refused (render deleted or changed, credits spent elsewhere, too many running) they keep them and
 * the page shows the build button. A build that is running or finished is left alone.
 */
export async function startPaidBuild(userId: string, build: PaidBuild) {
  try {
    const render = await findRender(build.renderId);
    await startBuild(
      build.renderId,
      {
        userId,
        // A preview made before signing in can still belong to the visitor cookie. Checkout checked
        // that the buyer held it; if someone else claimed the render since, its userId decides.
        anonId: render?.userId ? null : render?.anonId,
        source: 'web',
        locale: isServiceEmailLocale(build.locale) ? build.locale : undefined,
        maxCredits: build.maxCredits,
      },
      build.quality,
    );
  } catch (error) {
    reportError(
      error,
      { renderId: build.renderId, stage: 'paid_build_start' },
      error instanceof AppError ? 'warning' : 'error',
    );
  }
}

// How long after the credits arrive the page still expects the build to claim the render.
const PAID_BUILD_START_MS = 30_000;

/**
 * Whether the buyer's page should still wait for the webhook to start their model: the checkout is
 * theirs, and its credits have not arrived or arrived moments ago. After that the build was refused
 * and the build button is the way on.
 */
export async function isPaidBuildStarting(userId: string, sessionId: string): Promise<boolean> {
  const [purchase, grant] = await Promise.all([
    db().purchase.findFirst({
      where: { userId, stripeSessionId: sessionId },
      select: { id: true },
    }),
    db().creditLedger.findUnique({
      where: { idempotencyKey: `stripe:${sessionId}` },
      select: { createdAt: true },
    }),
  ]);
  if (!purchase) return false;
  return !grant || Date.now() - grant.createdAt.getTime() < PAID_BUILD_START_MS;
}
