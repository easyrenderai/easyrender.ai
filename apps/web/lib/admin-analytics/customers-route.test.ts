import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ session: vi.fn(), load: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('./session', () => ({ adminSession: mocks.session }));
vi.mock('next/headers', () => ({ headers: async () => new Headers() }));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_HTTP_ERROR_FALLBACK;404');
  },
  redirect: (path: string) => {
    throw new Error(`NEXT_REDIRECT;${path}`);
  },
}));
vi.mock('@easyrender/core/admin-analytics', async (original) => ({
  ...(await original<typeof import('@easyrender/core/admin-analytics')>()),
  loadAdminCustomerExport: mocks.load,
}));

import { GET } from '@/app/(admin)/admin/customers/export/route';

const request = (query = '') =>
  new Request(`https://easyrender.test/admin/customers/export${query}`);
beforeEach(() => {
  vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');
  mocks.session.mockResolvedValue({ user: { email: 'admin@example.test', emailVerified: true } });
  mocks.load.mockResolvedValue({
    isTruncated: false,
    customers: [
      {
        id: 'u1',
        email: 'jane@example.test',
        name: 'Jane',
        createdAt: '2026-11-02T10:00:00.000Z',
        plan: null,
        subscriptionStatus: null,
        credits: 10,
        renders: 1,
        lastRenderAt: null,
        lastActiveAt: null,
        creditsUsed30d: 0,
        planCredits: null,
        segment: 'lead',
        contact: null,
        marketing: 'none',
      },
    ],
  });
});
afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe('customer CSV export', () => {
  it('hands a verified admin the full emails as a private, uncached download', async () => {
    const response = await GET(request('?q=jane&segment=lead'));
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/csv');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(response.headers.get('content-disposition')).toContain('customers.csv');
    expect(await response.text()).toContain('"jane@example.test"');
    expect(mocks.load).toHaveBeenCalledWith('jane', 'lead');
  });
  it.each([
    ['signed-out visitor', null],
    ['signed-in non-admin', { user: { email: 'reader@example.test', emailVerified: true } }],
    [
      'unverified allowlisted address',
      { user: { email: 'admin@example.test', emailVerified: false } },
    ],
  ])('refuses a %s before reading any customer', async (_name, session) => {
    mocks.session.mockResolvedValue(session);
    await expect(GET(request())).rejects.toThrow(/NEXT_/);
    expect(mocks.load).not.toHaveBeenCalled();
  });
});
