import { afterEach, describe, expect, it, vi } from 'vitest';

const upsert = vi.hoisted(() => vi.fn());
vi.mock('@easyrender/db', () => ({ db: () => ({ apiRateWindow: { upsert } }) }));

import { ApiRateLimitError, consumeLocalRateLimit } from './api-limits';

describe('consumeLocalRateLimit', () => {
  afterEach(() => vi.useRealTimers());

  it('allows the limit, then refuses with the seconds left in the window', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-21T10:00:15Z'));
    for (let i = 0; i < 3; i++) consumeLocalRateLimit('mcp:anonymous:a', 3);
    let refused: unknown;
    try {
      consumeLocalRateLimit('mcp:anonymous:a', 3);
    } catch (error) {
      refused = error;
    }
    expect(refused).toBeInstanceOf(ApiRateLimitError);
    expect(refused).toMatchObject({ status: 429, retryAfter: 45 });
    // Another caller has its own window, and the next minute starts over.
    expect(() => consumeLocalRateLimit('mcp:anonymous:b', 3)).not.toThrow();
    vi.setSystemTime(new Date('2026-12-21T10:01:00Z'));
    expect(() => consumeLocalRateLimit('mcp:anonymous:a', 3)).not.toThrow();
  });

  it('never writes to the database', () => {
    consumeLocalRateLimit('mcp:anonymous:c', 120);
    expect(upsert).not.toHaveBeenCalled();
  });

  it('stays bounded when many callers arrive in one window', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-21T11:00:00Z'));
    for (let i = 0; i < 10_050; i++) consumeLocalRateLimit(`mcp:anonymous:flood-${i}`, 1);
    // The newest caller is still counted: a second request in the window is refused.
    expect(() => consumeLocalRateLimit('mcp:anonymous:flood-10049', 1)).toThrow(ApiRateLimitError);
  });
});
