import { AWS_CLIENT_IP_HEADER } from '@/lib/edge-headers';

// Cloudflare Turnstile, the browser check on a server we run ourselves, where Vercel BotID cannot
// work. The browser gets a proof for one request (lib/turnstile-client.ts) and this asks Cloudflare
// whether it is real. A proof is good for five minutes and one use.
export const TURNSTILE_HEADER = 'x-easyrender-browser-proof';
const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TIMEOUT_MS = 5_000;
// The proof is missing, made up, too old or used before. Any other code is a fault on our side.
const BAD_PROOF = new Set([
  'missing-input-response',
  'invalid-input-response',
  'timeout-or-duplicate',
]);

/**
 * Whether the request comes from a browser that passed the check. Throws when that cannot be
 * found out (no key, Cloudflare down, a wrong key): the caller decides what happens then.
 */
export async function hasBrowserProof(
  headers: Headers | undefined,
  { secret = process.env.TURNSTILE_SECRET_KEY, fetcher = fetch } = {},
): Promise<boolean> {
  if (!secret) throw new Error('TURNSTILE_SECRET_KEY is not set');
  const proof = headers?.get(TURNSTILE_HEADER);
  if (!proof) return false;
  const body = new URLSearchParams({ secret, response: proof });
  const visitor = headers?.get(AWS_CLIENT_IP_HEADER)?.trim();
  if (visitor) body.set('remoteip', visitor);
  const response = await fetcher(VERIFY_URL, {
    method: 'POST',
    body,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const verdict: unknown = await response.json().catch(() => null);
  if (typeof verdict !== 'object' || verdict === null || !('success' in verdict))
    throw new Error(`Turnstile answered ${response.status} without a verdict`);
  if (verdict.success === true) return true;
  const codes =
    'error-codes' in verdict && Array.isArray(verdict['error-codes']) ? verdict['error-codes'] : [];
  if (codes.some((code) => BAD_PROOF.has(code))) return false;
  throw new Error(`Turnstile could not check the proof: ${codes.join(', ') || response.status}`);
}
