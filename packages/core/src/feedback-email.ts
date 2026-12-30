import { db, type Prisma, type ServiceEmailDelivery } from '@easyrender/db';
import {
  buildFeedbackMailPayload,
  type FeedbackFooterCopy,
  type FeedbackMailCopy,
} from './mailing/feedback-template';
import { labelPiece } from './mailing/piece-label';
import { makeFeedbackToken, readFeedbackToken } from './mailing/security';
import { lockUser, type ServiceMailConfig, serviceConfig } from './mailing/service-config';
import { type MailPayload, outreachSender, resendRecipientAllowed } from './mailing/transport';
import { reportError } from './report';
import { accountLocale, type ServiceEmailLocale } from './service-email-locale';

/**
 * Personal emails signed by Jorge that want one reply. An account gets each of them once at most,
 * one `_second` of any kind at most, never two within `SPACING`, and can refuse them all at sign-up
 * or from any of them. They travel in the service email queue (`service-email.ts`), which decides
 * again at send time whether they still apply.
 */
const FEEDBACK_PURPOSES = [
  'preview_followup',
  'checkout_question',
  'first_model_question',
  'recommend_question',
  'preview_second',
  'checkout_second',
  'first_model_second',
] as const;
export type FeedbackPurpose = (typeof FEEDBACK_PURPOSES)[number];
export const feedbackPurposes: string[] = [...FEEDBACK_PURPOSES];
export const isFeedbackPurpose = (purpose: string): purpose is FeedbackPurpose =>
  feedbackPurposes.includes(purpose);

/** `body` holds a `{seen}` or `{made}` slot: the second text names the piece from its photo. */
export type FeedbackEmailTexts = {
  preview_followup: FeedbackMailCopy & { seen: string; seenPiece: string };
  checkout_question: FeedbackMailCopy;
  first_model_question: FeedbackMailCopy & { made: string; madePiece: string };
  recommend_question: FeedbackMailCopy;
  preview_second: FeedbackMailCopy;
  checkout_second: FeedbackMailCopy;
  first_model_second: FeedbackMailCopy;
  footer: FeedbackFooterCopy;
};

const DAY = 24 * 3600000;
const SPACING = 3 * DAY;
const DELAY: Record<FeedbackPurpose, number> = {
  preview_followup: DAY,
  checkout_question: DAY,
  first_model_question: 2 * DAY,
  recommend_question: 9 * DAY,
  // Counted from the moment Resend accepted the first email of the pair.
  preview_second: 5 * DAY,
  checkout_second: 5 * DAY,
  first_model_second: 5 * DAY,
};
/** The email that may come after another one nobody answered. */
const SECOND = new Map<string, FeedbackPurpose>([
  ['preview_followup', 'preview_second'],
  ['checkout_question', 'checkout_second'],
  ['first_model_question', 'first_model_second'],
]);
const SECONDS: string[] = [...SECOND.values()];
// How late an email may still leave: after this its "the other day" is no longer true.
const LATEST = 2 * DAY;

/**
 * Stored on every delivery whose text was written with these rules. The follow-up sent before them
 * promised "you won't get more emails like this one" and has no version, so it still binds us.
 */
export const FEEDBACK_COPY_VERSION = 'feedback-v1';

/** All but the preview follow-up. `false` turns them off: nothing is queued, nothing queued is sent. */
const areQuestionsEnabled = () => process.env.FEEDBACK_EMAILS_ENABLED !== 'false';

type Account = { id: string; email: string; landing_path: string | null };
type Plan = { purpose: FeedbackPurpose; from: Date; locale: ServiceEmailLocale; renderId?: string };

/** The account the Shopify app makes for a shop has no reader behind its reserved address. */
const isInternalAddress = (email: string) => email.trim().toLowerCase().endsWith('.invalid');

/** One of each purpose per account for ever: the key is the account, and an existing row stays. */
async function plan(user: Account, plans: Plan[]): Promise<void> {
  if (!resendRecipientAllowed(user.email) || isInternalAddress(user.email)) return;
  await db().serviceEmailDelivery.createMany({
    skipDuplicates: true,
    data: plans.map(({ purpose, from, locale, renderId }) => {
      const sendAt = new Date(Math.max(Date.now(), +from + DELAY[purpose]));
      return {
        userId: user.id,
        email: user.email,
        purpose,
        renderId,
        locale,
        dedupeKey: `${purpose}:${user.id}`,
        createdAt: new Date(),
        nextAttemptAt: sendAt,
        expiresAt: new Date(+sendAt + LATEST),
      };
    }),
  });
}

