import {
  AppError,
  canAccess,
  confirmedPurchase,
  getBalance,
  getRender,
  hasModelFeedback,
  isModelExportEnabled,
  isPaidBuildStarting,
  listEdits,
  toView,
} from '@easyrender/core';
import { defaultBuildQuality } from '@easyrender/harness';
import { isBuildQuality, PRODUCT_VIEWS_CREDITS } from '@easyrender/harness/pricing';
import { notFound } from 'next/navigation';
import { RenderView } from '@/components/render-view';
import { resolveViewerActor } from '@/lib/actor';
import { currentTopupPricing, viewerPricing } from '@/lib/pricing';

type Query = {
  quality?: string | string[];
  purchase?: string | string[];
  session_id?: string | string[];
  build?: string | string[];
};

// A real render's screen, for its owner or a visitor with the link. The dialog over the Library and
// the full page at /r/{id} both draw this, so the two always show the same thing.
export async function RenderScreen({
  id,
  query = {},
  layout,
}: {
  id: string;
  query?: Query;
  layout: 'page' | 'modal';
}) {
  const { quality, purchase, session_id: session, build } = query;
  const actor = await resolveViewerActor();
  const render = await getRender(id, actor).catch((error) => {
    if (error instanceof AppError && error.status === 404) notFound();
    throw error;
  });
  const isOwner = canAccess(render, actor);
  // Credits bought from the build button come back here. The result is read from the database, never
  // from the query string, and only the owner sees it.
  const checkout =
    isOwner && actor.userId && (purchase === 'success' || purchase === 'canceled')
      ? {
          status: purchase === 'success' ? ('success' as const) : ('canceled' as const),
          sessionId:
            purchase === 'success' &&
            typeof session === 'string' &&
            /^cs_[A-Za-z0-9_-]{1,240}$/.test(session)
              ? session
              : null,
          // The payment was for this model, so the webhook also starts it.
          isForModel: build === '1',
        }
      : null;
  // The webhook can be slower than the buyer. Until it has started the model the page waits for it
  // and sells nothing. Whether to wait is read from the order, not taken from the address.
  const isStartingModel =
    actor.userId && checkout?.sessionId && checkout.isForModel && render.status === 'preview_ready'
      ? await isPaidBuildStarting(actor.userId, checkout.sessionId).catch(() => false)
      : false;
  // Fetch independent account, feedback, edit history, checkout confirmation and pricing together.
  const [balance, hasFeedback, edits, confirmed, packs] = await Promise.all([
    actor.userId ? getBalance(actor.userId) : 0,
    actor.userId && render.userId === actor.userId ? hasModelFeedback(id, actor) : true,
    // The history is the owner's to read; a failed read leaves the tab empty rather than the page broken.
    isOwner && actor.userId ? listEdits(id, actor).catch(() => []) : [],
    checkout?.sessionId && actor.userId
      ? confirmedPurchase(actor.userId, checkout.sessionId).catch(() => null)
      : null,
    // The packs the build button opens when the balance is short. Without them it links to Credits.
    isOwner && actor.userId && render.status === 'preview_ready' && !isStartingModel
      ? Promise.all([viewerPricing(), currentTopupPricing()])
          .then(([pricing, rate]) => ({ variant: pricing.variant, rate }))
          .catch(() => null)
      : null,
  ]);
  return (
    <RenderView
      layout={layout}
      hasFeedback={hasFeedback}
      packs={packs}
      checkout={checkout ? { ...checkout, confirmed, isStartingModel } : null}
      initial={toView(render)}
      edits={edits}
      now={Date.now()}
      signedIn={Boolean(actor.userId)}
      balance={balance}
      owner={isOwner}
      canExport={isModelExportEnabled()}
      initialQuality={
        typeof quality === 'string' && isBuildQuality(quality)
          ? quality
          : // A statue builds best at Medium; the owner can still pick Low or High.
            defaultBuildQuality(render.name, render.prompt)
      }
      photosCredits={PRODUCT_VIEWS_CREDITS}
    />
  );
}
