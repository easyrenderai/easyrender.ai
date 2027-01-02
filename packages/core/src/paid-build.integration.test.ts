import { db } from '@easyrender/db';
import { BUILD_QUALITY_CREDITS, RENDER_CREDITS, unitAmountCents } from '@easyrender/harness';
import type StripeClient from 'stripe';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

// "Create my 3D model for €5": one payment that buys a pack and starts the model it was for.
// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Replicate, storage and Stripe's network calls are faked. Signatures, transactions, the ledger and
// the build are the real code.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const replicate = vi.hoisted(() => ({
  start: vi.fn(),
  upload: vi.fn(),
  get: vi.fn(),
  checkSheet: vi.fn(),
}));
const stripe = vi.hoisted(() => ({ create: vi.fn(), price: vi.fn() }));

vi.mock('@easyrender/harness', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness')>()),
  checkSheet: async (...args: unknown[]) => replicate.checkSheet(...args),
  cutCells: async () => Array.from({ length: 9 }, () => new Uint8Array([1])),
  createReplicate: () => ({
    upload: async (...args: unknown[]) => replicate.upload(...args),
    start: replicate.start,
    get: replicate.get,
  }),
}));
vi.mock('./storage', () => ({
  getFile: async () => new Uint8Array([1, 2, 3]),
  putFile: async (path: string) => `fake:${path}`,
}));
vi.mock('stripe', async (importOriginal) => {
  const { default: Stripe } = await importOriginal<{ default: typeof StripeClient }>();
  return {
    default: class extends Stripe {
      constructor() {
        super('sk_test_x');
        Object.assign(this, {
          checkout: { sessions: { create: stripe.create } },
          prices: { retrieve: stripe.price },
        });
      }
    },
  };
});

const run = describe.skipIf(!url);
const secret = 'whsec_test';
const PACK = 500;

