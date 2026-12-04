'use client';

import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { DeleteRenderDialog, RenameRenderDialog } from '@/components/app-shell/render-dialogs';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

async function send(method: 'PATCH' | 'DELETE', id: string, body?: unknown) {
  try {
    const response = await fetch(`/api/library/render/${id}`, {
      method,
      headers: body === undefined ? undefined : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = (await response.json().catch(() => null)) as { code?: string } | null;
    return { isOk: response.ok, code: data?.code };
  } catch {
    return { isOk: false, code: undefined };
  }
}

// Rename and delete, from the "..." in a render's header. A render still being drawn can be
// renamed but not deleted. After a delete the render is gone, so `onDeleted` leaves it.
export function RenderActionsMenu({
  renderId,
  name,
  isBusy,
  onRenamed,
  onDeleted,
}: {
  renderId: string;
  name: string;
  isBusy: boolean;
  onRenamed: (name: string) => void;
  onDeleted: () => void;
}) {
  const t = useTranslations('AppShell.panel.actions');
  const router = useRouter();
  const [dialog, setDialog] = useState<'rename' | 'delete' | null>(null);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('more', { name: name || t('untitled') })}
            title={t('more', { name: name || t('untitled') })}
          >
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onSelect={() => setDialog('rename')}>
            <Pencil />
            {t('rename')}
          </DropdownMenuItem>
          {isBusy ? null : (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setDialog('delete')}>
                <Trash2 />
                {t('delete')}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {dialog === 'rename' && (
        <RenameRenderDialog
          initialName={name}
          onSubmit={async (next) => {
            const result = await send('PATCH', renderId, { name: next });
            if (!result.isOk) return t('error');
            onRenamed(next.trim());
            setDialog(null);
            router.refresh();
            return null;
          }}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === 'delete' && (
        <DeleteRenderDialog
          name={name || t('untitled')}
          onConfirm={async () => {
            const result = await send('DELETE', renderId);
            if (!result.isOk) return result.code === 'render_busy' ? t('busy') : t('error');
            setDialog(null);
            onDeleted();
            return null;
          }}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}
