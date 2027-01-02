import { adminDecision } from '@easyrender/core/admin-analytics/helpers';
import {
  isPricingContextKey,
  isPricingExperimentLive,
  PRICING_CONTEXT_COOKIE,
  visitorPricingContext,
} from '@easyrender/core/pricing-context';
import {
  normalizeReferralCode,
  REFERRAL_COOKIE,
  REFERRAL_COOKIE_MAX_AGE,
} from '@easyrender/core/referral-code';
import { deployEnv } from '@easyrender/harness/deploy-env';
import { type NextRequest, NextResponse } from 'next/server';
import { isRoutableLocale, LOCALE_HEADER, PATH_HEADER } from './i18n/config';
import { ADMIN_DENIED_PATH, adminVerificationPath } from './lib/admin-analytics/navigation';
import { forwardTarget, isMachinePath } from './lib/api-forward';
import {
  APP_LOCALE_COOKIE,
  browserLocale,
  isAppLocalePath,
  refererLocale,
  requestLocale,
} from './lib/app-locale';
import { canonicalHostTarget } from './lib/canonical-host';
import { isEdgeCachedPage } from './lib/edge-cache';
import { visitorCountry } from './lib/edge-headers';
import { EMBEDDED_PATH, shopifyFrameAncestors } from './lib/embedded';
import {
  decideHome,
  HOME_LOCALE_COOKIE,
  HOME_LOCALE_MAX_AGE,
  HOME_VARY,
  homePath,
} from './lib/home-locale';
import { isMailingTokenLocation } from './lib/mailing-privacy';
import { isPricedPage } from './lib/priced-pages';
import { isPricedInternalPath, pricedPath, publicPath } from './lib/priced-route';
import { requestOrigin } from './lib/request-origin';
import { SITE_HOST } from './lib/seo/site';

const ANON_COOKIE = 'er_anon';

/** Sends www, easyrenderai.vercel.app and other aliases of production to https://easyrender.ai. */
function canonicalHostRedirect(request: NextRequest): NextResponse | null {
  const target = canonicalHostTarget({
    method: request.method,
    url: request.nextUrl.toString(),
    host: request.headers.get('host'),
    deployEnv: deployEnv(),
    deploymentHost: process.env.DEPLOY_HOST || process.env.VERCEL_URL,
  });
  return target ? NextResponse.redirect(target, 301) : null;
}

/** False for a path with broken percent-encoding (`/ar/%ff`), which makes the route itself throw. */
function isDecodablePath(pathname: string): boolean {
  try {
    decodeURIComponent(pathname);
    return true;
  } catch {
    return false;
  }
}

function badPathResponse(pathname: string): NextResponse {
  const headers = { 'cache-control': 'private, no-store' };
  if (pathname.startsWith('/api/'))
    return NextResponse.json(
      { error: 'The address is not valid', code: 'bad_path' },
      { status: 400, headers },
    );
  return new NextResponse('Bad request', { status: 400, headers });
}

/** Adds the headers the redirect depends on, so no cache serves one visitor's answer to another. */
function varyHome(response: NextResponse): NextResponse {
  const current = response.headers.get('vary');
  const values = new Set([
    ...(current ? current.split(',').map((value) => value.trim()) : []),
    ...HOME_VARY,
  ]);
  response.headers.set('vary', [...values].filter(Boolean).join(', '));
  return response;
}

const isHttps = (request: NextRequest) => requestOrigin(request).startsWith('https:');

const homeCookie = (request: NextRequest) => ({
  // Not httpOnly: the language picker writes it from the browser on click.
  httpOnly: false,
  sameSite: 'lax' as const,
  secure: isHttps(request),
  path: '/',
  maxAge: HOME_LOCALE_MAX_AGE,
});

/**
 * The first-visit language of the marketing root, see lib/home-locale.ts. A 307, never a 301:
 * the answer depends on who asks, so neither browsers nor crawlers may remember it.
 */
