import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

/**
 * Tells IndexNow (Bing and the other engines that share it) which pages are new or changed.
 * It reads the live sitemaps and posts, in one request, the URLs whose lastmod is recent.
 *
 *   node scripts/indexnow.mjs --dry-run   print what would be sent, send nothing
 *   node scripts/indexnow.mjs             send the URLs changed in the last 3 days
 *   node scripts/indexnow.mjs --all       send every URL in the sitemaps
 *
 * lastmod is the date written in a guide, a comparison or the route registry (`updated` in
 * apps/web/lib/seo/routes.ts for the home, pricing and product pages), never a build date. A page
 * with no date is only sent by --all. Protocol: https://www.indexnow.org.
 */

export const SITE = 'https://easyrender.ai';
export const ENDPOINT = 'https://api.indexnow.org/indexnow';
/** Public by design: it only proves that whoever sends it can also put a file on the site. */
export const KEY = 'bea019a437d82ad64edb0cb7baaf20c4';
export const KEY_LOCATION = `${SITE}/${KEY}.txt`;
export const WINDOW_DAYS = 3;

const MAX_URLS = 10_000;
const RETRY_DELAY_MS = 30_000;
// The longest Retry-After worth waiting for in a CI job. Past it, tomorrow's run is the retry.
const MAX_RETRY_DELAY_MS = 120_000;
const DAY_MS = 86_400_000;
const REQUEST_HEADERS = { 'user-agent': 'easyrender-indexnow' };

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decodeXml = (value) =>
  value.replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ENTITIES[name]).trim();

/** The `<loc>` and `<lastmod>` of every `<url>` or `<sitemap>` node. Image locs are ignored. */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<(url|sitemap)>([\s\S]*?)<\/\1>/g)].flatMap(([, , node]) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(node)?.[1];
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(node)?.[1];
    return loc ? [{ loc: decodeXml(loc), ...(lastmod ? { lastmod: lastmod.trim() } : {}) }] : [];
  });
}

const isOwnUrl = (url) => URL.canParse(url) && new URL(url).origin === SITE;

/** Whole UTC days since the epoch, or undefined for a missing or malformed date. */
function utcDay(value) {
  const time = value === undefined ? Number.NaN : new Date(value).getTime();
  return Number.isNaN(time) ? undefined : Math.floor(time / DAY_MS);
}

/**
 * The URLs to send: ours only, each once. Without `isAll`, only those whose lastmod day is today
 * or one of the `days` before it. A missing, malformed or future lastmod is not a change.
 */
export function selectUrls(entries, { now = new Date(), days = WINDOW_DAYS, isAll = false } = {}) {
  const today = utcDay(now);
  const selected = entries.filter(({ loc, lastmod }) => {
    if (!isOwnUrl(loc)) return false;
    if (isAll) return true;
    const day = utcDay(lastmod);
    return day !== undefined && day <= today && day >= today - days;
  });
  return [...new Set(selected.map(({ loc }) => loc))];
}

export function buildPayload(urls) {
  return { host: new URL(SITE).host, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };
}

/** Milliseconds asked for by Retry-After (seconds or a date), or undefined without one. */
function retryAfterMs(response) {
  const header = response.headers.get('retry-after');
  if (!header) return undefined;
  const wait = /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - Date.now();
  return Number.isNaN(wait) ? undefined : Math.max(0, wait);
}

/**
 * One request with one retry, for a network error, a 429, a 5xx or any status in `alsoRetry`.
 * Returns the last response, or throws when no answer came back.
 */
async function request(url, init, { fetchImpl, sleep, alsoRetry = [] }) {
  for (let tries = 1; ; tries += 1) {
    let response;
    let failure;
    try {
      response = await fetchImpl(url, {
        ...init,
        headers: { ...REQUEST_HEADERS, ...init?.headers },
        redirect: 'manual',
        signal: AbortSignal.timeout(30_000),
      });
    } catch (error) {
      failure = error instanceof Error ? error.message : String(error);
    }
    const isRetryable =
      !response ||
      response.status === 429 ||
      response.status >= 500 ||
      alsoRetry.includes(response.status);
    const wait = (response && retryAfterMs(response)) ?? RETRY_DELAY_MS;
    if (tries === 1 && isRetryable && wait <= MAX_RETRY_DELAY_MS) {
      await response?.body?.cancel().catch(() => undefined);
      await sleep(wait);
      continue;
    }
    if (!response) throw new Error(`${url} did not answer: ${failure}`);
    return response;
  }
}

