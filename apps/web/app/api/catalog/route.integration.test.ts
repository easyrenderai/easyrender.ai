import { deleteRender } from '@easyrender/core';
import { db } from '@easyrender/db';
import { afterAll, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const actor = vi.hoisted(() => ({ userId: '' }));
vi.mock('server-only', () => ({}));
vi.mock('@/lib/actor', () => ({ resolveActor: async () => ({ ...actor, anonId: null }) }));

const run = describe.skipIf(!url);

run('GET /api/catalog (real database)', () => {
  afterAll(async () => {
    await db().$disconnect();
  });

  it('tells the plugin to drop the buttons of a product whose model was deleted', async () => {
    const { GET } = await import('./route');
    const userId = `u_${Math.random().toString(36).slice(2)}`;
    actor.userId = userId;
    await db().user.create({ data: { id: userId, name: 'T', email: `${userId}@example.com` } });
    const render = await db().render.create({
      data: {
        userId,
        status: 'ready',
        glbKey: 'fake:model.glb',
        sourceKey: 'fake:photo.jpg',
        isLinkShared: true,
      },
    });
    await db().catalogItem.create({
      data: {
        userId,
        platform: 'woocommerce',
        store: 'shop.test',
        externalId: '12',
        title: 'Oak chair',
        imageUrl: 'https://shop.test/12.jpg',
        state: 'ready',
        renderId: render.id,
      },
    });
    const read = async () => {
      const response = await GET(
        new Request('https://easyrender.test/api/catalog?platform=woocommerce&store=shop.test'),
      );
      expect(response.status).toBe(200);
      return (await response.json()).items[0];
    };

    expect(await read()).toMatchObject({ state: 'ready', renderId: render.id });
    await deleteRender(userId, render.id);
    expect(await read()).toMatchObject({ state: 'failed', renderId: null, arUrl: null });
  });
});
