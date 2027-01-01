import { MODEL_EXPORT_FORMATS } from '@easyrender/core';
import { IMAGE_TO_3D_PATHS } from '@easyrender/core/upload-pages';
import { type ChargeCurrency, displayPricing, RENDER_CREDITS } from '@easyrender/harness/pricing';
import { createTranslator } from 'next-intl';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { LOCALES, type Locale } from '@/i18n/config';
import { formatCount, formatMoney } from '@/lib/price-format';
import { ROUTES } from '@/lib/seo/routes';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };
const page = vi.hoisted((): { locale: Locale; currency: ChargeCurrency } => ({
  locale: 'en',
  currency: 'eur',
}));

vi.mock('server-only', () => ({}));
vi.mock('@/lib/pricing', () => ({
  currentPricing: async () => displayPricing('control', page.currency),
}));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: () => {} }),
  usePathname: () => '/image-to-3d',
}));
vi.mock('next/font/local', () => ({ default: () => ({ variable: '' }) }));
vi.mock('@/lib/analytics/browser', () => ({
  attribution: () => null,
  attributionHeaders: () => ({}),
  captureBrowser: () => false,
  observeRender: () => {},
}));
vi.mock('@/components/model-viewer', () => ({ ModelViewer: () => null }));
vi.mock('next-intl', async (load) => {
  const actual = await load<typeof import('next-intl')>();
  return {
    ...actual,
    useLocale: () => page.locale,
    useTranslations: (namespace?: never) =>
      actual.createTranslator({
        locale: page.locale,
        messages: MESSAGES[page.locale],
        namespace,
      }),
  };
});
vi.mock('next-intl/server', () => ({
  getLocale: async () => page.locale,
  getTranslations: async ({ locale, namespace }: { locale: Locale; namespace: never }) =>
    createTranslator({ locale, messages: MESSAGES[locale], namespace }),
}));

import { ImageTo3dView } from '@/components/image-to-3d/image-to-3d-view';
import { imageTo3dGraph, imageTo3dMetadata } from '@/lib/seo/pages';

async function render(locale: Locale) {
  page.locale = locale;
  return renderToStaticMarkup((await ImageTo3dView({ locale })) as ReactElement);
}
const plain = (html: string) =>
  html
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

describe('the image-to-3D page', () => {
  it.each(LOCALES)('%s puts the uploader before everything but the title', async (locale) => {
    const html = await render(locale);
    const uploader = html.indexOf('type="file"');
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(uploader).toBeGreaterThan(html.indexOf('</h1>'));
    expect(uploader).toBeLessThan(html.indexOf('<h2'));
    expect(plain(html)).toContain(MESSAGES[locale].PromptBar.startPreview);
    expect(html).toContain(`href="${ROUTES.imageTo3d.paths[locale]}#upload"`);
  });

  it('links to the price list, the furniture guide, the viewer and the converter', async () => {
    const html = await render('es');
    for (const href of [
      '/es/precios',
      '/es/guias/modelo-3d-mueble-desde-foto',
      '/es/visor-3d',
      '/es/convertidor-3d',
    ])
      expect(html).toContain(`href="${href}"`);
  });

  it('shows the price of the harness, in the currency of the page', async () => {
    const { creditPrice } = displayPricing('control', 'eur');
    const price = formatMoney('en', RENDER_CREDITS * creditPrice, 'eur');
    expect(await render('en')).toContain(price);
    const copy = JSON.stringify(Object.values(MESSAGES).map((messages) => messages.ImageTo3d));
    expect(copy).not.toMatch(/[$€]\s?\d|\d\s?[$€]|\d+ (credits|créditos|crédits|crediti)/i);
  });

  it.each(
    LOCALES.flatMap((locale) =>
      (['usd', 'eur'] as const).map((currency) => ({ locale, currency })),
    ),
  )('$locale states the facts in a table, in $currency', async ({ locale, currency }) => {
    page.currency = currency;
    const html = await render(locale).finally(() => {
      page.currency = 'eur';
    });
    const table = plain(html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? '');
    const { creditPrice, payg } = displayPricing('control', currency);
    expect(table.match(/<th[^>]*scope="row"/g)).toHaveLength(6);
    expect(table).toContain(formatMoney(locale, RENDER_CREDITS * creditPrice, currency));
    expect(table).toContain(formatMoney(locale, payg.min * creditPrice, currency));
    expect(table).toContain(formatCount(locale, RENDER_CREDITS));
    for (const format of ['glb', 'usdz', ...MODEL_EXPORT_FORMATS])
      expect(table).toContain(format.toUpperCase());
    expect(table).not.toMatch(/\{\w+\}/);
  });

  it('describes in FAQPage exactly the questions and answers on the page', async () => {
    const html = plain(await render('en'));
    const graph = await imageTo3dGraph('en');
    const faq = graph.find((node) => (node as { '@type': string })['@type'] === 'FAQPage') as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4);
    for (const { name, acceptedAnswer } of faq.mainEntity) {
      expect(html).toContain(name);
      expect(html).toContain(acceptedAnswer.text);
    }
  });

  it.each(LOCALES)('%s has a title and description that fit a search result', async (locale) => {
    const { title, description } = await imageTo3dMetadata(locale);
    expect(String(title).length).toBeLessThanOrEqual(60);
    expect(title).toContain('Easy Render');
    expect(String(description).length).toBeLessThanOrEqual(160);
  });

  it('never says the preview needs no account', () => {
    for (const locale of LOCALES)
      expect(JSON.stringify(MESSAGES[locale].ImageTo3d), locale).not.toMatch(
        /no account|without an account|no sign-?up|sin (cuenta|registro)|ohne (Konto|Anmeldung)|sans (compte|inscription)|senza (account|registrazione)|sem (conta|registo)/i,
      );
  });

  it('is counted by the drop-off report under the addresses it is served at', () => {
    expect([...IMAGE_TO_3D_PATHS].sort()).toEqual(Object.values(ROUTES.imageTo3d.paths).sort());
  });
});
