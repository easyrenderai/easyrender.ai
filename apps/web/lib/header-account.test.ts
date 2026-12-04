import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

const session = vi.hoisted(() => ({
  isSignedIn: false,
  path: '/',
  balance: 120 as number | 'throw',
  // What /api/viewer answered, set by each test before it renders.
  viewer: undefined as unknown,
}));
vi.mock('@/components/use-viewer', () => ({ useViewer: () => ({ data: session.viewer }) }));
vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('next/navigation', () => ({
  usePathname: () => session.path,
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
  useFormatter: () => ({ number: (value: number) => String(value) }),
}));
vi.mock('next-intl/server', () => ({
  getLocale: async () => 'en',
  getTranslations: async () => (key: string, values?: { count?: number }) =>
    typeof values?.count === 'number' ? `${key}:${values.count}` : key,
  getFormatter: async () => ({ number: (value: number) => String(value) }),
}));
vi.mock('@/lib/actor', () => ({
  currentUser: async () => (session.isSignedIn ? { id: 'fixture' } : null),
}));
vi.mock('@easyrender/core', () => ({
  getBalance: async () => {
    if (session.balance === 'throw') throw new Error('database');
    return session.balance;
  },
  getDashboardStats: async () => ({ total: 0, ready: 0, inFlight: 0, byAgent: 0 }),
  listRenders: async () => [],
}));
vi.mock('@/components/locale-switcher', () => ({ LocaleSwitcher: () => null }));
vi.mock('@/components/app-locale-picker', () => ({ AppLocalePicker: () => null }));
vi.mock('react-resizable-panels', () => ({
  useDefaultLayout: () => ({ defaultLayout: undefined, onLayoutChanged: () => {} }),
  usePanelRef: () => ({ current: null }),
}));

import { AppShell } from '@/components/app-shell/app-shell';
import type { ShellData } from '@/components/app-shell/types';
import { SiteHeader } from '@/components/site-header';
import { loadHeaderAccount } from '@/lib/header-account';

// The header is built once for every visitor; who is looking arrives from /api/viewer. This stands
// in for that answer, built by the same server function the route calls.
async function viewerAnswers() {
  session.viewer = session.isSignedIn
    ? { signedIn: true, account: await loadHeaderAccount('fixture', 'en') }
    : undefined;
}

const shell: ShellData = {
  email: 'a@example.com',
  name: 'A',
  stats: { total: 0, ready: 0, inFlight: 0, byAgent: 0 },
  renders: [],
  now: 0,
};

it.each([false, true])(
  'shows a visible dashboard entry for members and sign-in entries for visitors (%s)',
  async (isSignedIn) => {
    session.isSignedIn = isSignedIn;
    session.balance = 120;
    session.path = '/';
    await viewerAnswers();
    const html = renderToStaticMarkup(await SiteHeader({ locale: 'en' }));
    const destination = isSignedIn ? '/dashboard' : '/sign-in';
    expect(html.match(new RegExp(`href="${destination}"`, 'g'))).toHaveLength(isSignedIn ? 1 : 2);
    // The Try it link in both menus, plus the visitor's call to action; members get App only.
    expect(html.match(/href="\/try"/g)).toHaveLength(isSignedIn ? 2 : 3);
    expect(html).toContain(isSignedIn ? '>dashboard</a>' : '>signIn</a>');
    if (isSignedIn) {
      expect(html).not.toContain('href="/sign-in"');
      expect(html).toContain('aria-label="account, creditsBalance:120"');
      expect(html.match(/href="\/credits"/g)).toHaveLength(2);
      expect(html).toContain('data-slot="header-credits"');
    } else {
      expect(html).not.toContain('href="/credits"');
      expect(html).not.toContain('data-slot="account-menu"');
    }
  },
);

it('does not repeat the dashboard action on secondary landings', async () => {
  session.isSignedIn = true;
  session.balance = 120;
  session.path = '/pricing';
  await viewerAnswers();
  const html = renderToStaticMarkup(await SiteHeader({ locale: 'en' }));
  // One session entry shared across widths, with no duplicate primary action.
  expect(html.match(/href="\/dashboard"/g)).toHaveLength(1);
  expect(html).not.toContain('href="/sign-in"');
  expect(html).toContain('creditsBalance:120');
});

it('hides the balance when the read fails and keeps the credits link', async () => {
  session.isSignedIn = true;
  session.balance = 'throw';
  session.path = '/hub';
  await viewerAnswers();
  const html = renderToStaticMarkup(await SiteHeader({ locale: 'en' }));
  expect(html).toContain('data-slot="account-menu"');
  expect(html).toContain('aria-label="account"');
  expect(html).not.toContain('creditsBalance');
  expect(html).toContain('aria-label="creditsLink"');
  expect(html).not.toContain('database');
  expect(html).not.toContain('role="alert"');
});

it('shows a zero balance', async () => {
  session.isSignedIn = true;
  session.balance = 0;
  session.path = '/hub';
  await viewerAnswers();
  const html = renderToStaticMarkup(await SiteHeader({ locale: 'en' }));
  expect(html).toContain('aria-label="account, creditsBalance:0"');
});

it('places the account control in the signed-in app header', () => {
  session.path = '/library';
  const html = renderToStaticMarkup(
    createElement(
      AppShell as (props: {
        data: ShellData;
        account?: ReactNode;
        children?: ReactNode;
      }) => ReactNode,
      {
        data: shell,
        account: createElement('a', { href: '/credits' }, '120 credits'),
      },
      createElement('p', null, 'Overview'),
    ),
  );
  expect(html).toContain('href="/credits"');
  expect(html).toContain('120 credits');
  expect(html).toContain('Overview');
});

it('has three destinations in the rail and the bottom bar: Library, Agent and Account', () => {
  session.path = '/library';
  const html = renderToStaticMarkup(
    createElement(
      AppShell as (props: { data: ShellData; children?: ReactNode }) => ReactNode,
      { data: shell },
      createElement('p', null, 'page'),
    ),
  );
  // The rail (desktop) and the bottom bar (phones) lead to these three and nowhere else.
  const hrefs = new Set([...html.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]));
  expect([...hrefs].sort()).toEqual(['/account', '/agent', '/library']);
  // The logo and the phone's logo lead home, and home is the Library.
  expect(html).not.toContain('href="/dashboard"');
  // No sidebar button in the top bar: the Agent is a page.
  expect(html).not.toContain('aria-pressed');
});
