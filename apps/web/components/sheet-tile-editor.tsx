'use client';

import type { RenderView as View } from '@easyrender/core';
import { Loader2, MapPin, RefreshCw, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useFormatter, useTranslations } from 'next-intl';
import { type PointerEvent, useState } from 'react';
import { AngleSheet } from '@/components/angle-sheet';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useActivationError } from '@/lib/activation-errors';
import { captureBrowser } from '@/lib/analytics/browser';
import { cn } from '@/lib/utils';

// Mirrors MAX_NOTE_LENGTH and MAX_TILE_COMMENTS in the harness, which a client component cannot
// import (it pulls in sharp).
const NOTE_MAX_LENGTH = 500;
const MAX_COMMENTS_PER_TILE = 5;
// A drag shorter than this (in pixels) is a click, and a box thinner than this share of the sheet
// is a click too.
const DRAG_PIXELS = 8;
const MIN_BOX = 0.02;

// The sheet's cells in reading order, as keys of Render.tiles.views.
const TILE_KEYS = [
  'front',
  'frontRight',
  'right',
  'backRight',
  'back',
  'backLeft',
  'left',
  'frontLeft',
  'top',
] as const;

// A comment pinned on a tile. Positions are shares of the tile (what the API takes); a point has
// no width or height.
type Pin = {
  id: number;
  tile: number;
  x: number;
  y: number;
  width?: number;
  height?: number;
  note: string;
};

type Box = { x0: number; y0: number; x1: number; y1: number };

const tileOf = (x: number, y: number) =>
  Math.min(2, Math.floor(y * 3)) * 3 + Math.min(2, Math.floor(x * 3));

// Where a pin sits on the whole sheet, as shares of the sheet.
function onSheet(pin: Pick<Pin, 'tile' | 'x' | 'y' | 'width' | 'height'>) {
  const col = pin.tile % 3;
  const row = Math.floor(pin.tile / 3);
  return {
    x: (col + pin.x) / 3,
    y: (row + pin.y) / 3,
    width: pin.width === undefined ? undefined : pin.width / 3,
    height: pin.height === undefined ? undefined : pin.height / 3,
  };
}

const pct = (value: number) => `${(value * 100).toFixed(2)}%`;

