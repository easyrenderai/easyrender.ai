import { registerClient } from '@easyrender/core';
import { beforeEach, expect, it, vi } from 'vitest';

process.env.BETTER_AUTH_SECRET = 'test-secret-test-secret-test-secret';
process.env.APP_URL = 'https://easyrender.ai';

vi.mock('server-only', () => ({}));
const user = vi.hoisted(() => vi.fn());
vi.mock('@/lib/actor', () => ({ currentUser: user }));
vi.mock('next-intl/server', () => ({
  getLocale: async () => 'es',
  getTranslations: async () => (key: string) => key,
}));
vi.mock('next/navigation', () => ({
  redirect: (to: string) => {
    throw new Error(to);
  },
}));

import AuthorizePage from '@/app/(marketing)/(account)/oauth/authorize/page';
import { POST as authorize } from '@/app/api/oauth/authorize/route';
import { authReturnPath } from './app-locale';

const SHOP = 'https://shop.example/wp-admin/admin-post.php?action=easyrender_connected';
const query = new URLSearchParams({
  response_type: 'code',
  client_id: registerClient({ client_name: 'Oak & Co', redirect_uris: [SHOP] }).client_id,
  redirect_uri: SHOP,
  state: 'shop-state',
  code_challenge: 'c'.repeat(43),
  code_challenge_method: 'S256',
}).toString();

const decide = async (decision: 'approve' | 'deny') => {
  const response = await authorize(
    new Request('https://easyrender.ai/api/oauth/authorize', {
      method: 'POST',
      headers: { origin: 'https://easyrender.ai' },
      body: new URLSearchParams({ query, decision }),
    }),
  );
  expect(response.status).toBe(303);
  return new URL(response.headers.get('location') ?? '');
};

beforeEach(() => user.mockResolvedValue({ id: 'owner' }));

it('brings a merchant without a session back to the same request after signing up', async () => {
  user.mockResolvedValue(null);
  const searchParams = Promise.resolve(Object.fromEntries(new URLSearchParams(query)));
  const to = await AuthorizePage({ params: Promise.resolve({}), searchParams }).catch(
    (error: Error) => error.message,
  );
  // The sign-in form hands this same `next` to the sign-up page.
  const signIn = new URL(String(to), 'https://easyrender.ai');
  expect(signIn.pathname).toBe('/es/sign-in');
  expect(authReturnPath(signIn.searchParams.get('next'))).toBe(`/oauth/authorize?${query}`);
});

it('returns to the shop’s own address with a code when the owner approves', async () => {
  const back = await decide('approve');
  expect(back.href).toContain(`${SHOP}&code=`);
  expect(back.searchParams.get('state')).toBe('shop-state');
});

it('returns to the shop without a code when the owner cancels', async () => {
  const back = await decide('deny');
  expect(back.href).toBe(`${SHOP}&error=access_denied&state=shop-state`);
});
