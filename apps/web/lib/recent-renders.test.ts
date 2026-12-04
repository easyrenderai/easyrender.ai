import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));

import { RecentRenders } from '@/components/app-shell/recent-renders';
import type { ShellRender } from '@/components/app-shell/types';

const render = (id: string, status: string, source = 'web'): ShellRender => ({
  id,
  name: `${source} ${id}`,
  prompt: null,
  status,
  createdAt: '2026-12-02T10:00:00.000Z',
});

const html = (renders: ShellRender[]) =>
  renderToStaticMarkup(createElement(RecentRenders, { renders }));

it('links each recent render, with its preview once there is one', () => {
  const markup = html([
    render('a', 'ready', 'mcp'),
    render('b', 'drafting'),
    render('c', 'failed'),
  ]);
  expect(markup).toContain('href="/r/a"');
  expect(markup).toContain('mcp a');
  expect(markup).toContain('src="/api/renders/a/preview"');
  expect(markup).not.toContain('src="/api/renders/b/preview"');
  expect(markup).not.toContain('src="/api/renders/c/preview"');
  expect(markup).toContain('status.ready');
  expect(markup).toContain('href="/library"');
});

it('offers to connect an agent, with or without renders', () => {
  expect(html([render('a', 'ready')])).toContain('href="/connectors"');
  const empty = html([]);
  expect(empty).toContain('href="/connectors"');
  expect(empty).not.toContain('recent');
});
