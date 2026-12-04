import { createHash } from 'node:crypto';
import { db } from '@easyrender/db';
import {
  type MailPayload,
  resendConfig,
  resendRecipientAllowed,
  sendResendMail,
} from '../mailing/transport';
import { markCustomerContacted } from './customers';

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
 * Who a personal email to a customer comes from. Resend only sends from its verified domain, so
 * the address can differ from the reply mailbox, which also gets a blind copy of every email.
 */
export function outreachSender(
  env: Record<string, string | undefined> = process.env,
): { from: string; replyTo: string } | null {
  const from = env.OUTREACH_EMAIL_FROM?.trim() ?? '';
  const replyTo = env.OUTREACH_EMAIL_REPLY_TO?.trim() ?? '';
  if (!from.includes('@') || !replyTo.includes('@') || /[\r\n]/.test(from + replyTo)) return null;
  return { from, replyTo };
}

/** The sender shown in the admin, or null where nothing can be sent (previews, local, unset). */
export function outreachAvailable(): { from: string } | null {
  const sender = outreachSender();
  return sender && resendConfig() ? { from: sender.from } : null;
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

/**
 * Admin-only: sends one personal email to a customer, from the outreach sender, and marks them
 * contacted. The address is read here, never taken from the browser. The same text to the same
 * person is sent once a day at most (Resend's idempotency window), so a double click sends once.
 */
export async function sendOutreachEmail(
  input: { userId: string; adminId: string; subject: string; body: string },
  fetcher: typeof fetch = fetch,
): Promise<OutreachResult> {
  const sender = outreachSender();
  const config = resendConfig();
  if (!sender || !config) return 'unconfigured';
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
  const user = await db().user.findUnique({
    where: { id: input.userId },
    select: { email: true },
  });
  if (!user) return 'not_found';
  const email = user.email.trim().toLowerCase();
  if (!resendRecipientAllowed(email)) return 'blocked';
  const [suppression, suppressedSubscription] = await Promise.all([
    db().serviceEmailSuppression.findUnique({ where: { email } }),
    db().emailSubscription.findFirst({
      where: { email, status: 'suppressed' },
      select: { id: true },
    }),
  ]);
  if (suppression || suppressedSubscription) return 'suppressed';
  const key = createHash('sha256').update(`${input.userId}\n${subject}\n${body}`).digest('hex');
  const result = await sendResendMail(
    buildOutreachPayload(sender, user.email, subject, body),
    `outreach/${key}`,
    config,
    fetcher,
  );
  if (result.status !== 'accepted') return 'failed';
  await markCustomerContacted(input.userId, input.adminId);
  return 'sent';
}
