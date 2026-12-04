'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { agentPage } from '@/lib/agent-page';
import { setAgentOpen, useAgentOpen } from './agent-store';

// The Agent sidebar's state, shared by the app shell and the admin. It is open when this tab left it
// open or when the address asks for it (`?agent=1`, or `?agent={chatId}`: where the old /agent pages
// now lead). Closing clears both.
export function useAgent(isAvailable: boolean) {
  const pathname = usePathname();
  const requested = useSearchParams().get('agent');
  const isStoredOpen = useAgentOpen();
  const isOpen = isAvailable && (isStoredOpen || requested !== null);
  return {
    isOpen,
    // Opened by the address rather than by the button: the sidebar then keeps itself open from here.
    isRequested: requested !== null,
    page: agentPage(pathname),
    requestedChatId: requested && requested !== '1' ? requested : null,
    open: () => setAgentOpen(true),
    close: () => {
      setAgentOpen(false);
      if (requested !== null) window.history.replaceState(null, '', pathname);
    },
  };
}
