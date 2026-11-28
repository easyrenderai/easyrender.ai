import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const ENV = {
  PRICING_AB_ENABLED: '1',
  NEXT_PUBLIC_POSTHOG_KEY: 'phc_test',
  POSTHOG_PERSONAL_API_KEY: 'phx_test',
  POSTHOG_PROJECT_ID: '1',
};

describe('pricing flag reads', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
    for (const [key, value] of Object.entries(ENV)) vi.stubEnv(key, value);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('asks PostHog at most once every few minutes, also while the flag does not exist', async () => {
    const fetchMock = vi.fn(async () => Response.json({ results: [] }));
    vi.stubGlobal('fetch', fetchMock);
    const { pricingFlag } = await import('./pricing-flag');

    const start = Date.now();
    expect(await pricingFlag()).toBeNull();
    // A busy instance serves many new visitors in the next minutes.
    for (const seconds of [1, 30, 60, 120, 240]) {
      vi.setSystemTime(start + seconds * 1000);
      expect(await pricingFlag()).toBeNull();
    }
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('reads the flag again once the cache expires, so switching the experiment still applies', async () => {
    const flag = { key: 'pricing-test-2026-11', active: true, deleted: false, filters: {} };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ results: [] }))
      .mockResolvedValueOnce(Response.json({ results: [flag] }));
    vi.stubGlobal('fetch', fetchMock);
    const { pricingFlag, PRICING_FLAG_IDLE_CACHE_MS } = await import('./pricing-flag');

    expect(await pricingFlag()).toBeNull();
    vi.setSystemTime(Date.now() + PRICING_FLAG_IDLE_CACHE_MS + 1);
    expect((await pricingFlag())?.active).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('keeps a live flag for 30 seconds only, so switching it off applies quickly', async () => {
    const flag = { key: 'pricing-test-2026-11', active: true, deleted: false, filters: {} };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ results: [flag] }))
      .mockResolvedValueOnce(Response.json({ results: [{ ...flag, active: false }] }));
    vi.stubGlobal('fetch', fetchMock);
    const { pricingFlag, PRICING_FLAG_LIVE_CACHE_MS } = await import('./pricing-flag');

    const start = Date.now();
    expect((await pricingFlag())?.active).toBe(true);
    vi.setSystemTime(start + PRICING_FLAG_LIVE_CACHE_MS - 1);
    expect((await pricingFlag())?.active).toBe(true);
    vi.setSystemTime(start + PRICING_FLAG_LIVE_CACHE_MS + 1);
    expect((await pricingFlag())?.active).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
