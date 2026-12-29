import { db } from '@easyrender/db';
import { ROW_LIMIT } from './database';
import { type DataTable, isExcluded, type Range, type Row } from './helpers';

const DAY = 86_400_000;
// How long after the email (or, for the baseline, after the moment it would have gone out) a
// build or a purchase still counts as its outcome. Only accounts whose window has closed count.
export const FOLLOWUP_WINDOW_DAYS = 14;
const FOLLOWUP_DELAY = DAY;
const PENDING = ['queued', 'retry', 'sending'];
const UNDELIVERED = ['bounced', 'complained', 'suppressed', 'failed'];
const SENT = ['accepted', 'delivered', ...UNDELIVERED];

type Delivery = {
  userId: string;
  purpose: string;
  status: string;
  createdAt: Date;
  acceptedAt: Date | null;
  firstAttemptAt: Date | null;
};
type EmailInput = {
  deliveries: Delivery[];
  // Each account's first finished preview, for the baseline of accounts that got no follow-up.
  firstPreviews: Array<{ userId: string; at: Date }>;
  builds: Array<{ userId: string; at: Date }>;
  payments: Array<{ userId: string; at: Date }>;
  unsubscribed: string[];
};

/** Counts per email kind and the follow-up's 14-day outcome next to a baseline. Pure. */
export function aggregateEmailStats(
  input: EmailInput,
  range: Pick<Range, 'start' | 'end'>,
  now = new Date(),
): { deliveries: DataTable; followup: DataTable } {
  const start = Date.parse(range.start),
    end = Date.parse(range.end);
  const windowMs = FOLLOWUP_WINDOW_DAYS * DAY;
  const inRange = (at: Date) => +at >= start && +at < end;
  const after = (rows: Array<{ userId: string; at: Date }>, userId: string, from: number) =>
    rows.some((row) => row.userId === userId && +row.at >= from && +row.at < from + windowMs);
  const before = (rows: Array<{ userId: string; at: Date }>, userId: string, until: number) =>
    rows.some((row) => row.userId === userId && +row.at < until);

  const deliveries = input.deliveries.filter((d) => inRange(d.createdAt));
  const purposes = [...new Set(deliveries.map((d) => d.purpose))].sort();
  const deliveryRows: Row[] = purposes.map((purpose) => {
    const rows = deliveries.filter((d) => d.purpose === purpose);
    const count = (statuses: string[]) => rows.filter((d) => statuses.includes(d.status)).length;
    const cancelled = rows.filter((d) => d.status === 'cancelled');
    // Cancellations are not stored with a reason; for the follow-up the account's state says it.
    const reason = (stop: (d: Delivery) => boolean) =>
      purpose === 'preview_followup' ? cancelled.filter(stop).length : null;
    const cutoff = (d: Delivery) => +d.createdAt + FOLLOWUP_DELAY + 2 * DAY;
    const bought = (d: Delivery) => before(input.payments, d.userId, cutoff(d));
    const built = (d: Delivery) => !bought(d) && before(input.builds, d.userId, cutoff(d));
    return {
      emailPurpose: purpose,
      emailTotal: rows.length,
      emailPending: count(PENDING),
      emailAccepted: count(['accepted']),
      emailDelivered: count(['delivered']),
      emailUndelivered: count(UNDELIVERED),
      emailCancelled: cancelled.length,
      emailCancelledBought: reason(bought),
      emailCancelledBuilt: reason(built),
      emailCancelledUnsubscribed: reason(
        (d) => !bought(d) && !built(d) && input.unsubscribed.includes(d.userId),
      ),
      emailHeld: count(['held']),
    };
  });

  // Who got the follow-up, and when it left. Everyone else with a first preview in the range
  // is the baseline, measured from the moment their follow-up would have gone out.
  const followups = input.deliveries.filter((d) => d.purpose === 'preview_followup');
  const sent = followups
    .filter((d) => SENT.includes(d.status))
    .map((d) => ({ userId: d.userId, at: +(d.acceptedAt ?? d.firstAttemptAt ?? d.createdAt) }))
    .filter((d) => d.at >= start && d.at < end);
  const planned = new Set(followups.map((d) => d.userId));
  const baseline = input.firstPreviews
    .filter((p) => inRange(p.at) && !planned.has(p.userId))
    .map((p) => ({ userId: p.userId, at: +p.at + FOLLOWUP_DELAY }))
    // Same eligibility as the email: nothing built or bought by the time it would have gone out.
    .filter(
      (p) =>
        !before(input.builds, p.userId, p.at) &&
        !before(input.payments, p.userId, p.at) &&
        !input.unsubscribed.includes(p.userId),
    );
  const outcome = (group: string, people: Array<{ userId: string; at: number }>): Row => {
    const mature = people.filter((p) => p.at + windowMs <= +now);
    const built = mature.filter((p) => after(input.builds, p.userId, p.at)).length;
    const bought = mature.filter((p) => after(input.payments, p.userId, p.at)).length;
    return {
      emailGroup: group,
      emailAccounts: people.length,
      emailOpenWindow: people.length - mature.length,
      emailMature: mature.length,
      emailBuilt: built,
      emailBuiltRate: mature.length ? built / mature.length : null,
      emailBought: bought,
      emailBoughtRate: mature.length ? bought / mature.length : null,
    };
  };

  return {
    deliveries: {
      key: 'emailDeliveries',
      columns: [
        'emailPurpose',
        'emailTotal',
        'emailPending',
        'emailAccepted',
        'emailDelivered',
        'emailUndelivered',
        'emailCancelled',
        'emailCancelledBought',
        'emailCancelledBuilt',
        'emailCancelledUnsubscribed',
        'emailHeld',
      ],
      rows: deliveryRows,
      source: 'postgres',
      quality: 'measured',
      note: 'emailDeliveriesNote',
    },
    followup: {
      key: 'emailFollowup',
      columns: [
        'emailGroup',
        'emailAccounts',
        'emailOpenWindow',
        'emailMature',
        'emailBuilt',
        'emailBuiltRate',
        'emailBought',
        'emailBoughtRate',
      ],
      rows: [outcome('emailFollowupSent', sent), outcome('emailFollowupBaseline', baseline)],
      source: 'postgres',
      quality: 'proxy',
      note: 'emailFollowupNote',
    },
  };
}

