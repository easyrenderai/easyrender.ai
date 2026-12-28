'use client';

import type { ReactNode } from 'react';
import { capturePluginDownload } from '@/lib/analytics/funnel';

/** A plugin zip (`/downloads/...`). A plain link: the router must not fetch or prefetch a file. */
export function PluginDownloadLink({
  href,
  platform,
  children,
  ...props
}: {
  href: string;
  platform: 'woocommerce' | 'prestashop';
  children: ReactNode;
}) {
  return (
    <a {...props} href={href} download onClick={() => capturePluginDownload(platform)}>
      {children}
    </a>
  );
}
