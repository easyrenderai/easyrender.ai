import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import { pricingFor } from '@easyrender/harness';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  label: vi.fn(async () => null as string | null),
  session: vi.fn(),
  report: vi.fn(),
}));
vi.mock('./mailing/piece-label', () => ({ labelPiece: mocks.label }));
vi.mock('./report', () => ({ reportError: mocks.report }));
vi.mock('./pricing-experiment', async (original) => ({
  ...(await original<typeof import('./pricing-experiment')>()),
  assignedPricing: async () => 'test',
}));
vi.mock('stripe', () => ({
  default: class {
    prices = {
      retrieve: async (id: string) => ({
        id,
        active: true,
        currency: 'usd',
        billing_scheme: 'per_unit',
        transform_quantity: null,
        unit_amount: id.includes('payg')
          ? pricingFor('test').creditUsd * 100
          : pricingFor('test').plans.pro.priceCents,
        recurring: id.includes('payg')
          ? null
          : { interval: 'month', interval_count: 1, usage_type: 'licensed' },
      }),
    };
    checkout = { sessions: { create: mocks.session } };
  },
}));

import { createCheckoutDetails } from './billing';
import {
  FEEDBACK_COPY_VERSION,
  type FeedbackEmailTexts,
  optOutOfFeedback,
  queueCheckoutQuestion,
  queueFirstModelQuestions,
  queuePreviewFollowup,
} from './feedback-email';
import { makeFeedbackToken, makeMailToken } from './mailing/security';
import { runServiceEmails, type ServiceEmailTexts } from './service-email';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('A local scratch database is required');
  process.env.DATABASE_URL = url;
}
const HOUR = 3600000;
const DAY = 24 * HOUR;
// Years after any other suite's clock, and `run` only touches these accounts: the suites share one
// database, and a worker sends whatever is due.
const now = new Date('2041-11-16T02:00:00Z');
const secret = 'test-feedback-encryption-secret-not-production-123';
const service = { subject: 'Service', body: 'Service body', action: 'Open' };
const copy = { preheader: 'Preheader' };
const feedback: FeedbackEmailTexts = {
  preview_followup: {
    ...copy,
    subject: 'Preview',
    body: 'Hi.\n\n{seen}\n\nBye.',
    seen: 'You saw your views.',
    seenPiece: 'You saw the views of a photo {piece}.',
    ps: 'P.S. Still saved:',
    action: 'back to my views',
  },
  checkout_question: {
    ...copy,
    subject: 'Checkout',
    body: 'What stopped you?',
    ps: 'P.S. Pick up here:',
    action: 'back',
  },
  first_model_question: {
    ...copy,
    subject: 'First model',
    body: 'Hi.\n\n{made}\n\nWhy?',
    made: 'You made your first model.',
    madePiece: 'You made the model {piece}.',
  },
  recommend_question: { ...copy, subject: 'Recommend', body: 'From 0 to 10?' },
  preview_second: { ...copy, subject: 'Preview again', body: 'Send me the photo.' },
  checkout_second: { ...copy, subject: 'Checkout again', body: 'Was it one of these?' },
  first_model_second: {
    ...copy,
    subject: 'First model again',
    body: 'Put it on the floor.',
    ps: 'P.S. Your model:',
    action: 'open my model',
  },
  footer: { reason: 'You have an account.', unsubscribe: 'No more questions' },
};
const language = { render_ready: service, render_failed: service, ...feedback };
const texts: ServiceEmailTexts = { en: language, es: language };

type Mail = {
  from: string;
  reply_to: string;
  subject: string;
  text: string;
  html: string;
  headers: Record<string, string>;
};
const sent: Mail[] = [];
const provider = vi.fn<typeof fetch>();
const ids: string[] = [];
const at = (ms: number) => vi.setSystemTime(new Date(+now + ms));
const run = async () => {
  for (const userId of ids) await runServiceEmails(texts, provider, { userId });
};
const runDaily = async (from: number, to: number) => {
  for (let day = from; day <= to; day++) {
    at(day * DAY);
    await run();
  }
};
const subjects = () => sent.map((mail) => mail.subject);

async function account(
  data: { emailVerified?: boolean; email?: string; shopifyShop?: string } = {},
) {
  const id = `fb_${randomUUID()}`;
  ids.push(id);
  return db().user.create({
    data: { id, email: `${id}@example.com`, name: 'Test', emailVerified: true, ...data },
  });
}
const render = (userId: string, status: 'ready' | 'preview_ready', finishedAt = new Date()) =>
  db().render.create({
    data: {
      userId,
      status,
      sourceKey: 'private/source',
      ...(status === 'ready'
        ? { glbKey: 'private/model.glb', completedAt: finishedAt }
        : { previewCompletedAt: finishedAt }),
    },
  });
