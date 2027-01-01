import { AppError, getRender, isListed, isShared } from '@easyrender/core';
import { getTranslations } from 'next-intl/server';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config';
import { embedMessagePage, embedPage } from '@/lib/embed-page';
import { findShowcase } from '@/lib/showcase';

// One 3D model on its own, for a shop to frame inside its product page (the store plugins do). It
// answers the same to everybody: only models a store shares, gallery models and the site's examples,
// never what the visitor could see because they are signed in. So the edge can keep it.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = new URL(request.url).searchParams.get('lang') ?? '';
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const demo = findShowcase(id);
  if (demo) return modelPage(locale, demo.title, demo.model);

  const render = await getRender(id, { userId: null, anonId: null }).catch((error) => {
    if (error instanceof AppError && error.status === 404) return null;
    throw error;
  });
  if (!render || !(isShared(render) || isListed(render))) {
    const t = await getTranslations({ locale, namespace: 'Ar' });
    return html(embedMessagePage(locale, t('notReadyTitle')), 404, 'no-store');
  }
  const src = `/api/renders/${encodeURIComponent(render.id)}/model?view=1&v=${render.updatedAt.getTime()}`;
  return modelPage(locale, render.name?.trim() || '3D', src);
}

async function modelPage(locale: Locale, name: string, src: string) {
  const t = await getTranslations({ locale, namespace: 'Render' });
  return html(
    embedPage({
      locale,
      name,
      src,
      errorText: t('modelLoadError'),
      noWebglText: t('modelNoWebgl'),
    }),
    200,
    'public, max-age=300, s-maxage=3600',
  );
}

const html = (body: string, status: number, cacheControl: string) =>
  new Response(body, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': cacheControl,
      'x-content-type-options': 'nosniff',
    },
  });
