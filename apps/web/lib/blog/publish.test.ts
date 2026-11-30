import { describe, expect, it } from 'vitest';
import { readPosts } from './posts';
import { publishRefresh } from './publish';

describe('publishRefresh', () => {
  it('warms a guide on its publication day, with its hub, sitemaps and llms.txt', () => {
    const post = readPosts('es').find(
      (entry) => entry.slug === 'iluminacion-fotografia-de-producto',
    );
    expect(post).toBeDefined();
    const day = new Date(Date.parse(post?.date ?? '') + 5 * 60 * 1000);
    const { stale, warm } = publishRefresh(day);
    expect(warm).toContain(post?.path);
    expect(warm).toEqual(
      expect.arrayContaining(['/es/guias', '/sitemap-es.xml', '/sitemap.xml', '/llms.txt']),
    );
    // The older Spanish guides are refreshed too: their link to the new guide stops being text.
    expect(stale).toContain('/es/guias/como-hacer-un-modelo-3d');
  });

  it('does nothing on a day with no new guide', () => {
    expect(publishRefresh(new Date('2030-01-01T00:05:00Z'))).toEqual({ stale: [], warm: [] });
  });
});
