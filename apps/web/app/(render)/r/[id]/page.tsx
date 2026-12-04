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
import { isBuildQuality, PRODUCT_VIEWS_CREDITS } from '@easyrender/harness/pricing';
import { Globe, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getFormatter, getLocale, getTranslations } from 'next-intl/server';
import { AngleSheet } from '@/components/angle-sheet';
import { ModelView } from '@/components/model-view';
import { DATE_FORMAT, RenderDetail } from '@/components/render-detail';
import { RenderView } from '@/components/render-view';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/config';
import { currentUser, resolveViewerActor } from '@/lib/actor';
import { TABLE_EXAMPLE } from '@/lib/marketing-examples';
import { currentTopupPricing, viewerPricing } from '@/lib/pricing';
import { noindexMetadata } from '@/lib/seo/metadata';
import { ROUTES } from '@/lib/seo/routes';
import { absoluteUrl, SITE_NAME } from '@/lib/seo/site';
import { findShowcase } from '@/lib/showcase';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps<'/r/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const demo = findShowcase(id);
  const t = await getTranslations();
  let name: string;
  let image: string | undefined;
  if (demo) {
    name = t(`Showcase.items.${demo.slug}.title`);
    image = absoluteUrl(demo.photo);
  } else {
    const actor = await resolveViewerActor();
    const render = await getRender(id, actor).catch((error) => {
      if (error instanceof AppError && error.status === 404) notFound();
      throw error;
    });
    // Only gallery-public, finished models have social cards. Even an owner or a
    // link-sharing recipient must not turn a private name/image into public metadata.
    if (!isListed(render)) return noindexMetadata(`${t('Render.untitled')} · ${SITE_NAME}`);
    name =
      id === TABLE_EXAMPLE.id
        ? t('Showcase.items.table.title')
        : render.name?.trim() || t('Render.untitled');
    const previewKey = render.sheetKey || render.sourceKey;
    if (previewKey && !previewKey.startsWith('pending:')) {
      image = absoluteUrl(`/api/renders/${encodeURIComponent(id)}/preview`);
    }
  }
  const shortName = name.length > 46 ? `${name.slice(0, 45).trimEnd()}…` : name;
  const title = `${shortName} · ${SITE_NAME}`;
  return {
    ...noindexMetadata(title),
    openGraph: {
      title,
      siteName: SITE_NAME,
      type: 'website',
      url: absoluteUrl(`/r/${encodeURIComponent(id)}`),
      images: image ? [{ url: image, alt: name }] : [],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      images: image ? [image] : [],
    },
  };
}

export default async function RenderPage({ params, searchParams }: PageProps<'/r/[id]'>) {
  const { id } = await params;
  const { quality, purchase, session_id: session } = await searchParams;
  const demo = findShowcase(id);
  if (demo) {
    const [t, format, user, locale] = await Promise.all([
      getTranslations(),
      getFormatter(),
      currentUser().catch(() => null),
      getLocale(),
    ]);
    return (
      <RenderDetail
        isInApp={Boolean(user)}
        title={t(`Showcase.items.${demo.slug}.title`)}
        prompt={t(`Showcase.items.${demo.slug}.prompt`)}
        badges={[t(`Showcase.categories.${demo.category}`), t('Render.example')]}
        viewer={<ModelView src={demo.model} name={demo.id} downloadUrl={null} />}
        input={demo.photo}
        angles={
          demo.angles ? (
            <AngleSheet src={demo.angles} />
          ) : (
            <p className="flex aspect-[2/1] items-center justify-center rounded-lg border bg-muted/40 p-4 text-center text-sm text-muted-foreground">
              {t('Render.noAngleSheet')}
            </p>
          )
        }
        anglesUrl={demo.angles ?? null}
        meta={[
          { label: t('Render.meta.status'), value: t('Render.status.ready') },
          { label: t('Render.meta.dimensions'), value: demo.dimensions },
          { label: t('Render.meta.formats'), value: 'GLB' },
          {
            label: t('Render.meta.visibility'),
            value: (
              <span className="inline-flex items-center gap-1.5">
                <Globe className="size-3.5" />
                {t('Render.public')}
              </span>
            ),
          },
          {
            label: t('Render.meta.created'),
            value: format.dateTime(new Date(demo.createdAt), DATE_FORMAT),
          },
        ]}
        actions={
          <Button className="w-full" asChild>
            <Link href={`${ROUTES.home.paths[locale as Locale]}#try`}>
              <Sparkles />
              {t('Render.makeYourOwn')}
            </Link>
          </Button>
        }
      />
    );
  }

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
      initialQuality={typeof quality === 'string' && isBuildQuality(quality) ? quality : 'low'}
      photosCredits={PRODUCT_VIEWS_CREDITS}
    />
  );
}
