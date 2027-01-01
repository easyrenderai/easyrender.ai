import { PAYG, type PricingVariant, topupPricing } from '@easyrender/harness/pricing';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, expect, it, vi } from 'vitest';
import en from '../messages/en.json';

const state = vi.hoisted(() => ({ credits: 0 }));
// The picker keeps the chosen pack in state and starts at the smallest one: render it with another.
vi.mock('react', async (original) => {
  const react = await original<typeof import('react')>();
  return { ...react, useState: () => [state.credits, () => {}] };
});
vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations:
    () =>
    (key: string, values: Record<string, string> = {}) =>
      (en.PaygPicker as Record<string, string>)[key].replace(/\{(\w+)\}/g, (_, name) =>
        String(values[name]),
      ),
}));
vi.mock('@/components/buy-button', () => ({ BuyButton: () => null }));
vi.mock('@/lib/analytics/funnel', () => ({ captureProOfferClick: vi.fn() }));

import { PaygPicker } from '@/components/payg-picker';

const NOTICE = 'Pro: 5,500 credits a month for';
const picker = (
  credits: number,
  props: Partial<Parameters<typeof PaygPicker>[0]> = {},
  variant: PricingVariant = 'control',
) => {
  state.credits = credits;
  return renderToStaticMarkup(createElement(PaygPicker, { pricingVariant: variant, ...props }));
};

beforeEach(() => {
  state.credits = PAYG.min;
});

it('shows Pro on a pack that costs at least one month of it, in the currency of the buyer', () => {
  expect(picker(5000)).toContain(`${NOTICE} $49`);
  const rate = topupPricing(null, 'control', 'eur');
  expect(picker(5000, { currency: 'eur', rate })).toContain(`${NOTICE} €46`);
});

it('keeps the way back to the model in the link to Pro', () => {
  expect(picker(5000, { next: '/r/abc' })).toContain('href="/credits?next=%2Fr%2Fabc#pro"');
  expect(picker(5000)).toContain('href="/credits#pro"');
});

it('says nothing about Pro on a smaller or invalid pack, or to a subscriber', () => {
  expect(picker(PAYG.min)).not.toContain(NOTICE);
  expect(picker(2500)).not.toContain(NOTICE);
  expect(picker(PAYG.max + 1)).not.toContain(NOTICE);
  const rate = topupPricing({ status: 'active', plan: 'pro', variant: 'control' });
  expect(picker(10_000, { rate })).not.toContain(NOTICE);
});
