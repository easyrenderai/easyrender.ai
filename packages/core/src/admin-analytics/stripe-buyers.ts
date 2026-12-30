import { db } from '@easyrender/db';
import type Stripe from 'stripe';
import { getStripe, type StripeAnalyticsClient } from './sources';

// Paid in Stripe, but no account here: the accounts from before the database move are not in it
// until `packages/db/scripts/backfill-legacy.mjs` runs. After that this list is empty by itself.
export type BuyerWithoutAccount = {
  /** The Stripe customer id: the page sends this back, never an address. */
  id: string;
  email: string;
  name: string;
  /** From the billing address or the card. */
  country: string | null;
  /** What they paid by currency, in cents, after refunds. */
  paid: Record<string, number>;
  lastPaidAt: string;
};
type ChargesClient = Pick<StripeAnalyticsClient, 'charges'>;
type SearchClient = ChargesClient & {
  customers: { search(params: Stripe.CustomerSearchParams): Promise<{ data: Stripe.Customer[] }> };
};

const PAGE = 100;
const MAX_PAGES = 10;

async function paidCharges(client: ChargesClient, customer?: string): Promise<Stripe.Charge[]> {
  const rows: Stripe.Charge[] = [];
  let starting_after: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const response = await client.charges.list({
      limit: PAGE,
      expand: ['data.customer'],
      ...(customer ? { customer } : {}),
      ...(starting_after ? { starting_after } : {}),
    });
    rows.push(...response.data);
    starting_after = response.data.at(-1)?.id;
    if (!response.has_more || !starting_after) break;
  }
  return rows.filter((charge) => charge.paid && charge.status === 'succeeded' && !charge.refunded);
}

function groupByCustomer(charges: Stripe.Charge[]): BuyerWithoutAccount[] {
  const buyers = new Map<string, BuyerWithoutAccount>();
  for (const charge of charges) {
    const customer = charge.customer;
    if (!customer || typeof customer === 'string' || customer.deleted || !customer.email) continue;
    const at = new Date(charge.created * 1000).toISOString();
    const buyer = buyers.get(customer.id) ?? {
      id: customer.id,
      email: customer.email.trim(),
      name: customer.name ?? '',
      country: customer.address?.country ?? charge.billing_details.address?.country ?? null,
      paid: {},
      lastPaidAt: at,
    };
    const currency = charge.currency.toUpperCase();
    buyer.paid[currency] =
      (buyer.paid[currency] ?? 0) + charge.amount - (charge.amount_refunded ?? 0);
    if (at > buyer.lastPaidAt) buyer.lastPaidAt = at;
    buyers.set(customer.id, buyer);
  }
  return [...buyers.values()].sort((a, b) => b.lastPaidAt.localeCompare(a.lastPaidAt));
}

async function withoutAccount(buyers: BuyerWithoutAccount[]): Promise<BuyerWithoutAccount[]> {
  if (!buyers.length) return [];
  const accounts = await db().user.findMany({
    where: {
      OR: [
        { stripeCustomerId: { in: buyers.map((buyer) => buyer.id) } },
        { email: { in: buyers.map((buyer) => buyer.email), mode: 'insensitive' } },
      ],
    },
    select: { email: true, stripeCustomerId: true },
  });
  const known = new Set(
    accounts.flatMap((user) => [user.email.trim().toLowerCase(), user.stripeCustomerId]),
  );
  return buyers.filter((buyer) => !known.has(buyer.id) && !known.has(buyer.email.toLowerCase()));
}

/** Admin-only read, newest payment first. Null when Stripe cannot be read. */
export async function loadBuyersWithoutAccount(
  client: ChargesClient | undefined = getStripe(),
): Promise<BuyerWithoutAccount[] | null> {
  if (!client) return [];
  const charges = await paidCharges(client).catch(() => null);
  return charges && withoutAccount(groupByCustomer(charges));
}

/** One of those buyers, read from Stripe again before an email leaves. */
export async function findBuyerWithoutAccount(
  customerId: string,
  client: ChargesClient | undefined = getStripe(),
): Promise<BuyerWithoutAccount | null> {
  if (!client || !/^cus_[A-Za-z0-9]+$/.test(customerId)) return null;
  const buyers = await withoutAccount(groupByCustomer(await paidCharges(client, customerId)));
  return buyers.find((buyer) => buyer.id === customerId) ?? null;
}

/**
 * Whether one of those buyers has this address, in one search instead of reading every payment.
 * Throws when Stripe cannot be read. The caller has validated the address: no quotes, lower case.
 */
export async function isBuyerWithoutAccount(
  email: string,
  client: SearchClient | undefined = getStripe(),
): Promise<boolean> {
  if (!client) return false;
  const { data } = await client.customers.search({ query: `email:"${email}"`, limit: 10 });
  // The search also finds longer addresses that contain this one.
  for (const customer of data)
    if (
      customer.email?.trim().toLowerCase() === email &&
      (await findBuyerWithoutAccount(customer.id, client))
    )
      return true;
  return false;
}
