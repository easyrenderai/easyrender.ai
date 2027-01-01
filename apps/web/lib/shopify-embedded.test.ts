import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NextRequest } from 'next/server';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { proxy } from '@/proxy';
import { isMeasuredPath } from './analytics/measured-path';

const page = vi.hoisted(() => ({ path: '/shopify' }));
vi.mock('next/navigation', () => ({ usePathname: () => page.path }));

const SHOP = 'my-store.myshopify.com';
const open = (path: string, headers: Record<string, string> = {}) =>
  proxy(
    new NextRequest(`https://easyrender.ai${path}`, {
      headers: { accept: 'text/html', 'sec-fetch-dest': 'iframe', ...headers },
    }),
  );
const policy = async (path: string) =>
  (await open(path)).headers.get('content-security-policy') ?? '';

describe('who may frame the Shopify app', () => {
  it('lets only the admin of the shop that opened it', async () => {
    expect(await policy(`/shopify?shop=${SHOP}&host=abc&embedded=1`)).toBe(
      `frame-ancestors https://${SHOP} https://admin.shopify.com`,
    );
  });

  it.each([
    '/shopify',
    '/shopify?shop=evil.example.com',
    '/shopify?shop=*.myshopify.com',
    `/shopify?shop=${encodeURIComponent(`${SHOP} https://evil.example.com`)}`,
    // The connect page moves a store's credits with one click.
    `/shopify/connect?shop=${SHOP}&state=x`,
  ])('lets nobody frame %s', async (path) => {
    expect(await policy(path)).toBe("frame-ancestors 'none'");
  });

  it('has no second policy in next.config.ts that would loosen it', () => {
    expect(readFileSync(join(__dirname, '../next.config.ts'), 'utf8')).not.toContain(
      'myshopify.com',
    );
  });
});

describe('what the Shopify app collects', () => {
  it('is not measured, while the connect page in its own tab is', () => {
    expect(isMeasuredPath('/shopify')).toBe(false);
    expect(isMeasuredPath('/shopify/')).toBe(false);
    expect(isMeasuredPath('/shopify/connect')).toBe(true);
  });

  it('gets no visitor id', async () => {
    const cookies = (await open(`/shopify?shop=${SHOP}`)).headers.get('set-cookie') ?? '';
    expect(cookies).not.toContain('er_anon');
    expect(
      (await open('/try', { 'sec-fetch-dest': 'document' })).headers.get('set-cookie'),
    ).toContain('er_anon');
  });

  it('loads App Bridge from Shopify, as a blocking script, on this page only', async () => {
    const { ShopifyBridge } = await import('@/components/shopify-bridge');
    const html = () => renderToStaticMarkup(createElement(ShopifyBridge, { apiKey: 'client123' }));
    expect(html()).toBe(
      '<meta name="shopify-api-key" content="client123"/><script src="https://cdn.shopify.com/shopifycloud/app-bridge.js"></script>',
    );
    page.path = '/pricing';
    expect(html()).toBe('');
    page.path = '/shopify';
  });
});

it.each([
  ['es', 'es'],
  ['de-DE', 'de'],
  ['pt-BR', 'pt'],
  ['ja', 'en'],
])('opens in the language of the Shopify admin (%s)', async (locale, expected) => {
  const response = await open(`/shopify?shop=${SHOP}&locale=${locale}`);
  expect(response.headers.get('x-middleware-request-x-easyrender-locale')).toBe(expected);
});
