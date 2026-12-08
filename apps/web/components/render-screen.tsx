import {
  AppError,
  canAccess,
  confirmedPurchase,
  getBalance,
  getRender,
  hasModelFeedback,
  isListed,
  isModelExportEnabled,
  listEdits,
  toView,
} from '@easyrender/core';
import { defaultBuildQuality } from '@easyrender/harness';
import { isBuildQuality, PRODUCT_VIEWS_CREDITS } from '@easyrender/harness/pricing';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { RenderView } from '@/components/render-view';
import { resolveViewerActor } from '@/lib/actor';
import { TABLE_EXAMPLE } from '@/lib/marketing-examples';
import { currentTopupPricing, viewerPricing } from '@/lib/pricing';

type Query = {
  quality?: string | string[];
  purchase?: string | string[];
  session_id?: string | string[];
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
  const { quality, purchase, session_id: session } = query;
  const actor = await resolveViewerActor();
  const render = await getRender(id, actor).catch((error) => {
    if (error instanceof AppError && error.status === 404) notFound();
    throw error;
  });
  const isOwner = canAccess(render, actor);
  const isTableExample = id === TABLE_EXAMPLE.id && isListed(render);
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
        }
      : null;
  // Fetch independent account, feedback, edit history, checkout confirmation and pricing together.
  const [balance, hasFeedback, showcaseT, edits, confirmed, packs] = await Promise.all([
    actor.userId ? getBalance(actor.userId) : 0,
    actor.userId && render.userId === actor.userId ? hasModelFeedback(id, actor) : true,
    isTableExample && !isOwner ? getTranslations('Showcase') : null,
    // The history is the owner's to read; a failed read leaves the tab empty rather than the page broken.
    isOwner && actor.userId ? listEdits(id, actor).catch(() => []) : [],
    checkout?.sessionId && actor.userId
      ? confirmedPurchase(actor.userId, checkout.sessionId).catch(() => null)
      : null,
    // The packs the build button opens when the balance is short. Without them it links to Credits.
    isOwner && actor.userId && render.status === 'preview_ready'
      ? Promise.all([viewerPricing(), currentTopupPricing()])
          .then(([pricing, rate]) => ({ variant: pricing.variant, rate }))
          .catch(() => null)
      : null,
  ]);
  const initial = toView(render);
  if (showcaseT) {
    initial.name = showcaseT('items.table.title');
  }
  return (
    <RenderView
      layout={layout}
      hasFeedback={hasFeedback}
      packs={packs}
      checkout={checkout ? { ...checkout, confirmed } : null}
      initial={initial}
      sampleDownload={isTableExample ? TABLE_EXAMPLE.model : undefined}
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