function homeRedirect(request: NextRequest) {
  const decision = decideHome({
    method: request.method,
    pathname: request.nextUrl.pathname,
    host: request.headers.get('host'),
    country: visitorCountry(request.headers),
    userAgent: request.headers.get('user-agent'),
    cookie: request.cookies.get(HOME_LOCALE_COOKIE)?.value ?? null,
    referer: request.headers.get('referer'),
    // Only a browser-level prefetch is visible here. Next.js strips its own RSC headers and the
    // `_rsc` query before the proxy runs, and turns a redirect of a router fetch into
    // x-nextjs-redirect, which the router follows to the same home.
    isRouterRequest:
      request.headers.get('purpose') === 'prefetch' ||
      request.headers.get('sec-purpose')?.includes('prefetch') === true,
  });
  if (decision.kind !== 'redirect') return decision;

  const target = request.nextUrl.clone();
  target.pathname = homePath(decision.locale);
  const response = NextResponse.redirect(target, 307);
  response.headers.set('cache-control', 'private, no-store');
  if (decision.cookie)
    response.cookies.set(HOME_LOCALE_COOKIE, decision.cookie, homeCookie(request));
  return varyHome(response);
}

// Canonical host first, then the first-visit language of the root, then the pricing key of a page
// that quotes money, an anonymous id where one is needed so a free preview can be tied to a visitor
// before sign up, then the locale of the URL for the layout and next-intl to read.
//
// A marketing page is the same HTML for every visitor of its URL, so the edge keeps it, and this
// function runs in front of that cache on every request. It therefore adds nothing to such a
// response that varies per visitor: no no-store, and a cookie only where the answer cannot be
// had another way (see isEdgeCachedPage and mintsAnonymousId below).
export async function proxy(request: NextRequest) {
  if (!isDecodablePath(request.nextUrl.pathname)) return badPathResponse(request.nextUrl.pathname);
  // Our server runs this same function, so the cookies and headers below are set there.
  const forward = await forwardTarget(request);
  if (forward) return NextResponse.rewrite(forward.url, { request: { headers: forward.headers } });
  if (isMachinePath(request.nextUrl.pathname)) return NextResponse.next();
  if (request.nextUrl.pathname === '/admin' || request.nextUrl.pathname.startsWith('/admin/')) {
    return adminResponse(request);
  }
  const redirect = canonicalHostRedirect(request);
  if (redirect) return redirect;

  const home = homeRedirect(request);
  if (home instanceof NextResponse) return home;

  // /p/{key}/... is where a priced page is built, never an address. Send a direct request to the
  // public path, which is also what the canonical URL says.
  const requested = request.nextUrl.pathname;
  if (isPricedInternalPath(requested)) {
    const target = request.nextUrl.clone();
    target.pathname = publicPath(requested);
    return NextResponse.redirect(target, 308);
  }

  // Resolve legacy guide aliases before the cached page's path-only redirect can drop queries.
  const alias = /^\/([^/]+)\/learn\/([^/]+)\/?$/.exec(requested);
  if (alias && isRoutableLocale(alias[1]) && alias[1] !== 'en') {
    const { guideAlias } = await import('./lib/guide-alias');
    const path = guideAlias(alias[1], alias[2]);
    if (path) {
      const target = request.nextUrl.clone();
      target.pathname = path;
      return NextResponse.redirect(target, 308);
    }
  }

  const headers = new Headers(request.headers);
  const { pathname, searchParams } = request.nextUrl;
  const isApp = isAppLocalePath(pathname);
  const isPrivateTokenPage = isMailingTokenLocation(request.nextUrl.href);
  const saved = request.cookies.get(APP_LOCALE_COOKIE)?.value;
  const referer = request.headers.get('referer');
  const ownHosts = [request.nextUrl.host, SITE_HOST];
  const cameFrom = refererLocale(referer, ownHosts);
  const locale = requestLocale(
    pathname,
    searchParams.get('locale'),
    cameFrom ??
      saved ??
      request.cookies.get(HOME_LOCALE_COOKIE)?.value ??
      (pathname === '/try'
        ? browserLocale(request.headers.get('accept-language'), referer, ownHosts)
        : null),
  );
  headers.set(LOCALE_HEADER, locale);
  headers.set(PATH_HEADER, pathname);

  const isRead = request.method === 'GET' || request.method === 'HEAD';
  const isCached = isRead && !isPrivateTokenPage && isEdgeCachedPage(pathname);
  const isPriced = isRead && isPricedPage(pathname);
  const destination = request.headers.get('sec-fetch-dest');
  const isDocument =
    request.method === 'GET' &&
    (destination === 'document' ||
      (!destination && request.headers.get('accept')?.includes('text/html') === true));
  const anon = await anonymousId(request, headers, {
    isCached,
    isPriced,
    // The analytics writes act on the account only (app/api/analytics).
    isBackground: (isRead && !isDocument) || pathname.startsWith('/api/analytics/'),
  });
  const response = isPriced
    ? await pricedResponse(request, headers, anon.id)
    : NextResponse.next({ request: { headers } });
  if (anon.isNew) response.cookies.set(ANON_COOKIE, anon.id, anonCookie(request));
  // A share link (?ref=CODE) is remembered, so the code survives navigation and Google sign in.
  const referral = normalizeReferralCode(searchParams.get('ref'));
  if (referral && request.method === 'GET')
    response.cookies.set(REFERRAL_COOKIE, referral, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps(request),
      path: '/',
      maxAge: REFERRAL_COOKIE_MAX_AGE,
    });
  // App pages can depend on a browser preference. Indexable pages always use their URL.
  if (isApp || isPrivateTokenPage) response.headers.set('Cache-Control', 'private, no-store');
  if (isPrivateTokenPage) response.headers.set('Referrer-Policy', 'no-referrer');
  const frameAncestors = shopifyFrameAncestors(pathname, searchParams.get('shop'));
  if (frameAncestors) response.headers.set('Content-Security-Policy', frameAncestors);
  // The language a visitor last read the site in is the language the app opens in. A marketing page
  // cannot carry that cookie, so its own /api/viewer call writes it; here only the app side does.
  // Leaving the page cancels that call, so a router fetch into the app from a localized page writes
  // it too: the app's next refresh has only the cookie to go by, and would turn to English.
  if (
    (isDocument || (isRead && isApp && cameFrom)) &&
    !isCached &&
    saved !== locale &&
    (isApp ||
      isRoutableLocale(pathname.split('/')[1]) ||
      (!/^\/(?:api|_next)(?:\/|$)/.test(pathname) && !pathname.includes('.')))
  ) {
    response.cookies.set(APP_LOCALE_COOKIE, locale, { ...homeCookie(request), httpOnly: true });
    response.headers.set('Cache-Control', 'private, no-store');
  }
  // The English root after an explicit choice of English. Its Vary is the page's own: Next.js
  // replaces it, and the dynamic page is served private, no-store, so no shared cache keeps it.
  if (home.kind === 'stay' && home.cookie) {
    response.cookies.set(HOME_LOCALE_COOKIE, home.cookie, homeCookie(request));
  }
  return response;
}

