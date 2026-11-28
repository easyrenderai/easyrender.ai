import 'server-only';
import { listPublicRendersByIds } from '@easyrender/core';
import { getTranslations } from 'next-intl/server';
import { TABLE_EXAMPLE } from './marketing-examples';
import { SHOWCASE, type ShowcaseSlug } from './showcase';

export type GalleryItem = {
  id: string;
  href: string;
  title: string;
  photo: string;
  model: string;
  label: string;
};

// The gallery is curated: only pieces whose model holds up next to its photo. Turning a render
// public does not list it here; add it to FEATURED_RENDERS, with a translated title under
// `Showcase.items`, once its model has been judged against its photo.
const GALLERY_DEMOS: readonly ShowcaseSlug[] = ['swivel-chair', 'coffee-table', 'clay-vase'];

// Real renders shown in the gallery. They stay listed only while their owner keeps them public.
const FEATURED_RENDERS = [TABLE_EXAMPLE] as const;

// Lead with a curated example, then the featured renders, then the other examples.
export async function getGallery(): Promise<GalleryItem[]> {
  const renders = await (async () =>
    listPublicRendersByIds(FEATURED_RENDERS.map((featured) => featured.id)))().catch((error) => {
    console.error('gallery: could not list featured renders', error);
    return [];
  });
  const t = await getTranslations('Showcase');
  const listed = new Set(renders.map((render) => render.id));
  const items: GalleryItem[] = FEATURED_RENDERS.filter((featured) => listed.has(featured.id)).map(
    (featured) => ({
      id: featured.id,
      href: `/r/${featured.id}`,
      title: t(`items.${featured.slug}.title`),
      photo: `/api/renders/${featured.id}/source`,
      model: `/api/renders/${featured.id}/model?view=1`,
      label: t('model3d'),
    }),
  );
  const demos = GALLERY_DEMOS.flatMap((slug) => SHOWCASE.filter((demo) => demo.slug === slug)).map(
    (demo) => ({
      id: demo.id,
      href: `/r/${demo.id}`,
      title: t(`items.${demo.slug}.title`),
      photo: demo.photo,
      model: demo.model,
      label: t(`categories.${demo.category}`),
    }),
  );
  const [lead, ...moreExamples] = demos;
  return [...(lead ? [lead] : []), ...items, ...moreExamples];
}
