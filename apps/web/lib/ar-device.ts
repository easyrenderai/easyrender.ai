import { useSyncExternalStore } from 'react';

// What this screen can do for AR. The server cannot know, so `unknown` is what the first render
// shows; the real value follows at once on the client.
//   desktop     a computer: show the QR code that carries the model to a phone
//   phone       a phone or tablet: show the button that opens the phone's own AR
//   ios-no-ar   an iPhone or iPad whose browser cannot open AR Quick Look (an in-app view, say)
export type ArDevice = 'unknown' | 'desktop' | 'phone' | 'ios-no-ar';

/** The phone's system, for analytics: which native AR viewer it would have opened. */
export type ArPlatform = 'ios' | 'android' | 'other';

export function arPlatform(nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'>): ArPlatform {
  const ua = nav.userAgent;
  // iPadOS asks for the desktop site by default and reports a Mac, but it has a touch screen.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return 'ios';
  return /Android/.test(ua) ? 'android' : 'other';
}

export function detectArDevice(
  nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'>,
  hasQuickLook: boolean,
): Exclude<ArDevice, 'unknown'> {
  const platform = arPlatform(nav);
  if (platform === 'ios') return hasQuickLook ? 'phone' : 'ios-no-ar';
  return platform === 'android' ? 'phone' : 'desktop';
}

/**
 * Whether a click on a <model-viewer> went through its own AR button, which sits in the element's
 * shadow root (`.ar-button`, shown only once AR can be opened) and opens AR itself.
 */
export function isArButtonClick(path: readonly EventTarget[]) {
  return path.some(
    (node) =>
      typeof (node as Element).classList?.contains === 'function' &&
      (node as Element).classList.contains('ar-button') &&
      (node as Element).classList.contains('enabled'),
  );
}

function readArDevice(): ArDevice {
  const hasQuickLook = document.createElement('a').relList?.supports?.('ar') ?? false;
  return detectArDevice(navigator, hasQuickLook);
}

export function useArDevice(): ArDevice {
  return useSyncExternalStore(
    () => () => {},
    readArDevice,
    () => 'unknown',
  );
}
