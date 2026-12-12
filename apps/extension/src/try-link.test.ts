import { describe, expect, it } from 'bun:test';
import { fetchableImage, SITE_URL, siteLanguage, tryLink } from './try-link';

const params = (link: string) => Object.fromEntries(new URL(link).searchParams);

describe('the link a click opens', () => {
  it('hands a product photo to /try with the extension as its source', () => {
    const link = tryLink('https://cdn.shop.example/products/oak-table.jpg?width=1200');
    expect(new URL(link).origin + new URL(link).pathname).toBe(`${SITE_URL}/try`);
    expect(params(link)).toEqual({
      image: 'https://cdn.shop.example/products/oak-table.jpg?width=1200',
      utm_source: 'chrome_extension',
      utm_medium: 'extension',
      utm_campaign: 'image_menu',
    });
  });

  it('opens /try to upload by hand when the photo cannot be fetched by address', () => {
    for (const src of [
      undefined,
      '',
      'data:image/png;base64,iVBORw0KGgo=',
      'blob:https://shop.example/1b2c',
      'http://cdn.shop.example/chair.jpg',
      'https://user:secret@cdn.shop.example/chair.jpg',
      'https://cdn.shop.example:8443/chair.jpg',
      `https://cdn.shop.example/${'a'.repeat(2048)}.jpg`,
    ]) {
      expect(fetchableImage(src)).toBeNull();
      expect(params(tryLink(src))).toEqual({
        utm_source: 'chrome_extension',
        utm_medium: 'extension',
        utm_campaign: 'toolbar',
      });
    }
  });

  it('points at another site when the build asks for one', () => {
    expect(tryLink(undefined, 'http://localhost:3000')).toStartWith('http://localhost:3000/try?');
  });

  it("opens /try in the browser's language when the site has it", () => {
    expect(params(tryLink(undefined, SITE_URL, 'es-419')).locale).toBe('es');
    expect(params(tryLink(undefined, SITE_URL, 'pt_BR')).locale).toBe('pt');
    expect(params(tryLink(undefined, SITE_URL, 'DE')).locale).toBe('de');
    // A language the site does not have leaves the choice to the visitor's saved preference.
    expect(siteLanguage('ja')).toBeNull();
    expect(params(tryLink(undefined, SITE_URL, 'ja')).locale).toBeUndefined();
  });
});
