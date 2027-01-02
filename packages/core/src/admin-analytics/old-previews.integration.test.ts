import { randomUUID } from 'node:crypto';
import { db, type Prisma } from '@easyrender/db';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../mailing/piece-label', () => ({ labelPiece: async () => null }));

import { runServiceEmails, type ServiceEmailTexts } from '../service-email';
import { loadOldPreviews, queueOldPreviews } from './old-previews';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('A local scratch database is required');
  process.env.DATABASE_URL = url;
}
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
// Years after any other suite's clock. The allowlist below keeps the accounts of other suites, which
// share the database, out of every count.
const now = new Date('2043-02-03T09:00:00Z');
const service = { subject: 'Service', body: 'Service body', action: 'Open' };
const letter = { subject: 'Question', preheader: 'Preheader', body: 'What put you off?' };
const language = {
  render_ready: service,
  render_failed: service,
  preview_followup: { ...letter, body: '{seen}', seen: 'You saw it.', seenPiece: 'Saw {piece}.' },
  checkout_question: letter,
  first_model_question: { ...letter, made: '', madePiece: '' },
  recommend_question: letter,
  preview_second: { ...letter, subject: 'Question again' },
  checkout_second: letter,
  first_model_second: letter,
  footer: { reason: 'You have an account.', unsubscribe: 'No more questions' },
};
const texts: ServiceEmailTexts = {
  en: language,
  es: { ...language, preview_followup: { ...language.preview_followup, subject: 'Pregunta' } },
};

const ids: string[] = [];
const emails: string[] = [];
const sent: { to: string[]; subject: string }[] = [];
const provider = vi.fn<typeof fetch>();
const at = (ms: number) => vi.setSystemTime(new Date(+now + ms));
const run = async () => {
  for (const userId of ids) await runServiceEmails(texts, provider, { userId });
};

async function account(data: Partial<Prisma.UserCreateInput> = {}) {
  const id = `old_${randomUUID()}`;
  const user = await db().user.create({
    data: {
      id,
      email: `${id}@example.com`,
      name: 'Test',
      emailVerified: true,
      createdAt: new Date(+now - 40 * DAY + ids.length * MINUTE),
      ...data,
    },
  });
  ids.push(id);
  emails.push(user.email);
  vi.stubEnv('EMAIL_ALLOWED_RECIPIENTS', emails.join(','));
  return user;
}
const preview = (userId: string, data: Partial<Prisma.RenderUncheckedCreateInput> = {}) =>
  db().render.create({
    data: {
      userId,
      status: 'preview_ready',
      sourceKey: 'private/source',
      previewCompletedAt: new Date(+now - 30 * DAY),
      ...data,
    },
  });
async function unasked(data: Partial<Prisma.UserCreateInput> = {}) {
  const user = await account(data);
  return { user, render: await preview(user.id) };
}
const followups = (userId?: string) =>
  db().serviceEmailDelivery.findMany({
    where: { userId: userId ?? { in: ids }, purpose: 'preview_followup' },
    orderBy: [{ nextAttemptAt: 'asc' }, { userId: 'asc' }],
  });
const purchase = (userId: string, status = 'paid') =>
  db().purchase.create({
    data: {
      userId,
      stripeSessionId: `cs_${randomUUID()}`,
      packId: 'payg',
      credits: 500,
      amountCents: 500,
      status,
      paidAt: new Date(),
    },
  });
const delivery = (
  user: { id: string; email: string },
  purpose: string,
  data: Partial<Prisma.ServiceEmailDeliveryUncheckedCreateInput> = {},
) =>
  db().serviceEmailDelivery.create({
    data: {
      userId: user.id,
      email: user.email,
      purpose,
      dedupeKey: `${purpose}:${user.id}`,
      expiresAt: new Date(+now + DAY),
      ...data,
    },
  });
const subscription = (user: { id: string; email: string }, status: string) =>
  db().emailSubscription.create({
    data: {
      userId: user.id,
      email: user.email,
      status,
      locale: 'en',
      route: 'general',
      timezone: 'UTC',
      consentVersion: 'v1',
      consentNonce: randomUUID(),
      unsubscribeNonce: randomUUID(),
      requestedAt: now,
      confirmExpiresAt: now,
      expiresAt: now,
    },
  });
