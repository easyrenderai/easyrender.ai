import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
}));

import { RenderDetail } from '@/components/render-detail';

const detail = (props: Record<string, unknown> = {}) =>
  renderToStaticMarkup(
    createElement(RenderDetail, {
      isInApp: true,
      title: 'Lounge armchair',
      prompt: null,
      badges: ['Ready'],
      viewer: createElement('div', null, 'VIEWER'),
      input: '/api/renders/r1/source',
      angles: createElement('div', null, 'ANGLES'),
      meta: [{ label: 'Created', value: 'Dec 4' }],
      history: createElement('div', null, 'EDITS'),
      historyCount: 2,
      leading: createElement('a', { href: '/library' }, 'BACK'),
      trailing: createElement('span', null, 'EXPAND'),
      ...props,
    }),
  );

it('draws a render in the app as one layout: header, result, then photo, views and history', () => {
  const html = detail();
  const order = [
    'BACK',
    'Lounge armchair',
    'Ready',
    'EXPAND',
    'VIEWER',
    'inputPhoto',
    'ANGLES',
    'EDITS',
  ];
  const at = order.map((text) => html.indexOf(text));
  expect(at.every((index) => index >= 0)).toBe(true);
  expect([...at].sort((a, b) => a - b)).toEqual(at);
  // The history is a card with its count, not a tab behind the top bar.
  expect(html).toContain('tabs.history');
  expect(html).not.toContain('role="tablist"');
});

it('scrolls the body inside the dialog and leaves the header in place', () => {
  expect(detail({ isModal: true })).toContain('overflow-y-auto');
  expect(detail({ isModal: false })).not.toContain('overflow-y-auto');
});

it('leaves out the history card for a render with no history to show', () => {
  expect(detail({ history: undefined })).not.toContain('tabs.history');
});

const inOrder = (html: string, texts: string[]) => {
  const at = texts.map((text) => html.indexOf(text));
  expect(at.every((index) => index >= 0)).toBe(true);
  expect([...at].sort((a, b) => a - b)).toEqual(at);
  for (const text of texts) expect(html.split(text)).toHaveLength(2);
};
const actions = createElement('div', null, 'BUILD');
const angleTools = createElement('div', null, 'CORRECT');

it('puts the next step right after the sheet while the angles are reviewed, before its tools', () => {
  const review = { actions, angleTools, isReviewingAngles: true, isViewerFirst: false };
  const order = ['ANGLES', 'BUILD', 'CORRECT', 'inputPhoto', 'EDITS'];
  inOrder(detail(review), order);
  inOrder(detail({ ...review, isModal: true }), order);
});

it('keeps the tools with the sheet for a finished model and for a visitor', () => {
  inOrder(detail({ actions, angleTools }), ['VIEWER', 'BUILD', 'inputPhoto', 'ANGLES', 'CORRECT']);
  inOrder(
    detail({ actions, angleTools, isInApp: false, isReviewingAngles: true, isViewerFirst: false }),
    ['ANGLES', 'CORRECT', 'BUILD'],
  );
});
