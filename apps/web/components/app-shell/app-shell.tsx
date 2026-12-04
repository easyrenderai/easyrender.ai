'use client';

import { PanelRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { type ReactNode, Suspense, useCallback, useEffect, useState } from 'react';
import { useDefaultLayout, usePanelRef } from 'react-resizable-panels';
import { AgentSidebar } from '@/components/agent/agent-sidebar';
import { useAgent } from '@/components/agent/use-agent';
import { AppLocalePicker } from '@/components/app-locale-picker';
import { BrandMark } from '@/components/brand-mark';
import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { cn } from '@/lib/utils';
import { LogoToggle } from './logo-toggle';
import { ACCOUNT_NAV, APP_NAV, isActivePath, isSettingsPath } from './nav';
import { RailItem } from './rail-item';
import { RailPreview } from './rail-preview';
import { RendersPanel } from './renders-panel';
import { SettingsPanel } from './settings-panel';
import {
  MD_QUERY,
  PanelSlotProvider,
  useMediaQuery,
  usePanelSlotState,
  XL_QUERY,
} from './shell-context';
import { displayName, isInFlight, type ShellData } from './types';

const LAYOUT_KEY = 'er-shell';
// With no page context to show, the right drawer holds only the Agent and remembers its own width.
const AGENT_LAYOUT_KEY = 'er-shell-agent';
// Drawer widths are in pixels. The page keeps at least MAIN_MIN, so the drawers cannot crowd it out.
const LEFT = { initial: 288, min: 220, max: 480 };
const RIGHT = { initial: 340, min: 280, max: 560 };
const MAIN_MIN = 360;
// Opening or closing a drawer slides it over 250ms with the studio easing. Only motion-safe users
// get the transition; with reduced motion the drawers snap as before.
const PANEL_TRANSITION =
  'motion-safe:data-[toggling]:[&>[data-panel]]:transition-[flex-grow] motion-safe:data-[toggling]:[&>[data-panel]]:duration-250 motion-safe:data-[toggling]:[&>[data-panel]]:ease-[cubic-bezier(0.2,0.7,0.2,1)]';
// While a drawer narrows, its content is clipped at the drawer's minimum width instead of
// re-wrapping on every frame. The panel's own scroll container is hidden so no scrollbar flashes.
const CLIP = { overflow: 'hidden' } as const;

// Drawer widths are remembered per browser. Storage can be missing (server render) or blocked
// (private windows), and then the drawers simply start at their default width.
const layoutStorage = {
  getItem(key: string) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Not persisted; the drawers still resize for this visit.
    }
  },
};

type RailKind = 'overview' | 'library' | 'account';
const RAIL_KINDS: Record<string, RailKind> = {
  overview: 'overview',
  library: 'library',
  account: 'account',
};

