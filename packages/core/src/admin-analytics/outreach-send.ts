import { createHash } from 'node:crypto';
import { db } from '@easyrender/db';
import {
  type MailPayload,
  outreachSender,
  resendConfig,
  resendRecipientAllowed,
  sendResendMail,
} from '../mailing/transport';
import { markCustomerContacted } from './customers';
import { findBuyerWithoutAccount } from './stripe-buyers';

export const MAX_OUTREACH_SUBJECT = 200;
export const MAX_OUTREACH_BODY = 10_000;
export type OutreachResult =
  | 'sent'
  | 'unconfigured'
  | 'invalid'
  | 'not_found'
  | 'suppressed'
  | 'blocked'
  | 'failed';

/**
 * The sender shown in the admin, or null where nothing can be sent (previews, local, unset). The
 * personal one when it is set, else the one every other email leaves from.
 */
export function outreachAvailable(): { from: string } | null {
  const config = resendConfig();
  return config ? { from: (outreachSender() ?? config).from } : null;
}

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/** A personal note: the text as written, an HTML twin with only paragraphs, no links or tracking. */
export function buildOutreachPayload(
  sender: { from: string; replyTo: string },
  to: string,
  subject: string,
  body: string,
): MailPayload {
  const html = body
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll('\n', '<br>')}</p>`)
    .join('\n');
  return {
    from: sender.from,
    to: [to],
    bcc: [sender.replyTo],
    reply_to: sender.replyTo,
    subject,
    text: body,
    html: `<!doctype html><html><body>${html}</body></html>`,
    headers: {},
  };
}

/** An account here, or a buyer who only exists in Stripe. */
export type OutreachRecipient = { userId: string } | { stripeCustomerId: string };

async function recipientEmail(
  to: OutreachRecipient,
  findBuyer: typeof findBuyerWithoutAccount,
): Promise<string | null> {
  if ('stripeCustomerId' in to) return (await findBuyer(to.stripeCustomerId))?.email ?? null;
  const user = await db().user.findUnique({ where: { id: to.userId }, select: { email: true } });
  return user?.email ?? null;
}

/**
 * Admin-only: sends one personal email to a customer, from the outreach sender, and marks them
 * contacted. The address is read here, never taken from the browser. The same text to the same
 * person is sent once a day at most (Resend's idempotency window), so a double click sends once.
 * A buyer with no account has no row to mark: the blind copy is the record.
 */
export async function sendOutreachEmail(
  input: OutreachRecipient & { adminId: string; subject: string; body: string },
  fetcher: typeof fetch = fetch,
  findBuyer: typeof findBuyerWithoutAccount = findBuyerWithoutAccount,
): Promise<OutreachResult> {
  const config = resendConfig();
  if (!config) return 'unconfigured';
  const sender = outreachSender() ?? config;
  const subject = input.subject.trim();
  const body = input.body.trim();
  if (
    !subject ||
    !body ||
    subject.length > MAX_OUTREACH_SUBJECT ||
    body.length > MAX_OUTREACH_BODY ||
    /[\r\n]/.test(subject)
  )
    return 'invalid';
  let address: string | null;
  try {
    address = await recipientEmail(input, findBuyer);
  } catch {
    return 'failed';
  }
  if (!address) return 'not_found';
  const email = address.trim().toLowerCase();
  if (!resendRecipientAllowed(email)) return 'blocked';
  const [suppression, suppressedSubscription] = await Promise.all([
    db().serviceEmailSuppression.findUnique({ where: { email } }),
    db().emailSubscription.findFirst({
      where: { email, status: 'suppressed' },
      select: { id: true },
    }),
  ]);
  if (suppression || suppressedSubscription) return 'suppressed';
  const recipientId = 'userId' in input ? input.userId : input.stripeCustomerId;
  const key = createHash('sha256').update(`${recipientId}\n${subject}\n${body}`).digest('hex');
  const result = await sendResendMail(
    buildOutreachPayload(sender, address, subject, body),
    `outreach/${key}`,
    config,
    fetcher,
  );
  if (result.status !== 'accepted') return 'failed';
  if ('userId' in input) await markCustomerContacted(input.userId, input.adminId);
  return 'sent';
}