async function readText(url, options) {
  // Vercel's edge now and then refuses one request with a 403, so a read retries that too.
  const response = await request(url, undefined, { ...options, alsoRetry: [403] });
  if (response.status !== 200) throw new Error(`${url} answered HTTP ${response.status}`);
  return response.text();
}

/** Every entry of every sitemap in the live index. One unreadable sitemap stops the run. */
export async function readSitemaps(options) {
  const sitemaps = parseSitemap(await readText(`${SITE}/sitemap.xml`, options))
    .map(({ loc }) => loc)
    .filter(isOwnUrl);
  const entries = [];
  for (const sitemap of sitemaps) entries.push(...parseSitemap(await readText(sitemap, options)));
  if (entries.length === 0) throw new Error(`${SITE}/sitemap.xml lists no URL`);
  return entries;
}

const REFUSALS = {
  400: 'the request format is invalid',
  403: `the key was not accepted, check ${KEY_LOCATION}`,
  422: 'a URL does not belong to the host, or the key does not match the protocol',
  429: 'too many requests, the next daily run sends these URLs again',
};

/** Posts the URLs. 200 is accepted, 202 is accepted with the key check pending. */
export async function submit(urls, options) {
  const response = await request(
    ENDPOINT,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(buildPayload(urls)),
    },
    options,
  );
  if (response.status === 200 || response.status === 202) return response.status;
  const detail = (await response.text().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 300);
  const reason = REFUSALS[response.status] ?? 'unexpected answer';
  throw new Error(
    `IndexNow answered HTTP ${response.status}: ${reason}${detail ? ` (${detail})` : ''}`,
  );
}

export async function run({
  isAll = false,
  isDryRun = false,
  now = new Date(),
  fetchImpl = fetch,
  sleep = delay,
} = {}) {
  const options = { fetchImpl, sleep };
  const entries = await readSitemaps(options);
  const urls = selectUrls(entries, { now, isAll });
  const report = {
    urls,
    listed: selectUrls(entries, { isAll: true }).length,
    undated: entries.filter(({ lastmod }) => utcDay(lastmod) === undefined).length,
    isAll,
    isDryRun,
  };
  if (urls.length > MAX_URLS)
    throw new Error(`${urls.length} URLs is over the ${MAX_URLS} one request may carry`);
  if (isDryRun || urls.length === 0) return report;
  // A key that is not live yet would have the whole request refused, so say that instead.
  if ((await readText(KEY_LOCATION, options)).trim() !== KEY)
    throw new Error(`${KEY_LOCATION} does not contain the key`);
  return { ...report, status: await submit(urls, options) };
}

export function formatSummary({ urls, listed, undated, isAll, isDryRun, status }) {
  const scope = isAll ? 'all' : `lastmod within ${WINDOW_DAYS} days`;
  const outcome = isDryRun
    ? 'dry run, nothing sent'
    : status
      ? `sent, HTTP ${status}`
      : 'nothing to send';
  return [
    `## IndexNow: ${outcome}`,
    '',
    `Selected **${urls.length}** of ${listed} URLs in the sitemaps (${scope}). ${undated} have no lastmod.`,
    '',
    ...urls.map((url) => `- ${url}`),
    '',
  ].join('\n');
}

async function main() {
  const flags = process.argv.slice(2);
  // A mistyped --dry-run must not turn into a real submission.
  const unknown = flags.filter((flag) => !['--all', '--dry-run'].includes(flag));
  if (unknown.length > 0) throw new Error(`unknown option ${unknown.join(' ')}`);
  const report = await run({
    isAll: flags.includes('--all'),
    isDryRun: flags.includes('--dry-run'),
  });
  const summary = formatSummary(report);
  console.log(summary);
  // Workflow-only input; this script does not run through Turbo.
  const { GITHUB_STEP_SUMMARY } = process.env;
  if (GITHUB_STEP_SUMMARY) appendFileSync(GITHUB_STEP_SUMMARY, `${summary}\n`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  try {
    await main();
  } catch (error) {
    console.log(`::error title=IndexNow::${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
  }
}
