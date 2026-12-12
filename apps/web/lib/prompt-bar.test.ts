import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: () => {} }) }));
vi.mock('next-intl', () => ({
  useTranslations: () => (key: string, values?: { host?: string }) =>
    values?.host ? `${key}:${values.host}` : key,
}));
vi.mock('@/lib/activation-errors', () => ({ useActivationError: () => () => null }));
vi.mock('@/lib/analytics/browser', () => ({
  attribution: () => null,
  attributionHeaders: () => ({}),
  captureBrowser: () => false,
  observeRender: () => {},
}));
vi.mock('@/components/site-link', () => ({ SiteLink: () => null }));

import { PromptBar } from '@/components/prompt-bar';

const photo = 'https://cdn.shop.example/products/oak-table.jpg';

describe('the try page upload', () => {
  it('offers one upload button when no photo was handed over', () => {
    const html = renderToStaticMarkup(createElement(PromptBar));
    expect(html).toContain('startPreview');
    expect(html).not.toContain('<img');
    expect(html).not.toContain('generate');
  });

  it('shows a photo handed over by address, with its site, and waits for a click', () => {
    const html = renderToStaticMarkup(createElement(PromptBar, { imageUrl: photo }));
    expect(html).toContain(`src="${photo}"`);
    expect(html).toContain('referrerPolicy="no-referrer"');
    expect(html).toContain('photoFrom:cdn.shop.example');
    // The preview starts from the button, never on load, and the upload stays as the other way in.
    expect(html).toContain('generate');
    expect(html).toContain('replacePhoto');
    expect(html).not.toContain('uploadingReal');
  });
});