run('a payment that starts the model it was for (real database)', () => {
  const load = async () => ({
    billing: await import('./billing'),
    renders: await import('./renders'),
    paid: await import('./paid-build'),
  });
  const newUser = async (credits = 0) => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits } });
    return id;
  };
  const balance = async (id: string) =>
    (await db().user.findUniqueOrThrow({ where: { id } })).credits;
  const newRender = (userId: string | null, data: Record<string, unknown> = {}) =>
    db().render.create({
      data: {
        userId,
        sourceKey: 'fake:source.jpg',
        sheetKey: 'fake:sheets/draft.png',
        status: 'preview_ready',
        ...data,
      },
    });
  const reload = (id: string) => db().render.findUniqueOrThrow({ where: { id } });
  const ledger = (userId: string) =>
    db().creditLedger.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      select: { delta: true, reason: true, idempotencyKey: true },
    });

  // Opens checkout exactly as /api/checkout does and returns the paid session Stripe would send.
  const checkout = async (
    userId: string,
    input: Record<string, unknown>,
    context: { anonId?: string; locale?: 'es' } = {},
  ) => {
    const { billing } = await load();
    await billing.createCheckoutDetails(
      userId,
      { plan: 'payg', credits: PACK, inline: true, ...input },
      context,
    );
    const params = stripe.create.mock.calls.at(-1)?.[0] as {
      metadata: Record<string, string>;
      success_url: string;
    };
    const opened = (await stripe.create.mock.results.at(-1)?.value) as { id: string };
    return {
      successUrl: params.success_url,
      session: {
        id: opened.id,
        object: 'checkout.session',
        mode: 'payment',
        payment_status: 'paid',
        currency: 'usd',
        amount_total: unitAmountCents('payg', 'control', 'usd') * PACK,
        client_reference_id: userId,
        customer: `cus_${userId}`,
        metadata: params.metadata,
      },
    };
  };
  const deliver = async (
    session: Record<string, unknown>,
    defer?: (work: () => Promise<void>) => unknown,
  ) => {
    const { billing } = await load();
    const { default: Stripe } = await import('stripe');
    const body = JSON.stringify({
      id: `evt_${session.id}`,
      object: 'event',
      type: 'checkout.session.completed',
      created: Math.floor(Date.now() / 1000),
      data: { object: session },
    });
    const signature = new Stripe('sk_test_x').webhooks.generateTestHeaderString({
      payload: body,
      secret,
    });
    await billing.handleStripeWebhook(body, signature, defer);
  };

  beforeAll(async () => {
    await load();
  }, 60_000);

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    replicate.upload.mockReset().mockResolvedValue('https://replicate.test/file');
    replicate.start.mockReset().mockImplementation(async () => ({ id: `pred_${Math.random()}` }));
    replicate.get.mockReset();
    replicate.checkSheet.mockReset().mockResolvedValue({ ok: true, warnings: [], measures: {} });
    stripe.create.mockReset().mockImplementation(async () => ({
      id: `cs_${Math.random().toString(36).slice(2)}`,
      url: 'https://checkout.stripe.test/pay',
    }));
    stripe.price.mockReset().mockResolvedValue({
      id: 'price_payg_test',
      active: true,
      currency: 'usd',
      unit_amount: unitAmountCents('payg', 'control', 'usd'),
      billing_scheme: 'per_unit',
      transform_quantity: null,
      recurring: null,
    });
    process.env.STRIPE_SECRET_KEY = 'sk_test_x';
    process.env.STRIPE_WEBHOOK_SECRET = secret;
    process.env.STRIPE_PRICE_PAYG = 'price_payg_test';
    process.env.REPLICATE_API_TOKEN = 'test';
  });

  afterAll(async () => {
    await db().$disconnect();
  });

  it('builds the model once and charges it once, over two deliveries at once and a repeat', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session, successUrl } = await checkout(
      userId,
      { next: `/r/${render.id}`, quality: 'low', build: true },
      { locale: 'es' },
    );
    expect(successUrl).toContain(`/r/${render.id}?purchase=success`);
    expect(successUrl).toContain('&build=1');

    await Promise.all([deliver(session), deliver(session)]);
    await deliver(session);

    expect(replicate.start).toHaveBeenCalledTimes(1);
    expect(await reload(render.id)).toMatchObject({
      status: 'rendering',
      credits: RENDER_CREDITS,
      buildQuality: null,
      notificationLocale: 'es',
    });
    expect(await balance(userId)).toBe(PACK - RENDER_CREDITS);
    expect(await ledger(userId)).toEqual([
      { delta: PACK, reason: 'purchase', idempotencyKey: `stripe:${session.id}` },
      { delta: -RENDER_CREDITS, reason: 'render', idempotencyKey: `render:${render.id}` },
    ]);
  });

  it('builds at the quality that was paid for, at its price', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, {
      next: `/r/${render.id}`,
      quality: 'medium',
      build: true,
    });
    await deliver(session);
    expect((await reload(render.id)).buildQuality).toBe('medium');
    expect(await balance(userId)).toBe(PACK - BUILD_QUALITY_CREDITS.medium);
  });

  it('only adds credits when the button sold credits, also next to a build button', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session, successUrl } = await checkout(userId, {
      next: `/r/${render.id}`,
      quality: 'low',
    });
    expect(successUrl).not.toContain('build=1');
    await deliver(session);
    expect((await reload(render.id)).status).toBe('preview_ready');
    expect(replicate.start).not.toHaveBeenCalled();
    expect(await balance(userId)).toBe(PACK);
  });

  it('opens no checkout for a model the buyer could not build', async () => {
    const userId = await newUser();
    const theirs = await newRender(await newUser());
    const building = await newRender(userId, { status: 'rendering' });
    const mine = await newRender(userId);
    const ask = (input: Record<string, unknown>) => checkout(userId, { build: true, ...input });
    await expect(ask({ next: `/r/${theirs.id}` })).rejects.toMatchObject({ status: 404 });
    await expect(ask({ next: '/r/missing' })).rejects.toMatchObject({ status: 404 });
    await expect(ask({ next: `/r/${building.id}` })).rejects.toMatchObject({ code: 'bad_state' });
    await expect(ask({ next: '/views/abc' })).rejects.toMatchObject({ code: 'bad_build' });
    await expect(ask({ next: `/r/${mine.id}`, inline: false })).rejects.toMatchObject({
      code: 'bad_build',
    });
    await expect(ask({ next: `/r/${mine.id}`, quality: 'ultra' })).rejects.toMatchObject({
      code: 'bad_build',
    });
    expect(stripe.create).not.toHaveBeenCalled();
    expect(await db().purchase.count({ where: { userId } })).toBe(0);
  });

  it('never builds a render that is not the buyer’s by the time they pay', async () => {
    const userId = await newUser();
    const other = await newUser();
    const render = await newRender(null, { anonId: `anon_${userId}` });
    const { session } = await checkout(
      userId,
      { next: `/r/${render.id}`, build: true },
      { anonId: `anon_${userId}` },
    );
    await db().render.update({ where: { id: render.id }, data: { userId: other } });
    await deliver(session);
    expect(await reload(render.id)).toMatchObject({ status: 'preview_ready', userId: other });
    expect(await balance(userId)).toBe(PACK);
    expect(await balance(other)).toBe(0);
  });

  it('builds a preview made before the buyer signed in, and makes it theirs', async () => {
    const userId = await newUser();
    const render = await newRender(null, { anonId: `anon_${userId}` });
    const { session } = await checkout(
      userId,
      { next: `/r/${render.id}`, build: true },
      { anonId: `anon_${userId}` },
    );
    await deliver(session);
    expect(await reload(render.id)).toMatchObject({ status: 'rendering', userId });
  });

  it.each([
    ['deleted', { deletedAt: new Date() }],
    ['being redrawn', { status: 'drafting' as const }],
  ])(
    'keeps the credits and answers Stripe normally when the render is %s meanwhile',
    async (_, data) => {
      const userId = await newUser();
      const render = await newRender(userId);
      const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
      await db().render.update({ where: { id: render.id }, data });
      await expect(deliver(session)).resolves.toBeUndefined();
      expect(await balance(userId)).toBe(PACK);
      expect(replicate.start).not.toHaveBeenCalled();
      expect(
        (await db().purchase.findUniqueOrThrow({ where: { stripeSessionId: session.id } })).status,
      ).toBe('paid');
    },
  );

  it('leaves a model the buyer already started alone, without a second charge', async () => {
    const { renders } = await load();
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    await db().user.update({ where: { id: userId }, data: { credits: RENDER_CREDITS } });
    await renders.startBuild(render.id, { userId });
    await deliver(session);
    expect(replicate.start).toHaveBeenCalledTimes(1);
    expect(await balance(userId)).toBe(PACK);
  });

  it('spends no more than the price agreed at checkout', async () => {
    const { paid } = await load();
    const userId = await newUser(PACK);
    const render = await newRender(userId);
    await paid.startPaidBuild(userId, {
      renderId: render.id,
      quality: 'low',
      maxCredits: RENDER_CREDITS - 1,
    });
    expect((await reload(render.id)).status).toBe('preview_ready');
    expect(await balance(userId)).toBe(PACK);
  });

  it('refunds the model, not the pack, when the provider cannot start it', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    replicate.start.mockRejectedValue(new Error('provider down'));
    await expect(deliver(session)).resolves.toBeUndefined();
    expect((await reload(render.id)).status).toBe('failed');
    expect(await balance(userId)).toBe(PACK);
    await deliver(session);
    expect((await ledger(userId)).map((row) => row.idempotencyKey)).toEqual([
      `stripe:${session.id}`,
      `render:${render.id}`,
      `refund:${render.id}`,
    ]);
  });

  it('keeps the credits and the build button when the process dies before the build', async () => {
    const { paid, renders } = await load();
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    expect(await paid.isPaidBuildStarting(userId, session.id)).toBe(true);
    // The work handed over is lost with the process, and Stripe delivers the event again.
    await deliver(session, () => undefined);
    expect(await paid.isPaidBuildStarting(userId, session.id)).toBe(true);
    await deliver(session);
    expect(replicate.start).not.toHaveBeenCalled();
    expect(await balance(userId)).toBe(PACK);
    // The page stops waiting half a minute after the credits, and the owner builds it themselves.
    await db().creditLedger.update({
      where: { idempotencyKey: `stripe:${session.id}` },
      data: { createdAt: new Date(Date.now() - 31_000) },
    });
    expect(await paid.isPaidBuildStarting(userId, session.id)).toBe(false);
    await renders.startBuild(render.id, { userId });
    expect(await balance(userId)).toBe(PACK - RENDER_CREDITS);
  });

  it('repairs a grant whose purchase was left pending, and then builds', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    const { grantCredits } = await import('./credits');
    const purchase = await db().purchase.findUniqueOrThrow({
      where: { stripeSessionId: session.id },
    });
    await grantCredits({
      userId,
      amount: PACK,
      key: `stripe:${session.id}`,
      reason: 'purchase',
      purchaseId: purchase.id,
    });
    await deliver(session);
    expect(replicate.start).toHaveBeenCalledTimes(1);
    expect(await balance(userId)).toBe(PACK - RENDER_CREDITS);
  });

  it('builds from a purchase row that was lost and rebuilt by the webhook', async () => {
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    await db().purchase.delete({ where: { stripeSessionId: session.id } });
    await deliver(session);
    await deliver(session);
    expect(replicate.start).toHaveBeenCalledTimes(1);
    expect(await balance(userId)).toBe(PACK - RENDER_CREDITS);
  });

  it('does not tell another user that a payment is on its way', async () => {
    const { paid } = await load();
    const userId = await newUser();
    const render = await newRender(userId);
    const { session } = await checkout(userId, { next: `/r/${render.id}`, build: true });
    expect(await paid.isPaidBuildStarting(await newUser(), session.id)).toBe(false);
    expect(await paid.isPaidBuildStarting(userId, 'cs_unknown')).toBe(false);
  });
});
