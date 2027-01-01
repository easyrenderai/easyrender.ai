import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isValidElement, type ReactElement } from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const sdk = vi.hoisted(() => ({ init: vi.fn(), capture: vi.fn() }));
vi.mock('posthog-js', () => {
  sdk.init.mockReturnValue(sdk);
  return { default: sdk };
});
vi.mock('next-intl', () => ({ useLocale: () => 'en' }));
vi.mock('@/lib/use-site-pathname', () => ({ useSitePathname: () => '/' }));

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'phc_localtest');
  vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 Chrome/130.0' });
  const location = new URL('https://easyrender.ai/r/render_1');
  vi.stubGlobal('location', location);
  vi.stubGlobal('window', { location });
  vi.stubGlobal('document', { cookie: '', referrer: '', querySelector: () => null });
});
afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

/** What reached PostHog, without the landing event the first consent sends. */
function sent() {
  return sdk.capture.mock.calls
    .filter(([event]) => event !== 'landing_view')
    .map(([event, properties]) => [event, properties] as [string, Record<string, unknown>]);
}

async function allowed() {
  const browser = await import('./browser');
  const funnel = await import('./funnel');
  await browser.setBrowserTools(true, false);
  return { browser, funnel };
}

it('reports the sign-up panel opened from a locked preview, with the button that opened it', async () => {
  const { funnel } = await allowed();
  funnel.captureGateDialog('render_1', 'save');
  funnel.captureGateDialog('render_1', 'build');
  expect(sent()).toEqual([
    ['gate_dialog_opened', expect.objectContaining({ render_id: 'render_1', trigger: 'save' })],
    ['gate_dialog_opened', expect.objectContaining({ render_id: 'render_1', trigger: 'build' })],
  ]);
});

it('reports a build blocked by the balance with the quote and the balance as numbers', async () => {
  const { funnel } = await allowed();
  funnel.captureBuildBlocked('render_1', 80, 10);
  const [[event, properties]] = sent();
  expect(event).toBe('build_blocked_insufficient_credits');
  expect(properties).toMatchObject({ render_id: 'render_1', owed: 80, balance: 10 });
  expect(typeof properties.owed).toBe('number');
  expect(typeof properties.balance).toBe('number');
});

it('reports a plugin download with the shop platform', async () => {
  const { funnel } = await allowed();
  funnel.capturePluginDownload('prestashop');
  expect(sent()).toEqual([
    ['plugin_downloaded', expect.objectContaining({ platform: 'prestashop' })],
  ]);
});

it('reports AR opened from each surface, and AR unavailable with the phone system only', async () => {
  const { funnel } = await allowed();
  funnel.captureArOpened('ar_page');
  funnel.captureArOpened('render_page');
  funnel.captureArUnavailable('android');
  expect(sent()).toEqual([
    ['ar_opened', expect.objectContaining({ source: 'ar_page' })],
    ['ar_opened', expect.objectContaining({ source: 'render_page' })],
    ['ar_unavailable', expect.objectContaining({ device: 'android' })],
  ]);
});

it('reports gate_viewed once per render, also when PostHog is allowed after the page drew it', async () => {
  const browser = await import('./browser');
  browser.observeGate('render_1');
  browser.observeGate('render_1');
  expect(sent()).toEqual([]);

  await browser.setBrowserTools(true, false);
  browser.observeGate('render_1');
  browser.observeGate('render_2');
  expect(sent()).toEqual([
    ['gate_viewed', expect.objectContaining({ render_id: 'render_1' })],
    ['gate_viewed', expect.objectContaining({ render_id: 'render_2' })],
  ]);
});

it('sends nothing without permission to measure', async () => {
  const browser = await import('./browser');
  const funnel = await import('./funnel');
  await browser.setBrowserTools(false, false);
  funnel.captureTryCta('header');
  funnel.captureGateDialog('render_1', 'save');
  funnel.captureBuildBlocked('render_1', 80, 10);
  funnel.captureArOpened('ar_page');
  browser.observeGate('render_1');
  expect(sdk.capture).not.toHaveBeenCalled();
});

it('a try link reports its placement when it is followed, and keeps its own click handler', async () => {
  await allowed();
  const { TryLink } = await import('@/components/try-link');
  const onClick = vi.fn();
  const link = TryLink({ href: '/try', placement: 'header_mobile', onClick }) as ReactElement<{
    href: string;
    onClick: (event: unknown) => void;
  }>;
  expect(isValidElement(link)).toBe(true);
  expect(link.props.href).toBe('/try');
  link.props.onClick({});
  expect(sent()).toEqual([
    ['try_cta_clicked', expect.objectContaining({ placement: 'header_mobile' })],
  ]);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('leaves no link in the site that stops at the home before the try page', () => {
  const files = ['app', 'components', 'content', 'lib'].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(tsx?|md)$/.test(file) && !file.includes('.test.'))
      .map((file) => join(folder, file)),
  );
  expect(files.length).toBeGreaterThan(100);
  expect(files.filter((file) => readFileSync(file, 'utf8').includes('#try'))).toEqual([]);
});

it('recognises the try page and the home upload anchor as the try flow', async () => {
  const { isTryHref } = await import('./funnel');
  expect(['/try', '/try?x=1', '/#try', '/es#try', '#try'].map(isTryHref)).toEqual([
    true,
    true,
    true,
    true,
    true,
  ]);
  expect(['/pricing', '/r/abc', '/tryout', '/#pricing'].map(isTryHref)).toEqual([
    false,
    false,
    false,
    false,
  ]);
});
