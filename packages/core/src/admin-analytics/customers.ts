import { db } from '@easyrender/db';
import { PLAN_IDS, SUBSCRIPTION_PLANS } from '@easyrender/harness/pricing';
import {
  OUTREACH_SEGMENTS,
  type OutreachSegment,
  outreachSegment,
  pieceName,
} from './buyer-outreach';
import { ROW_LIMIT } from './database';
import { type Cell, csv, DAY } from './helpers';

/** The export stops here so one request can never read the whole table into a file. */
export const CUSTOMER_EXPORT_LIMIT = 20_000;
const PAGE_SIZE = 25;
/** An account with no build or spend in this many days is idle. */
export const ACTIVE_DAYS = 30;
/** A subscriber who spent less than this share of a month's plan credits is at risk. */
export const LOW_USAGE_SHARE = 0.2;
const NEW_DAYS = 7;

/** Only `subscribed` is a confirmed, live promotional opt-in; every other value means do not market. */
export type MarketingConsent =
  | 'subscribed'
  | 'paused'
  | 'pending'
  | 'unsubscribed'
  | 'suppressed'
  | 'none';
export const SEGMENTS = ['new', 'active', 'atRisk', 'idle', 'lead'] as const;
export type CustomerSegment = (typeof SEGMENTS)[number];
export const CONTACT_STATUSES = ['to_contact', 'contacted', 'snoozed'] as const;
export type ContactStatus = (typeof CONTACT_STATUSES)[number];
export const MAX_CONTACT_NOTE = 2000;

export type AdminCustomer = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  plan: string | null;
  subscriptionStatus: string | null;
  credits: number;
  renders: number;
  lastRenderAt: string | null;
  /** The latest build, free preview or credit spend. */
  lastActiveAt: string | null;
  /** Credits spent in the last `ACTIVE_DAYS` days, before refunds. */
  creditsUsed30d: number;
  /** Credits the plan adds each month, when the account has one. */
  planCredits: number | null;
  segment: CustomerSegment;
  marketing: MarketingConsent;
  contact: { status: ContactStatus; note: string; lastContactedAt: string | null } | null;
  /** Signup country, from first-touch attribution. */
  country: string | null;
  /** The language last chosen in the app, from the latest render that recorded one. */
  locale: string | null;
  /** What the account paid by currency, in cents: Stripe packs and live Shopify charges. */
  paid: Record<string, number>;
  isBuyer: boolean;
  /** Finished 3D models. */
  models: number;
  /** The lowest model rating, with every reason and comment the account left. */
  feedback: { worstRating: number; reasons: string[]; comments: string[] } | null;
  /** The piece to name in an email: the worst rated one, else the latest. */
  piece: string | null;
  /** Which buyer email fits; null for accounts that never paid. */
  outreach: OutreachSegment | null;
};

export function marketingConsent(
  subscription: { status: string; isPaused: boolean } | null | undefined,
): MarketingConsent {
  if (!subscription) return 'none';
  if (subscription.status === 'active') return subscription.isPaused ? 'paused' : 'subscribed';
  if (
    subscription.status === 'pending' ||
    subscription.status === 'unsubscribed' ||
    subscription.status === 'suppressed'
  )
    return subscription.status;
  return 'none';
}

/**
 * Credits a plan adds each month for this account. The last paid invoice wins because a price
 * experiment variant adds fewer credits than the default plan; with no invoice (a plan set by
 * hand) the default plan size stands. An unknown plan has none.
 */
export function monthlyPlanCredits(plan: string | null, invoicedCredits?: number): number | null {
  if (!plan || !Object.hasOwn(SUBSCRIPTION_PLANS, plan)) return null;
  if (invoicedCredits !== undefined && invoicedCredits > 0) return invoicedCredits;
  return SUBSCRIPTION_PLANS[plan as keyof typeof SUBSCRIPTION_PLANS].monthlyCredits;
}

/**
 * Where an account stands, first match wins. A subscriber who stopped building or uses little of
 * the plan is at risk; anyone else recently active is active; a very recent signup is new; an
 * account that never built or paid is a lead; the rest used the product once and went quiet.
 */
