'use client';

import NextLink from 'next/link';
import { useLocale } from 'next-intl';
import type { ComponentProps } from 'react';
import { isPrefetchSkipped, needsDocumentNavigation } from '@/lib/locale-navigation';
import { useSitePathname } from '@/lib/use-site-pathname';

/**
 * Reload locale-dependent layouts when leaving a language or entering the redirecting home. A link
 * to the page the visitor is already on, or to a priced page, is not prefetched in the viewport
 * (see isPrefetchSkipped).
 */
export function SiteLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  const locale = useLocale();
  const pathname = useSitePathname();
  if (needsDocumentNavigation(href, locale, pathname)) return <a href={href} {...props} />;
  return (
    <NextLink
      href={href}
      prefetch={isPrefetchSkipped(href, pathname) ? false : undefined}
      {...props}
    />
  );
}
