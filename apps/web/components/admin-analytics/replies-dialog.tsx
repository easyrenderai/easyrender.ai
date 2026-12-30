'use client';
import type { CustomerReplyView } from '@easyrender/core/admin-analytics';
import { Reply } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

/** What a customer wrote to us, newest first. Nothing for someone who has not written. */
export function RepliesDialog({
  email,
  replies = [],
}: {
  email: string;
  replies?: CustomerReplyView[];
}) {
  const t = useTranslations('AdminCustomers');
  if (!replies.length) return null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm" className="tabular-nums">
          <Reply />
          {t('replied', { date: replies[0].receivedAt.slice(0, 10) })}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('replies')}</DialogTitle>
          <DialogDescription className="break-all">{email}</DialogDescription>
        </DialogHeader>
        <ul className="min-w-0 divide-y">
          {replies.map((reply) => (
            <li key={reply.id} className="space-y-2 py-4 first:pt-0 last:pb-0">
              <time
                dateTime={reply.receivedAt}
                className="text-xs tabular-nums text-muted-foreground"
              >
                {reply.receivedAt.slice(0, 10)}
              </time>
              {reply.subject && (
                <p className="text-sm font-medium wrap-anywhere">{reply.subject}</p>
              )}
              {reply.body === null ? (
                <p className="text-sm text-muted-foreground">{t('replyInMailbox')}</p>
              ) : (
                <p className="text-sm whitespace-pre-wrap wrap-anywhere">{reply.body}</p>
              )}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
