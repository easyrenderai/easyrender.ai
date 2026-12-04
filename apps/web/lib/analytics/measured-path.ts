// The team's own admin pages are not visitor traffic. Measuring them put /admin/analytics among
// the GA4 landing pages and mixed staff sessions into the paid-search funnel.
const UNMEASURED_PATH = /^\/admin(?:\/|$)/;

/** False for pages whose visits must never reach GA4 or PostHog. */
export function isMeasuredPath(pathname: string | null | undefined): boolean {
  return !pathname || !UNMEASURED_PATH.test(pathname);
}
