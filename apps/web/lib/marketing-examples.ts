import { SHOWCASE, type ShowcaseItem, type ShowcaseSlug } from '@/lib/showcase';

// Every example the site offers comes from here. The photo, the model and the page of each one are
// built from files in this repo, never from a database row: a render can be deleted, made private or
// left behind with an old database, and its links then answer 404. A slug that is not in SHOWCASE
// fails the build.
function example(slug: ShowcaseSlug): ShowcaseItem {
  const item = SHOWCASE.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Not a showcase piece: ${slug}`);
  return item;
}

// Curated: only pieces whose model holds up next to its photo. Being in SHOWCASE is not enough.
/** The one piece pages link to or show when they need a single finished model. */
export const MODEL_EXAMPLE = example('coffee-table');
export const EXAMPLES: readonly ShowcaseItem[] = [
  example('swivel-chair'),
  MODEL_EXAMPLE,
  example('clay-vase'),
];
/** Beside the upload button: two, so they stay on one row on a phone and the photo comes first. */
export const TRY_EXAMPLES: readonly ShowcaseItem[] = [
  example('swivel-chair'),
  example('clay-vase'),
];