/**
 * After an account's first angle views, a day later. Called when a preview completes for an owner
 * and when a visitor's preview joins a new account. No backfill scan: previews from before this
 * existed never get one.
 */
export async function queuePreviewFollowup(renderId: string): Promise<void> {
  if (!serviceConfig()) return;
  const render = await db().render.findUnique({ where: { id: renderId }, include: { user: true } });
  if (!render?.user || render.status !== 'preview_ready' || !render.previewCompletedAt) return;
  await plan(render.user, [
    {
      purpose: 'preview_followup',
      from: render.previewCompletedAt,
      locale: accountLocale(render.notificationLocale, render, render.user),
      renderId,
    },
  ]);
}

/** After an account opens a checkout, a day later, in case it left without paying. */
export async function queueCheckoutQuestion(userId: string, locale?: string): Promise<void> {
  if (!areQuestionsEnabled() || !serviceConfig()) return;
  const user = await db().user.findUnique({ where: { id: userId } });
  if (!user) return;
  await plan(user, [
    { purpose: 'checkout_question', from: new Date(), locale: accountLocale(locale, user) },
  ]);
}

/** After an account's first finished 3D model, and only that one: two days and nine days later. */
export async function queueFirstModelQuestions(renderId: string): Promise<void> {
  if (!areQuestionsEnabled() || !serviceConfig()) return;
  const render = await db().render.findUnique({ where: { id: renderId }, include: { user: true } });
  if (!render?.user || render.status !== 'ready' || !render.completedAt) return;
  // Compared by finishing time, so of two models that finish together exactly one is the first.
  const earlier = await db().render.findFirst({
    where: {
      userId: render.user.id,
      id: { not: render.id },
      OR: [
        { completedAt: { lt: render.completedAt } },
        { completedAt: render.completedAt, id: { lt: render.id } },
        { completedAt: null, status: 'ready' },
      ],
    },
    select: { id: true },
  });
  if (earlier) return;
  const locale = accountLocale(render.notificationLocale, render, render.user);
  const model = { from: render.completedAt, locale, renderId };
  await plan(render.user, [
    { purpose: 'first_model_question', ...model },
    { purpose: 'recommend_question', ...model },
  ]);
}

/**
 * After Resend accepts the first email of a pair, five days later. Not for an email written before
 * the current texts, which promised to be the last one. A failure here is only reported: the first
 * email has left, and its delivery must say so.
 */
export async function queueSecondEmail(
  first: Pick<ServiceEmailDelivery, 'userId' | 'purpose' | 'renderId' | 'locale' | 'copyVersion'>,
  acceptedAt: Date,
): Promise<void> {
  const purpose = SECOND.get(first.purpose);
  if (!purpose || first.copyVersion !== FEEDBACK_COPY_VERSION || !areQuestionsEnabled()) return;
  try {
    const user = await db().user.findUnique({ where: { id: first.userId } });
    if (!user) return;
    await plan(user, [
      {
        purpose,
        from: acceptedAt,
        locale: accountLocale(first.locale, user),
        renderId: first.renderId ?? undefined,
      },
    ]);
  } catch {
    reportError(new Error('Unable to plan the second feedback email'), { component: 'email' });
  }
}

const SUBSCRIBED = ['active', 'trialing', 'past_due'];
// An attempt that was cancelled never left; any other attempt may have reached the reader.
const ATTEMPTED = { firstAttemptAt: { not: null }, status: { not: 'cancelled' } };

const hasBuiltModel = async (tx: Prisma.TransactionClient, userId: string) =>
  Boolean(
    await tx.render.findFirst({
      where: { userId, status: { in: ['rendering', 'ready'] } },
      select: { id: true },
    }),
  );

/** Since a moment, a payment counts even when it was refunded later. */
async function hasPaid(tx: Prisma.TransactionClient, userId: string, since?: Date) {
  const purchase = await tx.purchase.findFirst({
    where: { userId, ...(since ? { paidAt: { gte: since } } : { status: 'paid' }) },
    select: { id: true },
  });
  if (purchase) return true;
  const charge = await tx.shopifyPurchase.findFirst({
    where: { userId, ...(since ? { creditedAt: { gte: since } } : { status: 'active' }) },
    select: { id: true },
  });
  return Boolean(charge);
}

