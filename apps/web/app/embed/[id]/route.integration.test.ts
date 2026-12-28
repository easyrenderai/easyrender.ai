import { db } from '@easyrender/db';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { GET } from './route';

// next-intl's server functions only run inside Next.js; the test reads the same message files.
vi.mock('next-intl/server', () => ({
  getTranslations: async ({ locale, namespace }: { locale: string; namespace: string }) => {
    const { default: messages } = await import(`../../../messages/${locale}.json`);
    return (key: string) => messages[namespace][key];
  },
}));

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Local test database only');
  process.env.DATABASE_URL = url;
}

const open = (id: string, headers?: HeadersInit) =>
  GET(new Request(`http://localhost:3000/embed/${id}?lang=es`, { headers }), {
    params: Promise.resolve({ id }),
  });

describe.skipIf(!url)('the model a shop frames in its product page', () => {
  const anonId = `embed-${Date.now()}`;
  const newRender = (data: { isLinkShared: boolean }) =>
    db().render.create({
      data: {
        prompt: 'chair',
        sourceKey: 'fake:photo.jpg',
        anonId,
        name: 'Silla',
        status: 'ready',
        glbKey: 'fake:m.glb',
        ...data,
      },
    });

  afterAll(async () => {
    await db().render.deleteMany({ where: { anonId } });
    await db().$disconnect();
  });

  it('shows a model the store shares', async () => {
    const { id } = await newRender({ isLinkShared: true });
    const response = await open(id);
    expect(response.status).toBe(200);
    expect(response.headers.get('set-cookie')).toBeNull();
    expect(await response.text()).toContain(`/api/renders/${id}/model?view=1`);
  });

  it('never shows a private model, not even to the browser that made it', async () => {
    const { id } = await newRender({ isLinkShared: false });
    const response = await open(id, { cookie: `er_anon=${anonId}` });
    expect(response.status).toBe(404);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.text()).not.toContain('/model');
  });

  it('answers 404 for a model that is not there', async () => {
    expect((await open('nope')).status).toBe(404);
  });
});
