'use client';

import { ArrowLeft, Ellipsis, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { type ReactNode, Suspense } from 'react';
import { useDefaultLayout } from 'react-resizable-panels';
import { AgentSidebar } from '@/components/agent/agent-sidebar';
import { useAgent } from '@/components/agent/use-agent';
import { AppLocalePicker } from '@/components/app-locale-picker';
import { useMediaQuery, XL_QUERY } from '@/components/app-shell/shell-context';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { cn } from '@/lib/utils';
import {
  ADMIN_BAR_KEYS,
  ADMIN_NAV,
  type AdminNavItem,
  type AdminNavKey,
  isActiveAdminPath,
} from './nav';

const APP_HREF = '/dashboard';
const LAYOUT_KEY = 'er-admin';
const AGENT = { initial: 340, min: 280, max: 560 };
const MAIN_MIN = 360;

export type AdminShellLabels = Record<AdminNavKey | 'admin' | 'nav' | 'backToApp' | 'more', string>;

// The admin has its own navigation, apart from the app's rail: every section is a destination, and
// one control leads back to the app. A rail on desktop, a bottom bar on phones with the rest of the
// sections behind a menu. It is a full page: no drawers.
export function AdminShell({
  labels,
  account,
  isAgentAvailable = false,
  children,
}: {
  labels: AdminShellLabels;
  // The signed-in account control, rendered by the server frame so the balance stays a server read.
  account: ReactNode;
  // False when the agent is not set up, and then the top bar has no Agent button.
  isAgentAvailable?: boolean;
  children: ReactNode;
}) {
  const agentT = useTranslations('Agent');
  const agent = useAgent(isAgentAvailable);
  const isXl = useMediaQuery(XL_QUERY);
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: LAYOUT_KEY,
    panelIds: agent.isOpen && isXl ? ['agent', 'main'] : ['main'],
  });
  const pathname = usePathname();
  const params = useSearchParams().toString();
  const hrefOf = (item: AdminNavItem) =>
    item.isReport && params ? `${item.href}?${params}` : item.href;
  const bar = ADMIN_NAV.filter((item) => ADMIN_BAR_KEYS.includes(item.key));
  const rest = ADMIN_NAV.filter((item) => !ADMIN_BAR_KEYS.includes(item.key));
  const isRestActive = rest.some((item) => isActiveAdminPath(pathname, item));

  // overflow-x is clip, not auto: a chart or tooltip that paints past the column must not open a
  // horizontal scroller.
  const page = (
    <main className="h-full w-full min-w-0 overflow-x-clip overflow-y-auto">
      <div className="mx-auto flex min-h-full min-w-0 max-w-[90rem] flex-col px-4 py-6 sm:px-6 lg:py-8">
        {children}
      </div>
    </main>
  );
  const agentPanel = (
    <AgentSidebar
      page={agent.page}
      pageName={null}
      requestedChatId={agent.requestedChatId}
      onShown={agent.isRequested ? agent.open : undefined}
      onClose={agent.close}
    />
  );

  return (
    <div className="fixed inset-0 flex flex-col overflow-x-clip bg-muted/40 md:flex-row">
      <aside
        aria-label={labels.nav}
        className="relative z-30 hidden w-14 shrink-0 flex-col items-center gap-1 overflow-y-auto py-3 md:flex"
      >
        <Button variant="ghost" size="icon" className="mb-2 size-10" asChild>
          <Link href={APP_HREF} aria-label={labels.backToApp} title={labels.backToApp}>
            <ArrowLeft />
          </Link>
        </Button>
        {ADMIN_NAV.map((item) => {
          const isActive = isActiveAdminPath(pathname, item);
          return (
            <Button
              key={item.key}
              variant="ghost"
              size="icon"
              className={cn('size-10 shrink-0', isActive && 'bg-accent')}
              asChild
            >
              <Link
                prefetch={false}
                href={hrefOf(item)}
                aria-label={labels[item.key]}
                title={labels[item.key]}
                aria-current={isActive ? 'page' : undefined}
              >
                <item.icon />
              </Link>
            </Button>
          );
        })}
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 px-3 md:pl-1">
          <Button variant="ghost" size="icon" className="-ml-1 size-10 md:hidden" asChild>
            <Link href={APP_HREF} aria-label={labels.backToApp} title={labels.backToApp}>
              <ArrowLeft />
            </Link>
          </Button>
          <p className="min-w-0 flex-1 truncate text-sm font-medium">{labels.admin}</p>
          <div className="flex shrink-0 items-center justify-end gap-1">
            {isAgentAvailable && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={agent.isOpen ? agent.close : agent.open}
                aria-label={agentT('title')}
                aria-pressed={agent.isOpen}
                title={agentT('title')}
              >
                <Sparkles />
              </Button>
            )}
            {account}
            <div className="relative">
              <Suspense>
                <AppLocalePicker />
              </Suspense>
            </div>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 overflow-hidden border-t bg-background md:mr-2 md:mb-2 md:rounded-lg md:border">
          {isXl ? (
            <ResizablePanelGroup
              orientation="horizontal"
              id={LAYOUT_KEY}
              defaultLayout={defaultLayout}
              onLayoutChanged={onLayoutChanged}
            >
              <ResizablePanel id="main" minSize={MAIN_MIN}>
                {page}
              </ResizablePanel>
              {agent.isOpen && (
                <>
                  <ResizableHandle />
                  <ResizablePanel
                    id="agent"
                    defaultSize={AGENT.initial}
                    minSize={AGENT.min}
                    maxSize={AGENT.max}
                    groupResizeBehavior="preserve-pixel-size"
                  >
                    <aside aria-label={agentT('title')} className="h-full min-w-70 overflow-hidden">
                      {agentPanel}
                    </aside>
                  </ResizablePanel>
                </>
              )}
            </ResizablePanelGroup>
          ) : (
            page
          )}
          {agent.isOpen && !isXl && (
            <aside
              aria-label={agentT('title')}
              className="absolute inset-y-0 right-0 z-20 w-full border-l bg-background shadow-lg md:w-85"
            >
              {agentPanel}
            </aside>
          )}
        </div>
      </div>

      <nav
        aria-label={labels.nav}
        className="flex shrink-0 border-t bg-muted/40 px-1 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {bar.map((item) => {
          const isActive = isActiveAdminPath(pathname, item);
          return (
            <Link
              key={item.key}
              prefetch={false}
              href={hrefOf(item)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-center text-xs leading-tight text-muted-foreground',
                isActive && 'text-foreground',
              )}
            >
              <item.icon className="size-4 shrink-0" />
              <span className="line-clamp-2 w-full">{labels[item.key]}</span>
            </Link>
          );
        })}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                'h-auto min-h-11 min-w-0 flex-1 flex-col gap-0.5 rounded-md px-1 py-1 text-xs leading-tight font-normal text-muted-foreground',
                isRestActive && 'text-foreground',
              )}
            >
              <Ellipsis className="size-4 shrink-0" />
              <span className="line-clamp-2 w-full">{labels.more}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="end" className="min-w-48">
            {rest.map((item) => (
              <DropdownMenuItem key={item.key} asChild>
                <Link
                  prefetch={false}
                  href={hrefOf(item)}
                  aria-current={isActiveAdminPath(pathname, item) ? 'page' : undefined}
                  className={cn(isActiveAdminPath(pathname, item) && 'bg-accent')}
                >
                  <item.icon />
                  {labels[item.key]}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </div>
  );
}
