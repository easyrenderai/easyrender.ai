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
  isBuilding = false,
}: {
  credits: number;
  rate: ReturnType<typeof topupPricing>;
  next?: string | null;
  /** Set next to a build button: checkout then returns to `next` with this quality. */
  inlineQuality?: BuildQuality;
  /** Paying also starts the model at `next`. Only for a button that says so. */
  isBuilding?: boolean;
}) {
  return {
    plan: 'payg',
    next,
    ...(inlineQuality ? { inline: true, quality: inlineQuality } : {}),
    ...(isBuilding ? { build: true } : {}),
    credits,
    // The server refuses the checkout when this is not what it would charge.
    expectedAmountCents: topupAmountCents(credits, rate),
    expectedCurrency: rate.currency,
  };
}
