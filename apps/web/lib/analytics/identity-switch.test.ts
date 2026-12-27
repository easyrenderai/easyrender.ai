import type { CaptureResult } from 'posthog-js';
import { afterEach, expect, it, vi } from 'vitest';

// The browser runs one SDK instance without an id and another once an id is allowed. Both report
// the landing and the page, so the second copy says so and a count of visitors can skip it.
type Send = (event: CaptureResult) => CaptureResult | null;
const sdk = vi.hoisted(() => ({ init: vi.fn() }));
vi.mock('posthog-js', () => ({ default: sdk }));

async function browser() {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'fixture-public-key');
  vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 Chrome/130.0' });
  const location = new URL('https://easyrender.ai/try');
  vi.stubGlobal('window', { location });
  vi.stubGlobal('document', {
    cookie: '',
    referrer: '',
    documentElement: { lang: 'en', dataset: {} },
  });
  const landings: unknown[] = [];
  const send: Record<string, Send> = {};
  sdk.init.mockImplementation((_key, config: { before_send: Send }, name: string) => {
    send[name] = config.before_send;
    return {
      capture: (event: string, properties: Record<string, unknown>) => {
        if (event === 'landing_view') landings.push(properties.is_repeat ?? false);
      },
      reset: vi.fn(),
    };
  });
  const pageview = (name: string) =>
    send[name]({ uuid: 'fixture', event: '$pageview', properties: {} })?.properties.is_repeat;
  return { api: await import('./browser'), landings, location, pageview };
}
afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it('marks the landing and the page reported again after an id is allowed', async () => {
  const page = await browser();
  await page.api.setBrowserTools(true, false, false, false, null);
  expect(page.pageview('er_cookieless')).toBeUndefined();
  await page.api.setBrowserTools(true, false, false, false, true);
  expect(page.landings).toEqual([false, true]);
  expect(page.pageview('er_consented')).toBe(true);
  // Opening the page again, or another one, is a real view.
  expect(page.pageview('er_consented')).toBeUndefined();
  page.location.href = 'https://easyrender.ai/credits';
  expect(page.pageview('er_consented')).toBeUndefined();
});

it('marks nothing when the id was allowed from the start', async () => {
  const page = await browser();
  await page.api.setBrowserTools(true, false, false, false, true);
  expect(page.landings).toEqual([false]);
  expect(page.pageview('er_consented')).toBeUndefined();
});
