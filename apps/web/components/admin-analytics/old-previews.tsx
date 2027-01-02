'use client';
import type { OldPreviews } from '@easyrender/core/admin-analytics';
import { Mail, Send } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Locale } from '@/i18n/config';
import {
  type OldPreviewsResult,
  queueOldPreviewEmails,
} from '@/lib/admin-analytics/customer-actions';

/** The approved email in one language, as the worker builds it. */
export type OldPreviewLetter = {
  subject: string;
  body: string;
  /** The line the letter has instead when the photo can be named, with a gap for the name. */
  named: string;
  ps?: string;
  action?: string;
  footer: string;
  unsubscribe: string;
};

/** Counts accounts that saw a preview and never got the email about it, and queues it for them. */
export function OldPreviewsControl({
  state,
  letters,
}: {
  state: OldPreviews;
  letters: Record<Locale, OldPreviewLetter>;
}) {
  const t = useTranslations('AdminCustomers.oldPreviews');
  const [result, setResult] = useState<OldPreviewsResult | null>(null);
  const [isOpen, setOpen] = useState(false);
  const [isQueueing, startQueueing] = useTransition();
  const languages = new Intl.DisplayNames([useLocale()], { type: 'language' });
  const queued = result?.status === 'queued' ? result.queued : null;
  const isFailed = result !== null && result.status !== 'queued';
  // The count is zero once they are queued: what was just done stays on the page.
  if (!state.total && queued === null) return null;

  const queue = () =>
    startQueueing(async () => {
      try {
        const next = await queueOldPreviewEmails();
        setResult(next);
        if (next.status === 'queued') setOpen(false);
      } catch {
        setResult({ status: 'failed' });
      }
    });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3">
      <div className="min-w-0 space-y-1 text-sm tabular-nums">
        {queued !== null && (
          <p role="status">{queued ? t('queued', { total: queued }) : t('alreadyQueued')}</p>
        )}
        {state.total > 0 && (
          <>
            <p>{t('count', { total: state.total })}</p>
            <p className="text-xs text-muted-foreground">
              {state.locales
                .map(({ locale, total }) => `${languages.of(locale) ?? locale} ${total}`)
                .join(' · ')}
            </p>
          </>
        )}
      </div>
      {state.total > 0 && (
        <Dialog
          open={isOpen}
          onOpenChange={(next) => {
            setOpen(next);
            if (next) setResult(null);
          }}
        >
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Mail />
              {t('review')}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90dvh] grid-cols-[minmax(0,1fr)] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t('title', { total: state.total })}</DialogTitle>
              <DialogDescription>{t('pace', { hours: state.hours })}</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue={state.locales[0]?.locale}>
              <TabsList className="h-auto max-w-full flex-wrap justify-start pointer-coarse:h-auto">
                {state.locales.map(({ locale, total }) => (
                  <TabsTrigger
                    key={locale}
                    value={locale}
                    className="h-8 flex-none tabular-nums pointer-coarse:h-9"
                  >
                    {languages.of(locale) ?? locale}
                    <span className="text-muted-foreground">{total}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
              {state.locales.map(({ locale }) => (
                <TabsContent
                  key={locale}
                  value={locale}
                  className="max-h-[45dvh] overflow-y-auto border p-4 text-sm"
                >
                  <Letter letter={letters[locale]} locale={locale} />
                </TabsContent>
              ))}
            </Tabs>
            {(!state.isAvailable || isFailed) && (
              <p role="alert" className="text-sm text-destructive">
                {t(result?.status === 'failed' ? 'failed' : 'unavailable')}
              </p>
            )}
            <DialogFooter>
              <Button onClick={queue} disabled={!state.isAvailable || isQueueing}>
                <Send />
                {isQueueing ? t('queueing') : t('confirm', { total: state.total })}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function Letter({ letter, locale }: { letter: OldPreviewLetter; locale: Locale }) {
  const t = useTranslations('AdminCustomers.oldPreviews');
  return (
    <div className="space-y-4">
      <div lang={locale} className="space-y-4 whitespace-pre-line">
        <p className="font-medium">{letter.subject}</p>
        <p>{letter.body}</p>
        {letter.ps && (
          <p>
            {letter.ps} <span className="underline underline-offset-4">{letter.action}</span>
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          {letter.footer} <span className="underline underline-offset-4">{letter.unsubscribe}</span>
        </p>
      </div>
      <p className="border-t pt-4 text-xs text-muted-foreground">
        {t('named')} <q lang={locale}>{letter.named}</q>
      </p>
    </div>
  );
}
