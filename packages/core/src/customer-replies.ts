import { db } from '@easyrender/db';
import Stripe from 'stripe';
import { exclusionsFromEnv } from './admin-analytics/database';
import { isExcluded } from './admin-analytics/helpers';
import { isBuyerWithoutAccount } from './admin-analytics/stripe-buyers';
import { AppError } from './errors';
import { receivedText } from './mailing/received-text';
import { lockUser, normalizedEmail } from './mailing/service-config';
import { readEmailWebhook } from './mailing/webhook';
import { reportError } from './report';

/**
 * Emails customers send to our mailbox. The mailbox is a Google Group with one extra member: an
 * address Resend receives, which posts `email.received` to the email webhook. The group also gets
 * cold sales mail and blind copies of what the admin sends, so only mail from a customer is kept
 * and nothing about anyone else is stored or logged. Setup: docs/email-onboarding.md.
 */
const OWN_DOMAIN = 'easyrender.ai';
const MAX_SUBJECT = 300;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isTemporary = (status?: number) => status === undefined || status === 429 || status >= 500;

/** The address in `Name <a@b.com>` or `a@b.com`, in lower case; null when it is not one. */
function parseAddress(value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 1000) return null;
  const open = value.lastIndexOf('<');
  const address = normalizedEmail(open < 0 ? value : value.slice(open + 1).split('>')[0]);
  return address.length <= 320 && /^[^\s@<>"\\,;:()]+@[a-z0-9.-]+\.[a-z0-9-]+$/.test(address)
    ? address
    : null;
}
const domainOf = (address: string) => address.slice(address.indexOf('@') + 1);
const isOurs = (address: string) =>
  domainOf(address) === OWN_DOMAIN || domainOf(address).endsWith(`.${OWN_DOMAIN}`);

type ReceivedEmail = { text: unknown; html: unknown; header: (name: string) => string };

/**
 * The text and headers of a received email, which the webhook does not carry. A failure that can
 * pass throws, so Resend sends the webhook again; one that cannot is reported and gives null.
 */
async function readReceivedEmail(
  id: string,
  apiKey: string,
  fetcher: typeof fetch,
): Promise<ReceivedEmail | null> {
  let status: number | undefined;
  let email: unknown;
  try {
    // `cid` keeps inline images out of the HTML.
    const response = await fetcher(
      `https://api.resend.com/emails/receiving/${encodeURIComponent(id)}?html_format=cid`,
      {
        redirect: 'error',
        signal: AbortSignal.timeout(5000),
        headers: { Authorization: `Bearer ${apiKey}` },
      },
    );
    status = response.status;
    if (response.ok) email = await response.json();
  } catch {
    status = undefined;
  }
  if (isTemporary(status))
    throw new AppError('Received email unavailable', 503, 'received_email_unavailable');
  if (!isRecord(email)) {
    reportError(new Error('Unable to read a received email'), {
      component: 'email',
      status: String(status),
    });
    return null;
  }
  const headers = new Map(
    Object.entries(isRecord(email.headers) ? email.headers : {}).map(([name, value]) => [
      name.toLowerCase(),
      Array.isArray(value) ? value[0] : value,
    ]),
  );
  const header = (name: string) => {
    const value: unknown = headers.get(name);
    return typeof value === 'string' ? value : '';
  };
  return { text: email.text, html: email.html, header };
}

/** The sender behind a From that Google Groups rewrote to the group's own address. */
function originalSender({ header }: ReceivedEmail): string | null {
  return (
    parseAddress(header('x-original-from')) ??
    parseAddress(header('x-original-sender')) ??
    parseAddress(header('reply-to'))
  );
}

/** Out of office and the like. `Precedence: list` says nothing: the group adds it to every email. */
function isAutomatic({ header }: ReceivedEmail): boolean {
  const submitted = header('auto-submitted').split(';')[0].trim().toLowerCase();
  return (
    (submitted !== '' && submitted !== 'no') ||
    ['x-autoreply', 'x-autorespond'].some((name) => !['', 'no'].includes(header(name).trim())) ||
    ['auto_reply', 'bulk', 'junk'].includes(header('precedence').trim().toLowerCase())
  );
}

