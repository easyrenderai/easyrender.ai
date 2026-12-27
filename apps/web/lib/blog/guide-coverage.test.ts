import { describe, expect, it } from 'vitest';
import { LOCALES, type Locale } from '@/i18n/config';
import { BLOG_MODELS, DIAGRAM_PREFIX, isIllustration, parseImage } from './images';
import { type BlogPost, readPosts } from './posts';

// Rules Jorge set on 2-dec-2026, for every guide in every language (LOCALES, not only the routable
// ones), published or scheduled:
//
// 1. A guide ships in every language at once. No guide stays in English and Spanish only, no
//    translation exists without its English guide, and one language never has two files of a guide.
// 2. The same picture never appears in two guides. An object may come back as a different picture
//    (another render, another view, another crop region), but never as the same file, and never as
//    a crop of a picture another guide shows whole. The translations of one guide share its
//    pictures; that is one guide.
// 3. A translation shows the same pictures, models and diagrams as its English guide (a screenshot
//    may swap its `-{locale}` file for the language's own), and has as many FAQ questions.
// 4. Every guide is linked from at least two other guides of its language.
//
// The lists below are ratchets: they hold what is still wrong today, and only shrink. A new gap
// fails; so does an entry that has been fixed and not removed from the list.

const posts: ReadonlyMap<Locale, BlogPost[]> = new Map(
  LOCALES.map((locale) => [locale, readPosts(locale)]),
);
const postsOf = (locale: Locale): BlogPost[] => posts.get(locale) ?? [];
const english = postsOf('en');
const translations = LOCALES.filter((locale) => locale !== 'en');

// --- 1. Every language -----------------------------------------------------------------------

/** `group/locale` pairs that still have no translation. Remove a line when its guide lands. */
const MISSING_TRANSLATIONS: readonly string[] = [];

describe('every guide is in every language', () => {
  it('has no translation missing beyond the shrinking list', () => {
    const missing: string[] = [];
    for (const locale of translations) {
      const groups = new Set(postsOf(locale).map((post) => post.group));
      for (const post of english) {
        if (!groups.has(post.group)) missing.push(`${post.group}/${locale}`);
      }
    }
    expect(missing.sort()).toEqual([...MISSING_TRANSLATIONS].sort());
  });

  it('has no translation without an English guide of the same group', () => {
    const groups = new Set(english.map((post) => post.group));
    const orphans = translations.flatMap((locale) =>
      postsOf(locale)
        .filter((post) => !groups.has(post.group))
        .map((post) => `${locale}/${post.slug}: ${post.group}`),
    );
    expect(orphans).toEqual([]);
  });

  it('has one file per guide in each language', () => {
    const doubles: string[] = [];
    for (const locale of LOCALES) {
      const slugs = new Map<string, string[]>();
      for (const post of postsOf(locale)) {
        slugs.set(post.group, [...(slugs.get(post.group) ?? []), post.slug]);
      }
      for (const [group, files] of slugs) {
        if (files.length > 1) doubles.push(`${locale}/${group}: ${files.sort().join(', ')}`);
      }
    }
    expect(doubles).toEqual([]);
  });
});

// --- 2. Unique pictures ----------------------------------------------------------------------
//
// The same picture never appears in two guides. A picture is identified by what it was made
// from: a source file (`table`, `table-angles` for /showcase/table.jpg and table-angles.png), a
// region of one (`vase-angles#front` for a crop of one cell), or a render made once for its guide
// (`render:<guide>`). The same object may show up in several guides as different pictures, but
// vary it (Jorge, 2-dec-2026: no new model per guide is needed, «pero al menos que varíe»).
//
// A crop collides with its whole source: a guide that shows `x` and another that shows `x#rim`
// show the same picture twice. Two different regions of one source (`x#rim` in one guide, `x#leg`
// in another) are two pictures and may appear in two guides; the same region twice may not.

/**
 * What each figure under /blog/figures is made from. A figure has to be listed, so a new crop of
 * an old asset cannot slip in. A composite lists every source it contains.
 */
