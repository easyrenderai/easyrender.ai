import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('next-intl', () => ({
  useTranslations: () => (key: string, values?: Record<string, number>) =>
    values ? `${key}:${values.left}/${values.limit}` : key,
}));
vi.mock('@/lib/activation-errors', () => ({ useActivationError: () => () => 'error' }));
vi.mock('@/lib/analytics/browser', () => ({
  attribution: () => ({}),
  attributionHeaders: () => ({}),
  observeRender: vi.fn(),
}));

import { HomeComposer } from '@/components/app-shell/home-composer';

const html = (freePreviews?: { left: number; limit: number } | null) =>
  renderToStaticMarkup(createElement(HomeComposer, { freePreviews }));

it('shows the free previews left today before the limit is reached', () => {
  expect(html({ left: 1, limit: 2 })).toContain('freeLeft:1/2');
});

it('says the free previews are used up and links to credits', () => {
  const markup = html({ left: 0, limit: 2 });
  expect(markup).toContain('freeUsedUp');
  expect(markup).toContain('href="/credits"');
});

it('shows no free preview line when there is no free allowance', () => {
  const markup = html(null);
  expect(markup).not.toContain('freeLeft');
  expect(markup).not.toContain('freeUsedUp');
});
