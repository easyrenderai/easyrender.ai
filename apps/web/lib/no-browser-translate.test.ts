import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { NoBrowserTranslate } from '@/components/no-browser-translate';

describe('NoBrowserTranslate', () => {
  it('renders the notranslate meta tag', () => {
    expect(renderToString(createElement(NoBrowserTranslate))).toContain(
      '<meta name="google" content="notranslate"',
    );
  });
});
