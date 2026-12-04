import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { AngleSheet } from '@/components/angle-sheet';
import { ModelViewer } from '@/components/model-viewer';

vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));

it('shows accessible loading feedback before the viewer library or model is downloaded', () => {
  const html = renderToStaticMarkup(
    createElement(ModelViewer, { src: '/fixture.glb', alt: 'Chair' }),
  );
  expect(html).toContain('role="status"');
  expect(html).toContain('aria-busy="true"');
  expect(html).toContain('modelLoading');
});

it('renders an eager angle image and loading feedback together', () => {
  const html = renderToStaticMarkup(
    createElement(AngleSheet, { src: '/fixture.png', isEager: true }),
  );
  expect(html).toContain('src="/fixture.png"');
  expect(html).toContain('loading="eager"');
  expect(html).toContain('role="status"');
  expect(html).toContain('sheetLoading');
});

it('leaves an angle image below the model to load when it nears the screen', () => {
  const html = renderToStaticMarkup(createElement(AngleSheet, { src: '/fixture.png' }));
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
});

it('downloads GLB by default and keeps the other formats behind one arrow', async () => {
  const { ModelView } = await import('@/components/model-view');
  const html = renderToStaticMarkup(
    createElement(ModelView, { src: '/fixture.glb', name: 'Chair', downloadUrl: '/fixture.glb' }),
  );
  expect(html).toContain('href="/fixture.glb"');
  expect(html).toContain('downloadFormat');
  expect(html).toContain('aria-label="otherFormats"');
  // The other formats are in the menu, which only renders when it is opened.
  expect(html).not.toContain('downloadUsdz');
  expect(html).not.toContain('BLEND');
});
