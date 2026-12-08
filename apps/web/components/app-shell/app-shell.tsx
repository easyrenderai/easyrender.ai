'use client';

import { PanelLeftOpen } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { type ReactNode, Suspense, useCallback, useEffect, useState } from 'react';
import { useDefaultLayout, usePanelRef } from 'react-resizable-panels';
import { AppLocalePicker } from '@/components/app-locale-picker';
import { BrandMark } from '@/components/brand-mark';
import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import {
  SHELL_LEFT as LEFT,
  SHELL_MAIN_MIN as MAIN_MIN,
  readShellLayout,
} from '@/lib/shell-layout';
import { cn } from '@/lib/utils';
import { LogoToggle } from './logo-toggle';
import { ACCOUNT_NAV, APP_NAV, isActivePath, isSettingsPath } from './nav';
import { RailItem } from './rail-item';
import { RailPreview } from './rail-preview';
import { SettingsPanel } from './settings-panel';
import { MD_QUERY, PanelSlotProvider, useMediaQuery, usePanelSlotState } from './shell-context';
import { isInFlight, type ShellData } from './types';

const LAYOUT_KEY = 'er-shell';
const PANEL_IDS = ['left', 'main'];
const STORAGE_KEY = `react-resizable-panels:${LAYOUT_KEY}:${PANEL_IDS.join(':')}`;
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
      // Ignore old right-sidebar/main-only layouts, including the hook's legacy fallback key.
      if (key !== STORAGE_KEY) return null;
      const width = document.getElementById(`${LAYOUT_KEY}-container`)?.clientWidth ?? 0;
      const layout = readShellLayout(window.localStorage.getItem(key), width);
      return layout ? JSON.stringify(layout) : null;
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string) {
    try {
      if (key === STORAGE_KEY) window.localStorage.setItem(key, value);
    } catch {
      // Not persisted; the drawers still resize for this visit.
    }
  },
};

// The rail items that peek at their page on hover. The Agent has nothing to peek at.
const PEEKS = { library: 'library', account: 'account' } as const;

function RailEntry({
  item,
  label,
  isActive,
  isBottom,
  badge,
  badgeLabel,
  data,
}: {
  item: (typeof APP_NAV)[number] | typeof ACCOUNT_NAV;
  label: string;
  isActive: boolean;
  isBottom: boolean;
  // How many renders are building, shown on the Library icon. Zero shows nothing.
  badge: number;
  badgeLabel: string;
  data: ShellData;
}) {
  const peek = PEEKS[item.key as keyof typeof PEEKS];
  const button = (
    <Button
      variant="ghost"
      size="icon"
      className={cn('relative size-10', isActive && 'bg-accent')}
      asChild
    >
      <Link href={item.href} aria-label={label} aria-current={isActive ? 'page' : undefined}>
        <item.icon />
        {badge > 0 && (
          <span
            className="absolute top-0.5 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-xs leading-none font-semibold text-background tabular-nums"
            role="img"
            aria-label={badgeLabel}
          >
            {badge}
          </span>
        )}
      </Link>
    </Button>
  );
  if (!peek) return <div className="relative">{button}</div>;
  return (
    <RailItem
      isActive={isActive}
      isBottom={isBottom}
      className={cn('relative', isBottom && 'mt-auto')}
      preview={<RailPreview kind={peek} label={label} href={item.href} data={data} />}
    >
      {button}
    </RailItem>
  );
}

