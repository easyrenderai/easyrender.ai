'use client';

import type { LibraryFolderView, LibraryItemView, RenderView, ViewSetView } from '@easyrender/core';
import {
  AlertCircle,
  Box,
  Check,
  ChevronsLeftRight,
  FolderInput,
  Grid3x3,
  ImageOff,
  ImageUp,
  Loader2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useFormatter, useTranslations } from 'next-intl';
import {
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ShellPanel } from '@/components/app-shell/shell-context';
import {
  DeleteFolderDialog,
  FolderNameDialog,
  MoveDialog,
} from '@/components/library-folder-dialogs';
import { type FolderScope, LibraryPanel } from '@/components/library-panel';
import { LibraryPhotoSets } from '@/components/library-photo-sets';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useActivationError } from '@/lib/activation-errors';
import {
  attribution,
  attributionHeaders,
  captureBrowser,
  observeRender,
} from '@/lib/analytics/browser';
import { captureBuildBlocked } from '@/lib/analytics/funnel';
import type { LibraryFilter } from '@/lib/library-filter';
import { prepare } from '@/lib/prepare-image';
import { renderTitle } from '@/lib/render-title';
import { cn } from '@/lib/utils';
import { hasWebGL } from '@/lib/webgl';

const UPLOAD_CONCURRENCY = 2;
const BUILD_CONCURRENCY = 3;
const POLL_MS = 4000;

type QueuedUpload = {
  key: string;
  name: string;
  url: string;
  file: File;
  prompt?: string;
  error: string | null;
};
type View = 'photo' | '3d' | 'compare';
type Filter = LibraryFilter;

const FILTERS: { id: Filter; match: (item: RenderView) => boolean }[] = [
  { id: 'all', match: () => true },
  { id: 'needs', match: (item) => item.status === 'preview_ready' },
  {
    id: 'working',
    match: (item) => item.status === 'drafting' || item.status === 'rendering',
  },
  { id: 'done', match: (item) => item.status === 'ready' },
  { id: 'failed', match: (item) => item.status === 'failed' },
];

const VIEWS: View[] = ['photo', '3d', 'compare'];

const baseName = (file: File) => file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');

