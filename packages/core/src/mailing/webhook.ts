import { Webhook } from 'svix';

/**
 * The event of a Resend webhook, once its signature over the exact text is verified. Null when it
 * is not signed with our secret, or there is no secret; each caller answers with its own error.
 */
export function readEmailWebhook(
  raw: string,
  headers: Headers | Record<string, string>,
): { event: unknown; eventId: string | undefined } | null {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret || raw.length > 262144) return null;
  const plain = headers instanceof Headers ? Object.fromEntries(headers.entries()) : headers;
  try {
    new Webhook(secret).verify(raw, plain);
    return { event: JSON.parse(raw), eventId: plain['svix-id'] };
  } catch {
    return null;
  }
}
