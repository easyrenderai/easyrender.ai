import { PRICING_FLAG } from '@easyrender/harness/pricing';
import { afterEach, expect, it, vi } from 'vitest';
import {
  currencyForVisitor,
  isPricingContextKey,
  PRICING_CONTEXT_KEYS,
  parsePricingContextKey,
  pricingContextKey,
  visitorPricingContext,
} from './pricing-context';
import { assignedPricing } from './pricing-experiment';

afterEach(() => vi.unstubAllEnvs());

it('round-trips every key and refuses anything else', () => {
  for (const key of PRICING_CONTEXT_KEYS) {
    const context = parsePricingContextKey(key);
    expect(context).not.toBeNull();
    if (context) expect(pricingContextKey(context)).toBe(key);
  }
  for (const bad of ['', 'gbp.control', 'usd.TEST', 'usd', 'usd.control.x', '__proto__']) {
    expect(isPricingContextKey(bad), bad).toBe(false);
    expect(parsePricingContextKey(bad), bad).toBeNull();
  }
});

it('prices euro-area countries in EUR and everyone else in USD', () => {
  expect(currencyForVisitor('DE')).toBe('eur');
  expect(currencyForVisitor('fr')).toBe('eur');
  expect(currencyForVisitor('US')).toBe('usd');
  expect(currencyForVisitor(null)).toBe('usd');
  vi.stubEnv('EUR_CHECKOUT_DISABLED', '1');
  expect(currencyForVisitor('DE')).toBe('usd');
});

it('puts a visitor on control without the experiment, whatever the id', async () => {
  expect(await visitorPricingContext({ country: 'ES', anonId: 'a1' })).toBe('eur.control');
  expect(await visitorPricingContext({ country: 'GB', anonId: null })).toBe('usd.control');
});

function runExperiment() {
  vi.stubEnv('PRICING_AB_ENABLED', '1');
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'fixture');
  vi.stubEnv('POSTHOG_PERSONAL_API_KEY', 'fixture');
  vi.stubEnv('POSTHOG_PROJECT_ID', '1');
}

it('lets a remembered key win over the country, and ignores a malformed one', async () => {
  runExperiment();
  expect(await visitorPricingContext({ country: 'US', anonId: null, remembered: 'eur.test' })).toBe(
    'eur.test',
  );
  expect(await visitorPricingContext({ country: 'US', anonId: null, remembered: 'nope' })).toBe(
    'usd.control',
  );
});

it('shows the normal price while our own server may take the payment, also in a running experiment', async () => {
  runExperiment();
  const flag = {
    key: PRICING_FLAG,
    active: true,
    filters: {
      groups: [{ properties: [], rollout_percentage: 100 }],
      multivariate: {
        variants: [
          { key: 'control', rollout_percentage: 0 },
          { key: 'test', rollout_percentage: 100 },
        ],
      },
    },
  };
  vi.stubGlobal('fetch', async () => Response.json({ results: [flag] }));
  const visitor = { country: 'ES', anonId: 'a1' };
  expect(await visitorPricingContext(visitor)).toBe('eur.test');
  vi.stubEnv('API_ORIGIN', 'https://server.invalid');
  expect(await visitorPricingContext(visitor)).toBe('eur.control');
  // The price a page remembered before the change.
  expect(await visitorPricingContext({ ...visitor, remembered: 'eur.test' })).toBe('eur.control');
  expect(await assignedPricing(null, 'a1')).toBe('control');
  vi.unstubAllGlobals();
});
