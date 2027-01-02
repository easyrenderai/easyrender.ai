// Credits are sold at a 70% margin over what Replicate charges. 1 credit = $0.01.

export const MARGIN = 0.7;
export const CREDIT_USD = 0.01;

export function creditsFor(costUsd: number): number {
  return Math.ceil(Number((costUsd / (1 - MARGIN) / CREDIT_USD).toFixed(6)));
}

// The angle sheet (one 1K image). The free preview makes one at our cost; this is what generating
// one later, from the library, costs. It counts toward the 3D render's price (startBuild charges
// RENDER_CREDITS minus what the render already paid), so a library sheet followed by a build
// earns a margin below the usual 70% (the sheet is paid for once and the build is not charged in
// full again). The free preview, which is the usual path, is unaffected.
export const SHEET_COST_USD = 0.0336;
export const SHEET_CREDITS = creditsFor(SHEET_COST_USD);

// Redrawing one tile of the angle sheet: one 1K picture of one view, steered by the comments the
// owner pinned on it. The model charges per picture, so a tile costs what a whole sheet does.
export const TILE_REDRAW_COST_USD = SHEET_COST_USD;
export const TILE_REDRAW_CREDITS = creditsFor(TILE_REDRAW_COST_USD);

// A paid build runs TRELLIS on the preview sheet and does not draw the sheet again. 17 real
// builds measured $0.07 to $0.13 (average $0.093) in the 2026-11-17 bake-off; Replicate lists
// about $0.039 for a typical run. The figure is the measured average, not the list price.
export const BUILD_COST_USD = 0.095;
export const RENDER_COST_USD = BUILD_COST_USD;
export const RENDER_CREDITS = Math.max(35, creditsFor(RENDER_COST_USD));

// Higher build qualities run TRELLIS.2 on the photo alone (it takes one image, so the sheet's
// views are not used). The figures are the measured average cost of builds at each setting
// (docs/benchmarks, 2026-11-18, A100 seconds): Medium seven builds of $0.10 to $0.38 (average
// $0.26), High three builds of $0.32 to $0.52 (average $0.41). Like the standard build they are
// the averages, not a list price: a build that costs more on a slow GPU is still charged the same.
// What a buyer is charged is the tier's credits minus what the render already paid.
export const MEDIUM_BUILD_COST_USD = 0.27;
export const HIGH_BUILD_COST_USD = 0.41;
export const MEDIUM_RENDER_CREDITS = creditsFor(MEDIUM_BUILD_COST_USD);
export const HIGH_RENDER_CREDITS = creditsFor(HIGH_BUILD_COST_USD);

// The 2K sheet of a product views set (nine packshots are cut from it).
export const FINAL_SHEET_COST_USD = 0.0504;

// The upscaler, per output image. It is the paid Upscale action (one finished picture, a product
// view or the angle sheet of a paid render, enlarged to print size, at a flat price because the
// upscaler charges per picture) and the upscale step inside product views.
export const ENLARGE_COST_USD = 0.006;
export const UPSCALE_CREDITS = creditsFor(ENLARGE_COST_USD);

// Product views: one photo in, nine packshots out on white, with no 3D build. The 2K sheet is drawn
// once, each view is upscaled to the packshot size, and the price keeps room for one view the
// checks send back for a redraw (a 1K single view plus its upscale). Nothing in it is 3D.
export const PRODUCT_VIEW_COUNT = 9;
export const VIEW_REDRAW_COST_USD = SHEET_COST_USD + ENLARGE_COST_USD;
export const PRODUCT_VIEWS_COST_USD =
  FINAL_SHEET_COST_USD + PRODUCT_VIEW_COUNT * ENLARGE_COST_USD + VIEW_REDRAW_COST_USD;
export const PRODUCT_VIEWS_CREDITS = creditsFor(PRODUCT_VIEWS_COST_USD);
// Polishing one view: the owner describes what is wrong and that view is drawn again.
export const VIEW_POLISH_CREDITS = creditsFor(VIEW_REDRAW_COST_USD);
// The Agent chat. Each turn is charged at what the model provider billed, plus the same margin as
// everything else. The model is reached through OpenRouter, which passes the provider's list price
// per million tokens through with no markup (prompts up to 100K tokens). Whole credits are charged as the fractions add up, so a short message is never rounded
// up to a full credit.
export const AGENT_MODEL = {
  id: 'anthropic/claude-haiku-5.5',
  inputUsdPerMTok: 0.1,
  outputUsdPerMTok: 0.5,
  // Reading a cached prompt costs a tenth of the input price; writing one costs 25% more.
  cacheReadFactor: 0.1,
  cacheWriteFactor: 1.25,
} as const;
export const MICRO_CREDITS_PER_CREDIT = 1_000_000;
// A turn may call tools and read their results this many times before it must answer.
export const AGENT_MAX_ROUNDS = 8;
export const AGENT_MAX_OUTPUT_TOKENS = 2048;
// The messages of a chat that go back to the model with each turn.
export const AGENT_HISTORY_MESSAGES = 30;

