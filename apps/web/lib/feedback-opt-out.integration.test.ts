import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { db } from '@easyrender/db';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
vi.mock('@better-auth/infra', () => ({ dash: () => ({ id: 'test-no-dashboard' }) }));
vi.mock('next-intl/server', () => ({ getTranslations: async () => (key: string) => key }));
vi.mock('next/server', async (original) => ({
  ...(await original<typeof import('next/server')>()),
  after: () => {},
}));
const databaseUrl = process.env.TEST_DATABASE_URL;
if (databaseUrl) {
  if (!['localhost', '127.0.0.1'].includes(new URL(databaseUrl).hostname))
    throw new Error('Use a local scratch database');
  process.env.DATABASE_URL = databaseUrl;
}
const ORIGIN = 'http://localhost:3100';
const emails: string[] = [];
let visitors = 0;
const newEmail = () => {
  const email = `feedback-${randomUUID()}@example.invalid`;
  emails.push(email);
  return email;
};
const refusedAt = async (email: string) =>
  (await db().user.findUniqueOrThrow({ where: { email } })).feedbackOptOutAt;
const post = async (path: string, body: object, cookie = '') => {
  const { auth } = await import('./auth');
  return auth().handler(
    new Request(`${ORIGIN}/api/auth/${path}`, {
      method: 'POST',
      headers: {
        origin: ORIGIN,
        'content-type': 'application/json',
        cookie,
        // Each request is another visitor, or the sign-up rate limit would answer for the form.
        'x-forwarded-for': `10.0.0.${++visitors}`,
      },
      body: JSON.stringify(body),
    }),
  );
};
const cookies = (response: Response) =>
  response.headers
    .getSetCookie()
    .map((value) => value.split(';')[0])
    .join('; ');
const signUp = (email: string, extra: object = {}) =>
  post('sign-up/email', { name: 'Test', email, password: 'test-password-123', ...extra });

/** The whole Google round trip, with Google's token endpoint and keys answered locally. */
async function google(email: string, additionalData: object) {
  const start = await post('sign-in/social', {
    provider: 'google',
    callbackURL: `${ORIGIN}/library`,
    additionalData,
  });
  const authorization = new URL((await start.json()).url);
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const seconds = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const kid = randomUUID();
  const unsigned = `${encode({ alg: 'RS256', kid })}.${encode({
    iss: 'https://accounts.google.com',
    aud: 'local-google-client',
    sub: `sub-${email}`,
    iat: seconds,
    exp: seconds + 300,
    nonce: authorization.searchParams.get('nonce'),
    email,
    name: 'Test',
    email_verified: true,
  })}`;
  const signature = sign('RSA-SHA256', Buffer.from(unsigned), privateKey).toString('base64url');
  vi.stubGlobal('fetch', async (input: string | URL | Request) => {
    const target = input instanceof Request ? input.url : String(input);
    if (target === 'https://oauth2.googleapis.com/token')
      return Response.json({
        access_token: 'local-only-access',
        token_type: 'Bearer',
        expires_in: 300,
        id_token: `${unsigned}.${signature}`,
      });
    if (target === 'https://www.googleapis.com/oauth2/v3/certs')
      return Response.json({
        keys: [{ ...publicKey.export({ format: 'jwk' }), kid, alg: 'RS256', use: 'sig' }],
      });
    throw new Error('Unexpected outbound request');
  });
  const { auth } = await import('./auth');
  const state = authorization.searchParams.get('state');
  const callback = await auth().handler(
    new Request(`${ORIGIN}/api/auth/callback/google?state=${state}&code=local-code`, {
      headers: { cookie: cookies(start) },
    }),
  );
  expect(callback.headers.get('location')).toBe(`${ORIGIN}/library`);
}

