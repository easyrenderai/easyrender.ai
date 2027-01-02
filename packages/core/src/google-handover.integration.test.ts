import { db } from '@easyrender/db';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { reconcileBusinessAnalytics } from './analytics-recovery';
import { enqueueGooglePurchase, flushGooglePurchases } from './google-outbox';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Scratch local database only');
  process.env.DATABASE_URL = url;
}

// Our own server takes the payment and has no key for Google; the daily job on Vercel has it.
function onOurServer() {
  vi.unstubAllEnvs();
  vi.stubEnv('DEPLOY_ENV', 'production');
  vi.stubEnv('GA_MEASUREMENT_ID', 'G-TEST');
  vi.stubEnv('GA_MEASUREMENT_API_SECRET', '');
}
function onVercel() {
  vi.unstubAllEnvs();
  vi.stubEnv('VERCEL_ENV', 'production');
  vi.stubEnv('GA_MEASUREMENT_ID', 'G-TEST');
  vi.stubEnv('GA_MEASUREMENT_API_SECRET', 'fixture-secret');
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', '');
}

describe.skipIf(!url)('a purchase on our own server, sent to Google by Vercel', () => {
  const userId = `ga-handover-${crypto.randomUUID()}`;
  beforeAll(async () => {
    await db().user.create({
      data: { id: userId, name: 'Local QA', email: `${userId}@example.invalid` },
    });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  afterAll(async () => {
    await db().user.delete({ where: { id: userId } });
    await db().$disconnect();
  });

  async function pay(id: string, hasConsent: boolean) {
    // The checkout route writes this row only for a visitor who agreed (checkout-consent.test.ts).
    if (hasConsent)
      await db().googleCheckout.create({
        data: {
          id,
          userId,
          clientId: '123.456',
          sessionId: '123',
          expiresAt: new Date(Date.now() + 86400000),
        },
      });
    return db().purchase.create({
      data: {
        userId,
        stripeSessionId: id,
        packId: 'payg',
        credits: 500,
        amountCents: 500,
        currency: 'usd',
        status: 'paid',
        paidAt: new Date(),
      },
    });
  }

  it('is recorded once and sent once, and only with consent', async () => {
    const sent: string[] = [];
    vi.stubGlobal('fetch', async (_url: unknown, init: RequestInit) => {
      sent.push(JSON.parse(String(init.body)).events[0].params.transaction_id);
      return new Response(null, { status: 204 });
    });
    const agreed = await pay(`${userId}-agreed`, true);
    const refused = await pay(`${userId}-refused`, false);

    onOurServer();
    // Stripe repeats its webhook.
    for (const purchase of [agreed, agreed, refused, refused])
      await enqueueGooglePurchase(purchase.id);
    await flushGooglePurchases();
    expect(
      await db().googlePurchaseDelivery.findMany({
        where: { purchase: { userId } },
        select: { purchaseId: true, attempts: true, deliveredAt: true },
      }),
    ).toEqual([{ purchaseId: agreed.id, attempts: 0, deliveredAt: null }]);
    expect(sent).toEqual([]);

    onVercel();
    for (let run = 0; run < 2; run++) {
      await reconcileBusinessAnalytics();
      await Promise.all([flushGooglePurchases(), flushGooglePurchases()]);
    }
    expect(sent.filter((id) => id.startsWith(userId))).toEqual([`${userId}-agreed`]);
  });
});