export type AgentUsage = {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens?: number;
  cacheWriteTokens?: number;
};

export function agentCostUsd(usage: AgentUsage): number {
  const { inputUsdPerMTok, outputUsdPerMTok, cacheReadFactor, cacheWriteFactor } = AGENT_MODEL;
  return (
    (usage.inputTokens * inputUsdPerMTok +
      (usage.cacheReadTokens ?? 0) * inputUsdPerMTok * cacheReadFactor +
      (usage.cacheWriteTokens ?? 0) * inputUsdPerMTok * cacheWriteFactor +
      usage.outputTokens * outputUsdPerMTok) /
    1_000_000
  );
}

// The same rule as creditsFor, kept in millionths of a credit so it can be carried.
export function agentMicroCredits(usage: AgentUsage): number {
  return Math.ceil((agentCostUsd(usage) / (1 - MARGIN) / CREDIT_USD) * MICRO_CREDITS_PER_CREDIT);
}

export const BUILD_QUALITIES = ['low', 'medium', 'high'] as const;
export type BuildQuality = (typeof BUILD_QUALITIES)[number];
export const isBuildQuality = (value: unknown): value is BuildQuality =>
  typeof value === 'string' && (BUILD_QUALITIES as readonly string[]).includes(value);

// The total credits of a 3D build at each quality. Low is the standard build.
export const BUILD_QUALITY_CREDITS = {
  low: RENDER_CREDITS,
  medium: MEDIUM_RENDER_CREDITS,
  high: HIGH_RENDER_CREDITS,
} as const;
// A 3D build from a finished set reuses its 2K sheet: it is the same 3D step as any render.
export const BUILD_FROM_VIEWS_CREDITS = RENDER_CREDITS;

// Pay as you go: buy any number of credits at CREDIT_USD each, through one Stripe price of $0.01.
export const PAYG = { min: 500, max: 100_000, presets: [1000, 2500, 5000, 10_000] };

// Monthly plans: each adds its credits on every paid invoice. Credits never expire. A plan always
// has a cheaper credit than pay as you go ($0.01), and a bigger plan a cheaper one still. Per
// credit: Creator $0.0095 (5% off), Pro $0.0089 (11% off), Scale $0.0083 (17% off), which leaves a
// margin over provider cost of about 68%, 66% and 64%.
export const SUBSCRIPTION_PLANS = {
  creator: { label: 'Creator', priceCents: 1900, monthlyCredits: 2000 },
  pro: { label: 'Pro', priceCents: 4900, monthlyCredits: 5500 },
  scale: { label: 'Scale', priceCents: 14900, monthlyCredits: 18_000 },
} as const;

export type PlanId = keyof typeof SUBSCRIPTION_PLANS;
// Keep every billed plan for renewals, portal changes and historical reporting.
export const PLAN_IDS = Object.keys(SUBSCRIPTION_PLANS) as PlanId[];
// Only Pro is offered to new subscribers. Creator and Scale are grandfathered.
export const PUBLIC_PLAN_IDS: readonly PlanId[] = ['pro'];
export const isPlanId = (value: unknown): value is PlanId =>
  typeof value === 'string' && Object.hasOwn(SUBSCRIPTION_PLANS, value);

export const PRO_PLAN = SUBSCRIPTION_PLANS.pro;

// Enterprise has no Stripe product: it books a call.
export const ENTERPRISE_BOOKING_URL = 'https://calendar.app.google/nXsPoPWMDeNfKte29';

export const PRICING_FLAG = 'pricing-test-2026-11';
export type PricingVariant = 'control' | 'test';
export const pricingFor = (variant: PricingVariant = 'control') => ({
  variant,
  creditUsd: variant === 'test' ? 0.02 : CREDIT_USD,
  payg: PAYG,
  plans:
    variant === 'test'
      ? {
          creator: { label: 'Creator', priceCents: 2900, monthlyCredits: 1600 },
          pro: { label: 'Pro', priceCents: 7900, monthlyCredits: 4500 },
          scale: { label: 'Scale', priceCents: 19900, monthlyCredits: 12_000 },
        }
      : SUBSCRIPTION_PLANS,
});

// Fixed per-currency prices (Stripe `currency_options` on the same price IDs). USD stays the base
// currency. Buyers in euro-area countries are charged these EUR amounts; Adaptive Pricing stays off.
export type ChargeCurrency = 'usd' | 'eur';
export const EURO_AREA_COUNTRIES: ReadonlySet<string> = new Set([
  'AT',
  'BE',
  'BG',
  'CY',
  'DE',
  'EE',
  'ES',
  'FI',
  'FR',
  'GR',
  'HR',
  'IE',
  'IT',
  'LT',
  'LU',
  'LV',
  'MT',
  'NL',
  'PT',
  'SI',
  'SK',
]);
export const currencyForCountry = (country: string | null | undefined): ChargeCurrency =>
  country && EURO_AREA_COUNTRIES.has(country.toUpperCase()) ? 'eur' : 'usd';

