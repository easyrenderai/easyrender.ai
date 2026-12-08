import { pricingFor, SUBSCRIPTION_PLANS } from '@easyrender/harness/pricing';
import { describe, expect, it } from 'vitest';
import {
  type AdminCustomer,
  CUSTOMER_CSV_COLUMNS,
  customerFilters,
  customerSegment,
  customersCsv,
  marketingConsent,
  monthlyPlanCredits,
} from './customers';

const customer = (overrides: Partial<AdminCustomer> = {}): AdminCustomer => ({
  id: 'u1',
  email: 'jane@example.test',
  name: 'Jane "J" Doe',
  createdAt: '2026-11-02T10:00:00.000Z',
  plan: 'pro',
  subscriptionStatus: 'active',
  credits: 120,
  renders: 4,
  lastRenderAt: '2026-11-20T08:30:00.000Z',
  lastActiveAt: '2026-11-21T09:00:00.000Z',
  creditsUsed30d: 300,
  planCredits: 5500,
  segment: 'atRisk',
  marketing: 'subscribed',
  contact: { status: 'to_contact', note: 'private', lastContactedAt: null },
  country: 'ES',
  locale: 'es',
  paid: {},
  isBuyer: true,
  models: 2,
  feedback: null,
  piece: null,
  outreach: 'noSignal',
  ...overrides,
});

describe('marketing consent', () => {
  it('counts only a confirmed, unpaused opt-in as subscribed', () => {
    expect(marketingConsent({ status: 'active', isPaused: false })).toBe('subscribed');
    expect(marketingConsent({ status: 'active', isPaused: true })).toBe('paused');
    expect(marketingConsent({ status: 'pending', isPaused: false })).toBe('pending');
    expect(marketingConsent({ status: 'unsubscribed', isPaused: false })).toBe('unsubscribed');
    expect(marketingConsent({ status: 'suppressed', isPaused: false })).toBe('suppressed');
    expect(marketingConsent({ status: 'anything-new', isPaused: false })).toBe('none');
    expect(marketingConsent(null)).toBe('none');
  });
});

describe('customer filters', () => {
  it('normalizes paging and trims the search', () => {
    expect(customerFilters('-2', '  jane  ')).toEqual({
      page: 1,
      query: 'jane',
      filter: undefined,
    });
    expect(customerFilters('3.5')).toEqual({ page: 1, query: undefined, filter: undefined });
    expect(customerFilters('4', '   ', 'atRisk')).toEqual({
      page: 4,
      query: undefined,
      filter: 'atRisk',
    });
    expect(customerFilters('1', undefined, 'toContact').filter).toBe('toContact');
    expect(customerFilters('1', undefined, 'bogus').filter).toBeUndefined();
    expect(customerFilters('1', 'x'.repeat(300)).query).toHaveLength(100);
  });
});

describe('customer segments', () => {
  const now = new Date('2026-12-02T12:00:00Z');
  const ago = (days: number) => new Date(+now - days * 86_400_000);
  const base = {
    now,
    createdAt: ago(90),
    lastActiveAt: null as Date | null,
    isSubscribed: false,
    hasPaid: false,
    creditsUsed30d: 0,
    planCredits: null as number | null,
  };
  it('puts a subscriber who went quiet or barely uses the plan at risk', () => {
    const subscriber = { ...base, isSubscribed: true, hasPaid: true, planCredits: 5500 };
    expect(customerSegment({ ...subscriber, lastActiveAt: ago(45) })).toBe('atRisk');
    expect(customerSegment({ ...subscriber })).toBe('atRisk');
    expect(customerSegment({ ...subscriber, lastActiveAt: ago(2), creditsUsed30d: 500 })).toBe(
      'atRisk',
    );
    expect(customerSegment({ ...subscriber, lastActiveAt: ago(2), creditsUsed30d: 3000 })).toBe(
      'active',
    );
  });
  it('separates new, active, lead and idle accounts', () => {
    expect(customerSegment({ ...base, lastActiveAt: ago(3) })).toBe('active');
    expect(customerSegment({ ...base, createdAt: ago(2) })).toBe('new');
    expect(customerSegment({ ...base })).toBe('lead');
    expect(customerSegment({ ...base, hasPaid: true })).toBe('idle');
    expect(customerSegment({ ...base, lastActiveAt: ago(60) })).toBe('idle');
  });
});

describe('customers CSV', () => {
  it('writes the full email with its plan, usage and consent, one row per customer', () => {
    const lines = customersCsv([customer(), customer({ id: 'u2', email: 'b@example.test' })]).split(
      '\r\n',
    );
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe(CUSTOMER_CSV_COLUMNS.map((column) => `"${column}"`).join(','));
    expect(lines[1]).toBe(
      '"jane@example.test","Jane ""J"" Doe","2026-11-02T10:00:00.000Z","atRisk","pro","active","120","300","4","2026-11-20T08:30:00.000Z","2026-11-21T09:00:00.000Z","to_contact","","subscribed"',
    );
    expect(lines.join('')).not.toContain('private');
  });
  it('leaves empty plan and render dates blank and defuses spreadsheet formulas', () => {
    const [, row] = customersCsv([
      customer({
        name: '=HYPERLINK("http://evil.test")',
        plan: null,
        subscriptionStatus: null,
        lastRenderAt: null,
        lastActiveAt: null,
        contact: null,
        marketing: 'none',
      }),
    ]).split('\r\n');
    expect(row).toContain(`"'=HYPERLINK(""http://evil.test"")"`);
    expect(row).toContain('"","","120","300","4","","","","","none"');
  });
});

describe('monthly plan credits', () => {
  it('judges a price-experiment account by the credits its invoices add, not the default plan', () => {
    const variant = pricingFor('test').plans.pro.monthlyCredits;
    expect(variant).toBeLessThan(SUBSCRIPTION_PLANS.pro.monthlyCredits);
    expect(monthlyPlanCredits('pro', variant)).toBe(variant);
  });

  it('falls back to the default plan size with no invoice and has none for an unknown plan', () => {
    expect(monthlyPlanCredits('pro')).toBe(SUBSCRIPTION_PLANS.pro.monthlyCredits);
    expect(monthlyPlanCredits('pro', 0)).toBe(SUBSCRIPTION_PLANS.pro.monthlyCredits);
    expect(monthlyPlanCredits('enterprise')).toBeNull();
    expect(monthlyPlanCredits(null, 100)).toBeNull();
  });

  it('puts a variant subscriber who used a fifth of their own plan out of at risk', () => {
    const own = monthlyPlanCredits('pro', pricingFor('test').plans.pro.monthlyCredits);
    const input = {
      now: new Date('2026-12-08T00:00:00Z'),
      createdAt: new Date('2026-10-01T00:00:00Z'),
      lastActiveAt: new Date('2026-12-07T00:00:00Z'),
      isSubscribed: true,
      hasPaid: true,
      planCredits: own,
    };
    // Between a fifth of the variant plan and a fifth of the default plan.
    const used = Math.ceil((own ?? 0) * 0.2) + 1;
    expect(used).toBeLessThan(SUBSCRIPTION_PLANS.pro.monthlyCredits * 0.2);
    expect(customerSegment({ ...input, creditsUsed30d: used })).toBe('active');
    expect(
      customerSegment({
        ...input,
        planCredits: SUBSCRIPTION_PLANS.pro.monthlyCredits,
        creditsUsed30d: used,
      }),
    ).toBe('atRisk');
  });
});