export function customerSegment(input: {
  now: Date;
  createdAt: Date;
  lastActiveAt: Date | null;
  isSubscribed: boolean;
  hasPaid: boolean;
  creditsUsed30d: number;
  planCredits: number | null;
}): CustomerSegment {
  const isRecent =
    input.lastActiveAt !== null && +input.now - +input.lastActiveAt <= ACTIVE_DAYS * DAY;
  if (
    input.isSubscribed &&
    (!isRecent ||
      (input.planCredits !== null && input.creditsUsed30d < input.planCredits * LOW_USAGE_SHARE))
  )
    return 'atRisk';
  if (isRecent) return 'active';
  if (+input.now - +input.createdAt <= NEW_DAYS * DAY) return 'new';
  if (!input.lastActiveAt && !input.hasPaid && !input.isSubscribed) return 'lead';
  return 'idle';
}

export const CUSTOMER_FILTERS = [...SEGMENTS, 'toContact', 'buyers'] as const;
export type CustomerFilter = (typeof CUSTOMER_FILTERS)[number];

export function customerFilters(page?: string, query?: string, filter?: string) {
  const parsed = Number(page);
  const search = (query ?? '').trim().slice(0, 100);
  return {
    page: Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, 100_000) : 1,
    query: search || undefined,
    filter: CUSTOMER_FILTERS.find((value) => value === filter),
  };
}

const latest = (...dates: Array<Date | null | undefined>) =>
  dates.reduce<Date | null>((best, date) => (date && (!best || date > best) ? date : best), null);

