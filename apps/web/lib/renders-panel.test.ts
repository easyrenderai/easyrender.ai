import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useFormatter: () => ({ number: (value: number) => String(value), relativeTime: () => 'now' }),
}));
vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ refresh: () => {}, push: () => {} }),
}));

import { RendersPanel } from '@/components/app-shell/renders-panel';
import type { ShellRender } from '@/components/app-shell/types';

const render = (id: string, status: string, prompt: string | null = null): ShellRender => ({
  id,
  name: null,
  prompt,
  status,
  createdAt: '2026-12-02T10:00:00.000Z',
});

const html = (renders: ShellRender[], failedIds: string[]) =>
  renderToStaticMarkup(
    createElement(RendersPanel, { renders, failedIds, now: Date.now(), archivedCount: 0 }),
  );

it('folds every failed render into one row that opens the library on its Failed filter', () => {
  const markup = html([render('a', 'ready')], ['f1', 'f2', 'f3']);
  expect(markup.match(/href="\/library\?filter=failed"/g)).toHaveLength(1);
  expect(markup).toContain('status.failed');
  expect(markup).toContain('>3<');
  expect(markup).not.toContain('href="/r/f1"');
  expect(markup).toContain('href="/r/a"');
});

it('shows no Failed row when nothing failed, and titles a render from its prompt', () => {
  const markup = html(
    [render('a', 'ready', 'Rectangular dining table, 220 x 100 x 75 cm. Solid travertine top.')],
    [],
  );
  expect(markup).not.toContain('filter=failed');
  expect(markup).toContain('Rectangular dining table');
  expect(markup).not.toContain('220');
});

it('is not empty when only failed renders exist', () => {
  expect(html([], ['f1'])).not.toContain('panel.empty');
  expect(html([], [])).toContain('panel.empty');
});
