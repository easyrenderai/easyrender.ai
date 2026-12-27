import 'server-only';
import { getTranslations } from 'next-intl/server';
import { EXAMPLES } from './marketing-examples';

export type GalleryItem = {
  id: string;
  href: string;
  title: string;
  photo: string;
  model: string;
  label: string;
};

// The gallery is curated: it shows the same pieces the site offers as examples. Turning a render
// public does not list it here.
export async function getGallery(): Promise<GalleryItem[]> {
  const t = await getTranslations('Showcase');
  return EXAMPLES.map((example) => ({
    id: example.id,
    href: `/r/${example.id}`,
    title: t(`items.${example.slug}.title`),
    photo: example.photo,
    model: example.model,
    label: t(`categories.${example.category}`),
  }));
}
