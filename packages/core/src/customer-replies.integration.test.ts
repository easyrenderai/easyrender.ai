import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import Stripe from 'stripe';
import { Webhook } from 'svix';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ report: vi.fn() }));
vi.mock('./report', () => ({ reportError: mocks.report }));

import { setCustomerContact } from './admin-analytics/customers';
import { loadCustomerReplies } from './admin-analytics/replies';
import { isBuyerWithoutAccount } from './admin-analytics/stripe-buyers';
import { handleCustomerReplyWebhook } from './customer-replies';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('A local scratch database is required');
  process.env.DATABASE_URL = url;
}
const secret = `whsec_${Buffer.from('customer-replies-test-secret').toString('base64')}`;
const GROUP = "'Ana via Info' <info@easyrender.ai>";
const ids: string[] = [];
const received: string[] = [];

const account = async (data: { email?: string } = {}) => {
  const id = `reply_${randomUUID()}`;
  ids.push(id);
  return db().user.create({ data: { id, email: `${id}@example.com`, name: 'Ana', ...data } });
};
type Received = { text?: string | null; html?: string; headers?: Record<string, unknown> };
/** Resend's receiving API. */
const provider = vi.fn<typeof fetch>();
const answer = (email: Received) =>
  provider.mockImplementation(async () => Response.json({ object: 'email', ...email }));
const isBuyer = vi.fn<typeof isBuyerWithoutAccount>();

function event(from: string, data: Record<string, unknown> = {}, type = 'email.received') {
  const emailId = randomUUID();
  received.push(emailId);
  const raw = JSON.stringify({
    type,
    created_at: new Date().toISOString(),
    data: {
      email_id: emailId,
      created_at: '2026-12-30T10:00:00.000Z',
      from,
      to: ['info@easyrender.ai'],
      subject: 'Re: your 3D model',
      ...data,
    },
  });
  const id = `msg_${randomUUID()}`;
  const headers = new Headers({
    'svix-id': id,
    'svix-timestamp': `${Math.floor(Date.now() / 1000)}`,
    'svix-signature': new Webhook(secret).sign(id, new Date(), raw),
  });
  return { emailId, send: () => handleCustomerReplyWebhook(raw, headers, provider, isBuyer) };
}
const stored = () => db().customerReply.findMany({ where: { providerId: { in: received } } });
const contactOf = (userId: string) => db().customerContact.findUnique({ where: { userId } });