// The signed-in app: a thin rail of three destinations (Library, Agent, and Account at the bottom)
// then the page in one rounded block. The left drawer is the page's own list: the Library's filters
// and folders, the Agent's chats, or the settings pages. It resizes by dragging, remembers its
// width, and collapses. A render opens as a dialog over the Library, or as a page with no drawer.
// Below `md` the rail becomes a bottom bar and the drawer is hidden.
export function AppShell({
  data,
  account = null,
  credits = null,
  children,
}: {
  data: ShellData;
  // The signed-in account control, rendered by the server frame so the balance stays a server read.
  account?: ReactNode;
  // The balance pill, rendered by the server frame from the same read. Null when the read failed.
  credits?: ReactNode;
  children: ReactNode;
}) {
  const t = useTranslations('AppShell');
  const nav = useTranslations('DashboardNav');
  const pathname = usePathname();
  const isMd = useMediaQuery(MD_QUERY);
  const { setLeftNode, slot } = usePanelSlotState();
  const isLibrary = pathname === '/library' || pathname.startsWith('/library/');
  const isAgent = pathname === '/agent' || pathname.startsWith('/agent/');
  const isSettings = isSettingsPath(pathname);
  // Pages that list something of their own have the drawer. A render's page does not.
  const hasLeft = isMd && (isLibrary || isAgent || isSettings);

  const leftRef = usePanelRef();
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: LAYOUT_KEY,
    // The group only mounts with both panels. Do not select a main-only saved layout during
    // the server/mobile snapshot before the desktop media query resolves.
    panelIds: PANEL_IDS,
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
        {/* With a drawer on the page the logo is its toggle. Without one it is the link home. */}
        {hasLeft ? (
          <LogoToggle
            isOpen={isLeftOpen}
            onToggle={() => toggle(leftRef)}
            label={t(isLeftOpen ? 'collapseSidebar' : 'expandSidebar')}
          />
        ) : (
          <Button variant="ghost" size="icon" className="mb-2 size-10" asChild>
            <Link href="/library" aria-label={t('home')} title={t('home')}>
              <BrandMark className="size-[1.375rem]" />
            </Link>
          </Button>
        )}
        {[...APP_NAV, accountNav].map((item) => (
          <RailEntry
            key={item.href}
            item={item}
            label={nav(item.key)}
            isActive={isActivePath(pathname, item.href)}
            isBottom={item.href === accountNav.href}
            badge={item.key === 'library' ? inFlight : 0}
            badgeLabel={t('preview.building')}
            data={data}
          />
        ))}
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 px-3 md:pl-1">
          <Link
            href="/library"
            aria-label={t('home')}
            className="-ml-1 flex size-10 items-center justify-center font-semibold md:hidden"
          >
            <BrandMark className="size-[1.375rem]" />
          </Link>
          {hasLeft && !isLeftOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toggle(leftRef)}
              aria-label={t('expandSidebar')}
              title={t('expandSidebar')}
            >
              <PanelLeftOpen />
            </Button>
          )}
          {/* The top bar is icons only: the rail and the page say where you are. */}
          <div className="min-w-0 flex-1" />
          <div className="flex shrink-0 items-center justify-end gap-1">
            {credits}
            {/* Account is in the bottom bar on phones, so the top bar drops its icon there. */}
            <div className="max-md:hidden">{account}</div>
            <div className="relative">
              <Suspense>
                <AppLocalePicker />
              </Suspense>
            </div>
          </div>
        </header>

        <div
          id={`${LAYOUT_KEY}-container`}
          className="relative flex min-h-0 flex-1 overflow-hidden border-t bg-background md:mr-2 md:mb-2 md:rounded-lg md:border"
        >
          <PanelSlotProvider value={slot}>
            {hasLeft ? (
              <ResizablePanelGroup
                orientation="horizontal"
                id={LAYOUT_KEY}
                defaultLayout={defaultLayout}
                onLayoutChanged={onLayoutChanged}
                data-toggling={isToggling || undefined}
                className={PANEL_TRANSITION}
                onPointerDownCapture={() => setIsToggling(false)}
                onTransitionEnd={(event) => {
                  if (event.propertyName === 'flex-grow') setIsToggling(false);
                }}
              >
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
                    ) : (
                      // The Library draws its filters and folders here, the Agent its chats.
                      <div ref={setLeftNode} className="h-full overflow-y-auto" />
                    )}
                  </aside>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel id="main" minSize={MAIN_MIN}>
                  {page}
                </ResizablePanel>
              </ResizablePanelGroup>
            ) : (
              page
            )}
          </PanelSlotProvider>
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
