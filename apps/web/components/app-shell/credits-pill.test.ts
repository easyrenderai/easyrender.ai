import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { CreditsPill } from '@/components/app-shell/credits-pill';

it('shows the number as a link to Credits and spells the balance out for screen readers', () => {
  const html = renderToStaticMarkup(
    createElement(CreditsPill, { label: '120 credits', value: '120' }),
  );
  expect(html).toContain('href="/credits"');
  expect(html).toContain('aria-label="120 credits"');
  expect(html).toContain('>120</span>');
});

it('shows a zero balance', () => {
  const html = renderToStaticMarkup(createElement(CreditsPill, { label: '0 credits', value: '0' }));
  expect(html).toContain('aria-label="0 credits"');
  expect(html).toContain('>0</span>');
});