const SOURCES: Record<string, readonly string[]> = {
  '/blog/figures/product-photography-for-ecommerce/bedside-front.webp': [
    'render:product-photography-for-ecommerce#front',
  ],
  '/blog/figures/product-photography-for-ecommerce/bedside-three-quarter.webp': [
    'render:product-photography-for-ecommerce#three-quarter',
  ],
  '/blog/figures/product-photography-angles/swivel-chair-rear-quarter.webp': [
    'render:product-photography-angles',
  ],
  // The texture image inside /showcase/clay-vase.glb, not a crop of the photo.
  '/blog/figures/glb-file/clay-vase-texture.webp': ['clay-vase.glb#texture'],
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
  '/blog/figures/furniture-photography/table-source.jpg': ['coffee-table#rim'],
  '/blog/figures/blender-mcp-product-workflow/table-staged-render.webp': ['render:blender-mcp'],
  '/blog/figures/best-ai-3d-model-generators/clay-vase-front-back.webp': [
    'render:best-ai-3d-model-generators',
  ],
  '/blog/figures/furniture-product-page-best-practices/swivel-chair-gallery.webp': [
    'render:furniture-product-page#gallery',
  ],
  '/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp': [
    'render:home-staging',
  ],
  '/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp': [
    'render:3d-models-for-ecommerce',
  ],
  '/blog/figures/line-sheet/assembled-and-packed.webp': ['render:line-sheet'],
};

/**
 * Screenshots and drawings made once for their guide, with one file per language: `{stem}-{locale}`
 * plus the extension, for a locale in LOCALES. Every language's file is the same picture.
 */
const ONE_OFF_PER_LANGUAGE = [
  '/blog/figures/augmented-reality-furniture/desktop',
  '/blog/figures/augmented-reality-furniture/phone',
  '/blog/figures/n8n-product-pages-images-3d/workflow',
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram',
  '/blog/figures/n8n-ai-agent-3d-mcp/agent',
  '/blog/figures/line-sheet/sample-page',
  '/blog/figures/line-sheet/template-rows',
];

/** Setups and screenshots made once for their guide, one file for every language. */
const ONE_OFF_FILES = [
  '/blog/figures/lidar-vs-photo/point-density.webp',
  '/blog/figures/sketch-to-3d-model/tracing-view.webp',
  '/blog/figures/product-photography-lighting/matte-setup.webp',
  '/blog/figures/product-photography-lighting/gloss-setup.webp',
  '/blog/figures/product-photography-lighting/texture-setup.webp',
  '/blog/figures/woocommerce-3d-models/storefront-test.webp',
];

const LOCALE_SUFFIX = new RegExp(`-(${LOCALES.join('|')})(\\.(?:webp|jpg|png))$`);

/** A file name with its `-{locale}` suffix removed, so the six screenshots of one picture match. */
const withoutLocale = (src: string): string => src.replace(LOCALE_SUFFIX, '$2');

/** Pictures still shown in more than one guide, with every group that shows them. Only shrinks. */
const REPEATED: Record<string, readonly string[]> = {
  // /showcase/coffee-table.jpg whole in one guide, a crop of its rim in the other.
  'coffee-table': ['furniture-model-from-photo', 'furniture-photography'],
  // /showcase/vase.jpg whole in one guide, a crop of its edge in the other.
  vase: ['how-to-make-a-3d-model', 'white-background-product-photography'],
};

function sourcesOf(src: string): readonly string[] | undefined {
  if (src.startsWith(DIAGRAM_PREFIX) || isIllustration(src)) return [];
  const declared = SOURCES[src];
  if (declared) return declared;
  if (src.startsWith('/showcase/') || BLOG_MODELS[src]) {
    const file = src.split('/').pop() as string;
    // A GLB is the interactive model, its own picture; a photo or sheet is named after its file.
    return [file.endsWith('.glb') ? file : file.replace(/\.[a-z0-9]+$/, '')];
  }
  if (ONE_OFF_FILES.includes(src)) return [`one-off:${src}`];
  const stem = src.replace(LOCALE_SUFFIX, '');
  if (stem !== src && ONE_OFF_PER_LANGUAGE.includes(stem)) return [`one-off:${stem}`];
  return undefined;
}

