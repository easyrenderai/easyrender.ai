import { flushGooglePurchases, handleStripeWebhook } from '@easyrender/core';
import { after, NextResponse } from 'next/server';
import { handle } from '@/lib/http';

export const maxDuration = 60;

export const POST = (request: Request) =>
  handle(async () => {
    // A model paid for starts after the answer: it uploads photos to the provider, and Stripe
    // should not wait for that.
    await handleStripeWebhook(
      await request.text(),
      request.headers.get('stripe-signature'),
      (work) => after(work),
    );
    after(() => flushGooglePurchases());
    return NextResponse.json({ received: true });
  });