const anonCookie = (request: NextRequest) => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: isHttps(request),
  path: '/',
  maxAge: 60 * 60 * 24 * 365,
});

/**
 * The visitor's anonymous id, minted on a first visit where it is needed: when a page of the app is
 * opened, when something is written (an upload), and on a priced page only while the pricing
 * experiment is live (its arm is picked from the id). A cached page with no experiment carries no
 * cookie at all.
 *
 * A call the page makes on its own (a background read, a router prefetch, an analytics call) never
 * mints. A marketing page sends several at once, each with no cookie yet, and every one would answer
 * with an id of its own. The slowest would then replace the id a photo was just uploaded with, and its
 * visitor would get a 404 on their preview.
 * While the experiment is live the viewer call still mints, because it answers with the arm: every
 * marketing page with an uploader is a priced page, so its visitor has the id from the page itself.
 */
async function anonymousId(
  request: NextRequest,
  headers: Headers,
  page: { isCached: boolean; isPriced: boolean; isBackground: boolean },
): Promise<{ id: string; isNew: boolean }> {
  const existing = request.cookies.get(ANON_COOKIE)?.value;
  // The Shopify app knows its shop from the session token, so it needs no visitor id.
  if (existing || EMBEDDED_PATH.test(request.nextUrl.pathname))
    return { id: existing ?? '', isNew: false };
  const isArmNeeded = page.isPriced || request.nextUrl.pathname === '/api/viewer';
  const isNeeded =
    (!page.isCached && !page.isBackground) || (isArmNeeded && (await isPricingExperimentLive()));
  if (!isNeeded) return { id: '', isNew: false };
  const id = crypto.randomUUID();
  const cookie = request.headers.get('cookie');
  headers.set('cookie', `${cookie ? `${cookie}; ` : ''}${ANON_COOKIE}=${id}`);
  return { id, isNew: true };
}