type Unasked = Awaited<ReturnType<typeof unasked>>;

describe.skipIf(!url)('old previews nobody asked about: scratch DB and fake transport only', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(now);
    sent.length = 0;
    provider.mockReset().mockImplementation(async (_url, init) => {
      sent.push(JSON.parse(String(init?.body)));
      return Response.json({ id: `provider-${randomUUID()}` });
    });
    for (const [key, value] of Object.entries({
      VERCEL_ENV: 'production',
      FEEDBACK_EMAILS_ENABLED: 'true',
      SERVICE_EMAIL_ENABLED: 'true',
      SERVICE_EMAIL_ENCRYPTION_SECRET: 'test-feedback-encryption-secret-not-production-123',
      RESEND_API_KEY: 'test-api-key',
      RESEND_WEBHOOK_SECRET: 'whsec_test',
      EMAIL_FROM: 'Team <hello@example.com>',
      EMAIL_REPLY_TO: 'help@example.com',
      EMAIL_LEGAL_IDENTITY: 'Example address',
      EMAIL_ALLOWED_RECIPIENTS: 'nobody@example.com',
      OUTREACH_EMAIL_FROM: '',
      OUTREACH_EMAIL_REPLY_TO: '',
      APP_URL: 'https://example.com',
      ADMIN_EMAILS: 'boss@example.com',
      ANALYTICS_EXCLUDE_EMAILS: '@team.example.com',
    }))
      vi.stubEnv(key, value);
  });
  afterEach(async () => {
    await db().serviceEmailSuppression.deleteMany({ where: { email: { in: emails.splice(0) } } });
    await db().render.deleteMany({ where: { userId: { in: ids } } });
    await db().user.deleteMany({ where: { id: { in: ids.splice(0) } } });
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('asks about the latest finished preview, once, in the language of each account', async () => {
    const chosen = await account({ landing_path: '/de/preise' });
    await preview(chosen.id, { previewCompletedAt: new Date(+now - 31 * DAY) });
    const latest = await preview(chosen.id, { notificationLocale: 'es' });
    await preview(chosen.id, { deletedAt: now, previewCompletedAt: new Date(+now - 2 * DAY) });
    await preview(chosen.id, { previewCompletedAt: new Date(+now - DAY + 1000) });
    const landed = await unasked({ landing_path: '/fr/tarifs' });
    const unknown = await unasked();

    expect(await loadOldPreviews()).toEqual({
      isAvailable: true,
      total: 3,
      locales: [
        { locale: 'en', total: 1 },
        { locale: 'es', total: 1 },
        { locale: 'fr', total: 1 },
      ],
      hours: 1,
    });
    expect(await queueOldPreviews()).toBe(3);
    expect(await followups(chosen.id)).toMatchObject([
      { locale: 'es', renderId: latest.id, email: chosen.email, status: 'queued' },
    ]);
    expect(await followups(landed.user.id)).toMatchObject([
      { locale: 'fr', renderId: landed.render.id },
    ]);
    expect(await followups(unknown.user.id)).toMatchObject([{ locale: 'en' }]);
    expect(await loadOldPreviews()).toMatchObject({ total: 0, locales: [], hours: 0 });

    await run();
    expect(sent.map((mail) => [mail.to[0], mail.subject]).sort()).toEqual(
      [
        [chosen.email, 'Pregunta'],
        [landed.user.email, 'Question'],
        [unknown.user.email, 'Question'],
      ].sort(),
    );
  });

  it.each<[string, (old: Unasked) => Promise<unknown>]>([
    [
      'has an unverified address',
      ({ user }) => db().user.update({ where: { id: user.id }, data: { emailVerified: false } }),
    ],
    [
      'finished the preview less than a day ago',
      ({ render }) =>
        db().render.update({
          where: { id: render.id },
          data: { previewCompletedAt: new Date(+now - DAY + 1000) },
        }),
    ],
    [
      'never finished the preview',
      ({ render }) =>
        db().render.update({ where: { id: render.id }, data: { previewCompletedAt: null } }),
    ],
    [
      'has only a failed render',
      ({ render }) => db().render.update({ where: { id: render.id }, data: { status: 'failed' } }),
    ],
    [
      'deleted the preview',
      ({ render }) => db().render.update({ where: { id: render.id }, data: { deletedAt: now } }),
    ],
    [
      'already got the email',
      ({ user }) => delivery(user, 'preview_followup', { status: 'delivered' }),
    ],
    [
      'had the email cancelled',
      ({ user }) => delivery(user, 'preview_followup', { status: 'cancelled' }),
    ],
    ['will be asked about a checkout', ({ user }) => delivery(user, 'checkout_question')],
    [
      'was asked about a checkout',
      ({ user }) =>
        delivery(user, 'checkout_question', { status: 'delivered', firstAttemptAt: now }),
    ],
    ['built a model', ({ user }) => preview(user.id, { status: 'ready', completedAt: now })],
    [
      'built a model and deleted it',
      ({ user }) => preview(user.id, { status: 'ready', completedAt: now, deletedAt: now }),
    ],
    ['is building a model', ({ user }) => preview(user.id, { status: 'rendering' })],
    ['bought credits', ({ user }) => purchase(user.id)],
    [
      'bought credits through Shopify',
      ({ user }) =>
        db().shopifyPurchase.create({
          data: {
            userId: user.id,
            shop: 'test.myshopify.com',
            chargeId: randomUUID(),
            credits: 500,
            amountCents: 500,
            status: 'active',
          },
        }),
    ],
    [
      'subscribes',
      ({ user }) =>
        db().user.update({ where: { id: user.id }, data: { subscriptionStatus: 'past_due' } }),
    ],
    [
      'refused these emails',
      ({ user }) => db().user.update({ where: { id: user.id }, data: { feedbackOptOutAt: now } }),
    ],
    [
      'is the account of a Shopify shop',
      ({ user }) =>
        db().user.update({
          where: { id: user.id },
          data: { shopifyShop: `${user.id}.myshopify.com` },
        }),
    ],
    ['left the educational series', ({ user }) => subscription(user, 'unsubscribed')],
    ['complained about the educational series', ({ user }) => subscription(user, 'suppressed')],
    [
      'bounced',
      ({ user }) =>
        db().serviceEmailSuppression.create({ data: { email: user.email, reason: 'bounced' } }),
    ],
    [
      'was contacted',
      ({ user }) => db().customerContact.create({ data: { userId: user.id, status: 'contacted' } }),
    ],
    [
      'was left for later',
      ({ user }) => db().customerContact.create({ data: { userId: user.id, status: 'snoozed' } }),
    ],
    [
      'waits for our answer',
      async ({ user }) => {
        await db().customerContact.create({ data: { userId: user.id, status: 'to_contact' } });
        await db().customerReply.create({
          data: { providerId: randomUUID(), userId: user.id, email: user.email, receivedAt: now },
        });
      },
    ],
  ])('leaves out an account that %s', async (_why, change) => {
    const kept = await unasked();
    await change(await unasked());
    expect(await loadOldPreviews()).toMatchObject({ total: 1 });
    expect(await queueOldPreviews()).toBe(1);
    expect((await followups()).filter((row) => row.status === 'queued')).toMatchObject([
      { userId: kept.user.id },
    ]);
  });

  it.each([
    ['an admin', 'Boss@example.com'],
    ['the team, by domain', 'someone@team.example.com'],
    ['a reserved address', `${randomUUID()}@shop.invalid`],
  ])('leaves out %s', async (_who, email) => {
    await unasked({ email });
    expect(await loadOldPreviews()).toMatchObject({ total: 0 });
    expect(await queueOldPreviews()).toBe(0);
  });

  it('leaves out an address the allowlist would refuse', async () => {
    const { user } = await unasked();
    vi.stubEnv('EMAIL_ALLOWED_RECIPIENTS', 'nobody@example.com');
    expect(await loadOldPreviews()).toMatchObject({ total: 0 });
    expect(await queueOldPreviews()).toBe(0);
    expect(await followups(user.id)).toEqual([]);
  });

  it('keeps people who ended a plan, got a refund, pause the series or are only flagged', async () => {
    await unasked({ subscriptionStatus: 'canceled' });
    await purchase((await unasked()).user.id, 'refunded');
    await subscription((await unasked()).user, 'active');
    await db().customerContact.create({
      data: { userId: (await unasked()).user.id, status: 'to_contact' },
    });
    expect(await loadOldPreviews()).toMatchObject({ total: 4 });
    expect(await queueOldPreviews()).toBe(4);
    await run();
    expect(sent).toHaveLength(4);
  });

  it('queues nobody twice, from a second click or two admins at once', async () => {
    for (let i = 0; i < 12; i++) await unasked();
    expect(await loadOldPreviews()).toMatchObject({ total: 12 });
    const counts = await Promise.all([queueOldPreviews(), queueOldPreviews(), queueOldPreviews()]);
    expect(counts.reduce<number>((sum, count) => sum + (count ?? 0), 0)).toBe(12);
    expect(await queueOldPreviews()).toBe(0);
    const rows = await followups();
    expect(rows).toHaveLength(12);
    expect(new Set(rows.map((row) => row.userId)).size).toBe(12);
  });

  it('spreads them over the worker runs, each with two days to leave', async () => {
    for (let i = 0; i < 12; i++) await unasked();
    expect(await loadOldPreviews()).toMatchObject({ total: 12, hours: 2 });
    await queueOldPreviews();
    const rows = await followups();
    expect(rows.map((row) => (+row.nextAttemptAt - +now) / MINUTE)).toEqual([
      0, 0, 0, 0, 0, 30, 30, 30, 30, 30, 60, 60,
    ]);
    for (const row of rows) expect(+row.expiresAt - +row.nextAttemptAt).toBe(2 * DAY);
    const leaving: number[] = [];
    for (const minutes of [0, 30, 60, 90]) {
      at(minutes * MINUTE);
      await run();
      leaving.push(sent.length);
    }
    expect(leaving).toEqual([5, 10, 12, 12]);
  });

  it('sends nothing to someone who buys between the click and the send', async () => {
    const [buyer, other] = [await unasked(), await unasked()];
    expect(await queueOldPreviews()).toBe(2);
    await purchase(buyer.user.id);
    await run();
    expect(sent.map((mail) => mail.to[0])).toEqual([other.user.email]);
    expect(await followups(buyer.user.id)).toMatchObject([{ status: 'cancelled' }]);
  });

  it('is followed by the second email five days later, unless they answer', async () => {
    const [silent, answered] = [await unasked(), await unasked()];
    await queueOldPreviews();
    await run();
    at(DAY);
    await db().customerReply.create({
      data: {
        providerId: randomUUID(),
        userId: answered.user.id,
        email: answered.user.email,
        receivedAt: new Date(),
      },
    });
    sent.length = 0;
    at(5 * DAY - MINUTE);
    await run();
    expect(sent).toEqual([]);
    at(5 * DAY);
    await run();
    expect(sent.map((mail) => [mail.to[0], mail.subject])).toEqual([
      [silent.user.email, 'Question again'],
    ]);
  });

  it.each([
    ['there is no sender', 'RESEND_API_KEY', ''],
    ['service email is off', 'SERVICE_EMAIL_ENABLED', 'false'],
    ['feedback emails are off', 'FEEDBACK_EMAILS_ENABLED', 'false'],
  ])('says so and queues nothing when %s', async (_why, key, value) => {
    const { user } = await unasked();
    vi.stubEnv(key, value);
    const state = await loadOldPreviews();
    expect(state.isAvailable).toBe(false);
    expect(state.total).toBeGreaterThanOrEqual(1);
    expect(await queueOldPreviews()).toBeNull();
    expect(await followups(user.id)).toEqual([]);
  });
});
