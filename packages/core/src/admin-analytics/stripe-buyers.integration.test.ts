import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import type Stripe from 'stripe';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendOutreachEmail } from './outreach-send';
import { findBuyerWithoutAccount, loadBuyersWithoutAccount } from './stripe-buyers';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Admin integration requires a local scratch database');
  process.env.DATABASE_URL = url;
}
const ids: string[] = [];
const account = async (data: { email?: string; stripeCustomerId?: string } = {}) => {
  const id = `stripe-buyers-${randomUUID()}`;
  ids.push(id);
  return db().user.create({ data: { id, name: 'Ana', email: `${id}@example.test`, ...data } });
};
const customerId = () => `cus_${randomUUID().replaceAll('-', '')}`;
const charge = (customer: string, email: string, more: Partial<Stripe.Charge> = {}) =>
  ({
    id: `ch_${randomUUID()}`,
    paid: true,
    status: 'succeeded',
    refunded: false,
    amount: 500,
    amount_refunded: 0,
    currency: 'eur',
    created: 1_764_000_000,
    customer: { id: customer, email, name: 'Ana Ruiz', address: { country: 'ES' } },
    billing_details: { address: null },
    ...more,
  }) as unknown as Stripe.Charge;
/** Stripe with these charges, two a page, honouring the customer filter. */
const stripe = (charges: Stripe.Charge[]) => ({
  charges: {
    list: vi.fn(async (params: Stripe.ChargeListParams) => {
      const rows = charges.filter(
        (row) => !params.customer || (row.customer as Stripe.Customer).id === params.customer,
      );
      const start = params.starting_after
        ? rows.findIndex((row) => row.id === params.starting_after) + 1
        : 0;
      return { data: rows.slice(start, start + 2), has_more: rows.length > start + 2 };
    }),
  },
});

describe.skipIf(!url)('buyers who only exist in Stripe', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    for (const [k, v] of Object.entries({
      VERCEL_ENV: 'production',
      RESEND_API_KEY: 'unit-test-key',
      RESEND_WEBHOOK_SECRET: 'unit-test-webhook',
      EMAIL_FROM: 'Team <hello@send.example.test>',
      EMAIL_REPLY_TO: 'hello@example.test',
      EMAIL_LEGAL_IDENTITY: 'Example company, postal address',
      APP_URL: 'https://example.test',
      OUTREACH_EMAIL_FROM: '',
      OUTREACH_EMAIL_REPLY_TO: '',
      EMAIL_ALLOWED_RECIPIENTS: '',
    }))
      vi.stubEnv(k, v);
  });
  afterAll(async () => {
    vi.unstubAllEnvs();
    if (!url) return;
    await db().user.deleteMany({ where: { id: { in: ids } } });
    await db().$disconnect();
  });

  it('lists who paid and has no account, with every page and payment added up', async () => {
    const sameEmail = await account();
    const linked = customerId();
    await account({ stripeCustomerId: linked });
    const old = customerId();
    const recent = customerId();
    const client = stripe([
      charge(old, 'old@example.test'),
      charge(old, 'old@example.test', { amount: 1000, amount_refunded: 200 }),
      charge(customerId(), sameEmail.email.toUpperCase()),
      charge(linked, 'other@example.test'),
      charge(customerId(), 'refunded@example.test', { refunded: true }),
      charge(customerId(), 'failed@example.test', { paid: false, status: 'failed' }),
      charge(recent, 'recent@example.test', { created: 1_765_000_000, currency: 'usd' }),
    ]);
    expect(await loadBuyersWithoutAccount(client)).toEqual([
      {
        id: recent,
        email: 'recent@example.test',
        name: 'Ana Ruiz',
        country: 'ES',
        paid: { USD: 500 },
        lastPaidAt: new Date(1_765_000_000_000).toISOString(),
      },
      {
        id: old,
        email: 'old@example.test',
        name: 'Ana Ruiz',
        country: 'ES',
        paid: { EUR: 1300 },
        lastPaidAt: new Date(1_764_000_000_000).toISOString(),
      },
    ]);
  });

  it('says so when Stripe cannot be read', async () => {
    const client = { charges: { list: vi.fn().mockRejectedValue(new Error('down')) } };
    expect(await loadBuyersWithoutAccount(client)).toBeNull();
  });

  it('writes to the address in Stripe, and never to someone who did not pay or has an account', async () => {
    const buyer = customerId();
    const unpaid = customerId();
    const registered = customerId();
    const user = await account();
    const client = stripe([
      charge(buyer, 'buyer@example.test'),
      charge(unpaid, 'unpaid@example.test', { paid: false, status: 'failed' }),
      charge(registered, user.email),
    ]);
    const fetcher = vi.fn(
      async () => new Response(JSON.stringify({ id: 'provider-1' }), { status: 200 }),
    );
    const send = (stripeCustomerId: string) =>
      sendOutreachEmail(
        { stripeCustomerId, adminId: 'admin', subject: 'hola', body: 'texto' },
        fetcher,
        (id) => findBuyerWithoutAccount(id, client),
      );
    expect(await send(unpaid)).toBe('not_found');
    expect(await send(registered)).toBe('not_found');
    expect(await send('someone@example.test')).toBe('not_found');
    expect(fetcher).not.toHaveBeenCalled();

    expect(await send(buyer)).toBe('sent');
    const [, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(String(init.body))).toMatchObject({
      from: 'Team <hello@send.example.test>',
      to: ['buyer@example.test'],
      bcc: ['hello@example.test'],
      subject: 'hola',
      text: 'texto',
    });
  });

  it('sends nothing when Stripe fails or the address bounced', async () => {
    const buyer = customerId();
    const email = `${buyer}@example.test`.toLowerCase();
    const fetcher = vi.fn();
    const input = { stripeCustomerId: buyer, adminId: 'admin', subject: 'hola', body: 'texto' };
    expect(await sendOutreachEmail(input, fetcher, () => Promise.reject(new Error('down')))).toBe(
      'failed',
    );
    await db().serviceEmailSuppression.create({ data: { email, reason: 'email.bounced' } });
    const client = stripe([charge(buyer, email)]);
    expect(
      await sendOutreachEmail(input, fetcher, (id) => findBuyerWithoutAccount(id, client)),
    ).toBe('suppressed');
    await db().serviceEmailSuppression.deleteMany({ where: { email } });
    expect(fetcher).not.toHaveBeenCalled();
  });
});