async function loadAllCustomers(now = new Date()): Promise<AdminCustomer[]> {
  const since = new Date(+now - ACTIVE_DAYS * DAY);
  const [
    users,
    renders,
    spend,
    recentSpend,
    paid,
    shopifyPaid,
    models,
    locales,
    latestRenders,
    feedback,
    planInvoices,
  ] = await Promise.all([
    db().user.findMany({
      take: ROW_LIMIT + 1,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        credits: true,
        subscriptionPlan: true,
        subscriptionStatus: true,
        emailSubscription: { select: { status: true, isPaused: true } },
        customerContact: { select: { status: true, note: true, lastContactedAt: true } },
        geo_country: true,
      },
    }),
    db().render.groupBy({
      by: ['userId'],
      where: { userId: { not: null } },
      _count: { _all: true },
      _max: { createdAt: true },
    }),
    db().creditLedger.groupBy({
      by: ['userId'],
      where: { delta: { lt: 0 } },
      _max: { createdAt: true },
    }),
    db().creditLedger.groupBy({
      by: ['userId'],
      where: { delta: { lt: 0 }, createdAt: { gte: since } },
      _sum: { delta: true },
    }),
    db().purchase.groupBy({
      by: ['userId', 'currency'],
      where: { status: 'paid' },
      _sum: { amountCents: true },
    }),
    db().shopifyPurchase.groupBy({
      by: ['userId', 'currency'],
      where: { status: 'active', isTest: false },
      _sum: { amountCents: true },
    }),
    db().render.groupBy({
      by: ['userId'],
      where: { userId: { not: null }, status: 'ready' },
      _count: { _all: true },
    }),
    db().render.findMany({
      where: { userId: { not: null }, notificationLocale: { not: null } },
      distinct: ['userId'],
      orderBy: [{ userId: 'asc' }, { createdAt: 'desc' }],
      take: ROW_LIMIT + 1,
      select: { userId: true, notificationLocale: true },
    }),
    db().render.findMany({
      where: { userId: { not: null } },
      distinct: ['userId'],
      orderBy: [{ userId: 'asc' }, { createdAt: 'desc' }],
      take: ROW_LIMIT + 1,
      select: { userId: true, prompt: true, name: true },
    }),
    db().modelFeedback.findMany({
      where: { rating: { not: null }, render: { userId: { not: null } } },
      take: ROW_LIMIT + 1,
      orderBy: { createdAt: 'desc' },
      select: {
        rating: true,
        reasons: true,
        comment: true,
        render: { select: { userId: true, prompt: true, name: true } },
      },
    }),
    // The newest paid invoice of each plan an account was billed on: it holds the credits that
    // account's price variant adds each month (see `onInvoicePaid`).
    db().purchase.findMany({
      where: {
        status: 'paid',
        packId: { in: PLAN_IDS.flatMap((plan) => [plan, `${plan}:test`]) },
      },
      distinct: ['userId', 'packId'],
      orderBy: [{ userId: 'asc' }, { packId: 'asc' }, { paidAt: 'desc' }],
      take: ROW_LIMIT + 1,
      select: { userId: true, packId: true, credits: true },
    }),
  ]);
  if (
    [users, locales, latestRenders, feedback, planInvoices].some((rows) => rows.length > ROW_LIMIT)
  )
    throw new Error('analyticsRowLimit');
  const renderBy = new Map(renders.map((row) => [row.userId, row]));
  const spendBy = new Map(spend.map((row) => [row.userId, row._max.createdAt]));
  const usedBy = new Map(recentSpend.map((row) => [row.userId, -(row._sum.delta ?? 0)]));
  const paidBy = new Map<string, Record<string, number>>();
  for (const row of [...paid, ...shopifyPaid]) {
    const amounts = paidBy.get(row.userId) ?? {};
    const currency = row.currency.toUpperCase();
    amounts[currency] = (amounts[currency] ?? 0) + (row._sum.amountCents ?? 0);
    paidBy.set(row.userId, amounts);
  }
  const modelsBy = new Map(models.map((row) => [row.userId, row._count._all]));
  const localeBy = new Map(locales.map((row) => [row.userId, row.notificationLocale]));
  const latestBy = new Map(latestRenders.map((row) => [row.userId, row]));
  const invoicedBy = new Map(
    planInvoices.map((row) => [`${row.userId}:${row.packId.split(':')[0]}`, row.credits]),
  );
  const feedbackBy = new Map<string, typeof feedback>();
  for (const row of feedback) {
    const userId = row.render.userId;
    if (userId) feedbackBy.set(userId, [...(feedbackBy.get(userId) ?? []), row]);
  }
  return users.map((user) => {
    const render = renderBy.get(user.id);
    const lastActiveAt = latest(render?._max.createdAt, spendBy.get(user.id));
    const isSubscribed =
      user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing';
    const plan = user.subscriptionPlan;
    const planCredits = monthlyPlanCredits(plan, invoicedBy.get(`${user.id}:${plan}`));
    const creditsUsed30d = usedBy.get(user.id) ?? 0;
    const contact = user.customerContact;
    const isBuyer = paidBy.has(user.id) || user.subscriptionStatus !== null;
    const ratings = feedbackBy.get(user.id) ?? [];
    const worst = ratings.reduce<(typeof ratings)[number] | null>(
      (low, row) => (!low || (row.rating ?? 0) < (low.rating ?? 0) ? row : low),
      null,
    );
    const builtModels = modelsBy.get(user.id) ?? 0;
    const named = worst?.render ?? latestBy.get(user.id) ?? null;
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      plan,
      subscriptionStatus: user.subscriptionStatus,
      credits: user.credits,
      // Soft-deleted and archived renders still count, like the rest of the admin numbers.
      renders: render?._count._all ?? 0,
      lastRenderAt: render?._max.createdAt?.toISOString() ?? null,
      lastActiveAt: lastActiveAt?.toISOString() ?? null,
      creditsUsed30d,
      planCredits,
      segment: customerSegment({
        now,
        createdAt: user.createdAt,
        lastActiveAt,
        isSubscribed,
        hasPaid: isBuyer,
        creditsUsed30d,
        planCredits: isSubscribed ? planCredits : null,
      }),
      marketing: marketingConsent(user.emailSubscription),
      contact: contact
        ? {
            status: contact.status as ContactStatus,
            note: contact.note,
            lastContactedAt: contact.lastContactedAt?.toISOString() ?? null,
          }
        : null,
      country: user.geo_country,
      locale: localeBy.get(user.id) ?? null,
      paid: paidBy.get(user.id) ?? {},
      isBuyer,
      models: builtModels,
      feedback:
        worst?.rating != null
          ? {
              worstRating: worst.rating,
              reasons: [...new Set(ratings.flatMap((row) => row.reasons))].sort(),
              comments: ratings.map((row) => row.comment?.trim() ?? '').filter(Boolean),
            }
          : null,
      piece: named ? pieceName(named) : null,
      outreach: isBuyer ? outreachSegment(worst?.rating ?? null, builtModels) : null,
    };
  });
}

function select(
  customers: AdminCustomer[],
  filters: { query?: string; filter?: CustomerFilter },
): AdminCustomer[] {
  const needle = filters.query?.toLowerCase();
  const matching = customers.filter(
    (customer) =>
      (!needle ||
        customer.email.toLowerCase().includes(needle) ||
        customer.name.toLowerCase().includes(needle)) &&
      (!filters.filter ||
        (filters.filter === 'toContact'
          ? customer.contact?.status === 'to_contact'
          : filters.filter === 'buyers'
            ? customer.isBuyer
            : customer.segment === filters.filter)),
  );
  // Buyers are a to-do list: whoever said a model was bad comes first.
  if (filters.filter !== 'buyers') return matching;
  const rank = (customer: AdminCustomer) =>
    customer.outreach ? OUTREACH_SEGMENTS.indexOf(customer.outreach) : OUTREACH_SEGMENTS.length;
  return matching.toSorted((a, b) => rank(a) - rank(b));
}

