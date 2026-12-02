import { describe, expect, it } from 'vitest';
import {
  type AdminCustomer,
  CUSTOMER_CSV_COLUMNS,
  customerFilters,
  customersCsv,
  marketingConsent,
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
  marketing: 'subscribed',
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
    expect(customerFilters('-2', '  jane  ')).toEqual({ page: 1, query: 'jane' });
    expect(customerFilters('3.5')).toEqual({ page: 1, query: undefined });
    expect(customerFilters('4', '   ')).toEqual({ page: 4, query: undefined });
    expect(customerFilters('1', 'x'.repeat(300)).query).toHaveLength(100);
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
      '"jane@example.test","Jane ""J"" Doe","2026-11-02T10:00:00.000Z","pro","active","120","4","2026-11-20T08:30:00.000Z","subscribed"',
    );
  });
  it('leaves empty plan and render dates blank and defuses spreadsheet formulas', () => {
    const [, row] = customersCsv([
      customer({
        name: '=HYPERLINK("http://evil.test")',
        plan: null,
        subscriptionStatus: null,
        lastRenderAt: null,
        marketing: 'none',
      }),
    ]).split('\r\n');
    expect(row).toContain(`"'=HYPERLINK(""http://evil.test"")"`);
    expect(row).toContain('"","","120","4","","none"');
  });
});