// Turns a click or a dragged box on the sheet into a pin on the tile it belongs to. A box that
// spans several tiles belongs to the one under its centre and is cut to fit it.
function toPin(id: number, box: Box, isBox: boolean): Pin {
  if (!isBox) {
    const tile = tileOf(box.x0, box.y0);
    return {
      id,
      tile,
      x: box.x0 * 3 - (tile % 3),
      y: box.y0 * 3 - Math.floor(tile / 3),
      note: '',
    };
  }
  const tile = tileOf((box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2);
  const col = tile % 3;
  const row = Math.floor(tile / 3);
  const left = Math.max(box.x0, col / 3);
  const top = Math.max(box.y0, row / 3);
  const right = Math.min(box.x1, (col + 1) / 3);
  const bottom = Math.min(box.y1, (row + 1) / 3);
  return {
    id,
    tile,
    x: left * 3 - col,
    y: top * 3 - row,
    width: (right - left) * 3,
    height: (bottom - top) * 3,
    note: '',
  };
}

export function SheetTileEditor({
  render,
  balance,
  src,
  buyHref,
  onChange,
}: {
  render: View;
  balance: number;
  src: string;
  buyHref: string;
  onChange: (render: View) => void;
}) {
  const t = useTranslations('Render.tiles');
  const format = useFormatter();
  const localizedError = useActivationError();
  const [isOpen, setIsOpen] = useState(false);
  const [pins, setPins] = useState<Pin[]>([]);
  // Tiles to draw again with no comment.
  const [plain, setPlain] = useState<number[]>([]);
  const [composer, setComposer] = useState<Pin | null>(null);
  const [draft, setDraft] = useState<{ start: Box; box: Box } | null>(null);
  const [nextId, setNextId] = useState(1);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dismissedFailed, setDismissedFailed] = useState('');

  const drawing = render.sheetTilesDrawing;
  const failedKey = render.sheetTilesFailed.join(',');
  const hasFailed = render.sheetTilesFailed.length > 0 && dismissedFailed !== failedKey;
  const chosen = [...new Set([...pins.map((pin) => pin.tile), ...plain])].sort((a, b) => a - b);
  const credits = chosen.length * render.tileRedrawCredits;
  const isShort = credits > balance;
  const viewName = (tile: number) => t(`views.${TILE_KEYS[tile] ?? 'front'}`);

  function pointOf(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    };
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || composer) return;
    if ((event.target as HTMLElement).closest('[data-keep]')) return;
    const { x, y } = pointOf(event);
    const start = { x0: x, y0: y, x1: x, y1: y };
    setDraft({ start, box: start });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!draft || event.pointerType === 'touch') return;
    const { x, y } = pointOf(event);
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (x - draft.start.x0) * rect.width;
    const dy = (y - draft.start.y0) * rect.height;
    if (Math.hypot(dx, dy) < DRAG_PIXELS && draft.box.x1 === draft.start.x1) return;
    setDraft({
      start: draft.start,
      box: {
        x0: Math.min(draft.start.x0, x),
        y0: Math.min(draft.start.y0, y),
        x1: Math.max(draft.start.x0, x),
        y1: Math.max(draft.start.y0, y),
      },
    });
  }

  function onPointerUp() {
    if (!draft) return;
    const { box, start } = draft;
    setDraft(null);
    const isBox = box.x1 - box.x0 > MIN_BOX && box.y1 - box.y0 > MIN_BOX;
    const pin = toPin(nextId, isBox ? box : start, isBox);
    if (pins.filter((item) => item.tile === pin.tile).length >= MAX_COMMENTS_PER_TILE) {
      setError(t('tooMany', { max: MAX_COMMENTS_PER_TILE }));
      return;
    }
    setError(null);
    setNextId(nextId + 1);
    setComposer(pin);
  }

  // The keyboard way to pin a comment: a point in the middle of the tile.
  function openAtCentre(tile: number) {
    if (pins.filter((item) => item.tile === tile).length >= MAX_COMMENTS_PER_TILE) {
      setError(t('tooMany', { max: MAX_COMMENTS_PER_TILE }));
      return;
    }
    setError(null);
    setNextId(nextId + 1);
    setComposer({ id: nextId, tile, x: 0.5, y: 0.5, note: '' });
  }

  function saveComposer() {
    if (!composer) return;
    const note = composer.note.trim();
    if (!note) return;
    const pin = { ...composer, note };
    setPins((current) =>
      current.some((item) => item.id === pin.id)
        ? current.map((item) => (item.id === pin.id ? pin : item))
        : [...current, pin],
    );
    setPlain((current) => current.filter((tile) => tile !== pin.tile));
    setComposer(null);
  }

  function togglePlain(tile: number) {
    setPlain((current) =>
      current.includes(tile) ? current.filter((item) => item !== tile) : [...current, tile],
    );
  }

  function removePin(id: number) {
    setPins((current) => current.filter((pin) => pin.id !== id));
    setComposer(null);
  }

  async function send() {
    if (!chosen.length || isSending || isShort) return;
    setIsSending(true);
    setError(null);
    const response = await fetch(`/api/renders/${render.id}/sheet/tiles`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        tiles: chosen.map((tile) => ({
          tile,
          comments: pins
            .filter((pin) => pin.tile === tile)
            .map(({ note, x, y, width, height }) => ({
              note,
              x,
              y,
              ...(width === undefined ? {} : { width, height }),
            })),
        })),
      }),
    }).catch(() => null);
    const data = (await response?.json().catch(() => null)) ?? {};
    if (response?.ok) {
      captureBrowser('render_sheet_tiles_redraw_started', {
        source: 'render_detail',
        tiles: chosen.length,
        comments: pins.length,
        credits,
      });
      setPins([]);
      setPlain([]);
      setComposer(null);
      setDismissedFailed('');
      onChange(data);
    } else {
      setError(
        localizedError(data, t(data.code === 'upstream' ? 'errors.startRefunded' : 'errors.start')),
      );
      if (data.code === 'tile_busy') setError(t('errors.busy'));
    }
    setIsSending(false);
  }

  const frame = draft && draft.box.x1 - draft.box.x0 > 0 ? draft.box : null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          {drawing.length > 0 ? (
            <Loader2 className="animate-spin motion-reduce:animate-none" />
          ) : (
            <MapPin />
          )}
          {drawing.length > 0 ? t('drawingCount', { count: drawing.length }) : t('open')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-5xl overflow-y-auto sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>{t('hint')}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="relative mx-auto w-full max-w-[40rem]">
            <AngleSheet src={src} isEager />
            {/* The pins sit on a layer over the sheet; the sheet itself stays an ordinary image. */}
            <div
              className="absolute inset-0 cursor-crosshair touch-manipulation select-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDraft(null)}
            >
              <div className="grid size-full grid-cols-3 grid-rows-3">
                {TILE_KEYS.map((key, tile) => {
                  const isBusy = drawing.includes(tile);
                  const isPlain = plain.includes(tile);
                  const isFailed = hasFailed && render.sheetTilesFailed.includes(tile);
                  return (
                    <div
                      key={key}
                      className={cn(
                        'group relative border-2 border-transparent transition-colors duration-200 hover:border-background focus-within:border-background',
                        (isPlain || composer?.tile === tile) && 'border-background',
                      )}
                    >
                      <span className="pointer-events-none absolute top-1.5 left-1.5 rounded-md bg-background px-1.5 py-1 text-xs leading-none text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        {viewName(tile)}
                      </span>
                      {isBusy ? (
                        <span
                          role="status"
                          className="absolute inset-0 grid place-items-center bg-background/20 backdrop-blur-[2px]"
                        >
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-background px-2 py-1 text-xs text-foreground">
                            <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" />
                            {t('drawing')}
                          </span>
                        </span>
                      ) : (
                        <Button
                          data-keep
                          type="button"
                          size="icon"
                          variant="secondary"
                          className={cn(
                            'absolute top-1.5 right-1.5 size-8 bg-background text-foreground opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100 hover:bg-background/80',
                            isPlain && 'opacity-100',
                          )}
                          aria-pressed={isPlain}
                          aria-label={t('redrawTile', { view: viewName(tile) })}
                          title={t('redrawTile', { view: viewName(tile) })}
                          onClick={() => togglePlain(tile)}
                        >
                          <RefreshCw />
                        </Button>
                      )}
                      {!isBusy && (
                        <Button
                          data-keep
                          type="button"
                          size="sm"
                          variant="secondary"
                          className="sr-only bg-background text-foreground focus-visible:not-sr-only focus-visible:absolute focus-visible:bottom-1.5 focus-visible:left-1.5"
                          onClick={() => openAtCentre(tile)}
                        >
                          <MapPin />
                          {t('pinTile', { view: viewName(tile) })}
                        </Button>
                      )}
                      {isFailed && (
                        <span className="pointer-events-none absolute right-1.5 bottom-1.5 left-1.5 rounded-md bg-background px-1.5 py-1 text-xs leading-tight text-destructive">
                          {t('failedTile')}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              {pins.map((pin, index) => (
                <PinMark
                  key={pin.id}
                  pin={pin}
                  label={t('commentLabel', { number: index + 1 })}
                  number={index + 1}
                  onOpen={() => setComposer(pin)}
                />
              ))}
              {composer && !pins.some((pin) => pin.id === composer.id) && (
                <PinMark pin={composer} number={pins.length + 1} label="" />
              )}
              {frame && (
                <div
                  className="pointer-events-none absolute rounded-sm border-2 border-background bg-background/10"
                  style={{
                    left: pct(frame.x0),
                    top: pct(frame.y0),
                    width: pct(frame.x1 - frame.x0),
                    height: pct(frame.y1 - frame.y0),
                  }}
                />
              )}
              {composer && (
                <Composer
                  pin={composer}
                  number={
                    pins.some((pin) => pin.id === composer.id)
                      ? pins.findIndex((pin) => pin.id === composer.id) + 1
                      : pins.length + 1
                  }
                  view={viewName(composer.tile)}
                  isNew={!pins.some((pin) => pin.id === composer.id)}
                  onNote={(note) => setComposer({ ...composer, note })}
                  onSave={saveComposer}
                  onCancel={() => setComposer(null)}
                  onDelete={() => removePin(composer.id)}
                />
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium">{t('comments')}</h3>
              {chosen.length === 0 ? (
                <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                  {t('empty')}
                </p>
              ) : (
                chosen.map((tile) => (
                  <section key={tile} className="flex flex-col gap-1.5">
                    <h4 className="text-xs text-muted-foreground">{viewName(tile)}</h4>
                    {plain.includes(tile) && (
                      <div className="flex items-center justify-between gap-2 rounded-lg bg-muted p-2 text-sm">
                        <span>{t('drawAgain')}</span>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          className="size-8"
                          aria-label={t('remove')}
                          onClick={() => togglePlain(tile)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    )}
                    {pins.map(
                      (pin, index) =>
                        pin.tile === tile && (
                          <div
                            key={pin.id}
                            className="flex items-start gap-2 rounded-lg bg-muted p-2 text-sm"
                          >
                            <Badge variant="outline" className="mt-0.5 shrink-0 tabular-nums">
                              {index + 1}
                            </Badge>
                            <Button
                              type="button"
                              variant="ghost"
                              className="h-auto min-w-0 flex-1 justify-start px-1 py-0 text-left font-normal break-words whitespace-normal hover:bg-transparent"
                              onClick={() => setComposer(pin)}
                            >
                              {pin.note}
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="size-8 shrink-0"
                              aria-label={t('remove')}
                              onClick={() => removePin(pin.id)}
                            >
                              <Trash2 />
                            </Button>
                          </div>
                        ),
                    )}
                  </section>
                ))
              )}
            </div>

            {hasFailed && (
              <Alert variant="destructive">
                <AlertDescription className="flex items-start justify-between gap-2">
                  <span>{t('errors.failed')}</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setDismissedFailed(failedKey)}
                  >
                    {t('dismiss')}
                  </Button>
                </AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {isShort && chosen.length > 0 ? (
              <Button asChild variant="outline">
                <Link href={buyHref}>{t('buy')}</Link>
              </Button>
            ) : (
              <Button disabled={!chosen.length || isSending || Boolean(composer)} onClick={send}>
                {isSending ? (
                  <Loader2 className="animate-spin motion-reduce:animate-none" />
                ) : (
                  <RefreshCw />
                )}
                {t('submit', { count: chosen.length, credits: format.number(credits) })}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// The numbered marker of a pin, with the ring or box it points at. A point is a ring around the
// spot; a box is the area. The marker opens the comment for editing.
function PinMark({
  pin,
  number,
  label,
  onOpen,
}: {
  pin: Pin;
  number: number;
  label: string;
  onOpen?: () => void;
}) {
  const at = onSheet(pin);
  const isBox = at.width !== undefined && at.height !== undefined;
  return (
    <>
      {isBox ? (
        <div
          className="pointer-events-none absolute rounded-sm border-2 border-dashed border-background bg-background/10"
          style={{
            left: pct(at.x),
            top: pct(at.y),
            width: pct(at.width as number),
            height: pct(at.height as number),
          }}
        />
      ) : (
        <div
          className="pointer-events-none absolute aspect-square w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-background bg-background/10"
          style={{ left: pct(at.x), top: pct(at.y) }}
        />
      )}
      <Button
        data-keep
        type="button"
        size="icon"
        className="absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground bg-background text-xs text-foreground tabular-nums hover:bg-background/80"
        style={{ left: pct(at.x), top: pct(at.y) }}
        aria-label={label || undefined}
        tabIndex={onOpen ? 0 : -1}
        onClick={onOpen}
      >
        {number}
      </Button>
    </>
  );
}

// The comment box next to a pin. It opens on the side of the pin with room and stays inside the
// sheet, using only CSS so it needs no measuring.
function Composer({
  pin,
  number,
  view,
  isNew,
  onNote,
  onSave,
  onCancel,
  onDelete,
}: {
  pin: Pin;
  number: number;
  view: string;
  isNew: boolean;
  onNote: (note: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const t = useTranslations('Render.tiles');
  const at = onSheet(pin);
  const centre = at.x + (at.width ?? 0) / 2;
  const isLow = at.y + (at.height ?? 0) > 0.55;
  return (
    <div
      data-keep
      role="dialog"
      aria-label={t('commentLabel', { number })}
      className="absolute z-10 flex w-72 max-w-[calc(100%-1rem)] cursor-auto flex-col gap-2 rounded-xl border bg-card p-3 text-card-foreground shadow-lg"
      style={{
        left: `clamp(0.5rem, calc(${pct(centre)} - min(9rem, 50% - 0.5rem)), calc(100% - min(18rem, 100% - 1rem) - 0.5rem))`,
        ...(isLow
          ? { bottom: `calc(${pct(1 - at.y)} + 1rem)` }
          : { top: `calc(${pct(at.y + (at.height ?? 0))} + 1rem)` }),
      }}
    >
      <p className="text-xs text-muted-foreground">
        {view} · {pin.width === undefined ? t('point') : t('area')} {number}
      </p>
      <Textarea
        autoFocus
        rows={3}
        maxLength={NOTE_MAX_LENGTH}
        value={pin.note}
        placeholder={t('placeholder')}
        aria-label={t('placeholder')}
        onChange={(event) => onNote(event.target.value)}
        onKeyDown={(event) => {
          if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') onSave();
          if (event.key === 'Escape') {
            event.stopPropagation();
            onCancel();
          }
        }}
      />
      <div className="flex items-center justify-between gap-2">
        {isNew ? (
          <span />
        ) : (
          <Button type="button" size="sm" variant="ghost" onClick={onDelete}>
            <Trash2 />
            {t('delete')}
          </Button>
        )}
        <div className="flex gap-2">
          <Button type="button" size="sm" variant="outline" onClick={onCancel}>
            {t('cancel')}
          </Button>
          <Button type="button" size="sm" disabled={!pin.note.trim()} onClick={onSave}>
            {isNew ? t('add') : t('save')}
          </Button>
        </div>
      </div>
    </div>
  );
}
