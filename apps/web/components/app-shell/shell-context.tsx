'use client';

import { createContext, type ReactNode, useContext, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

export const MD_QUERY = '(min-width: 768px)';

// A media query read without a layout flash on later renders. The server cannot know the screen,
// so the first render is `false` (the narrow layout) and the browser value follows at once.
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', notify);
      return () => list.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// The element a page's list is drawn into: the left drawer.
type PanelSlot = { node: HTMLElement | null };

const PanelSlotContext = createContext<PanelSlot | null>(null);

// Held by the shell: where the left drawer's page content is drawn.
export function usePanelSlotState() {
  const [leftNode, setLeftNode] = useState<HTMLElement | null>(null);
  return { setLeftNode, slot: { node: leftNode } satisfies PanelSlot };
}

export const PanelSlotProvider = PanelSlotContext.Provider;

// A page's own list for the left drawer (the Library's filters and folders, the Agent's chats).
// Inside the app shell, on a screen wide enough to show the drawer, it is drawn there. Anywhere
// else (a narrow screen, the marketing frame) it stays where it is written, in the page (unless
// `isInline` is false).
export function ShellPanel({
  isInline = true,
  children,
}: {
  // False for content that only belongs in the drawer: where there is no drawer it is not drawn.
  isInline?: boolean;
  children: ReactNode;
}) {
  const slot = useContext(PanelSlotContext);
  const isWide = useMediaQuery(MD_QUERY);
  const node = slot?.node;
  if (node && isWide) return createPortal(children, node);
  if (!isInline) return null;
  return <div className={slot ? 'md:hidden' : undefined}>{children}</div>;
}
