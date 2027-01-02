import { db } from '@easyrender/db';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

describe.skipIf(!url)('GET /api/health (real database)', () => {
  afterEach(() => vi.unstubAllEnvs());
  afterAll(async () => {
    await db().$disconnect();
  });

  it('answers 200 when the database answers', async () => {
    const { GET } = await import('./route');
    const response = await GET();
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('vercel-cdn-cache-control')).toBe('max-age=60');
    expect(response.headers.get('set-cookie')).toBeNull();
    expect(await response.json()).toEqual({ ok: true });
  });

  it('lets CloudFront repeat a healthy answer on our own server', async () => {
    vi.stubEnv('DEPLOY_ENV', 'production');
    const { GET } = await import('./route');
    const response = await GET();
    expect(response.headers.get('cache-control')).toBe('public, max-age=0, s-maxage=60');
  });
});
