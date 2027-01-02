import { get } from '@vercel/global-config';
import { BOTID_PROTECTED_ROUTES } from './botid-routes';
import {
  AWS_CLIENT_IP_HEADER,
  AWS_COUNTRY_HEADER,
  visitorCountry,
  visitorIp,
} from './edge-headers';

// Vercel keeps the pages and the public address. With the switch on, it hands /api/* to our own
// server, so nothing a caller uses changes: address, cookies, webhooks, MCP, the apps.

type Env = Record<string, string | undefined>;
type BotVerdict = 'passed' | 'blocked' | 'unchecked';

/** The item in Vercel's Global Config that turns the forward on and off, without a deployment. */
const API_SWITCH = 'api-on-server';
const SECRET_HEADER = 'x-origin-secret';
/** What Vercel's bot check said. Our server believes it, because only Vercel has the secret. */
export const BOT_VERDICT_HEADER = 'x-easyrender-bot-verdict';

const STAYS_ON_VERCEL = new Set([
  // They clear pages that Vercel keeps, which another server cannot do.
  '/api/cron/publish',
  '/api/admin/analytics/ad-spend',
  '/api/admin/shopify/refunds',
  // Only Vercel has the key that sends purchases to Google. The server records them.
  '/api/cron/analytics',
  // They read no database, or watch the pages themselves.
  '/api/health',
  '/api/locale-options',
  '/api/openapi.json',
  '/api/privacy-region',
]);

// Where the proxy does nothing of its own: machines call these, without cookies or a language.
const MACHINE_PATH = /^\/api\/(?:webhooks|mcp|oauth|local-models)(?:\/|$)/;
export const isMachinePath = (pathname: string) => MACHINE_PATH.test(pathname);

/**
 * The address of our server while the switch is on, or null to answer on Vercel. When the switch
 * cannot be read the answer is null: Vercel can always do the work itself.
 */
async function apiServer(env: Env = process.env): Promise<string | null> {
  if (env.DEPLOY_ENV || !env.API_ORIGIN || !env.API_ORIGIN_SECRET || !env.GLOBAL_CONFIG)
    return null;
  try {
    return (await get(API_SWITCH)) === true ? env.API_ORIGIN : null;
  } catch {
    return null;
  }
}

/** The caller's headers, with everything our server believes written over whatever they sent. */
function trustedHeaders(headers: Headers, verdict: BotVerdict, env: Env = process.env): Headers {
  const sent = new Headers(headers);
  for (const [name, value] of [
    [SECRET_HEADER, env.API_ORIGIN_SECRET],
    [AWS_CLIENT_IP_HEADER, visitorIp(headers, env)],
    [AWS_COUNTRY_HEADER, visitorCountry(headers, env)],
    [BOT_VERDICT_HEADER, verdict],
  ] as const) {
    if (value) sent.set(name, value);
    else sent.delete(name);
  }
  return sent;
}

const target = (server: string, url: string) => {
  const { pathname, search } = new URL(url);
  return new URL(pathname + search, server);
};

/**
 * Where the proxy sends a request, or null to answer it on Vercel.
 *
 * The calls with a bot check go on to their route: Vercel's check only works inside a function, and
 * forwardChecked() hands them over from there. A caller with a key has no browser to check.
 */
export async function forwardTarget(request: Request) {
  const { pathname } = new URL(request.url);
  if (!pathname.startsWith('/api/') || STAYS_ON_VERCEL.has(pathname)) return null;
  const isChecked = BOTID_PROTECTED_ROUTES.some(
    (route) => route.path === pathname && route.method === request.method,
  );
  if (isChecked && !request.headers.has('authorization')) return null;
  const server = await apiServer();
  if (!server) return null;
  return {
    url: target(server, request.url),
    headers: trustedHeaders(request.headers, 'unchecked'),
  };
}

// They belong to one connection, or describe a body that fetch has already unpacked.
const HOP_HEADERS = ['connection', 'content-encoding', 'content-length', 'transfer-encoding'];

/**
 * Hands a request with a bot check to our server, with the verdict, or returns null to answer it here.
 * `isBlocked` is the check.
 */
export async function forwardChecked(
  request: Request,
  isBlocked: (headers: Headers) => Promise<boolean>,
): Promise<Response | null> {
  const server = await apiServer();
  if (!server) return null;
  const headers = trustedHeaders(
    request.headers,
    (await isBlocked(request.headers)) ? 'blocked' : 'passed',
  );
  for (const name of ['host', 'connection', 'content-length', 'transfer-encoding'])
    headers.delete(name);
  // A photo is 4 MB at most. Read whole, it goes out with its length.
  const body = await request.arrayBuffer();
  const answer = await fetch(target(server, request.url), {
    method: request.method,
    headers,
    body,
    redirect: 'manual',
    signal: request.signal,
  }).catch(() => null);
  // The server restarts. The browser shows its own "try again"; nothing was created or spent.
  if (!answer)
    return Response.json(
      { error: 'The service is restarting. Try again in a minute.', code: 'unavailable' },
      { status: 503, headers: { 'cache-control': 'no-store', 'retry-after': '30' } },
    );
  const answered = new Headers(answer.headers);
  for (const name of HOP_HEADERS) answered.delete(name);
  return new Response(answer.body, { status: answer.status, headers: answered });
}
