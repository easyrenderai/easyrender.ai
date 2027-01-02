// Also loaded by next.config.ts: its config transpiler requires relative dependencies.
import { HREFLANG, LOCALES, type Locale, ROUTABLE_LOCALES } from '../../i18n/config';
import { absoluteUrl } from './site';

// The single source of truth for the indexable tree. One entry per page that exists in several
// languages, with the native slug of each. Canonical, hreflang, the language picker and every
// sitemap read from here, so a hreflang link can never point at a 404: a locale missing from
// `published` is not rendered, not linked and not listed.
//
// Slugs come from canales/04-seo/ARQUITECTURA-SEO.md table 1.1 and equivalencias-hreflang.csv.
// Guides and comparisons are open in every language that has reviewed copy. A locale missing
// from `published` is not rendered, not linked and not listed.

export type ChangeFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

export type RouteEntry = {
  /** Site-relative path per locale. English has no prefix. */
  paths: Record<Locale, string>;
  /** Locales whose copy is written and reviewed. Everything else 404s. */
  published: readonly Locale[];
  /**
   * Locales served for internal review only, before anyone has approved publishing them. The
   * page answers 200 so it can be read, but it is noindex (meta tag and x-robots-tag, because its
   * path is in NOINDEX_PREFIXES), and it is never listed: not in a sitemap, hreflang, llms.txt or
   * the language picker, which all read `published`. Never overlaps `published`; moving a locale
   * from here to `published` (and its prefix out of NOINDEX_PREFIXES) is the publishing step.
   */
  review?: readonly Locale[];
  priority: number;
  changeFrequency: ChangeFrequency;
  /**
   * The day (YYYY-MM-DD) the page last changed for a reader: its words, its figures or its links.
   * One date, or one per locale when a translation changed on its own. It is the sitemap's
   * lastmod, which is what the daily IndexNow job announces, so change it in the PR that changes
   * the page and never write a date that is not true. The guides and comparisons hubs have none:
   * theirs is the newest page they list.
   */
  updated?: string | Partial<Record<Locale, string>>;
};

