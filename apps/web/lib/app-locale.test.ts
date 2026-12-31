import { NextRequest } from 'next/server';
import { expect, it, vi } from 'vitest';
import { proxy } from '@/proxy';

vi.mock('@/lib/admin-analytics/session', () => ({
  adminSession: async () => ({ user: { email: 'admin@example.test', emailVerified: true } }),
}));
vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');

import { authProjectPath, localizedAuthPath } from './app-locale';

const request = (path: string, cookie = '') =>
  new NextRequest(`https://easyrender.ai${path}`, {
    headers: { accept: 'text/html', 'sec-fetch-dest': 'document', cookie },
  });

it('remembers the language of a direct visit to a localized landing for the creation journey', async () => {
  // A marketing page is cached at the edge, so the proxy sets nothing on it: the page's own
  // /api/viewer call writes the cookie (see lib/viewer-route.test.ts). The app side still does.
  const landing = await proxy(request('/es/precios'));
  expect(landing.cookies.get('er_app_locale')).toBeUndefined();
  const app = await proxy(request('/dashboard?locale=es'));
  const preference = app.cookies.get('er_app_locale')?.value;
  expect(preference).toBe('es');
  for (const path of [
    '/dashboard',
    '/r/example',
    '/credits?next=%2Fr%2Fexample',
    '/views',
    '/try',
  ]) {
    const response = await proxy(request(path, `er_app_locale=${preference}`));
    expect(response.headers.get('x-middleware-request-x-easyrender-locale')).toBe('es');
  }
});

it('keeps indexed pages in the language of their URL and honors an explicit app choice', async () => {
  const preferred = 'er_app_locale=es';
  for (const [path, locale] of [
    ['/pricing?locale=de', 'en'],
    ['/fr/tarifs?locale=de', 'fr'],
    ['/credits?locale=de', 'de'],
    ['/forgot-password?locale=pt', 'pt'],
    ['/try?locale=it', 'it'],
    ['/r/example?locale=xx', 'es'],
  ]) {
    const response = await proxy(request(path, preferred));
    expect(response.headers.get('x-middleware-request-x-easyrender-locale')).toBe(locale);
  }
});

it('opens the admin in the language of its picker, then the saved preference, and remembers it', async () => {
  const header = 'x-middleware-request-x-easyrender-locale';
  const picked = await proxy(request('/admin/analytics?locale=de', 'er_app_locale=es'));
  expect(picked.headers.get(header)).toBe('de');
  expect(picked.cookies.get('er_app_locale')?.value).toBe('de');
  const saved = await proxy(request('/admin/customers', 'er_app_locale=fr'));
  expect(saved.headers.get(header)).toBe('fr');
  const fresh = await proxy(request('/admin'));
  expect(fresh.headers.get(header)).toBe('en');
  const unknown = await proxy(request('/admin/gift-credits?locale=xx', 'er_app_locale=it'));
  expect(unknown.headers.get(header)).toBe('it');
});

it('only uses supported auth paths for the selected language', () => {
  expect(localizedAuthPath('pt', '/sign-up')).toBe('/pt/sign-up');
  expect(localizedAuthPath('en', '/sign-in')).toBe('/sign-in');
  expect(localizedAuthPath('invalid', '/sign-in')).toBe('/sign-in');
});

it('resumes only a canonical invitation and rejects action or external variants', () => {
  const path = '/invite/61e709c0-00d9-4a88-8773-c2f33e2744f3';
  expect(authProjectPath(path)).toBe(path);
  for (const invalid of [
    `${path}/more`,
    `${path}?x=1`,
    '/invite/anything',
    `//other.test${path}`,
  ]) {
    expect(authProjectPath(invalid)).toBeNull();
  }
});

