import { createHmac, timingSafeEqual } from 'node:crypto';
import { AppError, notFound } from './errors';
import { type Actor, canAccess, findRender } from './renders-shared';

const TTL_SECONDS = 600;

function signature(id: string, expires: number): string {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) throw new AppError('Photo links are unavailable', 503, 'not_configured');
  // A separate domain prevents reuse of any other value signed with this secret.
  return createHmac('sha256', secret)
    .update(JSON.stringify(['render-photo-v1', id, expires]))
    .digest('hex');
}

/**
 * Lets the desktop app, which has no session of the website, read the photo of one render for ten
 * minutes. The query goes on /api/renders/{id}/source. Only for someone the render belongs to.
 */
export async function createPhotoLink(id: string, actor: Actor, now = Date.now()) {
  const render = await findRender(id);
  if (!render || !canAccess(render, actor)) throw notFound();
  const expires = Math.floor(now / 1000) + TTL_SECONDS;
  return { expires, signature: signature(id, expires) };
}

/** True when the query of a photo request carries a signature for this render that still counts. */
export function hasPhotoLink(id: string, params: URLSearchParams, now = Date.now()): boolean {
  const supplied = params.get('signature') ?? '';
  const expires = Number(params.get('expires'));
  const seconds = Math.floor(now / 1000);
  if (!/^[a-f0-9]{64}$/.test(supplied) || !Number.isSafeInteger(expires)) return false;
  if (expires <= seconds || expires > seconds + TTL_SECONDS) return false;
  return timingSafeEqual(Buffer.from(signature(id, expires), 'hex'), Buffer.from(supplied, 'hex'));
}