describe.skipIf(!databaseUrl)('refusing feedback emails when the account is created', () => {
  beforeAll(() => {
    for (const [key, value] of Object.entries({
      BETTER_AUTH_URL: ORIGIN,
      BETTER_AUTH_SECRET: 'local-only-auth-integration-secret-123456789',
      GOOGLE_CLIENT_ID: 'local-google-client',
      GOOGLE_CLIENT_SECRET: 'local-google-secret',
      SERVICE_EMAIL_ENABLED: 'false',
      BETTER_AUTH_API_KEY: '',
      NEXT_PUBLIC_POSTHOG_KEY: '',
      NEXT_PUBLIC_SENTRY_DSN: '',
    }))
      vi.stubEnv(key, value);
  });
  afterAll(async () => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    await db().user.deleteMany({ where: { email: { in: emails } } });
    await db().$disconnect();
  });

  it('writes only to email sign-ups that saw the box and left it unticked', async () => {
    const [ticked, unticked, absent, odd] = [newEmail(), newEmail(), newEmail(), newEmail()];
    const response = await signUp(ticked, { feedbackOptOut: true });
    expect(response.status).toBe(200);
    expect(await response.text()).not.toContain('feedbackOptOut');
    await signUp(unticked, { feedbackOptOut: false });
    await signUp(absent);
    await signUp(odd, { feedbackOptOut: 'true' });
    // The mobile app has no box: nobody asked, so nobody is written to.
    for (const email of [ticked, absent, odd]) expect(await refusedAt(email)).toBeInstanceOf(Date);
    expect(await refusedAt(unticked)).toBeNull();
  });

  it('saves it with a Google sign-up', async () => {
    const [ticked, unticked, fromSignIn] = [newEmail(), newEmail(), newEmail()];
    await google(ticked, { feedbackOptOut: true });
    await google(unticked, { feedbackOptOut: false });
    // The sign-in page also creates the account of someone new to us, and shows no box.
    await google(fromSignIn, {});
    for (const email of [ticked, fromSignIn]) expect(await refusedAt(email)).toBeInstanceOf(Date);
    expect(await refusedAt(unticked)).toBeNull();
  }, 15_000);

  it('never changes an account that already exists', async () => {
    const email = newEmail();
    await google(email, { feedbackOptOut: false });
    await google(email, { feedbackOptOut: true });
    await signUp(email, { feedbackOptOut: true });
    expect(await refusedAt(email)).toBeNull();
  }, 15_000);

  it('does not let a request write the date itself', async () => {
    const [direct, owner] = [newEmail(), newEmail()];
    const date = '2020-01-01T00:00:00.000Z';
    await signUp(direct, { feedbackOptOutAt: date, feedbackOptOut: false });
    const created = await db().user.findUnique({ where: { email: direct } });
    expect(created?.feedbackOptOutAt ?? null).toBeNull();
    const session = cookies(await signUp(owner, { feedbackOptOut: false }));
    await post('update-user', { feedbackOptOutAt: date, feedbackOptOut: true }, session);
    expect(await refusedAt(owner)).toBeNull();
  });

  it('stops them from the link in a sent email, never by opening it', async () => {
    for (const [key, value] of Object.entries({
      VERCEL_ENV: 'production',
      APP_URL: 'https://example.test',
      SERVICE_EMAIL_ENABLED: 'true',
      FEEDBACK_EMAILS_ENABLED: 'true',
      SERVICE_EMAIL_ENCRYPTION_SECRET: 'local-test-encryption-secret-never-production-123456789',
      RESEND_API_KEY: 'unit-test-key',
      RESEND_WEBHOOK_SECRET: 'unit-test-webhook-secret',
      EMAIL_FROM: 'Example <hello@example.test>',
      EMAIL_REPLY_TO: 'help@example.test',
      EMAIL_LEGAL_IDENTITY: 'Example company, test address',
    }))
      vi.stubEnv(key, value);
    const id = `feedback_${randomUUID()}`;
    const reader = `${id}@example.test`;
    emails.push(reader);
    await db().user.create({ data: { id, email: reader, name: 'Test', emailVerified: true } });
    await db().serviceEmailDelivery.create({
      data: {
        userId: id,
        email: reader,
        purpose: 'checkout_question',
        dedupeKey: `checkout_question:${id}`,
        locale: 'es',
        nextAttemptAt: new Date(Date.now() - 1000),
        expiresAt: new Date(Date.now() + 60_000),
      },
    });
    const { runServiceEmails } = await import('@easyrender/core');
    const { serviceEmailTexts } = await import('./service-email');
    let mail = { text: '', headers: {} as Record<string, string> };
    await runServiceEmails(
      serviceEmailTexts,
      async (_input, init) => {
        mail = JSON.parse(String(init?.body));
        return Response.json({ id: randomUUID() });
      },
      { userId: id },
    );
    const oneClick = mail.headers['List-Unsubscribe'].slice(1, -1);
    const page = new URL(mail.text.match(/https:\S+\/email\/feedback\S+/)?.[0] ?? '');
    const { POST } = await import('@/app/api/email/feedback/route');
    const { default: Page } = await import('@/app/email/feedback/page');
    const click = (url: string) =>
      POST(
        new Request(url, {
          method: 'POST',
          headers: { 'content-type': 'application/x-www-form-urlencoded' },
          body: 'List-Unsubscribe=One-Click',
        }),
      );

    expect(page.searchParams.get('locale')).toBe('es');
    await Page({ searchParams: Promise.resolve(Object.fromEntries(page.searchParams)) });
    expect(await refusedAt(reader)).toBeNull();
    expect((await click(`${oneClick}x`)).status).toBe(400);
    expect(await refusedAt(reader)).toBeNull();
    expect((await click(oneClick)).status).toBe(200);
    expect(await refusedAt(reader)).toBeInstanceOf(Date);
  });
});
