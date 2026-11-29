'use client';

import type { ComponentProps } from 'react';
import { SiteLink } from '@/components/site-link';
import { captureTryCta, type TryCtaPlacement } from '@/lib/analytics/funnel';

/** A link into the try flow that reports `try_cta_clicked` with where it sits on the page. */
export function TryLink({
  placement,
  onClick,
  ...props
}: ComponentProps<typeof SiteLink> & { placement: TryCtaPlacement }) {
  return (
    <SiteLink
      {...props}
      onClick={(event) => {
        captureTryCta(placement);
        onClick?.(event);
      }}
    />
  );
}