/** Rewrites a priced page to the build made for this visitor's currency and pricing arm. */
async function pricedResponse(request: NextRequest, headers: Headers, anonId: string) {
  const remembered = request.cookies.get(PRICING_CONTEXT_COOKIE)?.value;
  const key = await visitorPricingContext({
    country: visitorCountry(request.headers),
    anonId: anonId || null,
    remembered: isPricingContextKey(remembered) ? remembered : null,
  });
  const target = request.nextUrl.clone();
  target.pathname = pricedPath(key, request.nextUrl.pathname.replace(/(.)\/$/, '$1'));
  return NextResponse.rewrite(target, { request: { headers } });
}

async function adminResponse(request: NextRequest) {
  const { adminSession } = await import('./lib/admin-analytics/session');
  const session = await adminSession(request.headers);
  const decision = adminDecision(session?.user ?? null, process.env.ADMIN_EMAILS ?? '', true);
  const headers = new Headers(request.headers);
  // The admin follows the same language choice as the app: ?locale= from its picker, then the
  // saved preference, then English. It never reads the referer: the admin is not a marketing page.
  const saved = request.cookies.get(APP_LOCALE_COOKIE)?.value;
  const locale = requestLocale(
    request.nextUrl.pathname,
    request.nextUrl.searchParams.get('locale'),
    saved ?? request.cookies.get(HOME_LOCALE_COOKIE)?.value,
  );
  headers.set(LOCALE_HEADER, locale);
  headers.set(PATH_HEADER, request.nextUrl.pathname);
  headers.set('x-admin-return', request.nextUrl.pathname + request.nextUrl.search);
  let response: NextResponse;
  if (decision === 'signin') {
    const target = new URL('/sign-in', request.url);
    target.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
    response = NextResponse.redirect(target);
  } else if (decision === 'verify') {
    response = NextResponse.redirect(
      new URL(
        adminVerificationPath(request.nextUrl.pathname + request.nextUrl.search),
        request.url,
      ),
    );
  } else if (decision === 'forbidden')
    response = NextResponse.redirect(new URL(ADMIN_DENIED_PATH, request.url));
  else response = NextResponse.next({ request: { headers } });
  if (saved !== locale && request.method === 'GET')
    response.cookies.set(APP_LOCALE_COOKIE, locale, { ...homeCookie(request), httpOnly: true });
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  // robots.txt, the sitemaps, llms.txt and llms-full.txt are served by route handlers that need neither the
  // anonymous cookie nor a locale, so they stay out of the proxy entirely. So does /embed/, which is
  // framed by other people's sites and must set no cookie there, and /api/health, which the outage
  // alarm asks every two seconds. The file of a local model is up to 40 MB in local development, and
  // the proxy would cut it at 10 MB.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots\\.txt|sitemap.*\\.xml|llms.*\\.txt|embed/|api/health$|api/mcp/\\.well-known/|api/local-models/[^/]+/file$|monitoring|\\.well-known).*)',
  ],
};
