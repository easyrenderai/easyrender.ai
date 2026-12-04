'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

// A render over the page it was opened from, like the Claude desktop app: the app stays under a
// dimmed backdrop, and closing (the close icon, Esc or a click outside) goes back to it. Wide
// screens get a centred dialog, phones a sheet from the bottom edge.
export function RenderModal({ children }: { children: ReactNode }) {
  const t = useTranslations('Render');
  const router = useRouter();
  return (
    <Dialog open onOpenChange={(isOpen) => !isOpen && router.back()}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="flex h-[min(860px,calc(100dvh-4rem))] w-[min(1120px,calc(100%-4rem))] max-w-none flex-col gap-0 overflow-hidden p-0 sm:max-w-none max-md:top-auto max-md:bottom-0 max-md:h-[94dvh] max-md:w-full max-md:translate-y-0 max-md:rounded-b-none max-md:border-x-0 max-md:border-b-0"
      >
        <DialogTitle className="sr-only">{t('details')}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
