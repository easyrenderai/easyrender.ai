'use client';

import { QueryClient, QueryClientContext, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, useContext, useState } from 'react';

// One query client per browser tab. The defaults keep fetching explicit: no retry storm against
// the API and no refetch when the tab regains focus. A query that must stay current sets its own
// `refetchInterval`.
//
// Inside another provider it hands on that provider's client, so the 404 page can bring its own for
// the one case that has no root layout (app/not-found.tsx) without splitting the cache elsewhere.
export function QueryProvider({ children }: { children: ReactNode }) {
  const outer = useContext(QueryClientContext);
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
      }),
  );
  return <QueryClientProvider client={outer ?? client}>{children}</QueryClientProvider>;
}
