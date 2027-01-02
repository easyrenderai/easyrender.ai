import { createHash } from 'node:crypto';
import { PRICING_FLAG, type PricingVariant } from '@easyrender/harness/pricing';

// The PostHog flag, read and evaluated with no database and no framework, so proxy.ts can pick the
// pricing arm of an anonymous visitor at the edge. Identity seeds and subjects (they need the
// database) stay in pricing-experiment.ts.

// Deliberately supports only a single, property-free rollout. Unsupported targeting fails closed.
export type PricingFlag = {
  key: string;
  active: boolean;
  deleted?: boolean;
  filters: {
    aggregation_group_type_index?: number | null;
    groups: { properties: unknown[]; rollout_percentage: number; variant?: string | null }[];
    multivariate: { variants: { key: string; rollout_percentage: number }[] };
  };
};
const hash = (identity: string, salt = '') =>
  Number.parseInt(
    createHash('sha1').update(`${PRICING_FLAG}.${identity}${salt}`).digest('hex').slice(0, 15),
    16,
  ) / Number('0xfffffffffffffff');

/** Matches PostHog's property-free percentage and multivariate hash; never sends an identity. */
export function evaluatePricingFlag(
  flag: PricingFlag | null,
  identity: string | null,
): PricingVariant {
  if (!flag || !identity || flag.key !== PRICING_FLAG || !flag.active || flag.deleted)
    return 'control';
  const filters = flag.filters;
  if (!filters || filters.aggregation_group_type_index != null || filters.groups?.length !== 1)
    return 'control';
  const group = filters.groups[0];
  const variants = filters.multivariate?.variants;
  if (
    !group ||
    !Array.isArray(group.properties) ||
    group.properties.length ||
    group.variant ||
    !Number.isFinite(group.rollout_percentage) ||
    group.rollout_percentage <= 0 ||
    group.rollout_percentage > 100 ||
    !Array.isArray(variants) ||
    variants.length !== 2 ||
    new Set(variants.map((v) => v.key)).size !== 2 ||
    variants.some(
      (v) =>
        !['control', 'test'].includes(v.key) ||
        !Number.isFinite(v.rollout_percentage) ||
        v.rollout_percentage < 0 ||
        v.rollout_percentage > 100,
    ) ||
    variants.reduce((total, v) => total + v.rollout_percentage, 0) !== 100
  )
    return 'control';
  if (hash(identity) >= group.rollout_percentage / 100) return 'control';
  const bucket = hash(identity, 'variant');
  let end = 0;
  for (const variant of variants) {
    end += variant.rollout_percentage / 100;
    if (bucket < end) return variant.key === 'test' ? 'test' : 'control';
  }
  return 'control';
}

// The proxy asks for the flag in front of every priced page a new visitor opens, so each server
// instance would call PostHog every few seconds. Since v0.4.4 that alone used up the whole monthly
// feature-flag allowance (about 275,000 requests a day), while the flag did not even exist.
// While no experiment runs (no flag, an inactive one, or PostHog unreachable) the answer is
// control, so it is kept for five minutes: starting an experiment may take that long to apply.
// A live flag is kept for 30 seconds only, so switching a running experiment off still applies
// within 30 seconds.
export const PRICING_FLAG_IDLE_CACHE_MS = 5 * 60_000;
export const PRICING_FLAG_LIVE_CACHE_MS = 30_000;
let cached: { until: number; flag: PricingFlag | null } | undefined;
let pending: Promise<PricingFlag | null> | undefined;
/**
 * Off wherever our own server may answer for Vercel (API_ORIGIN, apps/web/lib/api-forward.ts): it has
 * no PostHog key, so it charges the normal price, and a page may not show another one.
 */
export function isPricingExperimentConfigured() {
  return (
    !process.env.API_ORIGIN &&
    process.env.PRICING_AB_ENABLED === '1' &&
    Boolean(
      process.env.NEXT_PUBLIC_POSTHOG_KEY &&
        process.env.POSTHOG_PERSONAL_API_KEY &&
        process.env.POSTHOG_PROJECT_ID,
    )
  );
}
export async function pricingFlag(): Promise<PricingFlag | null> {
  if (!isPricingExperimentConfigured()) return null;
  if (cached && cached.until > Date.now()) return cached.flag;
  if (pending) return pending;
  pending = (async () => {
    let flag: PricingFlag | null = null;
    try {
      const host = process.env.POSTHOG_API_HOST || 'https://eu.posthog.com';
      const url = new URL(
        `/api/projects/${encodeURIComponent(process.env.POSTHOG_PROJECT_ID ?? '')}/feature_flags/`,
        host,
      );
      url.searchParams.set('key', PRICING_FLAG);
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${process.env.POSTHOG_PERSONAL_API_KEY}` },
        cache: 'no-store',
        signal: AbortSignal.timeout(1500),
      });
      if (response.ok) {
        const body = (await response.json()) as { results?: PricingFlag[] };
        flag = body.results?.find((item) => item.key === PRICING_FLAG) ?? null;
      }
    } catch {
      /* Missing, malformed or unavailable flags always mean control. Never reuse stale flags. */
    }
    const isLive = Boolean(flag?.active && !flag.deleted);
    cached = {
      until: Date.now() + (isLive ? PRICING_FLAG_LIVE_CACHE_MS : PRICING_FLAG_IDLE_CACHE_MS),
      flag,
    };
    return flag;
  })();
  try {
    return await pending;
  } finally {
    pending = undefined;
  }
}
