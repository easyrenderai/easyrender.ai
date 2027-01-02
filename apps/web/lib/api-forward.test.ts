import { NextRequest } from 'next/server';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock('@vercel/global-config', () => ({ get: mocks.get }));

import { BOT_VERDICT_HEADER, forwardChecked } from '@/lib/api-forward';
import { config, proxy } from '@/proxy';

const SERVER = 'https://server.example';
const request = (path: string, init: { method?: string; headers?: Record<string, string> } = {}) =>
  new NextRequest(`https://easyrender.ai${path}`, init);
const rewrite = (response: Response) => response.headers.get('x-middleware-rewrite');
/** A header as our server receives it, or null when it is taken off. */
const sent = (response: Response, name: string) =>
  response.headers.get(`x-middleware-request-${name}`);

beforeEach(() => {
  vi.stubEnv('API_ORIGIN', SERVER);
  vi.stubEnv('API_ORIGIN_SECRET', 'secret');
  vi.stubEnv('GLOBAL_CONFIG', 'https://config.example/ecfg_1?token=t');
  mocks.get.mockReset().mockResolvedValue(true);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it('hands the API to our server and keeps the pages', async () => {
  for (const [path, method] of [
    ['/api/renders?limit=5', 'GET'],
    ['/api/auth/callback/google?code=1&state=2', 'GET'],
    ['/api/mcp', 'POST'],
    ['/api/oauth/token', 'POST'],
    ['/api/webhooks/stripe', 'POST'],
    ['/api/cron/renders', 'GET'],
  ] as const)
    expect(rewrite(await proxy(request(path, { method }))), path).toBe(`${SERVER}${path}`);
  for (const path of ['/library', '/r/abc', '/embed/abc'])
    expect(rewrite(await proxy(request(path))), path).toBeNull();
});

it('runs in front of every path it forwards', () => {
  const matcher = new RegExp(`^${config.matcher[0]}$`);
  for (const path of ['/api/mcp', '/api/oauth/token', '/api/webhooks/stripe', '/api/local-models'])
    expect(matcher.test(path), path).toBe(true);
  // 40 MB in local development, and the proxy would cut it.
  expect(matcher.test('/api/local-models/abc/file')).toBe(false);
});

it('answers on Vercel what clears or watches the pages there', async () => {
  for (const path of [
    '/api/cron/publish',
    '/api/cron/analytics',
    '/api/admin/analytics/ad-spend',
    '/api/admin/shopify/refunds',
    '/api/openapi.json',
  ])
    expect(rewrite(await proxy(request(path))), path).toBeNull();
});

it('answers on Vercel when the switch is off, missing or unreadable', async () => {
  mocks.get.mockResolvedValue(false);
  expect(rewrite(await proxy(request('/api/renders')))).toBeNull();
  mocks.get.mockRejectedValue(new Error('down'));
  expect(rewrite(await proxy(request('/api/renders')))).toBeNull();
  mocks.get.mockResolvedValue(true);
  vi.stubEnv('GLOBAL_CONFIG', '');
  expect(rewrite(await proxy(request('/api/renders')))).toBeNull();
});

it('never forwards from our own server, which would call itself', async () => {
  vi.stubEnv('DEPLOY_ENV', 'preview');
  expect(rewrite(await proxy(request('/api/renders')))).toBeNull();
});

it('writes the address, country and verdict over whatever a visitor sent', async () => {
  const forged = {
    'x-easyrender-client-ip': '198.51.100.1',
    'cloudfront-viewer-country': 'US',
    [BOT_VERDICT_HEADER]: 'passed',
    'x-origin-secret': 'guess',
  };
  const response = await proxy(
    request('/api/renders', {
      headers: { ...forged, 'x-forwarded-for': '203.0.113.7', 'x-vercel-ip-country': 'FR' },
    }),
  );
  expect(sent(response, 'x-easyrender-client-ip')).toBe('203.0.113.7');
  expect(sent(response, 'cloudfront-viewer-country')).toBe('FR');
  expect(sent(response, BOT_VERDICT_HEADER)).toBe('unchecked');
  expect(sent(response, 'x-origin-secret')).toBe('secret');

  const unknown = await proxy(request('/api/renders', { headers: forged }));
  expect(sent(unknown, 'x-easyrender-client-ip')).toBeNull();
  expect(sent(unknown, 'cloudfront-viewer-country')).toBeNull();
});

it('sends a call with a bot check to its route first, and one with a key straight on', async () => {
  for (const path of ['/api/renders', '/api/auth/sign-up/email', '/api/auth/sign-in/email'])
    expect(rewrite(await proxy(request(path, { method: 'POST' }))), path).toBeNull();
  const withKey = { method: 'POST', headers: { authorization: 'Bearer er_1' } };
  expect(rewrite(await proxy(request('/api/renders', withKey)))).toBe(`${SERVER}/api/renders`);
});

it('hands a checked call over with the verdict, its body and every cookie of the answer', async () => {
  const fetcher = vi.fn(async (_url: URL, _init: RequestInit) => {
    const headers = new Headers({ 'content-encoding': 'gzip' });
    headers.append('set-cookie', 'a=1; Path=/');
    headers.append('set-cookie', 'b=2; Path=/');
    return new Response('{"ok":true}', { status: 201, headers });
  });
  vi.stubGlobal('fetch', fetcher);
  const call = () =>
    new Request('https://easyrender.ai/api/renders', { method: 'POST', body: 'photo' });
  const answer = await forwardChecked(call(), async () => true);
  expect(answer?.status).toBe(201);
  expect(answer?.headers.getSetCookie()).toEqual(['a=1; Path=/', 'b=2; Path=/']);
  expect(answer?.headers.get('content-encoding')).toBeNull();
  const [url, init] = fetcher.mock.calls[0];
  expect(String(url)).toBe(`${SERVER}/api/renders`);
  expect(new Headers(init.headers).get(BOT_VERDICT_HEADER)).toBe('blocked');
  expect(new TextDecoder().decode(init.body as ArrayBuffer)).toBe('photo');

  await forwardChecked(call(), async () => false);
  expect(new Headers(fetcher.mock.calls[1][1].headers).get(BOT_VERDICT_HEADER)).toBe('passed');

  fetcher.mockRejectedValueOnce(new Error('refused'));
  expect((await forwardChecked(call(), async () => false))?.status).toBe(503);
  mocks.get.mockResolvedValue(false);
  expect(await forwardChecked(call(), async () => false)).toBeNull();
});