/**
 * Whether a planned email still applies to its account. The caller has checked that the address is
 * current, verified, allowed and not suppressed. One query at a time: this also runs inside
 * interactive transactions.
 */
export async function feedbackApplies(
  tx: Prisma.TransactionClient,
  entry: Pick<ServiceEmailDelivery, 'userId' | 'purpose' | 'renderId' | 'createdAt'>,
): Promise<boolean> {
  const { userId, purpose } = entry;
  const user = await tx.user.findUnique({
    where: { id: userId },
    select: {
      email: true,
      shopifyShop: true,
      feedbackOptOutAt: true,
      subscriptionStatus: true,
      emailSubscription: { select: { status: true } },
      customerContact: { select: { status: true } },
    },
  });
  if (
    !user ||
    user.shopifyShop ||
    isInternalAddress(user.email) ||
    user.feedbackOptOutAt ||
    // Leaving the educational series says "do not write to me" just as clearly.
    ['unsubscribed', 'suppressed'].includes(user.emailSubscription?.status ?? '') ||
    // Someone is already talking to this customer, or decided to leave them alone for now.
    ['contacted', 'snoozed'].includes(user.customerContact?.status ?? '')
  )
    return false;
  // Their last email to us. While it waits for an answer they are in a conversation too: a reply
  // turns `contacted` into `to_contact`, which on its own does not stop these emails.
  const reply = await tx.customerReply.findFirst({
    where: { userId },
    orderBy: { receivedAt: 'desc' },
    select: { receivedAt: true },
  });
  if (reply && user.customerContact?.status === 'to_contact') return false;
  const isSubscribed = SUBSCRIBED.includes(user.subscriptionStatus ?? '');

  if (purpose === 'preview_followup') {
    if (isSubscribed || (await hasPaid(tx, userId))) return false;
    const preview = await tx.render.findFirst({
      where: { id: entry.renderId ?? '', userId, status: 'preview_ready', deletedAt: null },
      select: { id: true },
    });
    if (!preview || (await hasBuiltModel(tx, userId))) return false;
    // Someone who reached the payment page is asked about that instead.
    const checkout = await tx.serviceEmailDelivery.findFirst({
      where: {
        userId,
        purpose: 'checkout_question',
        OR: [
          ATTEMPTED,
          ...(areQuestionsEnabled() ? [{ status: { in: ['queued', 'retry', 'sending'] } }] : []),
        ],
      },
      select: { id: true },
    });
    return !checkout;
  }

  if (!areQuestionsEnabled()) return false;
  const promised = await tx.serviceEmailDelivery.findFirst({
    where: { userId, purpose: 'preview_followup', copyVersion: null, ...ATTEMPTED },
    select: { id: true },
  });
  if (promised) return false;
  if (purpose === 'checkout_question')
    return !isSubscribed && !(await hasPaid(tx, userId, entry.createdAt));
  if (!SECONDS.includes(purpose)) return true;

  // Written for someone who did not answer the first email of the pair.
  if (reply) {
    const first = await tx.serviceEmailDelivery.findFirst({
      where: {
        userId,
        purpose: { in: [...SECOND.keys()].filter((key) => SECOND.get(key) === purpose) },
        firstAttemptAt: { lte: reply.receivedAt },
      },
      select: { id: true },
    });
    if (first) return false;
  }
  // One second email per account for ever. The caller holds the user lock when it claims one, so
  // of two that come due together the later claim sees the earlier attempt.
  const another = await tx.serviceEmailDelivery.findFirst({
    where: { userId, purpose: { in: SECONDS, not: purpose }, ...ATTEMPTED },
    select: { id: true },
  });
  if (another) return false;
  if (purpose === 'first_model_second')
    return Boolean(
      await tx.render.findFirst({
        where: { id: entry.renderId ?? '', userId, deletedAt: null },
        select: { id: true },
      }),
    );
  const checkout = await tx.serviceEmailDelivery.findFirst({
    where: { userId, purpose: 'checkout_question' },
    select: { createdAt: true },
  });
  if (purpose === 'checkout_second')
    return Boolean(checkout) && !isSubscribed && !(await hasPaid(tx, userId, checkout?.createdAt));
  return (
    !checkout && !isSubscribed && !(await hasPaid(tx, userId)) && !(await hasBuiltModel(tx, userId))
  );
}