it('opens the app in the language of the marketing page the visitor clicked from', async () => {
  // The page is cached and cannot set the cookie, and /api/viewer may not have answered yet.
  const from = (referer: string, path = '/credits') =>
    proxy(
      new NextRequest(`https://easyrender.ai${path}`, {
        headers: { accept: 'text/html', 'sec-fetch-dest': 'document', referer },
      }),
    );
  const spanish = await from('https://easyrender.ai/es/precios');
  expect(spanish.headers.get('x-middleware-request-x-easyrender-locale')).toBe('es');
  expect(spanish.cookies.get('er_app_locale')?.value).toBe('es');
  // English pages have no prefix to read, and another site's address is never believed.
  const english = await from('https://easyrender.ai/pricing');
  expect(english.headers.get('x-middleware-request-x-easyrender-locale')).toBe('en');
  const foreign = await from('https://example.com/es/precios');
  expect(foreign.headers.get('x-middleware-request-x-easyrender-locale')).toBe('en');
});

it('opens the free preview in the language of the browser on a first direct visit', async () => {
  const open = async (headers: Record<string, string>, path = '/try') => {
    const response = await proxy(
      new NextRequest(`https://easyrender.ai${path}`, {
        headers: { accept: 'text/html', 'sec-fetch-dest': 'document', ...headers },
      }),
    );
    return response.headers.get('x-middleware-request-x-easyrender-locale');
  };
  for (const [language, locale] of [
    ['es-MX,es;q=0.9,en;q=0.8', 'es'],
    ['en;q=0.5, fr-CA', 'fr'],
    ['ja,de;q=0.7,en;q=0.3', 'de'],
    ['en-GB,es;q=0.9', 'en'],
    ['it;q=0,en', 'en'],
    // Portuguese is Portugal's only: Brazil reads English, as on the home.
    ['pt-BR,pt;q=0.9,en;q=0.8', 'en'],
    ['pt-PT,pt;q=0.9', 'pt'],
    ['ja', 'en'],
    ['*', 'en'],
    [';;,q=', 'en'],
  ])
    expect(await open({ 'accept-language': language }), language).toBe(locale);
  expect(
    await open({ 'accept-language': 'es', referer: 'https://chatgpt.com/' }),
    'from another site',
  ).toBe('es');

  // Whatever the visitor chose or was reading wins over the browser.
  const spanish = { 'accept-language': 'es' };
  expect(await open({ ...spanish, cookie: 'er_app_locale=en' })).toBe('en');
  expect(await open({ ...spanish, referer: 'https://easyrender.ai/pricing' })).toBe('en');
  expect(await open({ ...spanish, referer: 'https://easyrender.ai/fr' })).toBe('fr');
  expect(await open(spanish, '/try?locale=de')).toBe('de');
  // Indexed pages keep the language of their URL.
  expect(await open(spanish, '/image-to-3d')).toBe('en');
});

it('remembers the language of the page a visitor uploaded from when the router opens the app', async () => {
  // A router fetch is not a document. The next refresh comes from /r/... itself, so the cookie is
  // the only thing left that says which language the visitor was reading.
  const open = (headers: Record<string, string>, path = '/r/abc') =>
    proxy(
      new NextRequest(`https://easyrender.ai${path}`, {
        headers: { accept: '*/*', 'sec-fetch-dest': 'empty', ...headers },
      }),
    );
  const from = 'https://easyrender.ai/es/imagen-a-3d';
  expect((await open({ referer: from })).cookies.get('er_app_locale')?.value).toBe('es');
  const changed = await open({ referer: from, cookie: 'er_app_locale=en' });
  expect(changed.cookies.get('er_app_locale')?.value).toBe('es');

  // Nothing to write: already saved, no language to read, or not a page of the app.
  const saved = await open({ referer: from, cookie: 'er_app_locale=es' });
  expect(saved.cookies.get('er_app_locale')).toBeUndefined();
  const inside = await open({ referer: 'https://easyrender.ai/r/abc' });
  expect(inside.cookies.get('er_app_locale')).toBeUndefined();
  const marketing = await open({ referer: from }, '/es/precios');
  expect(marketing.cookies.get('er_app_locale')).toBeUndefined();
});