/**
 * Explicit cross-account admin read. The full email lives only in this return value: callers are
 * admin-guarded pages and routes, never a public route, a cache or a log line.
 */
export async function loadAdminCustomers(page?: string, query?: string, filter?: string) {
  const filters = customerFilters(page, query, filter);
  const all = await loadAllCustomers();
  const matching = select(all, filters);
  const pages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const current = Math.min(filters.page, pages);
  const counts = Object.fromEntries(CUSTOMER_FILTERS.map((key) => [key, 0])) as Record<
    CustomerFilter,
    number
  >;
  for (const customer of select(all, { query: filters.query })) {
    counts[customer.segment]++;
    if (customer.contact?.status === 'to_contact') counts.toContact++;
    if (customer.isBuyer) counts.buyers++;
  }
  return {
    customers: matching.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    total: matching.length,
    page: current,
    pages,
    query: filters.query,
    filter: filters.filter,
    counts,
  };
}

/** Every matching account for the CSV, capped at `CUSTOMER_EXPORT_LIMIT`. */
export async function loadAdminCustomerExport(query?: string, filter?: string) {
  const filters = customerFilters(undefined, query, filter);
  const matching = select(await loadAllCustomers(), filters);
  return {
    customers: matching.slice(0, CUSTOMER_EXPORT_LIMIT),
    isTruncated: matching.length > CUSTOMER_EXPORT_LIMIT,
  };
}

export type ContactUpdate = {
  userId: string;
  adminId: string;
  /** `none` clears the flag and the note. */
  status: ContactStatus | 'none';
  note: string;
};

/** Admin-only write: flag who to contact, keep a note, stamp the time when contact happened. */
export async function setCustomerContact(
  input: ContactUpdate,
): Promise<'saved' | 'not_found' | 'invalid'> {
  const note = input.note.trim();
  if (note.length > MAX_CONTACT_NOTE) return 'invalid';
  if (input.status !== 'none' && !CONTACT_STATUSES.includes(input.status)) return 'invalid';
  const user = await db().user.findUnique({ where: { id: input.userId }, select: { id: true } });
  if (!user) return 'not_found';
  if (input.status === 'none') {
    await db().customerContact.deleteMany({ where: { userId: input.userId } });
    return 'saved';
  }
  const lastContactedAt = input.status === 'contacted' ? new Date() : undefined;
  await db().customerContact.upsert({
    where: { userId: input.userId },
    create: {
      userId: input.userId,
      status: input.status,
      note,
      lastContactedAt: lastContactedAt ?? null,
      updatedById: input.adminId,
    },
    update: { status: input.status, note, lastContactedAt, updatedById: input.adminId },
  });
  return 'saved';
}

/** Admin-only write: an email went out from the buyers list. Keeps the note, stamps the time. */
export async function markCustomerContacted(
  userId: string,
  adminId: string,
): Promise<'saved' | 'not_found'> {
  const user = await db().user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) return 'not_found';
  const lastContactedAt = new Date();
  await db().customerContact.upsert({
    where: { userId },
    create: { userId, status: 'contacted', lastContactedAt, updatedById: adminId },
    update: { status: 'contacted', lastContactedAt, updatedById: adminId },
  });
  return 'saved';
}

export const CUSTOMER_CSV_COLUMNS = [
  'email',
  'name',
  'signedUpAt',
  'segment',
  'plan',
  'subscriptionStatus',
  'credits',
  'creditsUsed30d',
  'renders',
  'lastRenderAt',
  'lastActiveAt',
  'contactStatus',
  'lastContactedAt',
  'marketingConsent',
] as const;

export function customersCsv(customers: AdminCustomer[]): string {
  return csv(
    [...CUSTOMER_CSV_COLUMNS],
    customers.map(
      (customer): Record<string, Cell> => ({
        email: customer.email,
        name: customer.name,
        signedUpAt: customer.createdAt,
        segment: customer.segment,
        plan: customer.plan,
        subscriptionStatus: customer.subscriptionStatus,
        credits: customer.credits,
        creditsUsed30d: customer.creditsUsed30d,
        renders: customer.renders,
        lastRenderAt: customer.lastRenderAt,
        lastActiveAt: customer.lastActiveAt,
        contactStatus: customer.contact?.status ?? null,
        lastContactedAt: customer.contact?.lastContactedAt ?? null,
        marketingConsent: customer.marketing,
      }),
    ),
  );
}
