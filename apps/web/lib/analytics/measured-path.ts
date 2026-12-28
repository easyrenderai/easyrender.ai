import { EMBEDDED_PATH } from '@/lib/embedded';

// The team's own admin pages are not visitor traffic. Measuring them put /admin/analytics among
// the GA4 landing pages and mixed staff sessions into the paid-search funnel.
const UNMEASURED_PATH = /^\/admin(?:\/|$)/;

// The page inside the Shopify admin asks for no consent, so it runs nothing that would need it: no
// GA4, no ads and no PostHog, not even without an id. The merchant is there to use an app.
/** False for pages whose visits must never reach GA4 or PostHog. */
export function isMeasuredPath(pathname: string | null | undefined): boolean {
  return !pathname || !(UNMEASURED_PATH.test(pathname) || EMBEDDED_PATH.test(pathname));
}