// The signed-in app: a thin rail of destinations that peek at their page on hover, then the page
// in one rounded block. Left drawer: the renders list. Right drawer: what a page offers as its
// context (a render's parts), or the Agent while it is open, on every page. Both drawers resize by
// dragging, remember their width, and collapse. Settings pages (Account, Credits, Connectors) put
// their own list in the left drawer. Overview has no left drawer. Below `xl` the Agent opens over
// the page instead (full width below `md`, above the bottom bar), and below `md` the rail becomes a
// bottom bar and the drawers are hidden.
export function AppShell({
  data,
  account = null,
  credits = null,
  isAgentAvailable = false,
  children,
}: {
  data: ShellData;
  // The signed-in account control, rendered by the server frame so the balance stays a server read.
  account?: ReactNode;
  // The balance pill, rendered by the server frame from the same read. Null when the read failed.
  credits?: ReactNode;
  // False when the agent is not set up, and then the top bar has no Agent button.
  isAgentAvailable?: boolean;
  children: ReactNode;
}) {
  const t = useTranslations('AppShell');
  const nav = useTranslations('DashboardNav');
  const agentT = useTranslations('Agent');
  const agent = useAgent(isAgentAvailable);
  const pathname = usePathname();
  const isMd = useMediaQuery(MD_QUERY);
  const isXl = useMediaQuery(XL_QUERY);
  const { setLeftNode, setRightNode, setTabsNode, hasRightContext, slot } = usePanelSlotState();
  const isLibrary = pathname === '/library' || pathname.startsWith('/library/');
  // Overview is one focused upload, so it has no renders drawer (that list was a second scrollbar
  // beside the page; the Library has the renders).
  const isOverview = pathname === '/dashboard';
  const isSettings = isSettingsPath(pathname);
  const hasLeft = isMd && !isOverview;
  const hasPageContext = !isOverview && hasRightContext;
  const hasRight = isXl && (hasPageContext || agent.isOpen);
  // Below xl there is no room for a drawer beside the page, so the Agent covers its right side.
  const isAgentOverlay = agent.isOpen && !isXl;
  const layoutKey = hasPageContext ? LAYOUT_KEY : AGENT_LAYOUT_KEY;

  const leftRef = usePanelRef();
  const rightRef = usePanelRef();
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const [isRightOpen, setIsRightOpen] = useState(true);
  const panelIds = ['main', ...(hasLeft ? ['left'] : []), ...(hasRight ? ['right'] : [])].sort();
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: layoutKey,
    panelIds,
    storage: layoutStorage,
  });

  // The drawers only animate when a toggle opens or closes them. Dragging the handle stays 1:1 with
  // the pointer, so the flag is cleared when the animation ends or a drag starts.
  const [isToggling, setIsToggling] = useState(false);

  const toggle = useCallback((panel: typeof leftRef) => {
    const handle = panel.current;
    if (!handle) return;
    setIsToggling(true);
    if (handle.isCollapsed()) handle.expand();
    else handle.collapse();
  }, []);

  // use-effect-audit: ignore subscribes to the window keydown event for the toggle shortcut
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggle(leftRef);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle, leftRef]);

  // A tab in the top bar switches what the right drawer shows, so it opens the drawer first, and
  // gives the drawer back to the page's context when the Agent was in it.
  const closeAgent = agent.close;
  const reveal = useCallback(() => {
    closeAgent();
    if (rightRef.current?.isCollapsed()) toggle(rightRef);
  }, [closeAgent, toggle, rightRef]);
  const panelSlot = { ...slot, reveal };

  // The Agent button opens the sidebar, and brings back a drawer that was dragged shut. Pressed
  // again with the sidebar showing, it closes it.
  const toggleAgent = () => {
    if (agent.isOpen && (isRightOpen || !hasRight)) {
      agent.close();
      return;
    }
    if (rightRef.current?.isCollapsed()) toggle(rightRef);
    agent.open();
  };
  const pageRender = data.renders.find((render) => render.id === agent.page.renderId);
  const agentPanel = (
    <AgentSidebar
      page={agent.page}
      pageName={pageRender ? displayName(pageRender) : null}
      requestedChatId={agent.requestedChatId}
      onShown={agent.isRequested ? agent.open : undefined}
      onClose={agent.close}
    />
  );

  const inFlight = data.renders.filter((render) => isInFlight(render.status)).length;
  const accountNav = ACCOUNT_NAV;

  // `w-full`: settings and phone pages sit in a plain flex row, not a resizable panel. Without
  // it the scroll container shrinks to the content column and its scrollbar floats mid-page.
  const page = (
    // overflow-x is clip, not auto: a chart, date field or tooltip that paints past the column
    // must not open a horizontal scroller. iOS Safari scrolls that scroller to keep the tooltip
    // in view and the page slides left under the header.
    <main className="h-full w-full min-w-0 overflow-x-clip overflow-y-auto">
      <div className="mx-auto flex min-h-full min-w-0 max-w-5xl flex-col px-4 py-6 sm:px-6 lg:py-8">
        {children}
      </div>
    </main>
  );

  return (
    // Fixed to the viewport, not h-svh or h-dvh: the shell always fills exactly what is visible, so
    // the document never scrolls, no band of body shows under it, and only the page column scrolls.
    // On iPhone Safari a fixed box stops at the bottom toolbar, which keeps the tab labels visible.
    <div className="fixed inset-0 flex flex-col overflow-x-clip bg-muted/40 md:flex-row">
      {/* Rail: the destinations as icons. Desktop only; phones get the bottom bar. */}
      <aside
        aria-label={t('navLabel')}
        className="relative z-30 hidden w-14 shrink-0 flex-col items-center gap-1 py-3 md:flex"
      >
        {/* With a drawer on the page the logo is its toggle. Overview has none, so the logo
            stays the link home there. */}
        {hasLeft ? (
          <LogoToggle
            isOpen={isLeftOpen}
            onToggle={() => toggle(leftRef)}
            label={t(isLeftOpen ? 'collapseSidebar' : 'expandSidebar')}
          />
        ) : (
          <Button variant="ghost" size="icon" className="mb-2 size-10" asChild>
            <Link href="/dashboard" aria-label={t('home')} title={t('home')}>
              <BrandMark className="size-[1.375rem]" />
            </Link>
          </Button>
        )}
        {[...APP_NAV, accountNav].map((item) => {
          const isActive = isActivePath(pathname, item.href);
          const isBottom = item.href === accountNav.href;
          return (
            <RailItem
              key={item.href}
              isActive={isActive}
              isBottom={isBottom}
              className={cn('relative', isBottom && 'mt-auto')}
              preview={
                <RailPreview
                  kind={RAIL_KINDS[item.key] ?? 'overview'}
                  label={nav(item.key)}
                  href={item.href}
                  data={data}
                />
              }
            >
              <Button
                variant="ghost"
                size="icon"
                className={cn('relative size-10', isActive && 'bg-accent')}
                asChild
              >
                <Link
                  href={item.href}
                  aria-label={nav(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon />
                  {item.key === 'library' && inFlight > 0 && (
                    <span
                      className="absolute top-0.5 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-xs leading-none font-semibold text-background tabular-nums"
                      role="img"
                      aria-label={t('preview.building')}
                    >
                      {inFlight}
                    </span>
                  )}
                </Link>
              </Button>
            </RailItem>
          );
        })}
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 px-3 md:pl-1">
          <Link
            href="/dashboard"
            aria-label={t('home')}
            className="-ml-1 flex size-10 items-center justify-center font-semibold md:hidden"
          >
            <BrandMark className="size-[1.375rem]" />
          </Link>
          {/* The top bar is icons only: the rail and the page say where you are. This spacer keeps the
              page tabs centred. */}
          <div className="min-w-0 flex-1 xl:basis-0" />
          {/* Page tabs, centred. Pages that have none leave it empty. */}
          <div ref={setTabsNode} className="shrink-0 empty:hidden" />
          <div className="flex shrink-0 items-center justify-end gap-1 xl:flex-1 xl:basis-0">
            {isAgentAvailable && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={toggleAgent}
                aria-label={agentT('title')}
                aria-pressed={agent.isOpen}
                title={agentT('title')}
              >
                <Sparkles />
              </Button>
            )}
            {credits}
            {/* Account is in the bottom bar on phones, so the top bar drops its icon there. */}
            <div className="max-md:hidden">{account}</div>
            <div className="relative">
              <Suspense>
                <AppLocalePicker />
              </Suspense>
            </div>
            {hasRight && hasPageContext && !agent.isOpen && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => toggle(rightRef)}
                aria-label={t('toggleContext')}
                aria-pressed={isRightOpen}
                title={t('toggleContext')}
              >
                <PanelRight />
              </Button>
            )}
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 overflow-hidden border-t bg-background md:mr-2 md:mb-2 md:rounded-lg md:border">
          <PanelSlotProvider value={panelSlot}>
            {hasLeft || hasRight ? (
              <ResizablePanelGroup
                orientation="horizontal"
                id={layoutKey}
                defaultLayout={defaultLayout}
                onLayoutChanged={onLayoutChanged}
                data-toggling={isToggling || undefined}
                className={PANEL_TRANSITION}
                onPointerDownCapture={() => setIsToggling(false)}
                onTransitionEnd={(event) => {
                  if (event.propertyName === 'flex-grow') setIsToggling(false);
                }}
              >
                {hasLeft && (
                  <>
                    <ResizablePanel
                      id="left"
                      panelRef={leftRef}
                      defaultSize={LEFT.initial}
                      minSize={LEFT.min}
                      maxSize={LEFT.max}
                      collapsible
                      collapsedSize={0}
                      groupResizeBehavior="preserve-pixel-size"
                      style={CLIP}
                      onResize={(size) => setIsLeftOpen(size.inPixels > 0)}
                    >
                      <aside
                        aria-label={t('panel.title')}
                        inert={!isLeftOpen}
                        className="h-full min-w-55 overflow-hidden"
                      >
                        {isSettings ? (
                          <SettingsPanel />
                        ) : isLibrary ? (
                          // The library draws its own filters and folders here.
                          <div ref={setLeftNode} className="h-full overflow-y-auto" />
                        ) : (
                          <RendersPanel
                            renders={data.renders}
                            failedIds={data.failedIds}
                            now={data.now}
                            archivedCount={data.archivedCount}
                          />
                        )}
                      </aside>
                    </ResizablePanel>
                    <ResizableHandle />
                  </>
                )}
                <ResizablePanel id="main" minSize={MAIN_MIN}>
                  {page}
                </ResizablePanel>
                {hasRight && (
                  <>
                    <ResizableHandle />
                    <ResizablePanel
                      id="right"
                      panelRef={rightRef}
                      defaultSize={RIGHT.initial}
                      minSize={RIGHT.min}
                      maxSize={RIGHT.max}
                      collapsible
                      collapsedSize={0}
                      groupResizeBehavior="preserve-pixel-size"
                      style={CLIP}
                      onResize={(size) => setIsRightOpen(size.inPixels > 0)}
                    >
                      <aside
                        aria-label={agent.isOpen ? agentT('title') : t('context.title')}
                        inert={!isRightOpen}
                        className="h-full min-w-70 overflow-hidden"
                      >
                        {/* The page's context stays mounted under the Agent, so its tabs and
                            edits are where they were when the Agent closes. */}
                        <div
                          ref={setRightNode}
                          className={cn('h-full overflow-y-auto', agent.isOpen && 'hidden')}
                        />
                        {agent.isOpen && agentPanel}
                      </aside>
                    </ResizablePanel>
                  </>
                )}
              </ResizablePanelGroup>
            ) : (
              page
            )}
          </PanelSlotProvider>
          {isAgentOverlay && (
            <aside
              aria-label={agentT('title')}
              className="absolute inset-y-0 right-0 z-20 w-full border-l bg-background shadow-lg md:w-85"
            >
              {agentPanel}
            </aside>
          )}
        </div>
      </div>

      {/* Bottom bar on phones. */}
      <nav
        aria-label={t('navLabel')}
        className="flex shrink-0 border-t bg-muted/40 px-1 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {[...APP_NAV, accountNav].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActivePath(pathname, item.href) ? 'page' : undefined}
            className={cn(
              'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-center text-xs leading-tight text-muted-foreground',
              isActivePath(pathname, item.href) && 'text-foreground',
            )}
          >
            <item.icon className="size-4 shrink-0" />
            <span className="line-clamp-2 w-full">{nav(item.key)}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
