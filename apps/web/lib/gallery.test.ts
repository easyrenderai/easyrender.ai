import { createTranslator } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import en from '@/messages/en.json';

// Public renders as production had them on 2026-11-28: one good piece, a QA test, an off-topic
// part and an untitled armchair. Every one of them is public, ready and has a model.
const publicRenders = vi.hoisted((): { id: string; name: string | null; prompt: null }[] => [
  { id: 'cmwnii1e9000108l4j634q4sw', name: null, prompt: null },
  { id: 'cmwi1npvn000208icoqiocj67', name: null, prompt: null },
  { id: 'cmwf2wye8000108l4o3bg8755', name: 'QA armchair (signed in)', prompt: null },
  { id: 'cmwceijqd000007l23vfjeftv', name: 'Wooden table', prompt: null },
]);

vi.mock('server-only', () => ({}));
vi.mock('@easyrender/core', () => ({
  listPublicRenders: async () => publicRenders,
  listPublicRendersByIds: async (ids: string[]) =>
    publicRenders.filter((render) => ids.includes(render.id)),
}));
vi.mock('next-intl/server', () => ({
  getTranslations: async (namespace: string) =>
    createTranslator({ locale: 'en', messages: en, namespace: namespace as 'Showcase' }),
}));

describe('public gallery', () => {
  it('lists only the curated pieces, never every public render', async () => {
    const { getGallery } = await import('./gallery');
    const items = await getGallery();
    expect(items.map((item) => item.href)).toEqual([
      '/r/demo-swivel-chair',
      '/r/cmwceijqd000007l23vfjeftv',
      '/r/demo-coffee-table',
      '/r/demo-clay-vase',
    ]);
    expect(items.map((item) => item.title)).not.toContain(en.Showcase.untitled);
    expect(items.map((item) => item.title).join(' ')).not.toMatch(/\bQA\b/);
  });

  it('drops a featured render once its owner makes it private', async () => {
    const { getGallery } = await import('./gallery');
    const table = publicRenders.splice(3, 1);
    try {
      const hrefs = (await getGallery()).map((item) => item.href);
      expect(hrefs).toEqual(['/r/demo-swivel-chair', '/r/demo-coffee-table', '/r/demo-clay-vase']);
    } finally {
      publicRenders.push(...table);
    }
  });
});
