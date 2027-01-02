import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ signOut: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('@/lib/auth', () => ({ auth: () => ({ api: { signOut: mocks.signOut } }) }));

import { GET as logout } from '@/app/logout/route';
import { apiHandle } from './api-http';
import { requireMailingOrigin } from './mailing-http';

// What Next.js hands a route in our container: the address it listens on, not the public one.
const INSIDE = 'http://0.0.0.0:3000';

const post = (origin: string, url = `${INSIDE}/api/renders`) =>
  apiHandle(new Request(url, { method: 'POST', headers: { origin } }), async () =>
    Response.json({ ok: true }),
  );

afterEach(() => vi.unstubAllEnvs());

describe('on a server we run ourselves', () => {
  beforeEach(() => {
    vi.stubEnv('DEPLOY_ENV', 'production');
    vi.stubEnv('APP_URL', 'https://easyrender.ai');
  });

  it('accepts a photo uploaded from our own pages', async () => {
    expect((await post('https://easyrender.ai')).status).toBe(200);
  });

  it.each(['https://example.com', INSIDE, 'http://easyrender.ai'])(
    'refuses a write from %s',
    async (origin) => {
      expect((await post(origin)).status).toBe(403);
    },
  );

  it('accepts email preferences from our own pages only', () => {
    const from = (origin: string) =>
      new Request(`${INSIDE}/api/email/preferences`, { method: 'POST', headers: { origin } });
    expect(() => requireMailingOrigin(from('https://easyrender.ai'))).not.toThrow();
    expect(() => requireMailingOrigin(from('https://example.com'))).toThrow();
  });

  it('sends a person who signs out to the public home page', async () => {
    mocks.signOut.mockResolvedValue({ headers: new Headers() });
    const response = await logout(new NextRequest(`${INSIDE}/logout`));
    expect(response.headers.get('location')).toBe('https://easyrender.ai/');
  });
});

it('keeps comparing with the request address on Vercel, where a staged build has its own', async () => {
  vi.stubEnv('DEPLOY_ENV', '');
  vi.stubEnv('APP_URL', 'https://easyrender.ai');
  const staged = 'https://staged-build.vercel.app';
  expect((await post(staged, `${staged}/api/renders`)).status).toBe(200);
  expect((await post('https://easyrender.ai', `${staged}/api/renders`)).status).toBe(403);
});
