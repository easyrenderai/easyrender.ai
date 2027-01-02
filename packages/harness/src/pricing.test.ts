import { describe, expect, it } from 'vitest';
import {
  CREDIT_USD,
  currencyForCountry,
  displayPricing,
  isValidPaygCredits,
  PAYG,
  PLAN_IDS,
  packFor,
  paygPriceCents,
  pricingFor,
  RENDER_CREDITS,
  rendersFor,
  unitAmountCents,
} from './pricing';

describe('pricing experiment catalogue', () => {
  it('prices a model at $0.35 on the control credit rate', () => {
    expect(paygPriceCents(RENDER_CREDITS)).toBe(35);
    expect(CREDIT_USD).toBe(0.01);
    expect(pricingFor().creditUsd).toBe(0.01);
    expect(paygPriceCents(500)).toBe(500);
    expect(PLAN_IDS.map((id) => pricingFor().plans[id].priceCents)).toEqual([1900, 4900, 14900]);
    expect(PLAN_IDS.map((id) => pricingFor().plans[id].monthlyCredits)).toEqual([
      2000, 5500, 18000,
    ]);
    expect(rendersFor(640)).toBe(18);
  });
  it('prices a model at $0.70 and newly bought test credits at $10 minimum', () => {
    expect(paygPriceCents(RENDER_CREDITS, 'test')).toBe(70);
    expect(paygPriceCents(pricingFor('test').payg.min, 'test')).toBe(1000);
    expect(isValidPaygCredits(499, 'test')).toBe(false);
    expect(isValidPaygCredits(500, 'test')).toBe(true);
    expect(isValidPaygCredits(100_000, 'test')).toBe(true);
    expect(isValidPaygCredits(100_001, 'test')).toBe(false);
    expect(PLAN_IDS.map((id) => pricingFor('test').plans[id].priceCents)).toEqual([
      2900, 7900, 19900,
    ]);
    expect(PLAN_IDS.map((id) => pricingFor('test').plans[id].monthlyCredits)).toEqual([
      1600, 4500, 12000,
    ]);
    const rates = PLAN_IDS.map((id) => {
      const plan = pricingFor('test').plans[id];
      return (plan.priceCents / 100 / plan.monthlyCredits) * RENDER_CREDITS;
    });
    expect(rates[0]).toBeCloseTo(0.63438);
    expect(rates[1]).toBeCloseTo(0.61444);
    expect(rates[2]).toBeCloseTo(0.58042);
  });
});

describe('the pack that covers a build', () => {
  it('is the smallest one on sale that is enough', () => {
    expect(packFor(1)).toBe(PAYG.min);
    expect(packFor(PAYG.min)).toBe(PAYG.min);
    expect(packFor(PAYG.min + 1)).toBe(1000);
    expect(packFor(2500)).toBe(2500);
    expect(packFor(10_001)).toBe(10_001);
    for (const missing of [1, 501, 10_001]) expect(isValidPaygCredits(packFor(missing))).toBe(true);
  });
  it('counts models at the price of the chosen quality', () => {
    expect(rendersFor(499, 250)).toBe(1);
    expect(rendersFor(500, 250)).toBe(2);
  });
});

describe('EUR pricing', () => {
  it('charges euro-area countries in EUR and everyone else in USD', () => {
    for (const country of ['ES', 'de', 'FR', 'IE', 'BG'])
      expect(currencyForCountry(country)).toBe('eur');
    for (const country of ['US', 'GB', 'CH', 'MX', '', null, undefined])
      expect(currencyForCountry(country)).toBe('usd');
  });
  it('keeps the EUR amounts the Stripe prices carry', () => {
    expect(unitAmountCents('payg', 'control', 'eur')).toBe(1);
    expect(unitAmountCents('payg', 'test', 'eur')).toBe(2);
    expect(PLAN_IDS.map((plan) => unitAmountCents(plan, 'control', 'eur'))).toEqual([
      1800, 4600, 13_900,
    ]);
    expect(PLAN_IDS.map((plan) => unitAmountCents(plan, 'test', 'eur'))).toEqual([
      2700, 7400, 18_500,
    ]);
  });
  it('leaves the USD amounts unchanged', () => {
    expect(PLAN_IDS.map((plan) => unitAmountCents(plan, 'control'))).toEqual([1900, 4900, 14_900]);
    expect(PLAN_IDS.map((plan) => unitAmountCents(plan, 'test'))).toEqual([2900, 7900, 19_900]);
    expect(unitAmountCents('payg', 'test')).toBe(2);
  });
  it('shows each visitor the amounts they are charged', () => {
    const eur = displayPricing('test', 'eur');
    expect(eur).toMatchObject({ currency: 'eur', creditPrice: 0.02 });
    expect(PLAN_IDS.map((plan) => eur.plans[plan].priceCents)).toEqual([2700, 7400, 18_500]);
    const usd = displayPricing('control', 'usd');
    expect(usd.creditPrice).toBe(0.01);
    expect(PLAN_IDS.map((plan) => usd.plans[plan].priceCents)).toEqual([1900, 4900, 14_900]);
    expect(usd.plans.pro.monthlyCredits).toBe(5500);
    expect(eur.plans.pro.monthlyCredits).toBe(4500);
  });
});
