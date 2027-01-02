import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
vi.mock('@better-auth/infra', () => ({ dash: () => ({ id: 'test-no-dashboard' }) }));
vi.mock('next/server', async (original) => ({
  ...(await original<typeof import('next/server')>()),
  after: () => {},
}));
const databaseUrl = process.env.TEST_DATABASE_URL;
if (databaseUrl) process.env.DATABASE_URL = databaseUrl;

const ORIGIN = 'https://example.test';
const emails: string[] = [];

// The session and its user are read together. None of it may be kept between requests.
describe.skipIf(!databaseUrl)('who a session cookie belongs to (real database)', () => {
  beforeAll(() => {
    for (const [key, value] of Object.entries({
      BETTER_AUTH_URL: ORIGIN,
      APP_URL: ORIGIN,
      BETTER_AUTH_SECRET: 'local-test-auth-secret-never-production-123456789',
      SERVICE_EMAIL_ENABLED: 'false',
      BETTER_AUTH_API_KEY: '',
      NEXT_PUBLIC_POSTHOG_KEY: '',
    }))
      vi.stubEnv(key, value);
    vi.stubGlobal('fetch', () => {
      throw new Error('No real network allowed');
    });
  });
  afterAll(async () => {
    await db().user.deleteMany({ where: { email: { in: emails } } });
    await db().$disconnect();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  const signUp = async () => {
    const { auth } = await import('@/lib/auth');
    const email = `session-${randomUUID()}@example.invalid`;
    emails.push(email);
    const response = await auth().handler(
      new Request(`${ORIGIN}/api/auth/sign-up/email`, {
        method: 'POST',
        // An address of its own, or the sign-up limit refuses the later accounts.
        headers: {
          origin: ORIGIN,
          'content-type': 'application/json',
          'x-forwarded-for': `203.0.113.${emails.length}`,
        },
        body: JSON.stringify({ name: 'Ada', email, password: 'a-long-test-password' }),
      }),
    );
    expect(response.status).toBe(200);
    const cookie = response.headers
      .getSetCookie()
      .map((value) => value.split(';')[0])
      .join('; ');
    const headers = new Headers({ cookie, origin: ORIGIN });
    const read = () => auth().api.getSession({ headers });
    const session = await read();
    if (!session) throw new Error('The new account is not signed in');
    return { email, headers, read, session };
  };

  it('gives the account with its current details', async () => {
    const { email, read, session } = await signUp();
    expect(session.user).toMatchObject({ email, name: 'Ada' });
    expect(session.session.userId).toBe(session.user.id);
    await db().user.update({ where: { id: session.user.id }, data: { name: 'Grace' } });
    expect((await read())?.user.name).toBe('Grace');
  });

  it('is nobody right after signing out', async () => {
    const { auth } = await import('@/lib/auth');
    const { headers, read } = await signUp();
    const response = await auth().handler(
      new Request(`${ORIGIN}/api/auth/sign-out`, { method: 'POST', headers }),
    );
    expect(response.status).toBe(200);
    expect(await read()).toBeNull();
  });

  it('is nobody right after the session is revoked, ends or loses its account', async () => {
    const revoked = await signUp();
    await db().session.delete({ where: { id: revoked.session.session.id } });
    expect(await revoked.read()).toBeNull();

    const ended = await signUp();
    await db().session.update({
      where: { id: ended.session.session.id },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    expect(await ended.read()).toBeNull();

    const deleted = await signUp();
    await db().user.delete({ where: { id: deleted.session.user.id } });
    expect(await deleted.read()).toBeNull();
  });

  it('keeps two people apart', async () => {
    const [ada, grace] = [await signUp(), await signUp()];
    const [first, second] = await Promise.all([ada.read(), grace.read()]);
    expect(first?.user.email).toBe(ada.email);
    expect(second?.user.email).toBe(grace.email);
  });
});
