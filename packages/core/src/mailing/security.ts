import { createHmac, timingSafeEqual } from 'node:crypto';

type Purpose = 'confirm' | 'unsubscribe';
function sign(value: object, secret: string): string {
  if (secret.length < 32) throw new Error('Mail token secret is not configured');
  const body = Buffer.from(JSON.stringify(value)).toString('base64url');
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`;
}
function readSigned(token: string, secret: string): Record<string, unknown> | null {
  if (token.length > 2000 || secret.length < 32) return null;
  try {
    const [body, signature, extra] = token.split('.');
    if (!body || !signature || extra !== undefined) return null;
    const expected = createHmac('sha256', secret).update(body).digest('base64url');
    const actual = Buffer.from(signature);
    if (actual.length !== expected.length || !timingSafeEqual(actual, Buffer.from(expected)))
      return null;
    const value: unknown = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
export function makeMailToken(id: string, nonce: string, purpose: Purpose, secret: string): string {
  return sign({ id, nonce, purpose }, secret);
}
export function readMailToken(
  token: string,
  purpose: Purpose,
  secret: string,
): { id: string; nonce: string } | null {
  const value = readSigned(token, secret);
  if (value?.purpose !== purpose || typeof value.id !== 'string' || typeof value.nonce !== 'string')
    return null;
  return { id: value.id, nonce: value.nonce };
}

// The secret also encrypts queued emails, so the links are signed with a key derived for them only.
// A link never expires: it can do nothing but stop one account's feedback emails.
const FEEDBACK_PURPOSE = 'feedback_opt_out';
const feedbackKey = (secret: string) =>
  secret.length < 32 ? '' : createHmac('sha256', secret).update(FEEDBACK_PURPOSE).digest('hex');
export function makeFeedbackToken(userId: string, secret: string): string {
  return sign({ userId, purpose: FEEDBACK_PURPOSE }, feedbackKey(secret));
}
/** The account a feedback opt-out link belongs to, or null for any other or altered token. */
export function readFeedbackToken(token: string, secret: string): string | null {
  const value = readSigned(token, feedbackKey(secret));
  return value?.purpose === FEEDBACK_PURPOSE && typeof value.userId === 'string'
    ? value.userId
    : null;
}
export function escapeMailHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
