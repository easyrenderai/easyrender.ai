import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { AppError, reportError } from '@easyrender/core';
import { checkBotId } from 'botid/server';
import { BOT_VERDICT_HEADER } from '@/lib/api-forward';
import { BOTID_CHECK_LEVEL } from '@/lib/botid-routes';
import { hasBrowserProof } from '@/lib/turnstile';

export const BOT_BLOCKED_CODE = 'bot_detected';
export const BOT_BLOCKED_MESSAGE =
  'We could not verify this browser. Reload the page and try again.';

// The Expo app has no browser, so it cannot solve a BotID challenge. It sends this header with the
// key set in MOBILE_APP_KEY (built into the app as EXPO_PUBLIC_APP_KEY). It is a client proof, not a
// secret: anyone who unpacks the app can read it, so rotate it if it leaks. A missing, wrong or
// unconfigured key never skips the check: the request falls back to BotID.
const APP_KEY_HEADER = 'x-easyrender-app-key';

function hasAppProof(headers: Headers | undefined): boolean {
  const expected = process.env.MOBILE_APP_KEY;
  const given = headers?.get(APP_KEY_HEADER);
  if (!expected || !given) return false;
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

// True when the current request comes from an automated client: Vercel BotID says so, or, on a server
// we run ourselves (DEPLOY_ENV), it carries no valid Turnstile proof. Call it only for routes listed
// in BOTID_PROTECTED_ROUTES, and before anything is created or spent.
//
// - Verified bots (Googlebot, AI assistants acting for a person) are named in Vercel's directory
//   and cannot be imitated, so they pass.
//   Turnstile has no such list: on our own server they use the API or MCP.
// - The check is a second layer, not a dependency: when it fails itself (Vercel or Cloudflare
//   unreachable, no key) the request goes through and the failure is reported, like the app-level
//   limits.
export async function isBlockedBot(headers?: Headers): Promise<boolean> {
  if (hasAppProof(headers)) return false;
  try {
    if (process.env.DEPLOY_ENV) {
      // With Vercel in front, its check ran before the request came here.
      const verdict = headers?.get(BOT_VERDICT_HEADER);
      if (verdict) return verdict !== 'passed';
      return !(await hasBrowserProof(headers));
    }
    const verdict = await checkBotId({ advancedOptions: { checkLevel: BOTID_CHECK_LEVEL } });
    return verdict.isBot && !verdict.isVerifiedBot;
  } catch (error) {
    reportError(error instanceof Error ? error : new Error('Bot check failed'));
    return false;
  }
}

// For route handlers that throw AppError. A caller with a valid API key or OAuth token passes
// `isApiCaller`: it authenticates and rate limits itself, and has no browser to solve a challenge.
export async function assertNotBot({
  isApiCaller,
  headers,
}: {
  isApiCaller: boolean;
  headers?: Headers;
}): Promise<void> {
  if (!isApiCaller && (await isBlockedBot(headers)))
    throw new AppError(BOT_BLOCKED_MESSAGE, 403, BOT_BLOCKED_CODE);
}
