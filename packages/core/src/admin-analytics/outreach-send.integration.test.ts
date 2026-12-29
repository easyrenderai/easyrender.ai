import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { outreachAvailable, sendOutreachEmail } from './outreach-send';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Admin integration requires a local scratch database');
  process.env.DATABASE_URL = url;
}
const ids: string[] = [];
const account = async () => {
  const id = `outreach-send-${randomUUID()}`;
  ids.push(id);
  return db().user.create({ data: { id, name: 'Ana', email: `${id}@Example.test` } });
};
const accepted = () =>
  vi.fn(async () => new Response(JSON.stringify({ id: 'provider-1' }), { status: 200 }));
const sent = (fetcher: ReturnType<typeof accepted>) => {
  const [address, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
  return {
    address,
    key: new Headers(init.headers).get('Idempotency-Key'),
    body: JSON.parse(String(init.body)),
  };
};

describe.skipIf(!url)('personal email to a customer', () => {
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
      OUTREACH_EMAIL_FROM: 'Jorge <jorge@send.example.test>',
      OUTREACH_EMAIL_REPLY_TO: 'jorge@example.test',
      EMAIL_ALLOWED_RECIPIENTS: '',
    }))
      vi.stubEnv(k, v);
  });
  afterAll(async () => {
    vi.unstubAllEnvs();
    if (!url) return;
    await db().serviceEmailSuppression.deleteMany({
      where: { email: { in: ids.map((id) => `${id}@example.test`) } },
    });
    await db().user.deleteMany({ where: { id: { in: ids } } });
    await db().$disconnect();
  });

  it('sends to the stored address from the outreach sender and marks the customer contacted', async () => {
    const user = await account();
    await db().customerContact.create({
      data: { userId: user.id, status: 'to_contact', note: 'compró el pack' },
    });
    const fetcher = accepted();
    const input = {
      userId: user.id,
      adminId: 'admin',
      subject: ' hola ',
      body: 'Hola, Ana:\n\nJorge',
    };
    expect(await sendOutreachEmail(input, fetcher)).toBe('sent');
    const request = sent(fetcher);
    expect(request.address).toBe('https://api.resend.com/emails');
    expect(request.body).toMatchObject({
      from: 'Jorge <jorge@send.example.test>',
      to: [user.email],
      bcc: ['jorge@example.test'],
      reply_to: 'jorge@example.test',
      subject: 'hola',
      text: 'Hola, Ana:\n\nJorge',
    });
    expect(request.key).toMatch(/^outreach\/[0-9a-f]{64}$/);
    const contact = await db().customerContact.findUniqueOrThrow({ where: { userId: user.id } });
    expect(contact).toMatchObject({ status: 'contacted', note: 'compró el pack' });
    expect(contact.lastContactedAt).not.toBeNull();

    // The same email again reuses the key, so Resend sends it once.
    const again = accepted();
    await sendOutreachEmail(input, again);
    expect(sent(again).key).toBe(request.key);
  });

  it('sends nothing to a suppressed, unknown or off-list address, or with a broken subject', async () => {
    const user = await account();
    const body = { adminId: 'admin', subject: 'hola', body: 'texto' };
    const fetcher = accepted();
    await db().serviceEmailSuppression.create({
      data: { email: user.email.toLowerCase(), reason: 'email.bounced' },
    });
    expect(await sendOutreachEmail({ ...body, userId: user.id }, fetcher)).toBe('suppressed');
    expect(await sendOutreachEmail({ ...body, userId: 'missing' }, fetcher)).toBe('not_found');
    expect(
      await sendOutreachEmail({ ...body, userId: user.id, subject: 'a\nBcc: x' }, fetcher),
    ).toBe('invalid');
    const other = await account();
    vi.stubEnv('EMAIL_ALLOWED_RECIPIENTS', 'someone@example.test');
    expect(await sendOutreachEmail({ ...body, userId: other.id }, fetcher)).toBe('blocked');
    vi.stubEnv('RESEND_API_KEY', '');
    expect(await sendOutreachEmail({ ...body, userId: other.id }, fetcher)).toBe('unconfigured');
    expect(outreachAvailable()).toBeNull();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('uses the sender of the other emails when there is no personal one', async () => {
    vi.stubEnv('OUTREACH_EMAIL_FROM', '');
    vi.stubEnv('OUTREACH_EMAIL_REPLY_TO', '');
    const user = await account();
    const fetcher = accepted();
    expect(outreachAvailable()).toEqual({ from: 'Team <hello@send.example.test>' });
    expect(
      await sendOutreachEmail(
        { userId: user.id, adminId: 'admin', subject: 'hola', body: 'texto' },
        fetcher,
      ),
    ).toBe('sent');
    expect(sent(fetcher).body).toMatchObject({
      from: 'Team <hello@send.example.test>',
      bcc: ['hello@example.test'],
      reply_to: 'hello@example.test',
    });
  });

  it('does not mark the customer contacted when Resend refuses the email', async () => {
    const user = await account();
    const refused = vi.fn(async () => new Response('{}', { status: 422 }));
    expect(
      await sendOutreachEmail(
        { userId: user.id, adminId: 'admin', subject: 'hola', body: 'texto' },
        refused,
      ),
    ).toBe('failed');
    expect(await db().customerContact.findUnique({ where: { userId: user.id } })).toBeNull();
  });
});
