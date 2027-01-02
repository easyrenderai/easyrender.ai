import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  check: vi.fn(),
  report: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('botid/server', () => ({ checkBotId: mocks.check }));
vi.mock('@easyrender/core', () => {
  class AppError extends Error {
    constructor(
      message: string,
      readonly status: number,
      readonly code: string,
    ) {
      super(message);
    }
  }
  return { AppError, reportError: mocks.report };
});

import { BOT_VERDICT_HEADER } from '@/lib/api-forward';
import { assertNotBot, isBlockedBot } from '@/lib/bot-check';
import { BOTID_CHECK_LEVEL, BOTID_PROTECTED_ROUTES } from '@/lib/botid-routes';
import { TURNSTILE_HEADER } from '@/lib/turnstile';

const appHeaders = (key: string) => new Headers({ 'x-easyrender-app-key': key });

beforeEach(() => {
  vi.unstubAllEnvs();
  mocks.check.mockReset();
  mocks.report.mockReset();
});

describe('BotID check', () => {
  it('lets a person through and blocks an unverified bot', async () => {
    mocks.check.mockResolvedValueOnce({ isBot: false, isVerifiedBot: false });
    expect(await isBlockedBot()).toBe(false);
    mocks.check.mockResolvedValueOnce({ isBot: true, isVerifiedBot: false });
    expect(await isBlockedBot()).toBe(true);
  });

  it('lets a verified bot through', async () => {
    mocks.check.mockResolvedValueOnce({ isBot: true, isVerifiedBot: true });
    expect(await isBlockedBot()).toBe(false);
  });

  it('asks for the free Basic level, the same one the browser is told to solve', async () => {
    mocks.check.mockResolvedValue({ isBot: false, isVerifiedBot: false });
    await isBlockedBot();
    expect(mocks.check).toHaveBeenCalledWith({ advancedOptions: { checkLevel: 'basic' } });
    for (const route of BOTID_PROTECTED_ROUTES)
      expect(route.advancedOptions.checkLevel, route.path).toBe(BOTID_CHECK_LEVEL);
  });

  it('believes the verdict Vercel sends to our own server, and counts an unchecked call as a bot', async () => {
    vi.stubEnv('DEPLOY_ENV', 'production');
    const verdict = (value: string) => new Headers({ [BOT_VERDICT_HEADER]: value });
    expect(await isBlockedBot(verdict('passed'))).toBe(false);
    expect(await isBlockedBot(verdict('blocked'))).toBe(true);
    expect(await isBlockedBot(verdict('unchecked'))).toBe(true);
    expect(mocks.check).not.toHaveBeenCalled();
    // On Vercel a visitor may have sent it, so it says nothing there.
    vi.stubEnv('DEPLOY_ENV', '');
    mocks.check.mockResolvedValueOnce({ isBot: true, isVerifiedBot: false });
    expect(await isBlockedBot(verdict('passed'))).toBe(true);
  });

  it('lets the request through and reports when the check itself fails', async () => {
    mocks.check.mockRejectedValueOnce(new Error('OIDC token missing'));
    expect(await isBlockedBot()).toBe(false);
    expect(mocks.report).toHaveBeenCalledTimes(1);
  });

  it('asks Turnstile on a server we run ourselves, and lets people in while it is down', async () => {
    vi.stubEnv('DEPLOY_ENV', 'production');
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    const answer = vi.fn();
    vi.stubGlobal('fetch', answer);
    const proof = new Headers({ [TURNSTILE_HEADER]: 'proof' });
    answer.mockResolvedValueOnce(Response.json({ success: true }));
    expect(await isBlockedBot(proof)).toBe(false);
    expect(await isBlockedBot(new Headers())).toBe(true);
    expect(mocks.report).not.toHaveBeenCalled();
    answer.mockRejectedValueOnce(new Error('unreachable'));
    expect(await isBlockedBot(proof)).toBe(false);
    expect(mocks.report).toHaveBeenCalledTimes(1);
    expect(mocks.check).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('answers a blocked browser with a 403 the web client can translate', async () => {
    mocks.check.mockResolvedValueOnce({ isBot: true, isVerifiedBot: false });
    await expect(assertNotBot({ isApiCaller: false })).rejects.toMatchObject({
      status: 403,
      code: 'bot_detected',
    });
  });

  it('does not check a caller that authenticated with an API key or OAuth token', async () => {
    mocks.check.mockResolvedValue({ isBot: true, isVerifiedBot: false });
    await expect(assertNotBot({ isApiCaller: true })).resolves.toBeUndefined();
    expect(mocks.check).not.toHaveBeenCalled();
  });

  it('lets the Expo app through with the right key, without asking BotID', async () => {
    vi.stubEnv('MOBILE_APP_KEY', 'app-key-1');
    mocks.check.mockResolvedValue({ isBot: true, isVerifiedBot: false });
    expect(await isBlockedBot(appHeaders('app-key-1'))).toBe(false);
    await expect(
      assertNotBot({ isApiCaller: false, headers: appHeaders('app-key-1') }),
    ).resolves.toBeUndefined();
    expect(mocks.check).not.toHaveBeenCalled();
  });

  it('falls back to BotID when the app key is wrong, missing or not configured', async () => {
    mocks.check.mockResolvedValue({ isBot: true, isVerifiedBot: false });
    vi.stubEnv('MOBILE_APP_KEY', 'app-key-1');
    expect(await isBlockedBot(appHeaders('nope'))).toBe(true);
    expect(await isBlockedBot(new Headers())).toBe(true);
    expect(await isBlockedBot()).toBe(true);
    vi.stubEnv('MOBILE_APP_KEY', '');
    expect(await isBlockedBot(appHeaders(''))).toBe(true);
    expect(await isBlockedBot(appHeaders('anything'))).toBe(true);
    expect(mocks.check).toHaveBeenCalledTimes(5);
  });

  it('protects sign-up, sign-in and the free-preview upload, and nothing else', () => {
    expect(BOTID_PROTECTED_ROUTES.map(({ method, path }) => `${method} ${path}`)).toEqual([
      'POST /api/auth/sign-up/email',
      'POST /api/auth/sign-in/email',
      'POST /api/renders',
    ]);
  });
});
