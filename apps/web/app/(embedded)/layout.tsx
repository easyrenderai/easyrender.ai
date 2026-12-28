import type { ReactNode } from 'react';
import { IntlBoundary } from '@/components/intl-boundary';

// Pages drawn inside someone else's frame (the Shopify admin). No site header or footer: the frame
// has its own, and the site's links to its own prices have no place in an app billed by Shopify.
export default function EmbeddedLayout({ children }: { children: ReactNode }) {
  return (
    <IntlBoundary scope="embedded">
      <main className="flex-1">{children}</main>
    </IntlBoundary>
  );
}
