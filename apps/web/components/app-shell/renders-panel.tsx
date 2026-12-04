'use client';

import { AlertCircle, Archive, ArrowLeft, Box, Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useFormatter, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { DeleteRenderDialog, RenameRenderDialog } from './render-dialogs';
import { RenderMenu } from './render-menu';
import { StatusDot } from './status-dot';
import { displayName, isInFlight, isKnownStatus, type ShellRender } from './types';

const REFRESH_MS = 8000;

type Group = { key: 'ready' | 'inProgress' | 'needsAttention'; items: ShellRender[] };

export type RenderActions = {
  onRename: (render: ShellRender) => void;
  onArchive: (render: ShellRender, isArchived: boolean) => void;
  onDelete: (render: ShellRender) => void;
};

function RenderRow({
  render,
  now,
  isCurrent,
  isArchived,
  actions,
}: {
  render: ShellRender;
  now: number;
  isCurrent: boolean;
  isArchived: boolean;
  actions: RenderActions;
}) {
  const t = useTranslations('AppShell');
  const format = useFormatter();
  const hasPreview = render.status !== 'drafting' && render.status !== 'failed';
  return (
    <RenderMenu
      render={render}
      isArchived={isArchived}
      isBusy={isInFlight(render.status)}
      actions={actions}
    >
      <Link
        href={`/r/${render.id}`}
        aria-current={isCurrent ? 'page' : undefined}
        className={cn(
          '-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50',
          isCurrent && 'bg-accent',
        )}
      >
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
          {hasPreview ? (
            // biome-ignore lint/performance/noImgElement: private, auth-gated preview route
            <img
              src={`/api/renders/${render.id}/preview?w=128`}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          ) : (
            <Box className="size-5" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">
            {displayName(render) || t('untitled')}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <StatusDot status={render.status} className="size-1.5" />
            {isKnownStatus(render.status) ? t(`status.${render.status}`) : render.status}
          </span>
        </span>
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums transition-opacity duration-150 group-hover/row:opacity-0 group-focus-within/row:opacity-0 pointer-coarse:opacity-0">
          {format.relativeTime(new Date(render.createdAt), now)}
        </span>
      </Link>
    </RenderMenu>
  );
}

// Every failed render in one row, so a run of failed attempts does not fill the list. It opens the
// Library on its Failed filter; the button archives them all.
function FailedRow({ count, onArchive }: { count: number; onArchive: () => void }) {
  const t = useTranslations('AppShell');
  const format = useFormatter();
  return (
    <div className="-mx-2 flex items-center gap-1 rounded-lg px-2 hover:bg-accent">
      <Link
        href="/library?filter=failed"
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg py-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-lg border bg-muted text-destructive">
          <AlertCircle className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{t('status.failed')}</span>
          <span className="text-xs text-muted-foreground tabular-nums">{format.number(count)}</span>
        </span>
      </Link>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={t('panel.actions.archiveAll')}
        title={t('panel.actions.archiveAll')}
        onClick={onArchive}
      >
        <Archive />
      </Button>
    </div>
  );
}

// The latest renders by state, in the left drawer. While one is still building, the server
// data is re-read every few seconds, so the status shown is the pipeline's own. Each row has a
// "..." menu (and a right-click menu) to rename, archive or delete it; archived renders are out of
// this list and live behind the "Archived" button at the bottom. Failed renders are not listed one
// by one: they are one "Failed" row that opens the Library on its Failed filter, where each has Retry.
export function RendersPanel({
  renders,
  failedIds,
  now,
  archivedCount,
}: {
  renders: ShellRender[];
  failedIds: string[];
  now: number;
  archivedCount: number;
}) {
  const t = useTranslations('AppShell');
  const router = useRouter();
  const pathname = usePathname();
  const hasInFlight = renders.some((render) => isInFlight(render.status));
  // Renders the person just archived or deleted leave the list at once; the refresh that follows
  // brings the server's own list.
  const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
  const [names, setNames] = useState<Readonly<Record<string, string>>>({});
  const [archived, setArchived] = useState<ShellRender[] | null>(null);
  const [isArchivedOpen, setIsArchivedOpen] = useState(false);
  const [isLoadingArchived, setIsLoadingArchived] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<ShellRender | null>(null);
  const [deleting, setDeleting] = useState<ShellRender | null>(null);

  // use-effect-audit: ignore timer that refreshes the server data while a render is in flight
  useEffect(() => {
    if (!hasInFlight) return;
    const timer = setInterval(() => {
      if (!document.hidden) router.refresh();
    }, REFRESH_MS);
    return () => clearInterval(timer);
  }, [hasInFlight, router]);

  const named = (render: ShellRender): ShellRender =>
    names[render.id] === undefined ? render : { ...render, name: names[render.id] || null };
  const visible = renders.filter((render) => !gone.has(render.id)).map(named);
  const failed = failedIds.filter((id) => !gone.has(id));

  const groups: Group[] = [
    { key: 'ready', items: visible.filter((render) => render.status === 'ready') },
    { key: 'inProgress', items: visible.filter((render) => isInFlight(render.status)) },
    { key: 'needsAttention', items: visible.filter((render) => render.status === 'preview_ready') },
  ];

  async function send(url: string, method: string, body?: unknown) {
    try {
      const response = await fetch(url, {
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

  async function archive(ids: string[], isArchived: boolean) {
    if (ids.length === 0) return;
    setError(null);
    const result = await send('/api/library/archive', 'POST', {
      renderIds: ids,
      isArchived,
    });
    if (!result.isOk) {
      setError(t('panel.actions.error'));
      return;
    }
    if (isArchived) {
      setGone((current) => new Set([...current, ...ids]));
    } else {
      setGone((current) => new Set([...current].filter((id) => !ids.includes(id))));
      setArchived((current) => current?.filter((render) => !ids.includes(render.id)) ?? null);
    }
    router.refresh();
  }

  async function rename(render: ShellRender, name: string) {
    const result = await send(`/api/library/render/${render.id}`, 'PATCH', { name });
    if (!result.isOk) return t('panel.actions.error');
    setNames((current) => ({ ...current, [render.id]: name.trim() }));
    setArchived(
      (current) =>
        current?.map((item) =>
          item.id === render.id ? { ...item, name: name.trim() || null } : item,
        ) ?? null,
    );
    setRenaming(null);
    router.refresh();
    return null;
  }

  async function remove(render: ShellRender) {
    const result = await send(`/api/library/render/${render.id}`, 'DELETE');
    if (!result.isOk) {
      return result.code === 'render_busy' ? t('panel.actions.busy') : t('panel.actions.error');
    }
    setGone((current) => new Set([...current, render.id]));
    setArchived((current) => current?.filter((item) => item.id !== render.id) ?? null);
    setDeleting(null);
    // The page being looked at is gone: go home instead of showing a not-found page.
    if (pathname === `/r/${render.id}`) router.push('/dashboard');
    else router.refresh();
    return null;
  }

  async function openArchived() {
    setIsArchivedOpen(true);
    setError(null);
    setIsLoadingArchived(true);
    const response = await fetch('/api/library/archive', { cache: 'no-store' }).catch(() => null);
    const data = response?.ok
      ? ((await response.json().catch(() => null)) as { renders?: ShellRender[] } | null)
      : null;
    setIsLoadingArchived(false);
    if (data?.renders) setArchived(data.renders);
    else setError(t('panel.actions.error'));
  }

  const actions: RenderActions = {
    onRename: setRenaming,
    onArchive: (render, isArchived) => void archive([render.id], isArchived),
    onDelete: setDeleting,
  };

  const dialogs = (
    <>
      {renaming ? (
        <RenameRenderDialog
          initialName={displayName(renaming)}
          onSubmit={(name) => rename(renaming, name)}
          onClose={() => setRenaming(null)}
        />
      ) : null}
      {deleting ? (
        <DeleteRenderDialog
          name={displayName(deleting) || t('untitled')}
          onConfirm={() => remove(deleting)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </>
  );

  if (isArchivedOpen) {
    return (
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background px-4 py-2">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('panel.actions.back')}
            onClick={() => setIsArchivedOpen(false)}
          >
            <ArrowLeft />
          </Button>
          <p className="text-sm font-medium text-muted-foreground">{t('panel.archived')}</p>
        </div>
        <div className="flex flex-col gap-1 px-4 py-4">
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          {isLoadingArchived && archived === null ? (
            <p className="text-sm text-muted-foreground">{t('panel.actions.loading')}</p>
          ) : archived?.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('panel.archivedEmpty')}</p>
          ) : (
            archived?.map((render) => (
              <RenderRow
                key={render.id}
                render={named(render)}
                now={now}
                isCurrent={pathname === `/r/${render.id}`}
                isArchived
                actions={actions}
              />
            ))
          )}
        </div>
        {dialogs}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b bg-background px-4 py-2">
        <p className="text-sm font-medium text-muted-foreground">{t('panel.title')}</p>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <Plus />
            {t('newModel')}
          </Link>
        </Button>
      </div>
      {error ? (
        <p role="alert" className="px-4 pt-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {visible.length === 0 && failed.length === 0 ? (
        <p className="px-4 py-4 text-sm text-muted-foreground">{t('panel.empty')}</p>
      ) : (
        <div className="flex flex-col gap-5 px-4 py-4">
          {groups
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <section key={group.key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs text-muted-foreground">{t(`panel.${group.key}`)}</h2>
                  {group.key !== 'inProgress' ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() =>
                        void archive(
                          group.items.map((render) => render.id),
                          true,
                        )
                      }
                    >
                      {t('panel.actions.archiveAll')}
                    </Button>
                  ) : null}
                </div>
                {group.items.map((render) => (
                  <RenderRow
                    key={render.id}
                    render={render}
                    now={now}
                    isCurrent={pathname === `/r/${render.id}`}
                    isArchived={false}
                    actions={actions}
                  />
                ))}
              </section>
            ))}
          {failed.length > 0 ? (
            <FailedRow count={failed.length} onArchive={() => void archive(failed, true)} />
          ) : null}
        </div>
      )}
      {archivedCount > 0 ? (
        <div className="mt-auto border-t px-4 py-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground"
            onClick={() => void openArchived()}
          >
            <Archive />
            {t('panel.archivedButton', { count: archivedCount })}
          </Button>
        </div>
      ) : null}
      {dialogs}
    </div>
  );
}