/**
 * Pictures shown in more than one guide. A whole source also collects every guide that shows a
 * region of it (`x` and `x#rim`), while two different regions (`x#rim`, `x#leg`) stay apart.
 */
function repeatedPictures(
  shownIn: ReadonlyMap<string, ReadonlySet<string>>,
): Record<string, string[]> {
  const repeated: Record<string, string[]> = {};
  for (const [origin, groups] of shownIn) {
    const all = new Set(groups);
    if (!origin.includes('#')) {
      for (const [other, regionGroups] of shownIn) {
        if (other.startsWith(`${origin}#`)) for (const group of regionGroups) all.add(group);
      }
    }
    if (all.size > 1) repeated[origin] = [...all].sort();
  }
  return repeated;
}

describe('what counts as the same picture', () => {
  const shown = (entries: Record<string, string[]>) =>
    new Map(Object.entries(entries).map(([origin, groups]) => [origin, new Set(groups)]));

  it('counts a crop and its whole source in two guides as one picture twice', () => {
    expect(repeatedPictures(shown({ vase: ['a'], 'vase#rim': ['b'] }))).toEqual({
      vase: ['a', 'b'],
    });
  });

  it('lets two different regions of one source appear in two guides', () => {
    expect(repeatedPictures(shown({ 'vase#rim': ['a'], 'vase#foot': ['b'] }))).toEqual({});
  });

  it('counts the same region in two guides, and a source whose name only starts alike apart', () => {
    expect(
      repeatedPictures(shown({ 'vase#rim': ['a', 'b'], vase: ['c'], 'vase-angles': ['d'] })),
    ).toEqual({ 'vase#rim': ['a', 'b'], vase: ['a', 'b', 'c'] });
  });

  it('accepts a one-off screenshot only under its exact name or a language suffix', () => {
    expect(sourcesOf('/blog/figures/n8n-ai-agent-3d-mcp/agent-fr.webp')).toEqual([
      'one-off:/blog/figures/n8n-ai-agent-3d-mcp/agent',
    ]);
    expect(sourcesOf('/blog/figures/n8n-ai-agent-3d-mcp/agent-xx.webp')).toBeUndefined();
    expect(sourcesOf('/blog/figures/n8n-ai-agent-3d-mcp/agent-fr-crop.webp')).toBeUndefined();
    expect(sourcesOf('/blog/figures/woocommerce-3d-models/another.webp')).toBeUndefined();
  });
});

describe('every picture belongs to one guide', () => {
  const shownIn = new Map<string, Set<string>>();
  const undeclared: string[] = [];
  for (const locale of LOCALES) {
    for (const post of postsOf(locale)) {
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
    const repeated = repeatedPictures(shownIn);
    const expected = Object.fromEntries(
      Object.entries(REPEATED).map(([origin, groups]) => [origin, [...groups].sort()]),
    );
    expect(repeated).toEqual(expected);
  });
});

// --- 3. Never the armchair ---------------------------------------------------------------------
//
// Jorge, 2-dec-2026: no guide shows the mustard armchair with the chrome tube frame, in any
// language: not its photo, angle sheet or GLB (/showcase/armchair.*), and no figure cut or
// rendered from it (/blog/figures/**/armchair*). The comparison pages are not guides and keep it.

describe('no guide shows the armchair', () => {
  it('has no armchair picture, model or file link in any guide, in any language', () => {
    const shown: string[] = [];
    for (const locale of LOCALES) {
      for (const post of postsOf(locale)) {
        // Pictures, models and plain links to the showcase files.
        for (const [, src] of post.body.matchAll(/\]\((\/showcase\/armchair[^)\s]*)/g)) {
          shown.push(`${locale}/${post.group}: ${src}`);
        }
        // Figures cut or rendered from it.
        for (const [, src] of post.body.matchAll(
          /\]\((\/blog\/figures\/[^)\s]*\/armchair[^)\s/]*)/g,
        )) {
          shown.push(`${locale}/${post.group}: ${src}`);
        }
      }
    }
    expect(shown).toEqual([]);
  });
});

