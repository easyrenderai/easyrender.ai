import { NextRequest } from 'next/server';
import { expect, it, vi } from 'vitest';

const signOut = vi.hoisted(() => vi.fn());
vi.mock('@/lib/auth', () => ({ auth: () => ({ api: { signOut } }) }));

import { GET } from './route';

const request = () =>
  new NextRequest('https://easyrender.ai/logout', {
    headers: { cookie: 'better-auth.session_token=abc; better-auth.session_data=def; er_anon=x' },
  });

const secureRequest = () =>
  new NextRequest('https://easyrender.ai/logout', {
    headers: {
      cookie:
        '__Secure-better-auth.session_token=abc; __Secure-better-auth.session_data=def; er_anon=x',
    },
  });

it('signs out and redirects home with the cleared cookies', async () => {
  const headers = new Headers();
  headers.append('set-cookie', 'better-auth.session_token=; Max-Age=0; Path=/');
  signOut.mockResolvedValueOnce({ headers, response: { success: true } });
  const response = await GET(request());
  expect(response.status).toBe(307);
  expect(response.headers.get('location')).toBe('https://easyrender.ai/');
  expect(response.headers.get('set-cookie')).toContain('better-auth.session_token=;');
  expect(response.headers.get('cache-control')).toBe('private, no-store');
});

it('still clears the session cookies when the server cannot delete the session', async () => {
  signOut.mockRejectedValueOnce(new Error('db down'));
  const response = await GET(request());
  expect(response.status).toBe(307);
  const cookies = response.headers.get('set-cookie') ?? '';
  expect(cookies).toContain('better-auth.session_token=;');
  expect(cookies).toContain('better-auth.session_data=;');
  expect(cookies).not.toContain('er_anon');
});

it('expires the prod __Secure- session cookies with the Secure attribute on a database error', async () => {
  signOut.mockRejectedValueOnce(new Error('db down'));
  const response = await GET(secureRequest());
  const cookies = response.headers.getSetCookie();
  for (const name of ['__Secure-better-auth.session_token', '__Secure-better-auth.session_data']) {
    const cookie = cookies.find((c) => c.startsWith(`${name}=;`));
    expect(cookie).toBeDefined();
    expect(cookie).toMatch(/;\s*Secure/i);
    expect(cookie).toMatch(/Max-Age=0/i);
    expect(cookie).toMatch(/Path=\//i);
  }
  expect(cookies.some((c) => c.startsWith('er_anon'))).toBe(false);
});