/**
 * When a first attempt has to wait because the account got another of these emails less than
 * `SPACING` ago, the moment it may leave; otherwise null. Only reliable under the user lock.
 */
export async function feedbackWait(
  tx: Prisma.TransactionClient,
  entry: Pick<ServiceEmailDelivery, 'id' | 'userId' | 'firstAttemptAt'>,
): Promise<Date | null> {
  if (entry.firstAttemptAt) return null;
  const others = await tx.serviceEmailDelivery.findMany({
    where: {
      userId: entry.userId,
      id: { not: entry.id },
      purpose: { in: feedbackPurposes },
      ...ATTEMPTED,
    },
    select: { firstAttemptAt: true, acceptedAt: true },
  });
  const last = Math.max(
    0,
    ...others.map((other) => +(other.acceptedAt ?? other.firstAttemptAt ?? 0)),
  );
  return last + SPACING > Date.now() ? new Date(last + SPACING) : null;
}

/** The words that name the piece, for the two emails that do. Never for a deleted photo. */
export async function feedbackPiece(
  entry: Pick<ServiceEmailDelivery, 'userId' | 'purpose' | 'renderId'>,
  locale: ServiceEmailLocale,
): Promise<string | null> {
  if (!['preview_followup', 'first_model_question'].includes(entry.purpose) || !entry.renderId)
    return null;
  const render = await db().render.findFirst({
    where: { id: entry.renderId, userId: entry.userId, deletedAt: null },
    select: { sourceKey: true },
  });
  return render ? labelPiece(render.sourceKey, locale) : null;
}

function feedbackCopy(
  purpose: FeedbackPurpose,
  texts: FeedbackEmailTexts,
  piece: string | null,
): FeedbackMailCopy {
  const naming = (named: string, general: string) =>
    piece ? named.replace('{piece}', () => piece) : general;
  if (purpose === 'preview_followup') {
    const copy = texts.preview_followup;
    return {
      ...copy,
      body: copy.body.replace('{seen}', () => naming(copy.seenPiece, copy.seen)),
    };
  }
  if (purpose === 'first_model_question') {
    const copy = texts.first_model_question;
    return {
      ...copy,
      body: copy.body.replace('{made}', () => naming(copy.madePiece, copy.made)),
    };
  }
  return texts[purpose];
}

export function buildFeedbackEmail(
  entry: Pick<ServiceEmailDelivery, 'userId' | 'email' | 'renderId'> & { purpose: FeedbackPurpose },
  locale: ServiceEmailLocale,
  texts: FeedbackEmailTexts,
  piece: string | null,
  config: ServiceMailConfig,
): MailPayload {
  const link = (path: string, params: Record<string, string>) => {
    const url = new URL(path, config.appUrl);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    return url.href;
  };
  const token = makeFeedbackToken(entry.userId, config.secret);
  return buildFeedbackMailPayload(
    {
      to: entry.email,
      copy: feedbackCopy(entry.purpose, texts, piece),
      footer: texts.footer,
      actionUrl:
        entry.purpose === 'preview_followup' || entry.purpose === 'first_model_second'
          ? link('/account', { next: `/r/${entry.renderId}`, locale })
          : link('/credits', { locale }),
      unsubscribeUrl: link('/email/feedback', { token, locale }),
      oneClickUrl: link('/api/email/feedback', { token }),
    },
    config,
    outreachSender() ?? config,
  );
}

/**
 * Stops these emails for the account a signed link belongs to, and cancels the ones planned. Works
 * without a session and while sending is switched off. False only when the link is not ours.
 */
export async function optOutOfFeedback(token: string): Promise<boolean> {
  const userId = readFeedbackToken(token, process.env.SERVICE_EMAIL_ENCRYPTION_SECRET ?? '');
  if (!userId) return false;
  await db().$transaction(async (tx) => {
    await lockUser(tx, userId);
    await tx.user.updateMany({
      where: { id: userId, feedbackOptOutAt: null },
      data: { feedbackOptOutAt: new Date() },
    });
    await tx.serviceEmailDelivery.updateMany({
      where: { userId, purpose: { in: feedbackPurposes }, status: { in: ['queued', 'retry'] } },
      data: { status: 'cancelled', payloadEncrypted: null, lastError: 'opted_out' },
    });
  });
  return true;
}
