import { createHash } from 'node:crypto';
import { db } from '@easyrender/db';
import { AppError } from './errors';

export class ApiRateLimitError extends AppError {
  constructor(public readonly retryAfter: number) {
    super('Request limit reached. Retry after the indicated delay.', 429, 'rate_limit');
  }
}

// PostgreSQL upsert is shared across instances; concurrent requests cannot each spend the last slot.
export async function consumeApiRateLimit(subject: string, limit: number, windowSeconds = 60) {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const start = Math.floor(now / windowMs) * windowMs;
  const expiresAt = new Date(start + windowMs);
  const id = createHash('sha256').update(`${subject}:${start}`).digest('hex');
  const row = await db().apiRateWindow.upsert({
    where: { id },
    create: { id, expiresAt },
    update: { count: { increment: 1 } },
  });
  if (row.count > limit)
    throw new ApiRateLimitError(Math.max(1, Math.ceil((expiresAt.getTime() - now) / 1000)));
}

export async function cleanApiRateWindows() {
  return db().apiRateWindow.deleteMany({ where: { expiresAt: { lt: new Date() } } });
}

// Windows for `consumeLocalRateLimit`, at most this many subjects per instance.
const LOCAL_WINDOW_CAP = 10_000;
const localWindows = new Map<string, { start: number; count: number }>();

function pruneLocalWindows(start: number) {
  for (const [subject, window] of localWindows)
    if (window.start < start) localWindows.delete(subject);
  // Still full of live windows: drop the oldest subjects. They get a fresh window, never a block.
  for (const subject of localWindows.keys()) {
    if (localWindows.size < LOCAL_WINDOW_CAP) break;
    localWindows.delete(subject);
  }
}

/**
 * A fixed-window limit kept in this instance's memory, with no database write. It is for traffic
 * that must not keep the database awake: anonymous MCP discovery (initialize, tools/list) arrived
 * about every 84 seconds, and a row per request kept Neon from ever suspending until the plan's
 * compute quota ran out (issue #540). Each instance counts on its own, so the limit is per instance.
 */
export function consumeLocalRateLimit(subject: string, limit: number, windowSeconds = 60) {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const start = Math.floor(now / windowMs) * windowMs;
  let window = localWindows.get(subject);
  if (!window || window.start !== start) {
    if (!window && localWindows.size >= LOCAL_WINDOW_CAP) pruneLocalWindows(start);
    window = { start, count: 0 };
    localWindows.set(subject, window);
  }
  window.count += 1;
  if (window.count > limit)
    throw new ApiRateLimitError(Math.max(1, Math.ceil((start + windowMs - now) / 1000)));
}