/** Whether an address is a customer's: an account here, or someone who paid in Stripe without one. */
async function findCustomer(
  email: string,
  isBuyer: typeof isBuyerWithoutAccount,
): Promise<{ userId: string | null } | null> {
  if (email.endsWith('.invalid') || isExcluded(email, exclusionsFromEnv())) return null;
  // Not Prisma's insensitive `equals`: it is an ILIKE, where a sender's `_` or `%` is a wildcard.
  const [user] = await db().$queryRaw<{ id: string }[]>`
    SELECT id FROM "user" WHERE lower(email) = ${email} ORDER BY "createdAt" DESC LIMIT 1`;
  if (user) return { userId: user.id };
  try {
    return (await isBuyer(email)) ? { userId: null } : null;
  } catch (error) {
    if (!(error instanceof Stripe.errors.StripeError)) throw error;
    if (isTemporary(error.statusCode))
      throw new AppError('Stripe unavailable', 503, 'stripe_unavailable');
    // Retrying cannot fix a key without permission, and would put the whole webhook at risk.
    reportError(new Error('Unable to look up a sender in Stripe'), {
      component: 'email',
      status: String(error.statusCode),
    });
    return null;
  }
}

/** Stores what a customer writes to us, once per email, and flags the account to be answered. */
export async function handleCustomerReplyWebhook(
  raw: string,
  headers: Headers | Record<string, string>,
  fetcher: typeof fetch = fetch,
  isBuyer: typeof isBuyerWithoutAccount = isBuyerWithoutAccount,
): Promise<void> {
  const verified = readEmailWebhook(raw, headers);
  if (!verified)
    throw new AppError('Invalid email webhook signature', 400, 'customer_reply_webhook_invalid');
  const { event } = verified;
  if (!isRecord(event) || event.type !== 'email.received' || !isRecord(event.data)) return;
  const { email_id: providerId, subject, created_at: createdAt } = event.data;
  const from = parseAddress(event.data.from);
  if (typeof providerId !== 'string' || !providerId || providerId.length > 200 || !from) return;
  // The group rewrites a From to its own address, never to a subdomain: that is mail we sent.
  const isRewritten = domainOf(from) === OWN_DOMAIN;
  if (isOurs(from) && !isRewritten) return;
  if (await db().customerReply.findUnique({ where: { providerId }, select: { id: true } })) return;

  const apiKey = process.env.RESEND_RECEIVING_API_KEY;
  const read = async () => (apiKey ? readReceivedEmail(providerId, apiKey, fetcher) : null);
  let received: ReceivedEmail | null = null;
  let email = from;
  if (isRewritten) {
    received = await read();
    const sender = received && originalSender(received);
    if (!received || !sender || isOurs(sender) || isAutomatic(received)) return;
    email = sender;
  }
  const customer = await findCustomer(email, isBuyer);
  if (!customer) return;
  if (!isRewritten) {
    received = await read();
    if (received && isAutomatic(received)) return;
  }

  const { userId } = customer;
  const at = new Date(typeof createdAt === 'string' ? createdAt : Number.NaN);
  const now = new Date();
  await db().$transaction(async (tx) => {
    // The lock a feedback email takes to leave: it goes out before this reply or sees it.
    if (userId) await lockUser(tx, userId);
    const { count } = await tx.customerReply.createMany({
      skipDuplicates: true,
      data: {
        providerId,
        userId,
        email,
        subject:
          typeof subject === 'string'
            ? (receivedText(subject.slice(0, MAX_SUBJECT), null) ?? '')
            : '',
        body: received && receivedText(received.text, received.html),
        receivedAt: +at <= +now ? at : now,
      },
    });
    // Only a new reply asks for an answer: the same webhook again keeps what the admin set since.
    if (!count || !userId) return;
    await tx.customerContact.upsert({
      where: { userId },
      create: { userId, status: 'to_contact' },
      update: { status: 'to_contact', updatedById: null },
    });
  });
}