describe.skipIf(!url)('customer replies: scratch DB and fake transport only', () => {
  beforeEach(() => {
    provider.mockReset();
    answer({ text: 'It was the price.' });
    isBuyer.mockReset().mockResolvedValue(false);
    mocks.report.mockReset();
    vi.stubEnv('RESEND_WEBHOOK_SECRET', secret);
    vi.stubEnv('RESEND_RECEIVING_API_KEY', 'test-receiving-key');
    vi.stubEnv('ADMIN_EMAILS', 'owner@example.com');
    vi.stubEnv('ANALYTICS_EXCLUDE_EMAILS', '@team.example.com');
  });
  afterEach(async () => {
    await db().customerReply.deleteMany({ where: { providerId: { in: received.splice(0) } } });
    await db().user.deleteMany({ where: { id: { in: ids.splice(0) } } });
    vi.unstubAllEnvs();
  });

  it('stores what a customer wrote and flags them to be contacted', async () => {
    const user = await account();
    const { emailId, send } = event(`Ana <${user.email.toUpperCase()}>`);
    await send();
    expect(await stored()).toEqual([
      expect.objectContaining({
        providerId: emailId,
        userId: user.id,
        email: user.email,
        subject: 'Re: your 3D model',
        body: 'It was the price.',
        receivedAt: new Date('2026-12-30T10:00:00.000Z'),
      }),
    ]);
    expect(await contactOf(user.id)).toMatchObject({ status: 'to_contact', note: '' });
    const [address, init] = provider.mock.calls[0];
    expect(address).toBe(`https://api.resend.com/emails/receiving/${emailId}?html_format=cid`);
    expect(init?.headers).toEqual({ Authorization: 'Bearer test-receiving-key' });
    expect(isBuyer).not.toHaveBeenCalled();
  });

  it('rejects a webhook that is not signed with our secret', async () => {
    const user = await account();
    const raw = JSON.stringify({
      type: 'email.received',
      data: { email_id: randomUUID(), from: user.email },
    });
    const forged = new Headers({
      'svix-id': 'msg_1',
      'svix-timestamp': `${Math.floor(Date.now() / 1000)}`,
      'svix-signature': 'v1,Zm9yZ2Vk',
    });
    const forgery = () => handleCustomerReplyWebhook(raw, forged, provider, isBuyer);
    await expect(forgery()).rejects.toMatchObject({ status: 400 });
    vi.stubEnv('RESEND_WEBHOOK_SECRET', '');
    await expect(forgery()).rejects.toMatchObject({ status: 400 });
    expect(await db().customerReply.count({ where: { userId: user.id } })).toBe(0);
  });

  it('leaves every other event, and one it cannot read, alone', async () => {
    const user = await account();
    await event(user.email, {}, 'email.delivered').send();
    await event(user.email, { email_id: 7 }).send();
    await event(user.email, { email_id: 'x'.repeat(201) }).send();
    await event('not an address').send();
    await event(user.email, { from: null }).send();
    expect(await db().customerReply.count({ where: { userId: user.id } })).toBe(0);
    expect(provider).not.toHaveBeenCalled();
  });

  it('stores one row for a repeated webhook, and keeps what the admin set since', async () => {
    const user = await account();
    await setCustomerContact({
      userId: user.id,
      adminId: 'admin',
      status: 'contacted',
      note: 'likes chairs',
    });
    const { lastContactedAt } = (await contactOf(user.id)) ?? {};
    const reply = event(user.email);
    await reply.send();
    expect(await contactOf(user.id)).toMatchObject({
      status: 'to_contact',
      note: 'likes chairs',
      lastContactedAt,
    });
    await setCustomerContact({ userId: user.id, adminId: 'admin', status: 'contacted', note: '' });
    await reply.send();
    expect(await stored()).toHaveLength(1);
    expect(provider).toHaveBeenCalledTimes(1);
    expect(await contactOf(user.id)).toMatchObject({ status: 'contacted' });
    await event(user.email).send();
    expect(await contactOf(user.id)).toMatchObject({ status: 'to_contact' });
  });

  it('stores one row for the same webhook in parallel', async () => {
    const user = await account();
    const reply = event(user.email);
    await Promise.all([reply.send(), reply.send(), reply.send()]);
    expect(await stored()).toHaveLength(1);
  });

  it('keeps nothing about anyone who is not a customer', async () => {
    const shop = await account({ email: `shop-${randomUUID()}@shopify.invalid` });
    const member = await account({ email: `${randomUUID()}@team.example.com` });
    const real = await account({ email: `a_b-${randomUUID()}@example.com` });
    for (const from of [
      'Sales <sales@agency.example.com>',
      'owner@example.com',
      shop.email,
      member.email,
      // A wildcard is not an address: neither of these is `real`.
      real.email.replace('a_b', '%'),
      real.email.replace('a_b', 'a%b'),
    ])
      await event(from).send();
    expect(await stored()).toEqual([]);
    expect(provider).not.toHaveBeenCalled();
    expect(mocks.report).not.toHaveBeenCalled();
    // The team and the shops never cost a search in Stripe.
    expect(isBuyer.mock.calls.flat()).not.toContain('owner@example.com');
    expect(isBuyer).toHaveBeenCalledTimes(3);
  });

  it('ignores the blind copies of what the admin sends', async () => {
    const user = await account();
    await event('Jorge <info@send.easyrender.ai>', { to: [user.email] }).send();
    expect(provider).not.toHaveBeenCalled();
    answer({
      text: 'hello',
      headers: { 'X-Original-Sender': 'info@send.easyrender.ai', 'Reply-To': user.email },
    });
    await event('Info <info@easyrender.ai>', { to: [user.email] }).send();
    answer({ text: 'hello', headers: {} });
    await event('Info <info@easyrender.ai>', { to: [user.email] }).send();
    expect(await stored()).toEqual([]);
    expect(isBuyer).not.toHaveBeenCalled();
  });

  it('finds the sender behind an address the group rewrote, and only then', async () => {
    const [user, other] = [await account(), await account()];
    for (const headers of [
      { 'X-Original-From': `Ana <${user.email}>`, 'X-Original-Sender': 'bounce@example.com' },
      { 'x-original-sender': user.email.toUpperCase() },
      { 'reply-to': [`Ana <${user.email}>`] },
    ]) {
      answer({ text: 'hi', headers });
      await event(GROUP).send();
    }
    expect((await stored()).map((row) => row.userId)).toEqual([user.id, user.id, user.id]);
    answer({ text: 'hi', headers: { 'X-Original-Sender': user.email } });
    const direct = event(other.email);
    await direct.send();
    expect(
      await db().customerReply.findUnique({ where: { providerId: direct.emailId } }),
    ).toMatchObject({ userId: other.id });
  });

  it('ignores automatic replies, but not what a group adds to every email', async () => {
    const user = await account();
    for (const headers of [
      { 'Auto-Submitted': 'auto-replied (vacation)' },
      { 'X-Autoreply': 'yes' },
      { Precedence: 'auto_reply' },
      { precedence: 'Bulk' },
    ]) {
      answer({ text: 'I am away', headers });
      await event(user.email).send();
      answer({ text: 'I am away', headers: { ...headers, 'x-original-sender': user.email } });
      await event(GROUP).send();
    }
    expect(await stored()).toEqual([]);
    expect(await contactOf(user.id)).toBeNull();
    answer({ text: 'hi', headers: { 'Auto-Submitted': 'no', Precedence: 'list', 'X-Null': null } });
    await event(user.email).send();
    expect(await stored()).toHaveLength(1);
  });

  it('works from the webhook alone when there is no receiving key', async () => {
    vi.stubEnv('RESEND_RECEIVING_API_KEY', '');
    const user = await account();
    await event(user.email).send();
    await event(GROUP).send();
    expect(await stored()).toEqual([
      expect.objectContaining({ userId: user.id, subject: 'Re: your 3D model', body: null }),
    ]);
    expect(provider).not.toHaveBeenCalled();
  });

  it('asks Resend to come back after a failure that can pass, then stores it once', async () => {
    const user = await account();
    const reply = event(user.email);
    for (const failure of [
      () => Promise.reject(new Error('network')),
      async () => new Response(null, { status: 429 }),
      async () => new Response(null, { status: 500 }),
      async () => new Response('{', { status: 200 }),
    ]) {
      provider.mockImplementation(failure);
      await expect(reply.send()).rejects.toMatchObject({ status: 503 });
    }
    expect(await stored()).toEqual([]);
    expect(await contactOf(user.id)).toBeNull();
    answer({ text: 'It was the price.' });
    await reply.send();
    expect(await stored()).toEqual([expect.objectContaining({ body: 'It was the price.' })]);
  });

  it('stores it without text, and says so, after a failure that cannot pass', async () => {
    const user = await account();
    provider.mockImplementation(async () => new Response(null, { status: 401 }));
    await event(user.email).send();
    expect(await stored()).toEqual([expect.objectContaining({ userId: user.id, body: null })]);
    expect(mocks.report).toHaveBeenCalledTimes(1);
    const report = mocks.report.mock.calls[0];
    expect(report[1]).toEqual({ component: 'email', status: '401' });
    expect(String(report[0])).not.toContain('@');
  });

  it('reads an email that has only HTML, and stores no HTML', async () => {
    const user = await account();
    answer({ text: null, html: '<style>p{}</style><p>It was <b>the price</b>.</p><p>Bye</p>' });
    await event(user.email, { subject: undefined }).send();
    expect(await stored()).toEqual([
      expect.objectContaining({ subject: '', body: 'It was the price.\n\nBye' }),
    ]);
  });

  describe('a buyer without an account', () => {
    it('is stored by address, and shown with whoever has it', async () => {
      isBuyer.mockResolvedValue(true);
      const email = `buyer-${randomUUID()}@example.com`;
      await event(`Buyer <${email}>`).send();
      expect(await stored()).toEqual([expect.objectContaining({ userId: null, email })]);
      expect(isBuyer).toHaveBeenCalledWith(email);

      const user = await account();
      await event(user.email).send();
      await event(user.email, { subject: 'Older', created_at: '2026-12-01T10:00:00Z' }).send();
      const replies = await loadCustomerReplies([
        { id: 'cus_1', email: email.toUpperCase() },
        { id: 'cus_2', email },
        { id: user.id, email: user.email },
        { id: 'silent', email: 'silent@example.com' },
      ]);
      expect(replies.get('cus_1')).toHaveLength(1);
      expect(replies.get('cus_2')).toHaveLength(1);
      expect(replies.get('silent')).toEqual([]);
      expect(replies.get(user.id)?.map((reply) => reply.subject)).toEqual([
        'Re: your 3D model',
        'Older',
      ]);
    });

    it('is found with one search, and only when that address paid', async () => {
      const email = `buyer-${randomUUID()}@example.com`;
      const customer = (id: string, address: string) => ({ id, email: address });
      const search = vi.fn(async () => ({
        data: [
          customer('cus_longer', `x${email}`),
          customer('cus_unpaid', email),
          customer('cus_paid', email.toUpperCase()),
        ] as Stripe.Customer[],
      }));
      const list = vi.fn(async (params: Stripe.ChargeListParams) => ({
        has_more: false,
        data: [
          {
            id: 'ch_1',
            paid: params.customer === 'cus_paid',
            status: 'succeeded',
            refunded: false,
            amount: 500,
            currency: 'eur',
            created: 1_764_000_000,
            customer: { id: params.customer, email },
            billing_details: { address: null },
          },
        ] as unknown as Stripe.Charge[],
      }));
      const client = { customers: { search }, charges: { list } };
      expect(await isBuyerWithoutAccount(email, client)).toBe(true);
      expect(search).toHaveBeenCalledWith({ query: `email:"${email}"`, limit: 10 });
      expect(list.mock.calls.map(([params]) => params.customer)).toEqual([
        'cus_unpaid',
        'cus_paid',
      ]);
      expect(await isBuyerWithoutAccount('nobody@example.com', client)).toBe(false);
    });

    it('is asked about again when Stripe is down, and not when it refuses', async () => {
      const reply = event('someone@example.com');
      isBuyer.mockRejectedValue(new Stripe.errors.StripeConnectionError({ message: 'down' }));
      await expect(reply.send()).rejects.toMatchObject({ status: 503 });
      isBuyer.mockRejectedValue(
        new Stripe.errors.StripePermissionError({
          message: 'no access for someone@example.com',
          statusCode: 403,
        }),
      );
      await reply.send();
      expect(await stored()).toEqual([]);
      expect(mocks.report).toHaveBeenCalledTimes(1);
      expect(String(mocks.report.mock.calls[0][0])).not.toContain('@');
    });
  });
});
