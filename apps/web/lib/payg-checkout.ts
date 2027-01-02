import {
  type BuildQuality,
  topupAmountCents,
  type topupPricing,
} from '@easyrender/harness/pricing';

/** What /api/checkout is asked for a credit pack, whichever button sells it. */
export function paygCheckoutBody({
  credits,
  rate,
  next,
  inlineQuality,
}: {
  credits: number;
  rate: ReturnType<typeof topupPricing>;
  next?: string | null;
  /** Set next to a build button: checkout then returns to `next` with this quality. */
  inlineQuality?: BuildQuality;
}) {
  return {
    plan: 'payg',
    next,
    ...(inlineQuality ? { inline: true, quality: inlineQuality } : {}),
    credits,
    // The server refuses the checkout when this is not what it would charge.
    expectedAmountCents: topupAmountCents(credits, rate),
    expectedCurrency: rate.currency,
  };
}
