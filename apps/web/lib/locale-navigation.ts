import { DEFAULT_LOCALE, isRoutableLocale } from '@/i18n/config';
import { isPricedPage } from '@/lib/priced-pages';

// The root layout's next-intl provider and marketing header survive client navigation.
// A locale boundary needs a new document, including / which can redirect by the home cookie.
export function needsDocumentNavigation(href: string, locale: string, pathname: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return false;
  const target = href.split(/[?#]/)[0];
  const first = target.split('/')[1];
  const targetLocale = isRoutableLocale(first) ? first : DEFAULT_LOCALE;
  // A route handler (/api/openapi.json) has no page to fetch: a client link would request it as a page.
  return (
    targetLocale !== locale || (target === '/' && pathname !== '/') || target.startsWith('/api/')
  );
}

/**
 * Whether a link is left out of viewport prefetching. A priced page is built once per pricing key
 * under /p/{key}, so each one costs five segment requests that differ only in `_rsc`; a header,
 * a footer and a body link to it prefetch it at once, and the page the visitor is already on
 * would fetch itself. Both load on click from the cache instead.
 */
export function isPrefetchSkipped(href: string, pathname: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return false;
  const target = href.split(/[?#]/)[0].replace(/(.)\/$/, '$1');
  return target === pathname.replace(/(.)\/$/, '$1') || isPricedPage(target);
}
