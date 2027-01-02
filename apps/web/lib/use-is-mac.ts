import { useSyncExternalStore } from 'react';
import { arPlatform } from '@/lib/ar-device';

/** A Mac with a mouse. An iPad also calls itself a Mac, and no browser tells which chip it has. */
export const isMacComputer = (nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'>): boolean =>
  /Macintosh/.test(nav.userAgent) && arPlatform(nav) === 'other';

/** Null until the browser is known: the server cannot tell. */
export function useIsMac(): boolean | null {
  return useSyncExternalStore(
    () => () => {},
    () => isMacComputer(navigator),
    () => null,
  );
}
