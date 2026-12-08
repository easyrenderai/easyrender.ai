'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { type ReactNode, useRef } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

// A render over the page it was opened from, like the Claude desktop app: the app stays under a
// dimmed backdrop, and closing (the close icon, Esc or a click outside) returns to it. Wide
// screens get a centred dialog, phones a sheet from the bottom edge.
export function RenderModal({ children }: { children: ReactNode }) {
  const t = useTranslations('Render');
  const router = useRouter();
  const params = useSearchParams();
  const isClosing = useRef(false);
  const close = () => {
    if (isClosing.current) return;
    isClosing.current = true;
    // History can contain another modal or a full render page. One explicit replacement keeps
    // every close path in the Library, with its query, even after browser Back or repeated Esc.
    // The empty @modal/page route clears the intercepted slot when this navigation commits.
    const query = params.toString();
    router.replace(`/library${query ? `?${query}` : ''}`, { scroll: false });
  };
  return (
    <Dialog open onOpenChange={(isOpen) => !isOpen && close()}>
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
