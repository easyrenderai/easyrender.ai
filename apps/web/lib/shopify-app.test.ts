import { NextIntlClientProvider } from 'next-intl';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LOCALES, type Locale } from '@/i18n/config';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };

const query = vi.hoisted(() => ({
  current: {} as { data?: unknown; error?: Error | null; isFetching?: boolean },
}));
vi.mock('@tanstack/react-query', () => ({
  useQuery: () => ({ data: undefined, error: null, isFetching: false, ...query.current }),
}));

import { ShopifyApp } from '@/components/shopify-app';

const row = (id: string, status: string) => ({
  id,
  title: `Chair ${id}`,
  imageUrl: null,
  status,
  stage: null,
  error: null,
  modelUrl: status === 'ready' ? `https://easyrender.ai/ar/render-${id}` : null,
  isSelectable: status === 'missing',
});

// Made-up prices: the page may only show what the API sends.
const overview = (input: {
  balance?: number;
  rows?: ReturnType<typeof row>[];
  queued?: number;
}) => ({
  account: 'shop',
  linkUrl: null,
  eligible: 2,
  noPhoto: 0,
  quote: { creditsPerModel: 70, totalCredits: 140, missingCredits: 140 },
  summary: {
    queued: input.queued ?? 0,
    drafting: 0,
    building: 0,
    ready: 0,
    needs_credits: 0,
    needs_info: 0,
    failed: 0,
    total: 0,
  },
  balance: input.balance ?? 0,
  packs: [
    { credits: 90, priceCents: 1100 },
    { credits: 333, priceCents: 3700 },
    { credits: 999, priceCents: 9100 },
  ],
  hasPendingPurchase: false,
  themeEditorUrl: 'https://s.myshopify.com/admin/themes/current/editor?template=product',
  products: input.rows ?? [row('1', 'missing'), row('2', 'missing')],
});

function render(state: typeof query.current, ticked: string[] = [], locale: Locale = 'en') {
  query.current = state;
  vi.stubGlobal('window', { sessionStorage: { getItem: () => JSON.stringify(ticked) } });
  return renderToStaticMarkup(
    createElement(NextIntlClientProvider, {
      locale,
      messages: { ShopifyApp: MESSAGES[locale].ShopifyApp },
      timeZone: 'UTC',
      // biome-ignore lint/correctness/noChildrenProp: next-intl requires children in the typed provider props
      children: createElement(ShopifyApp),
    }),
  );
}

// Every button and link drawn as one, with what it says and whether it stands out or can be used.
const controls = (html: string) =>
  [...html.matchAll(/<(button|a)\b([^>]*data-slot="button"[^>]*)>(.*?)<\/\1>/g)].map((match) => ({
    text: match[3].split(/<[^>]+>/).join(''),
    isPrimary: /class="[^"]*\bbg-primary\b/.test(match[2]),
    isDisabled: /\bdisabled=""/.test(match[2]),
    href: match[2].match(/href="([^"]*)"/)?.[1],
    label: match[2].match(/aria-label="([^"]*)"/)?.[1],
  }));
const primary = (html: string) =>
  controls(html)
    .filter((control) => control.isPrimary)
    .map((control) => control.text);

afterEach(() => vi.unstubAllGlobals());

describe('the Shopify app', () => {
  it('with no credits shows the price, what is missing and the one pack that covers it', () => {
    const html = render({ data: overview({}) }, ['1', '2']);
    expect(controls(html)).toContainEqual(
      expect.objectContaining({
        text: 'Generate 3D for 2 products (140 credits)',
        isDisabled: true,
      }),
    );
    expect(html).toContain('Balance: 0 credits · 140 more credits needed');
    expect(primary(html)).toEqual(['333 credits · $37.00']);
  });

  it('with enough credits the step is to generate', () => {
    const html = render({ data: overview({ balance: 70 }) }, ['1']);
    expect(primary(html)).toEqual(['Generate 3D for 1 product (70 credits)']);
    expect(controls(html).find((control) => control.isPrimary)?.isDisabled).toBe(false);
  });

  it('names the pack for products that were sent without credits', () => {
    const html = render({ data: overview({ queued: 1, rows: [row('1', 'queued')] }) });
    expect(primary(html)).toEqual(['90 credits · $11.00']);
  });

  it('links each finished model, and the theme editor as the next step', () => {
    const html = render({
      data: overview({ rows: [row('1', 'ready'), { ...row('2', 'ready'), modelUrl: null }] }),
    });
    expect(controls(html).filter((control) => control.label)).toEqual([
      expect.objectContaining({
        label: 'Open the 3D model of Chair 1',
        href: 'https://easyrender.ai/ar/render-1',
      }),
    ]);
    expect(primary(html)).toEqual(['Open theme editor']);
    expect(html).toContain('href="https://s.myshopify.com/admin/themes/current/editor');
    // Nothing left to make, so nothing to press.
    expect(html).not.toContain('Select products to generate');
  });

  it('offers the theme editor only once there is a model to show', () => {
    expect(render({ data: overview({}) })).not.toContain('Open theme editor');
  });

  it('says what failed and offers another try, instead of loading for ever', () => {
    const html = render({ error: new Error('Shopify error: 503') });
    expect(html).toContain('Something went wrong: Shopify error: 503');
    expect(html).not.toContain('animate-spin');
    expect(controls(html).map((control) => control.text)).toEqual(['Try again']);
    expect(render({ isFetching: true })).toContain('animate-spin');
  });

  it.each(LOCALES)(
    '%s names the theme block as Shopify shows it and sends nobody to pay elsewhere',
    (locale) => {
      const copy = JSON.stringify(MESSAGES[locale].ShopifyApp);
      // The block has one name in every language: the one in its Liquid file.
      expect(copy).toContain('View in your room');
      expect(copy).not.toMatch(/easyrender\.ai|https?:/);
      const html = render(
        { data: overview({ balance: 9999, rows: [row('1', 'missing'), row('2', 'ready')] }) },
        ['1'],
        locale,
      );
      expect(html).not.toMatch(/ShopifyApp\.|\{count/);
    },
  );

  it('German speaks informally, like every other language', () => {
    expect(JSON.stringify([de.ShopifyApp, de.ShopifyConnect])).not.toMatch(
      /\b(Ihr|Ihre|Ihren|Ihrem|Ihres|Ihnen)\b|\b(Sehen|Wählen|Öffnen|Fügen|Gehen|Speichern) Sie\b/,
    );
  });
});