export const ROUTES = {
  author: {
    paths: {
      en: '/authors/jorge-rodriguez',
      es: '/es/autores/jorge-rodriguez',
      de: '/de/autoren/jorge-rodriguez',
      fr: '/fr/auteurs/jorge-rodriguez',
      it: '/it/autori/jorge-rodriguez',
      pt: '/pt/autores/jorge-rodriguez',
    },
    published: LOCALES,
    priority: 0.4,
    changeFrequency: 'monthly',
    updated: {
      en: '2026-11-17',
      es: '2026-11-17',
      de: '2026-12-04',
      fr: '2026-12-28',
      it: '2026-11-17',
      pt: '2026-11-17',
    },
  },
  home: {
    paths: { en: '/', es: '/es', de: '/de', fr: '/fr', it: '/it', pt: '/pt' },
    // All six homes, pricing and legal pages are public. Other translated marketing pages
    // open individually as their copy is reviewed. Legal pages use an English source.
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 1,
    changeFrequency: 'weekly',
    updated: '2027-01-01',
  },
  blog: {
    paths: {
      en: '/learn',
      es: '/es/guias',
      de: '/de/ratgeber',
      fr: '/fr/guides',
      it: '/it/guide',
      pt: '/pt/guias',
    },
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 0.7,
    changeFrequency: 'daily',
  },
  pricing: {
    paths: {
      en: '/pricing',
      es: '/es/precios',
      de: '/de/preise',
      fr: '/fr/tarifs',
      it: '/it/prezzi',
      pt: '/pt/precos',
    },
    published: LOCALES,
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  mcp: {
    paths: {
      en: '/mcp',
      es: '/es/mcp',
      de: '/de/mcp',
      fr: '/fr/mcp',
      it: '/it/mcp',
      pt: '/pt/mcp',
    },
    published: ['en', 'es'],
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  // Marketing content lives outside /api/, which is reserved for HTTP handlers.
  api: {
    paths: {
      en: '/image-to-3d-api',
      es: '/es/api-imagen-a-3d',
      de: '/de/image-to-3d-api',
      fr: '/fr/image-to-3d-api',
      it: '/it/image-to-3d-api',
      pt: '/pt/image-to-3d-api',
    },
    published: ['en', 'es'],
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  // The tool page for "image to 3D" searches: the uploader of /try, on a page that can be indexed.
  // Written in six languages; the other four wait for reviewed copy.
  imageTo3d: {
    paths: {
      en: '/image-to-3d',
      es: '/es/imagen-a-3d',
      de: '/de/bild-zu-3d-modell',
      fr: '/fr/image-en-3d',
      it: '/it/da-immagine-a-3d',
      pt: '/pt/imagem-para-3d',
    },
    published: ['en', 'es'],
    priority: 0.9,
    changeFrequency: 'monthly',
    updated: '2027-01-01',
  },
  // The store plugins: Shopify, WooCommerce, PrestaShop and the two-line button for any other
  // platform. /shopify is taken by the app that runs inside the Shopify admin, so this is the
  // public page for all of them.
  ecommerce: {
    paths: {
      en: '/ecommerce',
      es: '/es/ecommerce',
      de: '/de/e-commerce',
      fr: '/fr/e-commerce',
      it: '/it/e-commerce',
      pt: '/pt/e-commerce',
    },
    published: ['en', 'es'],
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  // The free tool: drop a 3D file and look at it in the browser. Nothing is uploaded, so it needs
  // no account and no credits. Open in English and Spanish; the other four wait for reviewed copy.
  viewer: {
    paths: {
      en: '/3d-viewer',
      es: '/es/visor-3d',
      de: '/de/3d-viewer',
      fr: '/fr/visionneuse-3d',
      it: '/it/visualizzatore-3d',
      pt: '/pt/visualizador-3d',
    },
    published: ['en', 'es'],
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  // The viewer's sibling: the same stage, read as a converter. It writes the open model as GLB,
  // GLTF, OBJ, STL, PLY or USDZ in the browser.
  converter: {
    paths: {
      en: '/3d-converter',
      es: '/es/convertidor-3d',
      de: '/de/3d-konverter',
      fr: '/fr/convertisseur-3d',
      it: '/it/convertitore-3d',
      pt: '/pt/conversor-3d',
    },
    published: ['en', 'es'],
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  // The download page of the Mac app. Its copy is ready in all six languages. It opens, with the
  // button on a finished preview, once the first version of the app is out to download.
  mac: {
    paths: {
      en: '/mac',
      es: '/es/mac',
      de: '/de/mac',
      fr: '/fr/mac',
      it: '/it/mac',
      pt: '/pt/mac',
    },
    published: [],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  // What runs under the product, and how it is checked. Open in English and Spanish like the
  // pricing and guides; the other four wait for reviewed copy. /evals stays out of the sitemap
  // until a run is published (see lib/evals.ts), so a page with nothing to measure is never
  // offered to a crawler.
  models: {
    paths: {
      en: '/models',
      es: '/es/modelos',
      de: '/de/modelle',
      fr: '/fr/modeles',
      it: '/it/modelli',
      pt: '/pt/modelos',
    },
    published: ['en', 'es'],
    priority: 0.7,
    changeFrequency: 'monthly',
    updated: '2026-12-28',
  },
  evals: {
    paths: {
      en: '/evals',
      es: '/es/evaluaciones',
      de: '/de/evaluierungen',
      fr: '/fr/evaluations',
      it: '/it/valutazioni',
      pt: '/pt/avaliacoes',
    },
    published: ['en', 'es'],
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  // Declared so the slugs are agreed and reserved. Adding a locale here without a page under
  // app/ would 404, so each one lands with its route.
  // Comparisons are published in every language that has reviewed copy: /compare and
  // /compare/{slug} in English, and the native hub plus slug everywhere else. A locale
  // with no file for a slug 404s. Hreflang only lists the versions that exist.
  compare: {
    paths: {
      en: '/compare',
      es: '/es/comparativas',
      de: '/de/vergleich',
      fr: '/fr/comparatifs',
      it: '/it/confronti',
      pt: '/pt/comparacoes',
    },
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  services: {
    paths: {
      en: '/3d-modeling-services',
      es: '/es/render-de-producto',
      de: '/de/produktvisualisierung',
      fr: '/fr/modelisation-3d-produit',
      it: '/it/rendering-prodotto',
      pt: '/pt/modelacao-3d-de-produto',
    },
    published: [],
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  privacy: {
    paths: {
      en: '/privacy',
      es: '/es/privacidad',
      de: '/de/datenschutz',
      fr: '/fr/confidentialite',
      it: '/it/privacy',
      pt: '/pt/privacidade',
    },
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 0.3,
    changeFrequency: 'yearly',
    updated: '2026-12-30',
  },
  terms: {
    paths: {
      en: '/terms',
      es: '/es/terminos',
      de: '/de/agb',
      fr: '/fr/conditions-generales',
      it: '/it/termini',
      pt: '/pt/termos',
    },
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 0.3,
    changeFrequency: 'yearly',
    updated: '2026-11-18',
  },
  cookies: {
    paths: {
      en: '/cookies',
      es: '/es/cookies',
      de: '/de/cookies',
      fr: '/fr/cookies',
      it: '/it/cookie',
      pt: '/pt/cookies',
    },
    published: ['en', 'es', 'de', 'fr', 'it', 'pt'],
    priority: 0.3,
    changeFrequency: 'yearly',
    updated: {
      en: '2026-12-07',
      es: '2026-12-07',
      de: '2026-12-07',
      fr: '2026-12-28',
      it: '2026-12-07',
      pt: '2026-12-07',
    },
  },
  legal: {
    paths: {
      en: '/legal',
      es: '/es/aviso-legal',
      de: '/de/impressum',
      fr: '/fr/mentions-legales',
      it: '/it/note-legali',
      pt: '/pt/aviso-legal',
    },
    published: [],
    priority: 0.3,
    changeFrequency: 'yearly',
  },
} as const satisfies Record<string, RouteEntry>;

export type RouteKey = keyof typeof ROUTES;

export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];

/** Paths crawlers should not fetch at all. */
export const DISALLOWED_PREFIXES = [
  '/admin',
  '/api/',
  '/account',
  '/library',
  '/dashboard',
  '/connectors',
];

export const isPublished = (key: RouteKey, locale: Locale): boolean =>
  (ROUTES[key].published as readonly Locale[]).includes(locale);

/** The day a page last changed in a locale, when the registry states one. */
export function updatedOn(key: RouteKey, locale: Locale): string | undefined {
  const { updated } = ROUTES[key] as RouteEntry;
  return typeof updated === 'string' ? updated : updated?.[locale];
}

/** True when a locale of a page is served for review only: 200, noindex, never listed. */
export const isInReview = (key: RouteKey, locale: Locale): boolean =>
  ((ROUTES[key] as RouteEntry).review ?? []).includes(locale);

/** Every locale a page is live in, in LOCALES order. */
export function publishedLocales(key: RouteKey): Locale[] {
  return LOCALES.filter((locale) => isPublished(key, locale));
}

/** The locales that can be served at all: routable (UI strings exist) and published. */
export function liveLocales(key: RouteKey): Locale[] {
  return publishedLocales(key).filter((locale) =>
    (ROUTABLE_LOCALES as readonly Locale[]).includes(locale),
  );
}

export type Alternates = Record<string, string>;

/**
 * The hreflang block for a group of equivalent pages. Takes the live paths only, so there is no
 * way to emit a link to a page that does not answer 200. x-default is always the English one;
 * with no English version the block is dropped, because a group without x-default is worse than
 * no block at all.
 */
export function hreflangFor(paths: Partial<Record<Locale, string>>): Alternates | undefined {
  const entries = LOCALES.filter((locale) => paths[locale]);
  if (entries.length < 2) return undefined;
  const alternates: Alternates = {};
  for (const locale of entries) {
    for (const tag of HREFLANG[locale]) {
      alternates[tag] = absoluteUrl(paths[locale] as string);
    }
  }
  if (paths.en) alternates['x-default'] = absoluteUrl(paths.en);
  return alternates;
}

/** Live paths of a registry page, keyed by locale, ready for hreflangFor or a language picker. */
export function livePaths(key: RouteKey): Partial<Record<Locale, string>> {
  const paths: Partial<Record<Locale, string>> = {};
  for (const locale of liveLocales(key)) paths[locale] = ROUTES[key].paths[locale];
  return paths;
}
