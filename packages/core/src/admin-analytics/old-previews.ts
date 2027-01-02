import { db, type Prisma } from '@easyrender/db';
import {
  areQuestionsEnabled,
  isInternalAddress,
  plannedDelivery,
  previewFollowupAccounts,
} from '../feedback-email';
import { serviceConfig, suppressedAmong } from '../mailing/service-config';
import { resendRecipientAllowed } from '../mailing/transport';
import { accountLocale, type ServiceEmailLocale } from '../service-email-locale';
import { exclusionsFromEnv } from './database';
import { DAY, isExcluded } from './helpers';

/**
 * Accounts that saw a finished preview and never got the email that asks about it: their preview
 * finished before that email existed, or in the old database. Nothing here runs on its own. An
 * admin sees how many there are and queues them with one confirmed click.
 */

/** The email worker runs every half hour and takes ten: half of a run is left for everyone else. */
const PER_RUN = 5;
const RUN_EVERY = 30 * 60_000;
/** Accounts read, and so queued, at once. Whoever is left shows up in the next count. */
const LIMIT = 500;

export type OldPreviews = {
  /** False where the feedback emails cannot leave: previews, local, switched off or not set up. */
  isAvailable: boolean;
  total: number;
  locales: { locale: ServiceEmailLocale; total: number }[];
  /** How long they take to leave, rounded up. */
  hours: number;
};

const canSend = () => Boolean(serviceConfig()) && areQuestionsEnabled();

/** Whoever the worker would write to today: every condition it checks before sending is here. */
async function unasked() {
  const preview = {
    status: 'preview_ready',
    deletedAt: null,
    previewCompletedAt: { lte: new Date(Date.now() - DAY) },
  } satisfies Prisma.RenderWhereInput;
  const users = await db().user.findMany({
    where: {
      AND: [
        previewFollowupAccounts(),
        { serviceEmailDeliveries: { none: { purpose: 'preview_followup' } } },
      ],
      emailVerified: true,
      renders: { some: preview },
    },
    // One order for everybody, so that two clicks at once insert in the same sequence.
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    take: LIMIT,
    select: {
      id: true,
      email: true,
      landing_path: true,
      renders: {
        where: preview,
        orderBy: [{ previewCompletedAt: 'desc' }, { id: 'desc' }],
        take: 1,
        select: { id: true, notificationLocale: true, landing_path: true },
      },
    },
  });
  const suppressed = await suppressedAmong(
    db(),
    users.map((user) => user.email),
  );
  const team = exclusionsFromEnv();
  // Without a sender every address is refused, and the admin is told that instead of a zero.
  const isRefused = (email: string) => Boolean(serviceConfig()) && !resendRecipientAllowed(email);
  return users.flatMap(({ renders: [render], ...user }) =>
    !render ||
    suppressed.has(user.email) ||
    isInternalAddress(user.email) ||
    isExcluded(user.email, team) ||
    isRefused(user.email)
      ? []
      : [
          {
            user,
            renderId: render.id,
            locale: accountLocale(render.notificationLocale, render, user),
          },
        ],
  );
}

/** Counts only: no address leaves this module. */
export async function loadOldPreviews(): Promise<OldPreviews> {
  const accounts = await unasked();
  const totals = new Map<ServiceEmailLocale, number>();
  for (const { locale } of accounts) totals.set(locale, (totals.get(locale) ?? 0) + 1);
  return {
    isAvailable: canSend(),
    total: accounts.length,
    locales: [...totals]
      .map(([locale, total]) => ({ locale, total }))
      .sort((a, b) => b.total - a.total || a.locale.localeCompare(b.locale)),
    hours: Math.ceil((Math.ceil(accounts.length / PER_RUN) * RUN_EVERY) / 3_600_000),
  };
}

/**
 * Admin-only write: plans the preview follow-up for all of them, a few per worker run. Returns how
 * many were added, or null where nothing can be sent. The dedupe key keeps it to one per account
 * for ever, so a second click, or two admins at once, add nobody twice; the worker checks each one
 * again right before sending.
 */
export async function queueOldPreviews(): Promise<number | null> {
  if (!canSend()) return null;
  const accounts = await unasked();
  const now = Date.now();
  const { count } = await db().serviceEmailDelivery.createMany({
    skipDuplicates: true,
    data: accounts.map(({ user, renderId, locale }, index) =>
      plannedDelivery(
        user,
        { purpose: 'preview_followup', locale, renderId },
        new Date(now + Math.floor(index / PER_RUN) * RUN_EVERY),
      ),
    ),
  });
  return count;
}
