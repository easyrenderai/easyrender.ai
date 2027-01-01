import { beforeAll, describe, expect, it } from 'vitest';
import { LOCALES } from '@/i18n/config';
import { NOINDEX_PREFIXES } from './noindex';
import { ROUTE_KEYS, ROUTES, type RouteEntry, updatedOn } from './routes';
import { SITE_URL } from './site';
import { localeEntries, localeSitemapXml, sitemapIndexXml, sitemapLocales } from './sitemap';

// Guides go live on their `date`, so a test that reads the real clock changes result the day a
// guide lands. These pin `now`: before the first guide for the registry pages alone, and after it
// to check that a live guide is listed where its language is open and nowhere else.
const BEFORE_GUIDES = new Date('2026-11-01T00:00:00Z');
const FIRST_GUIDE_OUT = new Date('2026-11-11T12:00:00Z');
const ALL_WEEK_1_GUIDES_OUT = new Date('2026-12-01T00:00:00Z');
// For the checks that hold on any day, a fixed day so the result never depends on the clock.
const NOW = new Date('2026-12-02T12:00:00Z');

describe('the per-language sitemaps', () => {
  // The first call parses every guide in six languages (cached after that). Under a full preflight
  // the CPU is shared with every other workspace, so that one read gets its own budget instead of
  // eating the 5 s of whichever test happens to run first.
  beforeAll(() => {
    sitemapLocales(NOW);
  }, 30_000);

  it('exist for every language with a live home', () => {
    expect(sitemapLocales(NOW)).toEqual(['en', 'es', 'de', 'fr', 'it', 'pt']);
  });

  it('lists the English home, pricing and models pages, and localized cookie information', () => {
    const paths = (locale: (typeof LOCALES)[number]) =>
      localeEntries(locale, BEFORE_GUIDES).map((entry) => entry.path);
    expect(paths('en')).toEqual([
      '/authors/jorge-rodriguez',
      '/',
      '/pricing',
      '/mcp',
      '/image-to-3d-api',
      '/image-to-3d',
      '/ecommerce',
      '/3d-viewer',
      '/3d-converter',
      '/models',
      '/compare',
      '/compare/360-vs-3d',
      '/compare/3d-modeler-vs-ai',
      '/compare/meshy',
      '/compare/photogrammetry-software',
      '/compare/polycam',
      '/compare/tripo',
      '/privacy',
      '/terms',
      '/cookies',
    ]);
    expect(paths('es')).toEqual([
      '/es/autores/jorge-rodriguez',
      '/es',
      '/es/precios',
      '/es/mcp',
      '/es/api-imagen-a-3d',
      '/es/imagen-a-3d',
      '/es/ecommerce',
      '/es/visor-3d',
      '/es/convertidor-3d',
      '/es/modelos',
      '/es/comparativas',
      '/es/comparativas/360-vs-3d',
      '/es/comparativas/meshy',
      '/es/comparativas/modelador-3d-o-ia',
      '/es/comparativas/polycam',
      '/es/comparativas/software-de-fotogrametria',
      '/es/comparativas/tripo',
      '/es/privacidad',
      '/es/terminos',
      '/es/cookies',
    ]);
    // Homes, comparisons and legal pages are open. Guides dated after 1 Nov are not listed yet.
    const compareSlugs = {
      de: [
        'vergleich-360-vs-3d',
        'vergleich-3d-modellierer-oder-ki',
        'vergleich-meshy',
        'vergleich-photogrammetrie-software',
        'vergleich-tripo',
      ],
      fr: ['360-ou-3d', 'logiciel-de-photogrammetrie', 'meshy', 'modeleur-3d-ou-ia', 'tripo'],
      it: ['360-o-3d', 'meshy', 'modellatore-3d-o-ai', 'software-di-fotogrammetria', 'tripo'],
      pt: ['360-vs-3d', 'meshy', 'modelador-3d-ou-ia', 'software-de-fotogrametria', 'tripo'],
    } as const;
    for (const locale of ['de', 'fr', 'it', 'pt'] as const) {
      const hub = ROUTES.compare.paths[locale];
      expect(paths(locale), locale).toEqual([
        ROUTES.author.paths[locale],
        `/${locale}`,
        ROUTES.pricing.paths[locale],
        hub,
        ...compareSlugs[locale].map((slug) => `${hub}/${slug}`),
        ROUTES.privacy.paths[locale],
        ROUTES.terms.paths[locale],
        ROUTES.cookies.paths[locale],
      ]);
    }
  });

  it('adds a guide on the day it is published, and only in languages that have it', () => {
    const paths = (locale: (typeof LOCALES)[number]) =>
      localeEntries(locale, FIRST_GUIDE_OUT).map((entry) => entry.path);
    expect(paths('en')).toContain('/learn/how-to-make-a-3d-model-from-photos');
    expect(paths('de')).toContain('/de/ratgeber/3d-modell-aus-fotos-erstellen');
    expect(paths('pt')).toContain('/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias');
    expect(paths('fr')).not.toContain('/fr/guides/photographie-produit-e-commerce');
  });

  it('gives each home the full hreflang block of the six homes', () => {
    const xml = localeSitemapXml('de', NOW);
    expect(xml).toContain(`<loc>${SITE_URL}/de</loc>`);
    for (const [tag, path] of [
      ['en', ''],
      ['es', '/es'],
      ['es-ES', '/es'],
      ['de', '/de'],
      ['fr', '/fr'],
      ['it', '/it'],
      ['pt-PT', '/pt'],
      ['x-default', ''],
    ]) {
      expect(xml, tag).toContain(`hreflang="${tag}" href="${SITE_URL}${path}"`);
    }
  });

  it('leaves the guides hub out while it is thin', () => {
    for (const locale of LOCALES) {
      expect(
        localeEntries(locale, FIRST_GUIDE_OUT).map((entry) => entry.path),
        locale,
      ).not.toContain('/learn');
    }
  });

  it('lists the English guides hub once it has enough guides', () => {
    expect(localeEntries('en', ALL_WEEK_1_GUIDES_OUT).map((entry) => entry.path)).toContain(
      '/learn',
    );
  });

  it('dates every page, so the daily IndexNow job can announce its changes', () => {
    const undated = LOCALES.flatMap((locale) => localeEntries(locale, NOW))
      .filter((entry) => !entry.lastModified)
      .map((entry) => entry.path);
    expect(undated).toEqual([]);
  });

  it('prints the date the registry states, per language when a translation changed alone', () => {
    const lastmod = (locale: (typeof LOCALES)[number], path: string) =>
      localeSitemapXml(locale, NOW)
        .split(`<loc>${SITE_URL}${path}</loc>`)[1]
        ?.split('</url>')[0]
        ?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    expect(lastmod('es', '/es/precios')).toBe(updatedOn('pricing', 'es'));
    expect(lastmod('fr', ROUTES.author.paths.fr)).toBe(ROUTES.author.updated.fr);
    expect(lastmod('en', ROUTES.author.paths.en)).toBe(ROUTES.author.updated.en);
    expect(ROUTES.author.updated.fr).not.toBe(ROUTES.author.updated.en);
  });

  it('states real days: written as YYYY-MM-DD and never ahead of today', () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const key of ROUTE_KEYS) {
      const { updated } = ROUTES[key] as RouteEntry;
      const dates = typeof updated === 'string' ? [updated] : Object.values(updated ?? {});
      for (const date of dates) {
        expect(new Date(date).toISOString().slice(0, 10), key).toBe(date);
        expect(date <= today, `${key} ${date}`).toBe(true);
      }
    }
  });

  it('never lists a noindex path', () => {
    const xml = LOCALES.map((locale) => localeSitemapXml(locale, NOW)).join('');
    for (const prefix of NOINDEX_PREFIXES) {
      expect(xml, prefix).not.toContain(`${SITE_URL}${prefix}`);
    }
  });

  it('writes absolute canonical-host URLs with an x-default alternate', () => {
    const xml = localeSitemapXml('es', NOW);
    expect(xml).toContain(`<loc>${SITE_URL}/es</loc>`);
    expect(xml).toContain(`hreflang="x-default" href="${SITE_URL}"`);
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml).not.toMatch(/vercel\.app|localhost/);
  });

  it('gives the comparisons hub a hreflang link for every published language', () => {
    const xml = localeSitemapXml('en', NOW);
    const start = xml.indexOf('/compare</loc>');
    const compare = xml.slice(start, xml.indexOf('</url>', start));
    expect(compare).toContain(`hreflang="es" href="${SITE_URL}/es/comparativas"`);
    expect(compare).toContain(`hreflang="de" href="${SITE_URL}/de/vergleich"`);
    expect(compare).toContain(`hreflang="fr" href="${SITE_URL}/fr/comparatifs"`);
    expect(compare).toContain(`hreflang="it" href="${SITE_URL}/it/confronti"`);
    expect(compare).toContain(`hreflang="pt-PT" href="${SITE_URL}/pt/comparacoes"`);
    expect(compare).toContain(`hreflang="x-default" href="${SITE_URL}/compare"`);
  });

  it('publishes the API landing separately from MCP with localized alternates', () => {
    for (const locale of ['en', 'es'] as const) {
      const entry = localeEntries(locale, BEFORE_GUIDES).find(
        (item) => item.path === (locale === 'en' ? '/image-to-3d-api' : '/es/api-imagen-a-3d'),
      );
      expect(entry?.alternates).toEqual({ en: '/image-to-3d-api', es: '/es/api-imagen-a-3d' });
    }
  });

  it('publishes the image-to-3D page in English and Spanish only', () => {
    for (const locale of LOCALES) {
      const entry = localeEntries(locale, BEFORE_GUIDES).find(
        (item) => item.path === ROUTES.imageTo3d.paths[locale],
      );
      if (locale === 'en' || locale === 'es')
        expect(entry?.alternates).toEqual({ en: '/image-to-3d', es: '/es/imagen-a-3d' });
      else expect(entry, locale).toBeUndefined();
    }
  });

  it('publishes the e-commerce page with reciprocal English and Spanish alternates', () => {
    for (const [locale, path] of [
      ['en', '/ecommerce'],
      ['es', '/es/ecommerce'],
    ] as const) {
      const entry = localeEntries(locale, BEFORE_GUIDES).find((item) => item.path === path);
      expect(entry?.alternates).toEqual({ en: '/ecommerce', es: '/es/ecommerce' });
    }
  });

  it('publishes MCP with reciprocal English and Spanish alternates', () => {
    for (const [locale, path] of [
      ['en', '/mcp'],
      ['es', '/es/mcp'],
    ] as const) {
      const entry = localeEntries(locale, BEFORE_GUIDES).find((item) => item.path === path);
      expect(entry?.alternates).toEqual({ en: '/mcp', es: '/es/mcp' });
    }
  });

  it('gives the pricing page its English and Spanish alternates', () => {
    const xml = localeSitemapXml('en', NOW);
    const start = xml.indexOf('/pricing</loc>');
    const pricing = xml.slice(start, xml.indexOf('</url>', start));
    expect(pricing).toContain(`hreflang="es" href="${SITE_URL}/es/precios"`);
    expect(pricing).toContain(`hreflang="x-default" href="${SITE_URL}/pricing"`);
  });

  // /evals is noindex while it has no run to show, so the sitemap must not offer it. It joins the
  // sitemap on the day the first run is published (see lib/evals.test.ts for the empty file).
  it('leaves the evals page out while no run is published', () => {
    for (const locale of ['en', 'es'] as const) {
      const paths = localeEntries(locale, BEFORE_GUIDES).map((entry) => entry.path);
      expect(paths, locale).not.toContain(ROUTES.evals.paths[locale]);
    }
  });
});

describe('the sitemap index', () => {
  it('points only at the sitemaps that exist', () => {
    const xml = sitemapIndexXml(NOW);
    expect(xml).toContain(`<loc>${SITE_URL}/sitemap-en.xml</loc>`);
    expect(xml).toContain(`<loc>${SITE_URL}/sitemap-es.xml</loc>`);
    for (const locale of ['de', 'fr', 'it', 'pt']) {
      expect(xml).toContain(`<loc>${SITE_URL}/sitemap-${locale}.xml</loc>`);
    }
  });
});
