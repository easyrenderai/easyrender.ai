'use client';

import type { ViewSetView } from '@easyrender/core';
import { useQuery } from '@tanstack/react-query';
import { ImageOff, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const RUNNING = new Set<ViewSetView['status']>(['drafting', 'processing']);

// A finished or running set of product photos, as a tile among the Library's renders. The nine views
// open on their own page. While a set is drawing, the tile asks the server for it every few
// seconds, which is also what moves it forward.
export function LibraryPhotoSets({ sets }: { sets: ViewSetView[] }) {
  return sets.map((set) => <PhotoSetTile key={set.id} initial={set} />);
}

function PhotoSetTile({ initial }: { initial: ViewSetView }) {
  const t = useTranslations('ProductViews');
  const { data: set = initial } = useQuery({
    // The same key as the set's own page, so a visit there and back shows the latest.
    queryKey: ['view-set', initial.id],
    initialData: initial,
    staleTime: Number.POSITIVE_INFINITY,
    queryFn: async ({ signal }) => {
      const response = await fetch(`/api/product-views/${initial.id}`, {
        cache: 'no-store',
        signal,
      });
      if (!response.ok) throw new Error(String(response.status));
      return (await response.json()) as ViewSetView;
    },
    refetchInterval: (current) =>
      current.state.data && RUNNING.has(current.state.data.status) ? 4000 : false,
  });
  const cover = set.views.find((view) => view.view === 'front');
  return (
    <Link
      href={`/views/${set.id}`}
      className="block self-start overflow-hidden rounded-lg border bg-card transition-colors hover:bg-muted/40"
    >
      {/* The paper canvas is for the picture; a set with no picture yet sits on the card. */}
      <div
        className={cn(
          'flex aspect-square items-center justify-center',
          cover?.hasImage ? 'bg-white' : 'bg-muted/40',
        )}
      >
        {cover?.hasImage ? (
          // biome-ignore lint/performance/noImgElement: finished view served by our own API
          <img
            src={`/api/product-views/${set.id}/views/front?v=${cover.version}`}
            alt={set.name ?? t('untitled')}
            className="size-full object-contain"
          />
        ) : set.status === 'failed' ? (
          <ImageOff className="size-5 text-muted-foreground" />
        ) : (
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        )}
      </div>
      <div className="space-y-0.5 p-2">
        <p className="truncate text-sm font-medium">{set.name || t('untitled')}</p>
        <p className="text-xs text-muted-foreground">
          {set.status === 'ready'
            ? t('viewsReady', { count: set.viewCount })
            : set.status === 'failed'
              ? t('failedShort')
              : t('progress', { ready: set.readyCount, total: set.viewCount })}
        </p>
      </div>
    </Link>
  );
}
