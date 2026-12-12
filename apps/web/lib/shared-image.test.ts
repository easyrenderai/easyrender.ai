import { describe, expect, it } from 'vitest';
import { sharedImageUrl } from './shared-image';

describe('a photo handed to /try by address', () => {
  it('keeps a public HTTPS address', () => {
    expect(sharedImageUrl('https://cdn.shop.example/products/oak-table.jpg?w=1200')).toBe(
      'https://cdn.shop.example/products/oak-table.jpg?w=1200',
    );
    expect(sharedImageUrl('https://cdn.shop.example:443/chair.webp')).toBe(
      'https://cdn.shop.example/chair.webp',
    );
  });

  it('drops an address the server would refuse to fetch', () => {
    for (const value of [
      undefined,
      '',
      ['https://a.example/1.jpg', 'https://a.example/2.jpg'],
      'not a url',
      'http://cdn.shop.example/chair.jpg',
      'data:image/png;base64,iVBORw0KGgo=',
      'blob:https://shop.example/1b2c',
      'javascript:alert(1)',
      'https://user:secret@cdn.shop.example/chair.jpg',
      'https://cdn.shop.example:8443/chair.jpg',
      `https://cdn.shop.example/${'a'.repeat(2048)}.jpg`,
    ]) {
      expect(sharedImageUrl(value)).toBeNull();
    }
  });
});
