import { AppError, getRender } from '@easyrender/core';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import QRCode from 'qrcode';
import { ArView } from '@/components/ar-view';
import { resolveViewerActor } from '@/lib/actor';
import { noindexMetadata } from '@/lib/seo/metadata';
import { absoluteUrl } from '@/lib/seo/site';
import { findShowcase } from '@/lib/showcase';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Ar');
  return noindexMetadata(`${t('metaTitle')} · Easy Render`);
}

// The phone page behind a product's QR code. Opens for a store's link-shared models, for the
// gallery's public ones, for their owner and for the site's own examples, which are files and not
// renders.
export default async function ArPage({ params }: PageProps<'/ar/[id]'>) {
  const { id } = await params;
  const demo = findShowcase(id);
  if (demo) {
    const [t, showcase, qrUrl] = await Promise.all([
      getTranslations('Ar'),
      getTranslations('Showcase'),
      QRCode.toDataURL(absoluteUrl(`/ar/${demo.id}`), { margin: 1, errorCorrectionLevel: 'M' }),
    ]);
    const name = showcase(`items.${demo.slug}.title`);
    return <ArScreen title={t('title', { name })} src={demo.model} name={name} qrUrl={qrUrl} />;
  }
  const [t, actor] = await Promise.all([getTranslations('Ar'), resolveViewerActor()]);
  const render = await getRender(id, actor).catch((error) => {
    if (error instanceof AppError && error.status === 404) notFound();
    throw error;
  });
  const name = render.name?.trim() || t('metaTitle');
  const isReady = render.status === 'ready' && Boolean(render.glbKey);
  if (!isReady) {
    return (
      <div className="mx-auto max-w-md space-y-2 px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">{t('notReadyTitle')}</h1>
        <p className="text-sm text-muted-foreground">{t('notReady')}</p>
      </div>
    );
  }
  return (
    <ArScreen
      title={t('title', { name })}
      src={`/api/renders/${render.id}/model?view=1&v=${render.updatedAt.getTime()}`}
      name={name}
      qrUrl={`/api/renders/${render.id}/qr`}
    />
  );
}

function ArScreen({
  title,
  src,
  name,
  qrUrl,
}: {
  title: string;
  src: string;
  name: string;
  qrUrl: string;
}) {
  return (
    <>
      <h1 className="mx-auto max-w-5xl px-4 pt-6 text-xl font-semibold sm:px-6 md:pt-10">
        {title}
      </h1>
      <ArView src={src} name={name} qrUrl={qrUrl} />
    </>
  );
}