// --- 4. Translations match their English guide ---------------------------------------------------
//
// A translation is the English guide in another language: the same pictures, 3D models and
// diagrams (a `-{locale}` screenshot counts as its English file) and the same number of FAQ
// questions. These lists hold the `group/locale` pairs still out of step; they only shrink.

/** Translations whose pictures, models or diagrams differ from the English guide's. */
const MEDIA_MISMATCHES: readonly string[] = [];

/** Translations with a different number of FAQ questions than the English guide. */
const FAQ_MISMATCHES: readonly string[] = [];

const mediaOf = (post: BlogPost): string[] => [
  ...new Set(
    post.body.split('\n').flatMap((line) => {
      const media = parseImage(line);
      return media ? [withoutLocale(media.src)] : [];
    }),
  ),
];

describe('every translation matches its English guide', () => {
  const englishByGroup = new Map(english.map((post) => [post.group, post]));
  const pairs = translations.flatMap((locale) =>
    postsOf(locale).flatMap((post) => {
      const source = englishByGroup.get(post.group);
      return source ? [{ locale, post, source }] : [];
    }),
  );

  it('shows the same pictures, models and diagrams, beyond the shrinking list', () => {
    const mismatched: string[] = [];
    const details: string[] = [];
    for (const { locale, post, source } of pairs) {
      const mine = mediaOf(post);
      const theirs = mediaOf(source);
      const missing = theirs.filter((src) => !mine.includes(src));
      const extra = mine.filter((src) => !theirs.includes(src));
      if (missing.length || extra.length) {
        mismatched.push(`${post.group}/${locale}`);
        details.push(
          `${locale}/${post.slug}: missing ${missing.join(', ') || '-'}; extra ${extra.join(', ') || '-'}`,
        );
      }
    }
    expect(mismatched.sort(), details.join('\n')).toEqual([...MEDIA_MISMATCHES].sort());
  });

  it('asks as many FAQ questions, beyond the shrinking list', () => {
    const mismatched: string[] = [];
    const details: string[] = [];
    for (const { locale, post, source } of pairs) {
      if (post.faq.length !== source.faq.length) {
        mismatched.push(`${post.group}/${locale}`);
        details.push(`${locale}/${post.slug}: ${post.faq.length}, English ${source.faq.length}`);
      }
    }
    expect(mismatched.sort(), details.join('\n')).toEqual([...FAQ_MISMATCHES].sort());
  });
});

// --- 5. Linked from other guides -----------------------------------------------------------------
//
// A guide nobody links to is found only from the hub. Every guide gets body links from at least
// MIN_INBOUND_LINKS other guides of its language. The list holds the `locale/slug` guides that
// still have fewer; a linking pass shrinks it.

const MIN_INBOUND_LINKS = 2;

/** Guides still linked from fewer than MIN_INBOUND_LINKS other guides of their language. */
const FEW_INBOUND_LINKS: readonly string[] = [];

describe('every guide is linked from other guides', () => {
  it('has at least two inbound links from its own language, beyond the shrinking list', () => {
    const few: string[] = [];
    const details: string[] = [];
    for (const locale of LOCALES) {
      const linkedFrom = new Map<string, Set<string>>();
      for (const post of postsOf(locale)) {
        for (const [, href] of post.body.matchAll(/\]\((\/[^)\s#]*)(?:#[^)\s]*)?\)/g)) {
          const sources = linkedFrom.get(href as string) ?? new Set<string>();
          if (href !== post.path) sources.add(post.slug);
          linkedFrom.set(href as string, sources);
        }
      }
      for (const post of postsOf(locale)) {
        const count = linkedFrom.get(post.path)?.size ?? 0;
        if (count < MIN_INBOUND_LINKS) {
          few.push(`${locale}/${post.slug}`);
          details.push(`${locale}/${post.slug}: ${count}`);
        }
      }
    }
    expect(few.sort(), details.join('\n')).toEqual([...FEW_INBOUND_LINKS].sort());
  });
});
