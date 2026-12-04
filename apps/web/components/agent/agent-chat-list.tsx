'use client';

import type { AgentChatSummary } from '@easyrender/core';
import { MessagesSquare, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

// The person's chats, latest first, in a dialog opened from the sidebar's top row.
export function AgentChatList({
  chats,
  activeId,
  onSelect,
  onDelete,
}: {
  chats: AgentChatSummary[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => Promise<boolean>;
}) {
  const t = useTranslations('Agent');
  const [toDelete, setToDelete] = useState<AgentChatSummary | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteFailed, setIsDeleteFailed] = useState(false);
  return (
    <div className="flex h-full flex-col gap-3 p-3">
      {chats.length === 0 ? (
        <p className="px-1 text-sm text-muted-foreground">{t('noChats')}</p>
      ) : (
        <ul className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
          {chats.map((chat) => (
            <li key={chat.id} className="group relative">
              <Button
                variant="ghost"
                aria-current={chat.id === activeId ? 'true' : undefined}
                onClick={() => onSelect(chat.id)}
                className={cn(
                  'h-9 w-full justify-start gap-2 px-2 pr-9 font-normal',
                  chat.id === activeId && 'bg-accent',
                )}
              >
                <MessagesSquare className="text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate text-left">
                  {chat.title ?? t('untitled')}
                </span>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-1/2 right-1 -translate-y-1/2 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
                aria-label={t('deleteChat')}
                onClick={() => {
                  setIsDeleteFailed(false);
                  setToDelete(chat);
                }}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <Dialog
        open={toDelete !== null}
        onOpenChange={(open) => {
          if (open) return;
          setToDelete(null);
          setIsDeleteFailed(false);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('deleteTitle')}</DialogTitle>
            <DialogDescription>{t('deleteBody')}</DialogDescription>
          </DialogHeader>
          {isDeleteFailed && (
            <Alert variant="destructive">
              <AlertDescription>{t('deleteFailed')}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setToDelete(null)}>
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              disabled={isDeleting}
              onClick={async () => {
                if (!toDelete) return;
                setIsDeleting(true);
                setIsDeleteFailed(false);
                const isDeleted = await onDelete(toDelete.id);
                setIsDeleting(false);
                if (isDeleted) setToDelete(null);
                else setIsDeleteFailed(true);
              }}
            >
              {t('deleteChat')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
