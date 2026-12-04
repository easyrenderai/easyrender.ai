import { db } from '@easyrender/db';
import { afterAll, describe, expect, it } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const run = describe.skipIf(!url);

run('featured gallery renders (real database)', () => {
  const load = async () => import('./renders-read');
  const newUser = async () => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 0 } });
    return id;
  };
  const newRender = async (
    userId: string,
    data: { isPublic: boolean; status: 'ready' | 'preview_ready'; glbKey: string | null },
  ) => (await db().render.create({ data: { userId, sourceKey: 'fake:photo.jpg', ...data } })).id;

  afterAll(async () => {
    await db().$disconnect();
  });

  it('returns only the picked renders that are public and finished', async () => {
    const { listPublicRendersByIds } = await load();
    const userId = await newUser();
    const picked = await newRender(userId, { isPublic: true, status: 'ready', glbKey: 'k.glb' });
    const hidden = await newRender(userId, { isPublic: false, status: 'ready', glbKey: 'k.glb' });
    const unfinished = await newRender(userId, {
      isPublic: true,
      status: 'preview_ready',
      glbKey: null,
    });
    const notPicked = await newRender(userId, { isPublic: true, status: 'ready', glbKey: 'k.glb' });

    const listed = await listPublicRendersByIds([picked, hidden, unfinished]);
    expect(listed.map((render) => render.id)).toEqual([picked]);
    expect(listed.map((render) => render.id)).not.toContain(notPicked);
    expect(await listPublicRendersByIds([])).toEqual([]);
  });
});