const statuses = async (userId: string) =>
  Object.fromEntries(
    (await db().serviceEmailDelivery.findMany({ where: { userId } })).map((row) => [
      row.purpose,
      row.status,
    ]),
  );
const delivery = (userId: string, purpose: string) =>
  db().serviceEmailDelivery.findUniqueOrThrow({ where: { dedupeKey: `${purpose}:${userId}` } });
const pay = (userId: string, status = 'paid') =>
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
const reply = (userId: string) =>
  db().customerReply.create({
    data: {
      providerId: randomUUID(),
      userId,
      email: `${userId}@example.com`,
      receivedAt: new Date(),
    },
  });
const contact = (userId: string, status: string) =>
  db().customerContact.create({ data: { userId, status } });

describe.skipIf(!url)('feedback emails: scratch DB and fake transport only', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(now);
    sent.length = 0;
    mocks.label.mockReset().mockResolvedValue(null);
    mocks.report.mockReset();
    mocks.session
      .mockReset()
      .mockImplementation(async () => ({ id: `cs_${randomUUID()}`, url: 'https://pay.example' }));
    provider.mockReset().mockImplementation(async (_url, init) => {
      sent.push(JSON.parse(String(init?.body)));
      return Response.json({ id: `provider-${randomUUID()}` });
    });
    for (const [key, value] of Object.entries({
      VERCEL_ENV: 'production',
      FEEDBACK_EMAILS_ENABLED: 'true',
      SERVICE_EMAIL_ENABLED: 'true',
      SERVICE_EMAIL_ENCRYPTION_SECRET: secret,
      EMAIL_ONBOARDING_ENABLED: 'false',
      EMAIL_TOKEN_SECRET: '',
      RESEND_API_KEY: 'test-api-key',
      RESEND_WEBHOOK_SECRET: 'whsec_test',
      EMAIL_FROM: 'Team <hello@example.com>',
      EMAIL_REPLY_TO: 'help@example.com',
      EMAIL_LEGAL_IDENTITY: 'Example address',
      EMAIL_ALLOWED_RECIPIENTS: '',
      OUTREACH_EMAIL_FROM: '',
      OUTREACH_EMAIL_REPLY_TO: '',
      APP_URL: 'https://example.com',
      STRIPE_SECRET_KEY: 'local-only',
      STRIPE_PRICE_PAYG_TEST: 'price_payg_test',
      STRIPE_PRICE_PRO_TEST: 'price_pro_test',
    }))
      vi.stubEnv(key, value);
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await db().render.deleteMany({ where: { userId: { in: ids } } });
    await db().user.deleteMany({ where: { id: { in: ids.splice(0) } } });
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  describe('after a checkout', () => {
    it.each([{ plan: 'payg', credits: 500 }, { plan: 'pro' }])(
      'asks once, a day after an unpaid checkout, in its language: %o',
      async (body) => {
        const user = await account();
        await createCheckoutDetails(user.id, body, { locale: 'es' });
        at(HOUR);
        await createCheckoutDetails(user.id, body, { locale: 'es' });
        expect(await delivery(user.id, 'checkout_question')).toMatchObject({
          locale: 'es',
          nextAttemptAt: new Date(+now + DAY),
        });
        at(DAY - 1000);
        await run();
        expect(sent).toHaveLength(0);
        at(DAY);
        await run();
        expect(subjects()).toEqual(['Checkout']);
        expect(sent[0].text).toContain('P.S. Pick up here:\nhttps://example.com/credits?locale=es');
        at(30 * DAY);
        await createCheckoutDetails(user.id, body, { locale: 'es' });
        at(32 * DAY);
        await run();
        expect(sent).toHaveLength(1);
      },
    );

    it('stays quiet for someone who paid since, even if it was refunded, or subscribes', async () => {
      const [paid, refunded, subscribed, earlier] = await Promise.all([
        account(),
        account(),
        account(),
        account(),
      ]);
      at(-DAY);
      await pay(earlier.id);
      at(0);
      for (const user of [paid, refunded, subscribed, earlier])
        await queueCheckoutQuestion(user.id);
      at(HOUR);
      await pay(paid.id);
      await pay(refunded.id, 'refunded');
      await db().user.update({
        where: { id: subscribed.id },
        data: { subscriptionStatus: 'active' },
      });
      at(DAY);
      await run();
      expect(await statuses(paid.id)).toEqual({ checkout_question: 'cancelled' });
      expect(await statuses(refunded.id)).toEqual({ checkout_question: 'cancelled' });
      expect(await statuses(subscribed.id)).toEqual({ checkout_question: 'cancelled' });
      // A purchase from before this checkout does not answer why this one was left.
      expect(await statuses(earlier.id)).toMatchObject({ checkout_question: 'accepted' });
    });

    it('never costs a checkout when the email cannot be planned', async () => {
      const user = await account();
      vi.spyOn(db().serviceEmailDelivery, 'createMany').mockRejectedValue(new Error('Down'));
      const checkout = await createCheckoutDetails(user.id, { plan: 'payg', credits: 500 });
      expect(checkout.url).toBe('https://pay.example');
      expect(mocks.report).toHaveBeenCalledOnce();
      expect(JSON.stringify(mocks.report.mock.calls)).not.toContain(user.email);
    });
  });

  describe('after the first model', () => {
    it('asks two days later and, on day nine, whether they would recommend us', async () => {
      const user = await account();
      const model = await render(user.id, 'ready');
      await queueFirstModelQuestions(model.id);
      mocks.label.mockResolvedValue('of your oak chair');
      at(2 * DAY - 1000);
      await run();
      expect(sent).toHaveLength(0);
      at(2 * DAY);
      await run();
      expect(subjects()).toEqual(['First model']);
      expect(sent[0].text).toContain('Hi.\n\nYou made the model of your oak chair.\n\nWhy?');
      at(9 * DAY);
      await run();
      expect(subjects()).toEqual(['First model', 'Recommend']);
      expect(mocks.label).toHaveBeenCalledOnce();
    });

    it('does not write to an account that already had a model, even a deleted one', async () => {
      const user = await account();
      const old = await render(user.id, 'ready', new Date(+now - 90 * DAY));
      await db().render.update({ where: { id: old.id }, data: { deletedAt: now } });
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      expect(await statuses(user.id)).toEqual({});
    });

    it('picks exactly one first model when two finish together', async () => {
      const user = await account();
      const models = [await render(user.id, 'ready', now), await render(user.id, 'ready', now)];
      await Promise.all(models.map((model) => queueFirstModelQuestions(model.id)));
      expect(await statuses(user.id)).toEqual({
        first_model_question: 'queued',
        recommend_question: 'queued',
      });
    });

    it('keeps the general wording, and leaves the photo alone, once the model is deleted', async () => {
      const user = await account();
      const model = await render(user.id, 'ready');
      await queueFirstModelQuestions(model.id);
      await db().render.update({ where: { id: model.id }, data: { deletedAt: now } });
      at(2 * DAY);
      await run();
      expect(sent[0].text).toContain('You made your first model.');
      expect(mocks.label).not.toHaveBeenCalled();
    });
  });

  describe('the switch', () => {
    it('is on when nothing is set', async () => {
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', undefined);
      const user = await account();
      await queueCheckoutQuestion(user.id);
      at(DAY);
      await run();
      expect(subjects()).toEqual(['Checkout']);
    });

    it('plans none of the new questions while it is off, and keeps the preview follow-up', async () => {
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'false');
      const user = await account();
      await queueCheckoutQuestion(user.id);
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      expect(await statuses(user.id)).toEqual({});
      const other = await account();
      await queuePreviewFollowup((await render(other.id, 'preview_ready')).id);
      at(DAY);
      await run();
      expect(subjects()).toEqual(['Preview']);
    });

    it('sends nothing planned before it was turned off', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'false');
      at(DAY);
      await run();
      expect(sent).toHaveLength(0);
      expect(await statuses(user.id)).toEqual({ checkout_question: 'cancelled' });
    });
  });

  describe('one at a time', () => {
    it('makes a second email wait three days instead of dropping it', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      at(1.5 * DAY);
      await queueCheckoutQuestion(user.id);
      at(2 * DAY);
      await run();
      at(2.5 * DAY);
      await run();
      expect(subjects()).toEqual(['First model']);
      expect(await delivery(user.id, 'checkout_question')).toMatchObject({
        status: 'queued',
        nextAttemptAt: new Date(+now + 5 * DAY),
        expiresAt: new Date(+now + 7 * DAY),
      });
      at(5 * DAY);
      await run();
      expect(subjects()).toEqual(['First model', 'Checkout']);
    });

    it('sends one of two due together, even from concurrent runs', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      at(DAY);
      await queueCheckoutQuestion(user.id);
      at(2 * DAY);
      await Promise.all([run(), run(), run()]);
      expect(sent).toHaveLength(1);
      expect(Object.values(await statuses(user.id)).sort()).toEqual([
        'accepted',
        'queued',
        'queued',
        // The second email of the pair, planned for five days later.
        'queued',
      ]);
    });

    it('retries a failed attempt without treating it as another email', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      provider.mockResolvedValueOnce(new Response(null, { status: 503 }));
      at(DAY);
      await run();
      expect(await statuses(user.id)).toEqual({ checkout_question: 'retry' });
      at(DAY + HOUR);
      await run();
      expect(await statuses(user.id)).toMatchObject({ checkout_question: 'accepted' });
    });

    it('asks about the checkout instead of the preview', async () => {
      const user = await account();
      await queuePreviewFollowup((await render(user.id, 'preview_ready')).id);
      at(HOUR);
      await queueCheckoutQuestion(user.id);
      at(DAY);
      await run();
      expect(await statuses(user.id)).toEqual({
        preview_followup: 'cancelled',
        checkout_question: 'queued',
      });
      at(DAY + HOUR);
      await run();
      expect(subjects()).toEqual(['Checkout']);
    });

    it('sends the preview follow-up when the checkout question is switched off', async () => {
      const user = await account();
      await queuePreviewFollowup((await render(user.id, 'preview_ready')).id);
      await queueCheckoutQuestion(user.id);
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'false');
      at(DAY);
      await run();
      expect(subjects()).toEqual(['Preview']);
    });
  });

  describe('the one second email', () => {
    /** Sends the first email of a pair and returns when Resend took it. */
    async function askFirst(purpose: 'preview' | 'checkout' | 'first_model', userId: string) {
      const start = Date.now();
      const model =
        purpose === 'checkout'
          ? null
          : await render(userId, purpose === 'preview' ? 'preview_ready' : 'ready');
      if (purpose === 'preview') await queuePreviewFollowup(model?.id ?? '');
      else if (purpose === 'first_model') await queueFirstModelQuestions(model?.id ?? '');
      else await queueCheckoutQuestion(userId);
      vi.setSystemTime(start + (purpose === 'first_model' ? 2 : 1) * DAY + 5 * HOUR);
      await run();
      return { sentAt: Date.now(), renderId: model?.id ?? null };
    }

    it.each([
      ['preview', 'preview_followup', 'Preview'],
      ['checkout', 'checkout_question', 'Checkout'],
      ['first_model', 'first_model_question', 'First model'],
    ] as const)(
      'leaves five days after the first one was accepted, in its language: %s',
      async (pair, first, subject) => {
        const user = await account();
        await db().user.update({ where: { id: user.id }, data: { landing_path: '/es/precios' } });
        const { sentAt, renderId } = await askFirst(pair, user.id);
        expect(await statuses(user.id)).toMatchObject({ [first]: 'accepted' });
        expect(await delivery(user.id, `${pair}_second`)).toMatchObject({
          status: 'queued',
          locale: 'es',
          renderId,
          nextAttemptAt: new Date(sentAt + 5 * DAY),
          expiresAt: new Date(sentAt + 7 * DAY),
        });
        vi.setSystemTime(sentAt + 5 * DAY - 1000);
        await run();
        expect(subjects()).toEqual([subject]);
        vi.setSystemTime(sentAt + 5 * DAY);
        await run();
        expect(subjects()).toEqual([subject, `${subject} again`]);
        // One link to the model in the email about it; in the others, only the way out.
        const links = [...sent[1].html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
        expect(links).toHaveLength(pair === 'first_model' ? 2 : 1);
        expect(links.at(-1)).toContain('/email/feedback?token=');
        if (pair === 'first_model')
          expect(sent[1].text).toContain(
            `P.S. Your model:\nhttps://example.com/account?next=${encodeURIComponent(`/r/${renderId}`)}&locale=es`,
          );
        vi.setSystemTime(sentAt + 60 * DAY);
        await run();
        expect(sent).toHaveLength(2);
      },
    );

    it.each([
      ['preview', 'preview_second'],
      ['checkout', 'checkout_second'],
      ['first_model', 'first_model_second'],
    ] as const)(
      'is cancelled by a reply to the first one, whatever the follow-up says: %s',
      async (pair, second) => {
        const user = await account();
        const { sentAt } = await askFirst(pair, user.id);
        vi.setSystemTime(sentAt + DAY);
        await reply(user.id);
        vi.setSystemTime(sentAt + 5 * DAY);
        await run();
        expect(sent).toHaveLength(1);
        expect(await statuses(user.id)).toMatchObject({ [second]: 'cancelled' });
      },
    );

    it('still goes to someone who wrote only before the first one', async () => {
      const user = await account();
      await reply(user.id);
      const { sentAt } = await askFirst('checkout', user.id);
      vi.setSystemTime(sentAt + 5 * DAY);
      await run();
      expect(subjects()).toEqual(['Checkout', 'Checkout again']);
    });

    it('does not follow the recommendation question', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      await db().serviceEmailDelivery.update({
        where: { dedupeKey: `first_model_question:${user.id}` },
        data: { status: 'cancelled' },
      });
      at(9 * DAY);
      await run();
      expect(await statuses(user.id)).toEqual({
        first_model_question: 'cancelled',
        recommend_question: 'accepted',
      });
    });

    it('is planned only once the first one is accepted, and only if it had these texts', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      provider.mockResolvedValueOnce(new Response(null, { status: 503 }));
      at(DAY);
      await run();
      expect(await statuses(user.id)).toEqual({ checkout_question: 'retry' });
      // Written before these rules, sent after them.
      await db().serviceEmailDelivery.update({
        where: { dedupeKey: `checkout_question:${user.id}` },
        data: { copyVersion: null },
      });
      at(DAY + HOUR);
      await run();
      expect(await statuses(user.id)).toEqual({ checkout_question: 'accepted' });
    });

    it('is off with the switch, the one after a preview included', async () => {
      const [before, after] = [await account(), await account()];
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'false');
      await askFirst('preview', before.id);
      expect(await statuses(before.id)).toEqual({ preview_followup: 'accepted' });
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'true');
      const { sentAt } = await askFirst('preview', after.id);
      vi.stubEnv('FEEDBACK_EMAILS_ENABLED', 'false');
      vi.setSystemTime(sentAt + 5 * DAY);
      await run();
      expect(await statuses(after.id)).toEqual({
        preview_followup: 'accepted',
        preview_second: 'cancelled',
      });
    });

    it.each([
      ['preview', 'built', (id: string) => render(id, 'ready')],
      ['preview', 'paid', (id: string) => pay(id)],
      ['preview', 'reached a checkout', (id: string) => queueCheckoutQuestion(id)],
      ['checkout', 'paid', (id: string) => pay(id, 'refunded')],
      [
        'checkout',
        'subscribed',
        (id: string) =>
          db().user.update({ where: { id }, data: { subscriptionStatus: 'trialing' } }),
      ],
      [
        'first_model',
        'deleted it',
        (userId: string) =>
          db().render.updateMany({ where: { userId }, data: { deletedAt: new Date() } }),
      ],
      ['first_model', 'got a reply', (id: string) => contact(id, 'contacted')],
      ['checkout', 'refused', (id: string) => optOutOfFeedback(makeFeedbackToken(id, secret))],
    ] as const)('is cancelled when they no longer need it: %s, %s', async (pair, _why, change) => {
      const user = await account();
      const { sentAt } = await askFirst(pair, user.id);
      vi.setSystemTime(sentAt + 4.5 * DAY);
      await change(user.id);
      vi.setSystemTime(sentAt + 5 * DAY);
      await run();
      expect(await statuses(user.id)).toMatchObject({ [`${pair}_second`]: 'cancelled' });
      expect(sent).toHaveLength(1);
    });

    it('counts a payment made between the checkout and the first question', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      at(DAY);
      await run();
      // Recorded late: the money moved before the question left.
      const purchase = await pay(user.id);
      await db().purchase.update({
        where: { id: purchase.id },
        data: { paidAt: new Date(+now + HOUR) },
      });
      at(6 * DAY);
      await run();
      expect(await statuses(user.id)).toMatchObject({ checkout_second: 'cancelled' });
    });

    it('still goes to a buyer who left a later checkout', async () => {
      const user = await account();
      await pay(user.id);
      at(HOUR);
      const { sentAt } = await askFirst('checkout', user.id);
      vi.setSystemTime(sentAt + 5 * DAY);
      await run();
      expect(subjects()).toEqual(['Checkout', 'Checkout again']);
    });

    it('is dropped when it is more than two days late', async () => {
      const user = await account();
      const { sentAt } = await askFirst('checkout', user.id);
      vi.setSystemTime(sentAt + 7 * DAY + 1000);
      await run();
      expect(await statuses(user.id)).toMatchObject({ checkout_second: 'cancelled' });
      expect(sent).toHaveLength(1);
    });

    it('happens once per account for ever: the first to leave cancels the others', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      await runDaily(1, 4);
      await queueCheckoutQuestion(user.id);
      await runDaily(5, 20);
      expect(subjects()).toEqual(['First model', 'Checkout', 'First model again', 'Recommend']);
      expect(await statuses(user.id)).toMatchObject({
        first_model_second: 'accepted',
        checkout_second: 'cancelled',
      });
    });

    it('leaves room for another one when the first planned is cancelled', async () => {
      const user = await account();
      const model = await render(user.id, 'ready');
      await queueFirstModelQuestions(model.id);
      at(2 * DAY);
      await run();
      await queueCheckoutQuestion(user.id);
      await db().render.update({ where: { id: model.id }, data: { deletedAt: new Date() } });
      await runDaily(3, 20);
      expect(await statuses(user.id)).toMatchObject({
        first_model_second: 'cancelled',
        checkout_second: 'accepted',
      });
    });

    it('sends one of two due together from concurrent runs, and cancels the other', async () => {
      const users = [await account(), await account(), await account()];
      for (const user of users) await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      at(2 * DAY);
      await run();
      for (const user of users) await queueCheckoutQuestion(user.id);
      await runDaily(3, 5);
      at(8.5 * DAY);
      await db().serviceEmailDelivery.updateMany({
        where: { userId: { in: ids }, purpose: { in: ['first_model_second', 'checkout_second'] } },
        data: { nextAttemptAt: new Date(), expiresAt: new Date(Date.now() + DAY) },
      });
      sent.length = 0;
      await Promise.all([run(), run(), run(), run()]);
      expect(sent).toHaveLength(users.length);
      for (const user of users) {
        const { first_model_second, checkout_second } = await statuses(user.id);
        expect([first_model_second, checkout_second].sort()).toEqual(['accepted', 'cancelled']);
      }
    });

    it('waits for another worker that is claiming one for the same account', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      at(2 * DAY);
      await run();
      await queueCheckoutQuestion(user.id);
      await runDaily(3, 5);
      at(8.5 * DAY);
      await db().serviceEmailDelivery.update({
        where: { dedupeKey: `first_model_second:${user.id}` },
        data: { nextAttemptAt: new Date(), expiresAt: new Date(Date.now() + DAY) },
      });
      sent.length = 0;
      let running: Promise<void> | undefined;
      await db().$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "user" WHERE id = ${user.id} FOR UPDATE`;
        running = run();
        await new Promise((resolve) => setTimeout(resolve, 300));
        await tx.serviceEmailDelivery.update({
          where: { dedupeKey: `checkout_second:${user.id}` },
          data: {
            status: 'sending',
            firstAttemptAt: new Date(),
            leaseUntil: new Date(Date.now() + HOUR),
          },
        });
      });
      await running;
      expect(sent).toHaveLength(0);
      expect(await statuses(user.id)).toMatchObject({ first_model_second: 'cancelled' });
    });

    it('never undoes the first email when the second cannot be planned', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      vi.spyOn(db().serviceEmailDelivery, 'createMany').mockRejectedValue(new Error('Down'));
      at(DAY);
      await run();
      expect(await statuses(user.id)).toEqual({ checkout_question: 'accepted' });
      expect(mocks.report).toHaveBeenCalledOnce();
      expect(JSON.stringify(mocks.report.mock.calls)).not.toContain(user.email);
      at(2 * DAY);
      await run();
      expect(sent).toHaveLength(1);
    });
  });

  describe('who is never written to', () => {
    it('keeps the promise of the old follow-up: no more emails like it', async () => {
      const [promised, current] = [await account(), await account()];
      for (const user of [promised, current]) {
        await db().serviceEmailDelivery.create({
          data: {
            userId: user.id,
            email: user.email,
            purpose: 'preview_followup',
            dedupeKey: `preview_followup:${user.id}`,
            status: 'delivered',
            copyVersion: user === current ? FEEDBACK_COPY_VERSION : null,
            createdAt: new Date(+now - 60 * DAY),
            firstAttemptAt: new Date(+now - 60 * DAY),
            acceptedAt: new Date(+now - 60 * DAY),
            nextAttemptAt: new Date(+now - 60 * DAY),
            expiresAt: new Date(+now - 58 * DAY),
          },
        });
        await queueCheckoutQuestion(user.id);
        await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      }
      at(2 * DAY);
      await run();
      at(9 * DAY);
      await run();
      expect(await statuses(promised.id)).toEqual({
        preview_followup: 'delivered',
        checkout_question: 'cancelled',
        first_model_question: 'cancelled',
        recommend_question: 'cancelled',
      });
      expect(await statuses(current.id)).toMatchObject({ recommend_question: 'accepted' });
    });

    it('marks the new follow-up, which promises nothing, so it does not block the others', async () => {
      const user = await account();
      const preview = await render(user.id, 'preview_ready');
      await queuePreviewFollowup(preview.id);
      at(DAY);
      await run();
      expect((await delivery(user.id, 'preview_followup')).copyVersion).toBe(FEEDBACK_COPY_VERSION);
      at(3 * DAY);
      await queueCheckoutQuestion(user.id);
      at(4 * DAY);
      await run();
      expect(subjects()).toEqual(['Preview', 'Checkout']);
    });

    it.each(['contacted', 'snoozed'])(
      'leaves a customer someone already deals with alone: %s',
      async (status) => {
        const [question, preview] = [await account(), await account()];
        await queueCheckoutQuestion(question.id);
        await queuePreviewFollowup((await render(preview.id, 'preview_ready')).id);
        for (const user of [question, preview]) await contact(user.id, status);
        at(DAY);
        await run();
        expect(sent).toHaveLength(0);
        expect(await statuses(question.id)).toEqual({ checkout_question: 'cancelled' });
        expect(await statuses(preview.id)).toEqual({ preview_followup: 'cancelled' });
      },
    );

    it('still writes to a customer only marked to be contacted', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      await contact(user.id, 'to_contact');
      at(DAY);
      await run();
      expect(sent).toHaveLength(1);
    });

    it('does not start again when a customer in conversation writes back', async () => {
      const user = await account();
      await queueFirstModelQuestions((await render(user.id, 'ready')).id);
      // They were contacted, answered, and wait for us: `to_contact`, but with a reply behind it.
      await reply(user.id);
      await contact(user.id, 'to_contact');
      await runDaily(2, 10);
      expect(sent).toHaveLength(0);
      expect(await statuses(user.id)).toEqual({
        first_model_question: 'cancelled',
        recommend_question: 'cancelled',
      });
    });

    it('skips unverified, suppressed, changed and shop addresses', async () => {
      const unverified = await account({ emailVerified: false });
      const suppressed = await account();
      const changed = await account();
      const shop = await account({ shopifyShop: `${randomUUID()}.myshopify.com` });
      const internal = await account({ email: `shop-${randomUUID()}@shopify.invalid` });
      const everyone = [unverified, suppressed, changed, shop, internal];
      for (const user of everyone) await queueCheckoutQuestion(user.id);
      expect(await statuses(internal.id)).toEqual({});
      await db().serviceEmailSuppression.create({
        data: { email: suppressed.email, reason: 'bounced' },
      });
      await db().user.update({
        where: { id: changed.id },
        data: { email: `new-${changed.email}` },
      });
      at(DAY);
      await run();
      expect(sent).toHaveLength(0);
      for (const user of [unverified, suppressed, changed, shop])
        expect(await statuses(user.id)).toEqual({ checkout_question: 'cancelled' });
      await db().serviceEmailSuppression.delete({ where: { email: suppressed.email } });
    });

    it('counts leaving the educational series as a no', async () => {
      const user = await account();
      await queueCheckoutQuestion(user.id);
      await db().emailSubscription.create({
        data: {
          userId: user.id,
          email: user.email,
          locale: 'en',
          timezone: 'Europe/Madrid',
          route: 'general',
          consentVersion: 'test',
          requestedAt: now,
          confirmExpiresAt: now,
          status: 'unsubscribed',
          consentNonce: randomUUID(),
          unsubscribeNonce: randomUUID(),
          expiresAt: now,
        },
      });
      at(DAY);
      await run();
      expect(await statuses(user.id)).toEqual({ checkout_question: 'cancelled' });
    });
  });

  describe('opting out', () => {
    it('works from the link in the email, cancels what is planned and keeps service emails', async () => {
      const user = await account();
      const model = await render(user.id, 'ready');
      await queueFirstModelQuestions(model.id);
      at(2 * DAY);
      await run();
      const link = new URL(sent[0].text.match(/https:\S+\/email\/feedback\S+/)?.[0] ?? '');
      const oneClick = new URL(sent[0].headers['List-Unsubscribe'].slice(1, -1));
      expect(sent[0].headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
      expect(oneClick.pathname).toBe('/api/email/feedback');
      expect(oneClick.searchParams.get('token')).toBe(link.searchParams.get('token'));

      // The link outlives the switch: a reader can refuse while sending is off.
      vi.stubEnv('SERVICE_EMAIL_ENABLED', 'false');
      expect(await optOutOfFeedback(link.searchParams.get('token') ?? '')).toBe(true);
      vi.stubEnv('SERVICE_EMAIL_ENABLED', 'true');
      const refusedAt = (await db().user.findUniqueOrThrow({ where: { id: user.id } }))
        .feedbackOptOutAt;
      expect(refusedAt).toEqual(new Date());
      expect(await statuses(user.id)).toEqual({
        first_model_question: 'accepted',
        first_model_second: 'cancelled',
        recommend_question: 'cancelled',
      });

      at(3 * DAY);
      expect(await optOutOfFeedback(link.searchParams.get('token') ?? '')).toBe(true);
      expect(
        (await db().user.findUniqueOrThrow({ where: { id: user.id } })).feedbackOptOutAt,
      ).toEqual(refusedAt);

      await queueCheckoutQuestion(user.id);
      const { queueRenderServiceEmail } = await import('./service-email');
      await db().$transaction((tx) => queueRenderServiceEmail(model.id, tx));
      await run();
      at(4 * DAY);
      await run();
      expect(subjects()).toEqual(['First model', 'Service']);
    });

    it('refuses forged, altered and educational tokens', async () => {
      const user = await account();
      const token = makeFeedbackToken(user.id, secret);
      for (const bad of [
        '',
        'nonsense',
        `${token}x`,
        makeFeedbackToken(user.id, `${secret}-other`),
        makeMailToken(user.id, 'nonce', 'unsubscribe', secret),
      ])
        expect(await optOutOfFeedback(bad)).toBe(false);
      expect(
        (await db().user.findUniqueOrThrow({ where: { id: user.id } })).feedbackOptOutAt,
      ).toBeNull();
    });
  });

  describe('the sender', () => {
    it('is the personal one when both addresses are valid, else the service one', async () => {
      const [first, second] = [await account(), await account()];
      await queueCheckoutQuestion(first.id);
      vi.stubEnv('OUTREACH_EMAIL_FROM', 'Jorge <jorge@example.com>');
      vi.stubEnv('OUTREACH_EMAIL_REPLY_TO', 'jorge.reply@example.com');
      at(DAY);
      await run();
      expect(sent[0]).toMatchObject({
        from: 'Jorge <jorge@example.com>',
        reply_to: 'jorge.reply@example.com',
      });
      expect(sent[0]).not.toHaveProperty('bcc');
      vi.stubEnv('OUTREACH_EMAIL_REPLY_TO', '');
      await queueCheckoutQuestion(second.id);
      at(2 * DAY);
      await run();
      expect(sent[1]).toMatchObject({
        from: 'Team <hello@example.com>',
        reply_to: 'help@example.com',
      });
    });
  });

  describe('the preview follow-up', () => {
    it('goes out once per account, a day after its first angle views', async () => {
      const user = await account();
      const first = await render(user.id, 'preview_ready');
      await queuePreviewFollowup(first.id);
      await queuePreviewFollowup((await render(user.id, 'preview_ready')).id);
      await run();
      expect(sent).toHaveLength(0);
      at(DAY + 1000);
      await run();
      expect(subjects()).toEqual(['Preview']);
      expect(sent[0].text).toContain('Hi.\n\nYou saw your views.\n\nBye.');
      expect(sent[0].text).toContain(`/account?next=${encodeURIComponent(`/r/${first.id}`)}`);
    });

    it('names the piece from its photo', async () => {
      mocks.label.mockResolvedValue('of your $& oak chair');
      const user = await account();
      await queuePreviewFollowup((await render(user.id, 'preview_ready')).id);
      at(DAY);
      await run();
      expect(mocks.label).toHaveBeenCalledWith('private/source', 'en');
      expect(sent[0].text).toContain('You saw the views of a photo of your $& oak chair.');
    });

    it('plans nothing for a visitor without an account', async () => {
      const anonymous = await db().render.create({
        data: { status: 'preview_ready', sourceKey: 'x', previewCompletedAt: now },
      });
      await queuePreviewFollowup(anonymous.id);
      expect(await db().serviceEmailDelivery.count({ where: { renderId: anonymous.id } })).toBe(0);
      await db().render.delete({ where: { id: anonymous.id } });
    });

    it('is cancelled, without reading the photo, once they build, pay or delete the preview', async () => {
      for (const mode of ['built', 'paid', 'deleted']) {
        at(0);
        const user = await account();
        const preview = await render(user.id, 'preview_ready');
        await queuePreviewFollowup(preview.id);
        if (mode === 'built') await render(user.id, 'ready');
        if (mode === 'paid') await pay(user.id);
        if (mode === 'deleted')
          await db().render.update({ where: { id: preview.id }, data: { deletedAt: now } });
        at(DAY);
        await run();
        expect(await statuses(user.id)).toEqual({ preview_followup: 'cancelled' });
      }
      expect(sent).toHaveLength(0);
      expect(mocks.label).not.toHaveBeenCalled();
    });
  });
});
