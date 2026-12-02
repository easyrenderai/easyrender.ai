import { describe, expect, it } from 'vitest';
import { ROUTABLE_LOCALES } from '@/i18n/config';
import { DIAGRAM_PREFIX, isIllustration, parseImage } from './images';
import { readPosts } from './posts';

// Two rules Jorge set on 2-dec-2026, for every guide, published or scheduled:
//
// 1. A guide ships in every language at once. No guide stays in English and Spanish only.
// 2. Every picture is unique to its guide: no object is shown in two guides, whether as the same
//    file, a crop of it or a new render of the same model. The translations of one guide share
//    its pictures; that is one guide.
//
// Both lists below are ratchets: they hold what is still wrong today, and only shrink. A new gap
// or a new repeat fails; so does an entry that has been fixed and not removed from the list.

const english = readPosts('en');

// --- 1. Every language -----------------------------------------------------------------------

/** `group/locale` pairs that still have no translation. Remove a line when its guide lands. */
const MISSING_TRANSLATIONS: readonly string[] = [];

describe('every guide is in every language', () => {
  it('has no translation missing beyond the shrinking list', () => {
    const missing: string[] = [];
    for (const locale of ROUTABLE_LOCALES) {
      if (locale === 'en') continue;
      const groups = new Set(readPosts(locale).map((post) => post.group));
      for (const post of english) {
        if (!groups.has(post.group)) missing.push(`${post.group}/${locale}`);
      }
    }
    expect(missing.sort()).toEqual([...MISSING_TRANSLATIONS].sort());
  });
});

// --- 2. Unique pictures ----------------------------------------------------------------------
//
// The same picture never appears in two guides. A picture is identified by what it was made
// from: a source file (`table`, `table-angles` for /showcase/table.jpg and table-angles.png), a
// region of one (`armchair-angles#front` for a crop of one cell), or a render made once for its
// guide (`render:<guide>`). The same object may show up in several guides as different pictures,
// but vary it (Jorge, 2-dec-2026: no new model per guide is needed, «pero al menos que varíe»).

/**
 * What each figure under /blog/figures is made from. A figure has to be listed, so a new crop of
 * an old asset cannot slip in. A composite lists every source it contains.
 */
const SOURCES: Record<string, readonly string[]> = {
  '/blog/figures/product-photography-for-ecommerce/armchair-front.jpg': ['armchair-angles#front'],
  '/blog/figures/product-photography-for-ecommerce/armchair-three-quarter.jpg': [
    'armchair-angles#three-quarter',
  ],
  '/blog/figures/product-photography-angles/bedside-rear-quarter.webp': [
    'render:product-photography-angles',
  ],
  '/blog/figures/glb-file/clay-vase-texture.webp': ['clay-vase#texture'],
  '/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg': [
    'vase-angles',
    'render:n8n-product-pages-images-3d',
  ],
  '/blog/figures/3d-file-formats/blender-reopen.jpg': ['render:3d-file-formats'],
  '/blog/figures/white-background-product-photography/vase-edge.jpg': ['vase#edge'],
  '/blog/figures/glb-vs-gltf/vase-gltf-render.jpg': ['render:glb-vs-gltf'],
  '/blog/figures/shopify-3d-models/chair-inspection.webp': ['render:shopify-3d-models'],
  '/blog/figures/blender-export-glb/base-color-test.webp': ['render:blender-export-glb'],
  '/blog/figures/3d-modeling-cost/clay-vase-source-and-review.webp': [
    'clay-vase',
    'render:3d-modeling-cost',
  ],
  '/blog/figures/obj-vs-fbx/reopen-pair.webp': ['render:obj-vs-fbx'],
  '/blog/figures/furniture-model-from-photo/coffee-table-photo-model.jpg': [
    'coffee-table',
    'render:furniture-model-from-photo',
  ],
  '/blog/figures/compress-glb/coffee-baseline-quarter.jpg': ['render:compress-glb#baseline'],
  '/blog/figures/compress-glb/coffee-decimated-quarter.jpg': ['render:compress-glb#decimated'],
  '/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp': ['render:low-poly#baseline'],
  '/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp': ['render:low-poly#decimated'],
  '/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp': [
    'render:sketchup',
  ],
  '/blog/figures/furniture-photography/table-source.jpg': ['table'],
  '/blog/figures/n8n-batch-3d-catalog/table-angle-sheet.webp': ['table-angles'],
  '/blog/figures/blender-mcp-product-workflow/table-staged-render.webp': ['render:blender-mcp'],
  '/blog/figures/best-ai-3d-model-generators/vase-front-back.webp': [
    'render:best-ai-3d-model-generators',
  ],
  '/blog/figures/furniture-product-page-best-practices/swivel-chair-gallery.webp': [
    'render:furniture-product-page#gallery',
  ],
  '/blog/figures/furniture-product-page-best-practices/swivel-chair-detail.webp': [
    'render:furniture-product-page#detail',
  ],
  '/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp': [
    'render:home-staging',
  ],
  '/blog/figures/3d-models-for-ecommerce/vase-model-views.webp': ['render:3d-models-for-ecommerce'],
};

/** Folders made once for their guide, in every language: screenshots, workflow drawings, setups. */
const ONE_OFF_FOLDERS = [
  '/blog/figures/augmented-reality-furniture/',
  '/blog/figures/n8n-product-pages-images-3d/workflow-',
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-',
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-',
  '/blog/figures/product-photography-lighting/',
  '/blog/figures/woocommerce-3d-models/',
];

/** Pictures still shown in more than one guide, with every group that shows them. Only shrinks. */
const REPEATED: Record<string, readonly string[]> = {};

function sourcesOf(src: string): readonly string[] | undefined {
  if (src.startsWith(DIAGRAM_PREFIX) || isIllustration(src)) return [];
  const declared = SOURCES[src];
  if (declared) return declared;
  if (src.startsWith('/showcase/')) {
    const file = src.split('/').pop() as string;
    // A GLB is the interactive model, its own picture; a photo or sheet is named after its file.
    return [file.endsWith('.glb') ? file : file.replace(/\.[a-z0-9]+$/, '')];
  }
  const folder = ONE_OFF_FOLDERS.find((prefix) => src.startsWith(prefix));
  if (folder) return [`one-off:${folder}`];
  return undefined;
}

describe('every picture belongs to one guide', () => {
  const shownIn = new Map<string, Set<string>>();
  const undeclared: string[] = [];
  for (const locale of ROUTABLE_LOCALES) {
    for (const post of readPosts(locale)) {
      for (const line of post.body.split('\n')) {
        const image = parseImage(line);
        if (!image?.size) continue;
        const sources = sourcesOf(image.src);
        if (!sources) {
          undeclared.push(image.src);
          continue;
        }
        for (const source of sources) {
          const groups = shownIn.get(source) ?? new Set<string>();
          groups.add(post.group);
          shownIn.set(source, groups);
        }
      }
    }
  }

  it('says what every figure shows', () => {
    expect([...new Set(undeclared)].sort()).toEqual([]);
  });

  it('shows no picture in two guides beyond the shrinking list', () => {
    const repeated: Record<string, string[]> = {};
    for (const [origin, groups] of shownIn) {
      if (groups.size > 1) repeated[origin] = [...groups].sort();
    }
    const expected = Object.fromEntries(
      Object.entries(REPEATED).map(([origin, groups]) => [origin, [...groups].sort()]),
    );
    expect(repeated).toEqual(expected);
  });
});
