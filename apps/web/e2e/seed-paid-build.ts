// Local-only fixture: a payment for a model, through the actual signed webhook function and no
// Stripe API. `open` writes the order as checkout would; `pay` delivers the paid event, which adds
// the credits and starts the model; `pay-lost` delivers it in a process that dies before the start.
//
//   bun e2e/seed-paid-build.ts open|pay|pay-lost <user id> <render id> <session id>
import { createHmac } from 'node:crypto';
import { handleStripeWebhook, setAnalyticsScheduler } from '@easyrender/core';
import { db } from '@easyrender/db';
import { PAYG, RENDER_CREDITS } from '@easyrender/harness/pricing';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const [step, userId, renderId, sessionId] = process.argv.slice(2);
if (!step || !userId || !renderId || !sessionId)
  throw new Error('Pass the step, the local test user ID, the render ID and the session ID');

if (step === 'open') {
  await db().purchase.create({
    data: {
      userId,
      stripeSessionId: sessionId,
      packId: 'payg',
      credits: PAYG.min,
      amountCents: 500,
    },
  });
} else {
  setAnalyticsScheduler(() => undefined);
  process.env.STRIPE_SECRET_KEY = 'sk_test_local';
  process.env.STRIPE_WEBHOOK_SECRET = 'whsec_local';
  const body = JSON.stringify({
    id: `evt_${sessionId}`,
    type: 'checkout.session.completed',
    data: {
      object: {
        id: sessionId,
        mode: 'payment',
        payment_status: 'paid',
        currency: 'usd',
        client_reference_id: userId,
        metadata: {
          build_render_id: renderId,
          build_quality: 'low',
          build_max_credits: String(RENDER_CREDITS),
        },
      },
    },
  });
  const time = Math.floor(Date.now() / 1000);
  const digest = createHmac('sha256', 'whsec_local').update(`${time}.${body}`).digest('hex');
  await handleStripeWebhook(
    body,
    `t=${time},v1=${digest}`,
    step === 'pay-lost' ? () => undefined : undefined,
  );
}
await db().$disconnect();