export const EUR_PRICING = {
  control: { creditCents: 1, plans: { creator: 1800, pro: 4600, scale: 13_900 } },
  test: { creditCents: 2, plans: { creator: 2700, pro: 7400, scale: 18_500 } },
} as const;

/** What a buyer in `currency` sees and pays: the per-credit price and each plan, in that currency. */
export function displayPricing(
  variant: PricingVariant = 'control',
  currency: ChargeCurrency = 'usd',
) {
  const base = pricingFor(variant);
  const plans = Object.fromEntries(
    PLAN_IDS.map((id) => [
      id,
      { ...base.plans[id], priceCents: unitAmountCents(id, variant, currency) },
    ]),
  ) as Record<PlanId, { label: string; priceCents: number; monthlyCredits: number }>;
  return {
    variant,
    currency,
    creditPrice: unitAmountCents('payg', variant, currency) / 100,
    payg: base.payg,
    plans,
  };
}

/** The unit amount (in cents) the Stripe price must carry for a plan or one pay-as-you-go credit. */
export const unitAmountCents = (
  plan: 'payg' | PlanId,
  variant: PricingVariant = 'control',
  currency: ChargeCurrency = 'usd',
) => {
  if (currency === 'eur')
    return plan === 'payg' ? EUR_PRICING[variant].creditCents : EUR_PRICING[variant].plans[plan];
  return plan === 'payg' ? paygPriceCents(1, variant) : pricingFor(variant).plans[plan].priceCents;
};

export const isValidPaygCredits = (credits: number, variant: PricingVariant = 'control') => {
  const { payg } = pricingFor(variant);
  return Number.isInteger(credits) && credits >= payg.min && credits <= payg.max;
};

export const paygPriceCents = (credits: number, variant: PricingVariant = 'control') =>
  Math.round(credits * pricingFor(variant).creditUsd * 100);

/** A rational rate: retain the plan's exact cents/credits until the whole pack is rounded. */
export function topupPricing(
  subscription: { status: string | null; plan: string | null; variant: PricingVariant } | null,
  paygVariant: PricingVariant = 'control',
  currency: ChargeCurrency = 'usd',
) {
  const plan =
    subscription &&
    (subscription.status === 'active' || subscription.status === 'trialing') &&
    isPlanId(subscription.plan)
      ? subscription.plan
      : null;
  const variant = plan && subscription ? subscription.variant : paygVariant;
  return {
    plan,
    variant,
    currency,
    priceCents: unitAmountCents(plan ?? 'payg', variant, currency),
    creditsPerUnit: plan ? pricingFor(variant).plans[plan].monthlyCredits : 1,
  };
}

/** Round once, half up to the nearest cent; never round the per-credit rate first. */
export function topupAmountCents(
  credits: number,
  rate: Pick<ReturnType<typeof topupPricing>, 'priceCents' | 'creditsPerUnit'>,
) {
  return Math.round((credits * rate.priceCents) / rate.creditsPerUnit);
}

/**
 * The Pro plan, when one month of it costs no more than the pay-as-you-go pack being chosen. Null for
 * a smaller pack and for a subscriber, whose top-ups already use the rate of their plan.
 */
export function proOfferFor(credits: number, rate: ReturnType<typeof topupPricing>) {
  if (rate.plan) return null;
  const { pro } = displayPricing(rate.variant, rate.currency).plans;
  return pro.priceCents <= topupAmountCents(credits, rate) ? pro : null;
}

export const rendersFor = (credits: number, creditsPerRender: number = RENDER_CREDITS) =>
  Math.floor(credits / creditsPerRender);

/** The smallest pack that covers `missing` credits: the minimum, a preset, or the exact amount. */
export function packFor(missing: number, variant: PricingVariant = 'control') {
  const { payg } = pricingFor(variant);
  return [payg.min, ...payg.presets].find((pack) => pack >= missing) ?? Math.ceil(missing);
}

// Referral program. A new account that signs up through a share link gets REFERRAL_REFERRED_CREDITS
// once it has verified its email. The owner of the link then earns a kickback for as long as the
// friend keeps going: `back` credits for every `spend` credits the friend spends (net of refunds).
// A referrer earns from at most REFERRAL_MAX_REWARDS friends; the friend still gets the bonus
// past that.
export const REFERRAL_REFERRED_CREDITS = RENDER_CREDITS;
export const REFERRAL_KICKBACK = { spend: 5, back: 1 } as const;
export const REFERRAL_MAX_REWARDS = 20;
