import { useSyncExternalStore } from 'react';

// m:ss under an hour, h:mm:ss after. Negative spans (a clock behind the server's) read as 0:00.
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = String(total % 60).padStart(2, '0');
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${seconds}`
    : `${minutes}:${seconds}`;
}

// One shared one-second clock for every elapsed time on the page.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  timer ??= setInterval(() => {
    for (const notify of listeners) notify();
  }, 1000);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

// Whole seconds, so the snapshot only changes once a second.
const nowSeconds = () => Math.floor(Date.now() / 1000);

/** How long ago `since` was, ticking each second. Null on the server and without a start time. */
export function useElapsed(since: string | null | undefined): string | null {
  const now = useSyncExternalStore(subscribe, nowSeconds, () => null);
  if (!since || now === null) return null;
  const start = Date.parse(since);
  return Number.isNaN(start) ? null : formatElapsed(now * 1000 - start);
}
