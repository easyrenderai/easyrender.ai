import { describe, expect, it, vi } from 'vitest';
import { config } from '@/proxy';

// Nothing listens on port 1, so this is a real failed connection, not a mock.
process.env.DATABASE_URL = 'postgresql://app:hunter2@127.0.0.1:1/easyrender';

describe('GET /api/health', () => {
  it('answers 503 with no error detail when the database cannot be reached', async () => {
    const { GET } = await import('./route');
    const response = await GET();
    expect(response.status).toBe(503);
    expect(response.headers.get('cache-control')).toBe('no-store');
    // A failure kept at the edge would outlive the outage, and one behind a kept 200 would hide it.
    expect(response.headers.get('vercel-cdn-cache-control')).toBe('no-store');
    expect(response.headers.get('set-cookie')).toBeNull();
    expect(await response.text()).toBe('{"ok":false}');
  });

  it('keeps no failure on our own server either', async () => {
    vi.stubEnv('DEPLOY_ENV', 'production');
    const { GET } = await import('./route');
    expect((await GET()).headers.get('cache-control')).toBe('no-store');
    vi.unstubAllEnvs();
  });

  it('stays out of the proxy, which sets cookies and redirects', () => {
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    expect(matcher.test('/api/health')).toBe(false);
    expect(matcher.test('/api/health-other')).toBe(true);
    expect(matcher.test('/api/renders')).toBe(true);
  });
});
