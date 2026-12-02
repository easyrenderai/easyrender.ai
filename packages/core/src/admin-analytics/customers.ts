import { db, type Prisma } from '@easyrender/db';
import { type Cell, csv } from './helpers';

/** Newest accounts first. The export stops here so one request can never read the whole table. */
export const CUSTOMER_EXPORT_LIMIT = 20_000;
const PAGE_SIZE = 25;

/** Only `subscribed` is a confirmed, live promotional opt-in; every other value means do not market. */
export type MarketingConsent =
  | 'subscribed'
  | 'paused'
  | 'pending'
  | 'unsubscribed'
  | 'suppressed'
  | 'none';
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
  marketing: MarketingConsent;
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

export function customerFilters(page?: string, query?: string) {
  const parsed = Number(page);
  const search = (query ?? '').trim().slice(0, 100);
  return {
    page: Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, 100_000) : 1,
    query: search || undefined,
  };
}

const customerSelect = {
  id: true,
  email: true,
  name: true,
  createdAt: true,
  credits: true,
  subscriptionPlan: true,
  subscriptionStatus: true,
  emailSubscription: { select: { status: true, isPaused: true } },
  _count: { select: { renders: true } },
  renders: { orderBy: { createdAt: 'desc' }, take: 1, select: { createdAt: true } },
} satisfies Prisma.UserSelect;

function whereFor(query?: string): Prisma.UserWhereInput {
  return query
    ? {
        OR: [
          { email: { contains: query, mode: 'insensitive' } },
          { name: { contains: query, mode: 'insensitive' } },
        ],
      }
    : {};
}

function toCustomer(row: Prisma.UserGetPayload<{ select: typeof customerSelect }>): AdminCustomer {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    createdAt: row.createdAt.toISOString(),
    plan: row.subscriptionPlan,
    subscriptionStatus: row.subscriptionStatus,
    credits: row.credits,
    // Soft-deleted and archived renders still count, like the rest of the admin numbers.
    renders: row._count.renders,
    lastRenderAt: row.renders[0]?.createdAt.toISOString() ?? null,
    marketing: marketingConsent(row.emailSubscription),
  };
}

/**
 * Explicit cross-account admin read. The full email lives only in this return value: callers are
 * admin-guarded pages and routes, never a public route, a cache or a log line.
 */
export async function loadAdminCustomers(page?: string, query?: string) {
  const filters = customerFilters(page, query);
  const where = whereFor(filters.query);
  const total = await db().user.count({ where });
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const current = Math.min(filters.page, pages);
  const rows = await db().user.findMany({
    where,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    skip: (current - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    select: customerSelect,
  });
  return { customers: rows.map(toCustomer), total, page: current, pages, query: filters.query };
}

/** Every matching account for the CSV, capped at `CUSTOMER_EXPORT_LIMIT`. */
export async function loadAdminCustomerExport(query?: string) {
  const filters = customerFilters(undefined, query);
  const rows = await db().user.findMany({
    where: whereFor(filters.query),
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: CUSTOMER_EXPORT_LIMIT + 1,
    select: customerSelect,
  });
  return {
    customers: rows.slice(0, CUSTOMER_EXPORT_LIMIT).map(toCustomer),
    isTruncated: rows.length > CUSTOMER_EXPORT_LIMIT,
  };
}

export const CUSTOMER_CSV_COLUMNS = [
  'email',
  'name',
  'signedUpAt',
  'plan',
  'subscriptionStatus',
  'credits',
  'renders',
  'lastRenderAt',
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
        plan: customer.plan,
        subscriptionStatus: customer.subscriptionStatus,
        credits: customer.credits,
        renders: customer.renders,
        lastRenderAt: customer.lastRenderAt,
        marketingConsent: customer.marketing,
      }),
    ),
  );
}