/** Admin-only caller required. Bounded read-only snapshot, matching the other database reports. */
export async function loadEmailStats(range: Range, exclusions: string[], now = new Date()) {
  const from = new Date(Date.parse(range.start));
  const until = new Date(Date.parse(range.end) + FOLLOWUP_DELAY + FOLLOWUP_WINDOW_DAYS * DAY);
  const input = await db().$transaction(
    async (client) => {
      const [deliveries, previews, builds, purchases, shopify, unsubscribed, refused] =
        await Promise.all([
          client.serviceEmailDelivery.findMany({
            where: { createdAt: { gte: from, lt: new Date(Date.parse(range.end)) } },
            take: ROW_LIMIT + 1,
            select: {
              userId: true,
              purpose: true,
              status: true,
              createdAt: true,
              acceptedAt: true,
              firstAttemptAt: true,
              user: { select: { email: true } },
            },
          }),
          client.render.groupBy({
            by: ['userId'],
            where: { userId: { not: null }, previewCompletedAt: { not: null } },
            _min: { previewCompletedAt: true },
          }),
          client.render.findMany({
            where: {
              userId: { not: null },
              status: { in: ['rendering', 'ready'] },
              createdAt: { lt: until },
            },
            take: ROW_LIMIT + 1,
            select: { userId: true, createdAt: true },
          }),
          client.purchase.findMany({
            where: { status: 'paid', createdAt: { lt: until } },
            take: ROW_LIMIT + 1,
            select: { userId: true, paidAt: true, createdAt: true },
          }),
          client.shopifyPurchase.findMany({
            where: { status: 'active', isTest: false, creditedAt: { not: null, lt: until } },
            take: ROW_LIMIT + 1,
            select: { userId: true, creditedAt: true },
          }),
          client.emailSubscription.findMany({
            where: { status: { in: ['unsubscribed', 'suppressed'] } },
            take: ROW_LIMIT + 1,
            select: { userId: true },
          }),
          client.user.findMany({
            where: { feedbackOptOutAt: { not: null } },
            take: ROW_LIMIT + 1,
            select: { id: true },
          }),
        ]);
      if (
        [deliveries, previews, builds, purchases, shopify, unsubscribed, refused].some(
          (rows) => rows.length > ROW_LIMIT,
        )
      )
        throw new Error('analyticsRowLimit');
      const firstPreviews = previews.flatMap((row) =>
        row.userId && row._min.previewCompletedAt
          ? [{ userId: row.userId, at: row._min.previewCompletedAt }]
          : [],
      );
      // The team is left out unless asked for, as in every other database report. Accounts
      // without a delivery are checked by email only when they are in the baseline window.
      const team = new Set<string>();
      if (!range.includeTeam && exclusions.length) {
        for (const d of deliveries) if (isExcluded(d.user.email, exclusions)) team.add(d.userId);
        const ids = firstPreviews.filter((p) => +p.at >= +from).map((p) => p.userId);
        const users = await client.user.findMany({
          where: { id: { in: ids } },
          select: { id: true, email: true },
        });
        for (const u of users) if (isExcluded(u.email, exclusions)) team.add(u.id);
      }
      const keep = <T extends { userId: string | null }>(rows: T[]) =>
        rows.filter((row): row is T & { userId: string } =>
          Boolean(row.userId && !team.has(row.userId)),
        );
      return {
        deliveries: keep(deliveries).map(({ user: _user, ...d }) => d),
        firstPreviews: keep(firstPreviews),
        builds: keep(builds).map((r) => ({ userId: r.userId, at: r.createdAt })),
        payments: [
          ...keep(purchases).map((p) => ({ userId: p.userId, at: p.paidAt ?? p.createdAt })),
          ...keep(shopify).flatMap((p) =>
            p.creditedAt ? [{ userId: p.userId, at: p.creditedAt }] : [],
          ),
        ],
        unsubscribed: [
          ...keep(unsubscribed).map((s) => s.userId),
          ...keep(refused.map((u) => ({ userId: u.id }))).map((s) => s.userId),
        ],
      };
    },
    { isolationLevel: 'RepeatableRead' },
  );
  return aggregateEmailStats(input, range, now);
}
