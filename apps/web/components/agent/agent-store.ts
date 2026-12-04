import { useSyncExternalStore } from 'react';

// Whether the Agent sidebar is open and which chat it shows, kept for this browser tab. The shell is
// rebuilt when someone moves between a render and the rest of the app, and the sidebar has to stay
// open (with its chat) across that. Storage can be blocked (private windows); the sidebar then only
// lasts until the next page change.
const OPEN_KEY = 'er-agent-open';
const CHAT_KEY = 'er-agent-chat';

const listeners = new Set<() => void>();
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(key: string, value: string | null) {
  if (read(key) === value) return;
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useAgentOpen = () =>
  useSyncExternalStore(
    subscribe,
    () => read(OPEN_KEY) === '1',
    () => false,
  );

export const setAgentOpen = (isOpen: boolean) => write(OPEN_KEY, isOpen ? '1' : null);

export const readAgentChatId = () => read(CHAT_KEY);
export const setAgentChatId = (id: string | null) => write(CHAT_KEY, id);

// False on the server and on the first client render, true after: for content that reads the browser.
export const useIsClient = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