// Runs `task` over `items` with at most `limit` in flight. Stops starting new ones once
// `task` returns false (out of credits, daily limit reached).
async function pool<T>(items: T[], limit: number, task: (item: T) => Promise<boolean>) {
  let next = 0;
  let stopped = false;
  const worker = async () => {
    while (!stopped && next < items.length) {
      const item = items[next++];
      if (!(await task(item))) stopped = true;
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return items.slice(next);
}

export function CatalogLibrary({
  initialFilter = 'all',
  initial,
  initialFolders,
  initialBalance,
  photoSets = [],
  renderCredits,
  sheetCredits,
}: {
  initialFilter?: Filter;
  initial: LibraryItemView[];
  initialFolders: LibraryFolderView[];
  initialBalance: number;
  // Sets of product photos, listed after the renders.
  photoSets?: ViewSetView[];
  renderCredits: number;
  sheetCredits: number;
}) {
  const t = useTranslations('Library');
  const localizedError = useActivationError();
  const format = useFormatter();
  const router = useRouter();
  // Carry the Library query through the modal URL so every close path can restore it directly.
  const query = useSearchParams().toString();
  const [items, setItems] = useState(initial);
  const [folders, setFolders] = useState(initialFolders);
  const [scope, setScope] = useState<FolderScope>('all');
  const [nameDialog, setNameDialog] = useState<{
    mode: 'create' | 'rename';
    folder?: LibraryFolderView;
  } | null>(null);
  const [deleting, setDeleting] = useState<LibraryFolderView | null>(null);
  const [moving, setMoving] = useState<LibraryItemView | null>(null);
  const [balance, setBalance] = useState(initialBalance);
  const [uploads, setUploads] = useState<QueuedUpload[]>([]);
  const [view, setView] = useState<View>('compare');
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [building, setBuilding] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  // True while the last poll could not read the list, so a stale status is not taken for a live one.
  const [isStale, setIsStale] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const [viewerReady, setViewerReady] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // use-effect-audit: ignore reports the renders in view to analytics, an external system
  useEffect(() => {
    items.forEach(observeRender);
  }, [items]);

  // use-effect-audit: ignore registers the model-viewer web component, a widget outside React
  useEffect(() => {
    const controller = new AbortController();
    import('@google/model-viewer').then(() => {
      if (!controller.signal.aborted) setViewerReady(true);
    });
    return () => controller.abort();
  }, []);

  // One poll at a time. A poll that started before a local change (an upload or a build
  // response) is dropped, so it cannot roll the grid or the balance back.
  const polling = useRef<Promise<void> | null>(null);
  const localVersion = useRef(0);
  const refresh = useCallback(async (force = false) => {
    if (polling.current) {
      if (!force) return;
      await polling.current;
    }
    const startedAt = localVersion.current;
    const run = (async () => {
      try {
        const response = await fetch('/api/renders', { cache: 'no-store' });
        if (!response.ok) {
          setIsStale(true);
          return;
        }
        const data = (await response.json()) as {
          renders: LibraryItemView[];
          balance: number;
          folders: LibraryFolderView[];
        };
        if (localVersion.current !== startedAt) return;
        data.renders.forEach(observeRender);
        setItems(data.renders);
        setFolders(data.folders);
        setBalance(data.balance);
        setIsStale(false);
      } catch {
        // The next poll retries.
        setIsStale(true);
      }
    })();
    polling.current = run;
    await run;
    polling.current = null;
  }, []);

  const inFlight = items.some((item) => item.status === 'drafting' || item.status === 'rendering');
  // use-effect-audit: ignore polls the list while a render is in flight; the refresh keeps a local-version guard against stale responses
  useEffect(() => {
    if (!inFlight && !building) return;
    const timer = setInterval(() => {
      if (!document.hidden) void refresh();
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [inFlight, building, refresh]);

  const upsert = (next: RenderView) => {
    observeRender(next);
    localVersion.current += 1;
    // A response describes the render, not where it is filed: keep the folder it already has.
    setItems((current) => {
      const index = current.findIndex((item) => item.id === next.id);
      if (index === -1) return [{ ...next, folderId: null }, ...current];
      return current.map((item) =>
        item.id === next.id ? { ...next, folderId: item.folderId } : item,
      );
    });
  };

  const markFailed = (key: string, error: string) =>
    setUploads((current) => current.map((item) => (item.key === key ? { ...item, error } : item)));

  const dismiss = (key: string) =>
    setUploads((current) => {
      const upload = current.find((item) => item.key === key);
      if (upload) URL.revokeObjectURL(upload.url);
      return current.filter((item) => item.key !== key);
    });

  // Returns false when uploading should stop for now (daily preview limit reached).
  async function uploadOne(upload: QueuedUpload) {
    try {
      const body = new FormData();
      body.append('attribution', JSON.stringify(attribution()));
      const photo = await prepare(upload.file).catch(() => null);
      if (!photo) {
        markFailed(upload.key, t('errors.unreadable'));
        return true;
      }
      body.append('image', photo, 'source.jpg');
      body.append('name', upload.name);
      if (upload.prompt) body.append('prompt', upload.prompt);
      const response = await fetch('/api/renders', {
        method: 'POST',
        body,
        headers: attributionHeaders(),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        markFailed(upload.key, localizedError(data, t('errors.upload')));
        if (data.code === 'preview_limit') {
          setNotice(t('errors.dailyLimit'));
          return false;
        }
        return true;
      }
      upsert(data as RenderView);
      captureBrowser('render_preview_created', {
        source: 'library',
        has_prompt: Boolean(upload.prompt),
      });
      dismiss(upload.key);
    } catch {
      markFailed(upload.key, t('errors.upload'));
    }
    return true;
  }

  async function sendUploads(queued: QueuedUpload[]) {
    const skipped = await pool(queued, UPLOAD_CONCURRENCY, uploadOne);
    for (const upload of skipped) markFailed(upload.key, t('errors.dailyLimit'));
  }

  async function addFiles(list: FileList | File[] | null, prompt?: string) {
    const files = Array.from(list ?? []).filter((file) => file.type.startsWith('image/'));
    if (files.length === 0) return;
    setNotice(null);
    const queued: QueuedUpload[] = files.map((file) => ({
      key: crypto.randomUUID(),
      name: baseName(file),
      url: URL.createObjectURL(file),
      file,
      prompt,
      error: null,
    }));
    setUploads((current) => [...queued, ...current]);
    await sendUploads(queued);
  }

  // A failed item starts again from the photo it was made from, as a new render. The failed
  // card steps aside once the new one is on its way.
  const [retrying, setRetrying] = useState<string[]>([]);
  const [retried, setRetried] = useState<string[]>([]);
  async function retryItem(item: LibraryItemView) {
    setNotice(null);
    setRetrying((current) => [...current, item.id]);
    try {
      const response = await fetch(`/api/renders/${item.id}/source`);
      if (!response.ok) throw new Error('source');
      const blob = await response.blob();
      const name = renderTitle(item) || t('untitled');
      await addFiles([new File([blob], `${name}.jpg`, { type: blob.type || 'image/jpeg' })]);
      setRetried((current) => [...current, item.id]);
    } catch {
      setNotice(t('errors.retryItem'));
    } finally {
      setRetrying((current) => current.filter((id) => id !== item.id));
    }
  }

  async function retry(upload: QueuedUpload) {
    setNotice(null);
    const fresh = { ...upload, error: null };
    setUploads((current) => current.map((item) => (item.key === upload.key ? fresh : item)));
    await sendUploads([fresh]);
  }

  // The whole page takes drops, not just the empty box: the browser would otherwise open a
  // photo dropped anywhere else and leave the app. Kept in a ref so the window listeners
  // below always call the latest closure.
  const addFilesRef = useRef(addFiles);
  addFilesRef.current = addFiles;
  // use-effect-audit: ignore subscribes to window drag and drop events
  useEffect(() => {
    const hasFiles = (event: DragEvent) => event.dataTransfer?.types.includes('Files') ?? false;
    const enter = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth.current += 1;
      setDragging(true);
    };
    const over = (event: DragEvent) => {
      if (hasFiles(event)) event.preventDefault();
    };
    const leave = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    };
    const drop = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      void addFilesRef.current(event.dataTransfer?.files ?? null);
    };
    window.addEventListener('dragenter', enter);
    window.addEventListener('dragover', over);
    window.addEventListener('dragleave', leave);
    window.addEventListener('drop', drop);
    return () => {
      window.removeEventListener('dragenter', enter);
      window.removeEventListener('dragover', over);
      window.removeEventListener('dragleave', leave);
      window.removeEventListener('drop', drop);
    };
  }, []);

  const pending = items.filter((item) => item.status === 'preview_ready');
  // An angle sheet bought earlier already counts toward an item's price.
  const owed = (item: RenderView) => Math.max(0, renderCredits - item.credits);
  let affordable = 0;
  let spendable = balance;
  let totalOwed = 0;
  for (const item of pending) {
    if (owed(item) > spendable) break;
    spendable -= owed(item);
    totalOwed += owed(item);
    affordable += 1;
  }

  // What building everything that is waiting would cost, against the balance.
  const buildAllCredits = pending.reduce((sum, item) => sum + owed(item), 0);
  const shortBy = Math.max(0, buildAllCredits - balance);
  const previewing =
    items.filter((item) => item.status === 'drafting').length +
    uploads.filter((upload) => !upload.error).length;

  async function build(targets: RenderView[]) {
    if (targets.length === 0) return;
    setBuilding(true);
    setNotice(null);
    let stoppedFor: string | null = null;
    try {
      const left = await pool(targets, BUILD_CONCURRENCY, async (item) => {
        try {
          const response = await fetch(`/api/renders/${item.id}/render`, { method: 'POST' });
          const data = await response.json().catch(() => ({}));
          if (response.ok) {
            upsert(data as RenderView);
            captureBrowser('render_generation_started', {
              source: 'library',
              credits: owed(item),
            });
            setBalance((current) => Math.max(0, current - owed(item)));
            return true;
          }
          if (data.code === 'insufficient_credits') {
            stoppedFor = t('errors.outOfCredits');
            return false;
          }
          setNotice(localizedError(data, t('errors.someFailed')));
        } catch {
          setNotice(t('errors.connection'));
        }
        return true;
      });
      if (left.length > 0) setNotice(stoppedFor ?? t('stillWaiting', { count: left.length }));
      // Bump past the optimistic updates so the final read always lands.
      localVersion.current += 1;
      await refresh(true);
    } finally {
      setBuilding(false);
      // The header balance is a server read. Refresh it after a build, including on phones where
      // the renders drawer (and its poll) is not mounted.
      router.refresh();
    }
  }

  async function makeSheet(item: RenderView) {
    setNotice(null);
    try {
      const response = await fetch(`/api/renders/${item.id}/sheet`, { method: 'POST' });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        upsert(data as RenderView);
        captureBrowser('render_sheet_generation_started', {
          source: 'library',
          credits: sheetCredits,
        });
        setBalance((current) => Math.max(0, current - sheetCredits));
      } else {
        setNotice(
          data.code === 'insufficient_credits'
            ? t('errors.sheetOutOfCredits')
            : localizedError(data, t('errors.someFailed')),
        );
      }
      router.refresh();
    } catch {
      setNotice(t('errors.connection'));
    }
  }

  // A folder deleted elsewhere falls back to the whole library.
  const activeScope =
    scope === 'all' || scope === 'none' || folders.some((f) => f.id === scope) ? scope : 'all';
  const scoped = useMemo(
    () =>
      items.filter((item) =>
        activeScope === 'all'
          ? true
          : activeScope === 'none'
            ? item.folderId === null
            : item.folderId === activeScope,
      ),
    [items, activeScope],
  );
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.id, scoped.filter(f.match).length])),
    [scoped],
  ) as Record<Filter, number>;
  // Folder and status counts describe every card, including failed attempts with Retry.
  const listed = items;
  const folderCounts = useMemo(() => {
    const byFolder: Record<string, number> = {};
    for (const item of listed)
      if (item.folderId) byFolder[item.folderId] = (byFolder[item.folderId] ?? 0) + 1;
    return byFolder;
  }, [listed]);
  const noneCount = listed.filter((item) => item.folderId === null).length;
  const visible = scoped
    .filter(FILTERS.find((f) => f.id === filter)?.match ?? (() => true))
    .filter((item) => !retried.includes(item.id));
  const isShowingUploads = filter === 'all' && (activeScope === 'all' || activeScope === 'none');

  // Folder calls resolve with the message to show, or null when the change was saved.
  const folderError = (code: unknown) =>
    code === 'folder_exists'
      ? t('folders.errors.exists')
      : code === 'bad_folder_name'
        ? t('folders.errors.name')
        : code === 'folder_limit'
          ? t('folders.errors.limit')
          : t('folders.errors.generic');
  async function sendFolder(path: string, method: string, body?: unknown) {
    try {
      const response = await fetch(path, {
        method,
        headers: body === undefined ? undefined : { 'content-type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const data = response.status === 204 ? null : await response.json().catch(() => null);
      return { isOk: response.ok, data };
    } catch {
      return { isOk: false, data: null };
    }
  }
  const sortFolders = (list: LibraryFolderView[]) =>
    [...list].sort((a, b) => a.name.localeCompare(b.name));
  async function saveFolder(name: string) {
    const target = nameDialog?.folder;
    const result = target
      ? await sendFolder(`/api/folders/${target.id}`, 'PATCH', { name })
      : await sendFolder('/api/folders', 'POST', { name });
    if (!result.isOk) return folderError((result.data as { code?: string } | null)?.code);
    const saved = result.data as LibraryFolderView;
    localVersion.current += 1;
    setFolders((current) => sortFolders([...current.filter((f) => f.id !== saved.id), saved]));
    if (!target) setScope(saved.id);
    setNameDialog(null);
    return null;
  }
  async function removeFolder(folder: LibraryFolderView) {
    const result = await sendFolder(`/api/folders/${folder.id}`, 'DELETE');
    if (!result.isOk) return folderError((result.data as { code?: string } | null)?.code);
    localVersion.current += 1;
    setFolders((current) => current.filter((f) => f.id !== folder.id));
    setItems((current) =>
      current.map((item) => (item.folderId === folder.id ? { ...item, folderId: null } : item)),
    );
    if (scope === folder.id) setScope('all');
    setDeleting(null);
    return null;
  }
  async function moveItem(item: LibraryItemView, folderId: string | null) {
    const result = await sendFolder('/api/library/folder', 'POST', {
      renderIds: [item.id],
      folderId,
    });
    if (!result.isOk) return t('folders.errors.move');
    localVersion.current += 1;
    setItems((current) => current.map((i) => (i.id === item.id ? { ...i, folderId } : i)));
    setMoving(null);
    return null;
  }
  const total = items.length + uploads.length;

  // A status with nothing in it is not offered, unless it is the one being looked at.
  const filterOptions = FILTERS.filter(
    (f) => f.id === 'all' || f.id === filter || counts[f.id] > 0,
  ).map((f) => ({
    id: f.id,
    label: t(`filters.${f.id}`),
    count: counts[f.id],
  }));
  const viewOptions = VIEWS.map((id) => ({ id, label: t(`views.${id}`) }));

  // The build action. It says what it spends, and becomes a link to Credits when nothing is affordable.
  const generate =
    pending.length > 0 && affordable === 0 ? (
      <Button asChild>
        <Link href="/credits">
          <Sparkles className="size-4" />
          <span className="truncate">{t('buyToGenerate', { count: pending.length })}</span>
        </Link>
      </Button>
    ) : (
      <Button
        disabled={building || affordable === 0}
        onClick={() => build(pending.slice(0, affordable))}
      >
        {building ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        <span className="truncate">
          {affordable > 0
            ? t('generateAllCount', { count: affordable, credits: format.number(totalOwed) })
            : t('generateAll')}
        </span>
      </Button>
    );

  return (
    <div className="space-y-6">
      <ShellPanel isInline={false}>
        <LibraryPanel
          filters={filterOptions}
          filter={filter}
          onFilter={setFilter}
          views={viewOptions}
          view={view}
          onView={setView}
          folders={folders}
          folderCounts={folderCounts}
          allCount={listed.length}
          noneCount={noneCount}
          scope={activeScope}
          onScope={setScope}
          onCreate={() => setNameDialog({ mode: 'create' })}
          onRename={(folder) => setNameDialog({ mode: 'rename', folder })}
          onDelete={setDeleting}
        />
      </ShellPanel>
      {dragging && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm">
          <div className="flex size-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-foreground/40 text-center">
            <ImageUp className="size-10" />
            <p className="text-lg font-medium">{t('dropOverlay.title')}</p>
            <p className="text-sm text-muted-foreground">{t('dropOverlay.body')}</p>
          </div>
        </div>
      )}
      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(event) => {
          addFiles(event.target.files);
          event.target.value = '';
        }}
      />
      {/* Wide screens: the actions here, the filters in the side panel. */}
      <div className="hidden flex-wrap gap-2 md:flex">
        <Button variant="outline" onClick={() => input.current?.click()}>
          <Upload className="size-4" />
          {t('upload')}
        </Button>
        {total > 0 && generate}
      </div>
      {/* A phone: one row holds the actions and the filters, so the first tile is right below. */}
      <div className="flex items-center gap-2 md:hidden">
        <Button
          variant="outline"
          size="icon"
          className="shrink-0"
          aria-label={t('upload')}
          title={t('upload')}
          onClick={() => input.current?.click()}
        >
          <Upload />
        </Button>
        <div className="flex min-w-0 flex-1 *:min-w-0 *:flex-1">{total > 0 && generate}</div>
        {total > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="relative shrink-0"
                aria-label={t('panel.title')}
                title={t('panel.title')}
              >
                <SlidersHorizontal />
                {(filter !== 'all' || activeScope !== 'all' || view !== 'compare') && (
                  <span
                    aria-hidden
                    className="absolute top-1.5 right-1.5 size-2 rounded-full bg-foreground"
                  />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-52">
              <DropdownMenuLabel>{t('panel.status')}</DropdownMenuLabel>
              {filterOptions.map((option) => (
                <PickItem
                  key={option.id}
                  isActive={filter === option.id}
                  label={option.label}
                  count={option.count}
                  onSelect={() => setFilter(option.id)}
                />
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t('folders.title')}</DropdownMenuLabel>
              <PickItem
                isActive={activeScope === 'all'}
                label={t('folders.all')}
                count={listed.length}
                onSelect={() => setScope('all')}
              />
              <PickItem
                isActive={activeScope === 'none'}
                label={t('folders.unfiled')}
                count={noneCount}
                onSelect={() => setScope('none')}
              />
              {folders.map((folder) => (
                <PickItem
                  key={folder.id}
                  isActive={activeScope === folder.id}
                  label={folder.name}
                  count={folderCounts[folder.id] ?? 0}
                  onSelect={() => setScope(folder.id)}
                />
              ))}
              <DropdownMenuItem onSelect={() => setNameDialog({ mode: 'create' })}>
                <FolderInput />
                {t('folders.new')}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t('panel.view')}</DropdownMenuLabel>
              {viewOptions.map((option) => (
                <DropdownMenuItem key={option.id} onSelect={() => setView(option.id)}>
                  <Check className={cn('size-4', view !== option.id && 'invisible')} />
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {isStale && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm"
        >
          <AlertCircle className="size-4 shrink-0" />
          {t('errors.refresh')}
        </p>
      )}
      {notice && (
        <p className="flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm">
          <AlertCircle className="size-4 shrink-0" />
          {notice}
          {pending.length > affordable && (
            <Link href="/credits" className="inline-flex min-h-8 items-center underline">
              {t('buyCredits')}
            </Link>
          )}
        </p>
      )}

      {total === 0 ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => input.current?.click()}
          className="h-auto min-h-80 w-full flex-col gap-3 border-dashed bg-muted/40 whitespace-normal text-muted-foreground hover:bg-muted"
        >
          <ImageUp className="size-8" />
          <span className="font-medium text-foreground">{t('empty.title')}</span>
          <span className="max-w-sm text-center text-sm font-normal">{t('empty.body')}</span>
        </Button>
      ) : (
        <>
          {(previewing > 0 || pending.length > 0 || shortBy > 0) && (
            <p className="hidden flex-wrap items-center gap-x-2 gap-y-1 rounded-md border bg-muted/40 px-3 py-2 text-sm tabular-nums md:flex">
              <Sparkles className="size-4 shrink-0" />
              {previewing > 0 && <span>{t('estimate.previewing', { count: previewing })}</span>}
              {pending.length > 0 && (
                <span className="font-medium">
                  {t('estimate.all', {
                    count: pending.length,
                    credits: format.number(buildAllCredits),
                    balance: format.number(balance),
                  })}
                </span>
              )}
              {shortBy > 0 && (
                <Link href="/credits" className="inline-flex min-h-8 items-center underline">
                  {t('estimate.short', { credits: format.number(shortBy) })}
                </Link>
              )}
            </p>
          )}

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => input.current?.click()}
              className="hidden h-auto w-full flex-col gap-2 border-dashed bg-muted/40 whitespace-normal text-muted-foreground hover:bg-muted md:flex"
            >
              <ImageUp className="size-6" />
              <span className="font-medium text-foreground">{t('addMore.title')}</span>
              <span className="text-xs font-normal">{t('addMore.body')}</span>
            </Button>
            {isShowingUploads &&
              uploads.map((upload) => (
                <Tile
                  key={upload.key}
                  view={view}
                  photo={upload.url}
                  title={upload.name}
                  status={upload.error ? t('errors.upload') : t('uploading')}
                  alwaysPane={Boolean(upload.error)}
                  pane={
                    upload.error ? (
                      <Pane icon={<AlertCircle className="size-5" />} text={upload.error}>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => retry(upload)}>
                            <RotateCcw className="size-4" />
                            {t('retry')}
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => dismiss(upload.key)}>
                            <X className="size-4" />
                            {t('dismiss')}
                          </Button>
                        </div>
                      </Pane>
                    ) : (
                      <Pane
                        icon={<Loader2 className="size-5 animate-spin" />}
                        text={t('uploading')}
                      />
                    )
                  }
                />
              ))}
            {visible.map((item) => (
              <Tile
                key={item.id}
                view={view}
                href={`/library/${item.id}${query ? `?${query}` : ''}`}
                photo={`/api/renders/${item.id}/source`}
                title={renderTitle(item) || t('untitled')}
                status={item.status === 'failed' ? t('failedNote') : t(`status.${item.status}`)}
                isFailed={item.status === 'failed'}
                isRetrying={retrying.includes(item.id)}
                onRetry={() => retryItem(item)}
                onMove={() => setMoving(item)}
                pane={<ModelPane item={item} viewerReady={viewerReady} />}
                actions={
                  item.status === 'preview_ready' && !item.hasModel ? (
                    <ModelActions
                      item={item}
                      canBuild={!building && balance >= owed(item)}
                      canSheet={balance >= sheetCredits}
                      renderCredits={owed(item)}
                      sheetCredits={sheetCredits}
                      onBuild={() => build([item])}
                      onSheet={() => makeSheet(item)}
                      onBuyCredits={
                        balance < owed(item)
                          ? () => captureBuildBlocked(item.id, owed(item), balance)
                          : undefined
                      }
                    />
                  ) : null
                }
              />
            ))}
            {isShowingUploads && <LibraryPhotoSets sets={photoSets} />}
          </div>
          {visible.length === 0 &&
            !(isShowingUploads && (uploads.length > 0 || photoSets.length > 0)) && (
              <p className="py-12 text-center text-sm text-muted-foreground">{t('emptyView')}</p>
            )}
        </>
      )}
      {nameDialog && (
        <FolderNameDialog
          key={nameDialog.folder?.id ?? 'new'}
          mode={nameDialog.mode}
          initialName={nameDialog.folder?.name ?? ''}
          onSubmit={saveFolder}
          onClose={() => setNameDialog(null)}
        />
      )}
      {deleting && (
        <DeleteFolderDialog
          folder={deleting}
          count={folderCounts[deleting.id] ?? 0}
          onConfirm={() => removeFolder(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
      {moving && (
        <MoveDialog
          itemName={renderTitle(moving) || t('untitled')}
          folders={folders}
          currentId={moving.folderId}
          onPick={(folderId) => moveItem(moving, folderId)}
          onClose={() => setMoving(null)}
        />
      )}
    </div>
  );
}

// One row of the phone's filter menu: a check for the current choice and its count.
function PickItem({
  label,
  count,
  isActive,
  onSelect,
}: {
  label: string;
  count: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <DropdownMenuItem
      aria-current={isActive || undefined}
      onSelect={onSelect}
      className="justify-between pointer-coarse:py-2.5"
    >
      <span className="flex min-w-0 items-center gap-2">
        <Check className={cn('size-4', !isActive && 'invisible')} />
        <span className="truncate">{label}</span>
      </span>
      <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
    </DropdownMenuItem>
  );
}

// A catalog card. The photo sits in a square frame, so the cards of a row are one height;
// the 3D pane sits beside it, or on top of it in 3D view. A failed item shows its photo and a
// Retry button only: no pane, no slider.
function Tile({
  view,
  photo,
  title,
  status,
  pane,
  actions,
  href,
  onMove,
  onRetry,
  isFailed = false,
  isRetrying = false,
  alwaysPane = false,
}: {
  view: View;
  photo: string;
  title: string;
  status: string;
  pane: ReactNode;
  actions?: ReactNode;
  href?: string;
  // Opens the folder picker for this item.
  onMove?: () => void;
  // Starts the item again from its stored photo.
  onRetry?: () => void;
  isFailed?: boolean;
  isRetrying?: boolean;
  alwaysPane?: boolean;
}) {
  const t = useTranslations('Library');
  // How much of the photo shows, in percent. The 3D pane covers the rest, from the right.
  const [split, setSplit] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const splitAt = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return split;
    return Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
  };
  // A drag that starts on the handle or on the photo half moves the divider. A drag that starts on
  // the 3D half is left to the viewer, which turns the model.
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    const next = splitAt(event.clientX);
    if (next > split + 5) return;
    isDragging.current = true;
    box.current?.setPointerCapture(event.pointerId);
    setSplit(next);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    if (box.current?.hasPointerCapture(event.pointerId)) {
      box.current.releasePointerCapture(event.pointerId);
    }
  };
  // Every card shows its photo in the same square frame, so the grid has no gaps and a photo that
  // cannot be read still leaves the pane and the handle somewhere to sit.
  const [isPhotoMissing, setIsPhotoMissing] = useState(false);
  const image = isPhotoMissing ? (
    <div role="img" aria-label={title} className="absolute inset-0">
      <ImageOff className="absolute top-3 left-3 size-5 text-muted-foreground" />
    </div>
  ) : (
    // biome-ignore lint/performance/noImgElement: authenticated API image, not optimizable
    <img
      src={photo}
      alt={title}
      loading="lazy"
      // The photo can fail before this page is interactive, so read the result when it mounts too.
      ref={(node) => {
        if (node?.complete && node.naturalWidth === 0) setIsPhotoMissing(true);
      }}
      onError={() => setIsPhotoMissing(true)}
      className="absolute inset-0 block size-full object-contain"
    />
  );
  const isCompare = view === 'compare' && !alwaysPane && !isFailed;
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border bg-card shadow-xs">
      {alwaysPane ? (
        <div className="grid aspect-square grid-cols-2 gap-px bg-border">
          <div className="relative bg-muted/40">{image}</div>
          <div className="relative bg-muted/40">{pane}</div>
        </div>
      ) : (
        <div
          ref={box}
          className={cn(
            'relative aspect-square bg-muted/40',
            isCompare && 'touch-pan-y cursor-ew-resize select-none',
          )}
          onPointerDown={isCompare ? startDrag : undefined}
          onPointerMove={
            isCompare
              ? (event) => isDragging.current && setSplit(splitAt(event.clientX))
              : undefined
          }
          onPointerUp={isCompare ? endDrag : undefined}
          onPointerCancel={isCompare ? endDrag : undefined}
        >
          {image}
          {/* Translucent so items without a model still show which product they are. */}
          {view === '3d' && !isFailed && (
            <div className="absolute inset-0 bg-muted/85 backdrop-blur-sm">{pane}</div>
          )}
          {isCompare && (
            <>
              <div
                className="absolute inset-0 bg-muted"
                style={{ clipPath: `inset(0 0 0 ${split}%)` }}
              >
                {pane}
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-px bg-foreground/60"
                style={{ left: `${split}%` }}
              />
              <div
                role="slider"
                tabIndex={0}
                aria-label={t('compareLabel')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(split)}
                aria-valuetext={`${t('views.photo')} ${Math.round(split)}%`}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft') setSplit((now) => Math.max(4, now - 5));
                  if (event.key === 'ArrowRight') setSplit((now) => Math.min(96, now + 5));
                }}
                className="absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border bg-background text-foreground shadow-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 pointer-coarse:size-11"
                style={{ left: `${split}%` }}
              >
                <ChevronsLeftRight className="size-4" />
              </div>
            </>
          )}
          {actions && (
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 bg-background/80 p-2">
              {actions}
            </div>
          )}
        </div>
      )}
      <figcaption className="mt-auto space-y-1.5 px-3 py-2 text-sm">
        <div className="flex items-center justify-between gap-2">
          {href ? (
            <Link href={href} className="truncate py-1.5 font-medium capitalize hover:underline">
              {title}
            </Link>
          ) : (
            <span className="truncate font-medium capitalize">{title}</span>
          )}
          <span className="flex shrink-0 items-center gap-1">
            {!isFailed && <span className="text-xs text-muted-foreground">{status}</span>}
            {onMove && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={onMove}
                aria-label={t('folders.moveAria', { name: title })}
                title={t('folders.move')}
                className="-my-1 -mr-2"
              >
                <FolderInput />
              </Button>
            )}
          </span>
        </div>
        {isFailed && (
          <>
            <p className="flex items-center gap-1.5 text-xs text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {status}
            </p>
            {onRetry && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="w-full"
                disabled={isRetrying}
                onClick={onRetry}
              >
                {isRetrying ? <Loader2 className="animate-spin" /> : <RotateCcw />}
                {isRetrying ? t('retrying') : t('retryItem')}
              </Button>
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}

function Pane({ icon, text, children }: { icon: ReactNode; text: string; children?: ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-xs text-muted-foreground">
      {icon}
      <span>{text}</span>
      {children}
    </div>
  );
}

function ModelPane({ item, viewerReady }: { item: RenderView; viewerReady: boolean }) {
  const t = useTranslations('Library');
  const tRender = useTranslations('Render');
  if (item.hasModel) {
    // <model-viewer> draws nothing without WebGL and reports no error, so the pane has to say it.
    if (viewerReady && !hasWebGL()) {
      return <Pane icon={<AlertCircle className="size-5" />} text={tRender('modelNoWebgl')} />;
    }
    return viewerReady ? (
      <div className="absolute inset-0 bg-muted">
        <model-viewer
          src={`/api/renders/${item.id}/model?view=1`}
          alt={t('modelAlt', { name: item.name ?? t('untitled') })}
          loading="lazy"
          camera-controls
          auto-rotate
          shadow-intensity="1"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    ) : (
      <Pane icon={<Loader2 className="size-5 animate-spin" />} text={t('pane.loading')} />
    );
  }
  switch (item.status) {
    case 'drafting':
      return <Pane icon={<Loader2 className="size-5 animate-spin" />} text={t('pane.drafting')} />;
    case 'rendering':
      return <Pane icon={<Loader2 className="size-5 animate-spin" />} text={t('pane.rendering')} />;
    case 'failed':
      return <Pane icon={<AlertCircle className="size-5" />} text={t('pane.failed')} />;
    default: {
      // Only media is clipped by the compare slider; actions live outside that layer.
      if (item.hasSheet) {
        return (
          <>
            {/* biome-ignore lint/performance/noImgElement: authenticated API image, not optimizable */}
            <img
              src={`/api/renders/${item.id}/preview?w=512&v=${item.modelVersion}`}
              alt={t('sheetAlt', { name: item.name ?? t('untitled') })}
              loading="lazy"
              className="absolute inset-0 size-full bg-white object-cover"
            />
          </>
        );
      }
      return <Pane icon={<Box className="size-5" />} text={t('status.preview_ready')} />;
    }
  }
}

function ModelActions({
  item,
  canBuild,
  canSheet,
  renderCredits,
  sheetCredits,
  onBuild,
  onSheet,
  onBuyCredits,
}: {
  item: RenderView;
  canBuild: boolean;
  canSheet: boolean;
  renderCredits: number;
  sheetCredits: number;
  onBuild: () => void;
  onSheet: () => void;
  onBuyCredits?: () => void;
}) {
  const t = useTranslations('Library');
  const buy = !canBuild && !(canSheet && !item.hasSheet);
  const build = buy ? (
    <Button size="sm" asChild>
      <Link href="/credits" onClick={onBuyCredits}>
        {t('buyCredits')}
      </Link>
    </Button>
  ) : (
    <Button size="sm" variant="outline" disabled={!canBuild} onClick={onBuild}>
      {t('generateOne', { credits: renderCredits })}
    </Button>
  );
  return (
    <>
      {!item.hasSheet && canSheet && (
        <Button size="sm" variant="secondary" onClick={onSheet}>
          <Grid3x3 className="size-4" />
          {t('generateSheet', { credits: sheetCredits })}
        </Button>
      )}
      {build}
    </>
  );
}
