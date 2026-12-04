import { db } from '@easyrender/db';
import { afterAll, describe, expect, it } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const run = describe.skipIf(!url);

run('render actions: rename, archive, delete (real database)', () => {
  const load = async () => ({
    actions: await import('./render-actions'),
    read: await import('./renders-read'),
  });
  const newUser = async () => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 50 } });
    return id;
  };
  const newRender = async (userId: string, data: Record<string, unknown> = {}) =>
    (
      await db().render.create({
        data: { userId, sourceKey: 'fake:photo.jpg', status: 'ready', ...data },
      })
    ).id;

  afterAll(async () => {
    await db().$disconnect();
  });

  it('renames a render, trimming the name, and clears it with null', async () => {
    const { actions } = await load();
    const userId = await newUser();
    const id = await newRender(userId);
    expect(await actions.renameRender(userId, id, '  Oak   table ')).toEqual({
      id,
      name: 'Oak table',
    });
    expect((await db().render.findUniqueOrThrow({ where: { id } })).name).toBe('Oak table');
    expect((await actions.renameRender(userId, id, null)).name).toBeNull();
  });

  it("does not rename, archive or delete someone else's render", async () => {
    const { actions } = await load();
    const owner = await newUser();
    const other = await newUser();
    const id = await newRender(owner);
    await expect(actions.renameRender(other, id, 'Mine')).rejects.toMatchObject({ status: 404 });
    expect(await actions.setArchived(other, [id], true)).toBe(0);
    await expect(actions.deleteRender(other, id)).rejects.toMatchObject({ status: 404 });
    const stored = await db().render.findUniqueOrThrow({ where: { id } });
    expect(stored.name).toBeNull();
    expect(stored.archivedAt).toBeNull();
    expect(stored.deletedAt).toBeNull();
  });

  it('folds failed renders out of the side list into one count, for the owner only', async () => {
    const { actions, read } = await load();
    const userId = await newUser();
    const other = await newUser();
    const ok = await newRender(userId);
    const failed = await newRender(userId, { status: 'failed' });
    const archived = await newRender(userId, { status: 'failed' });
    await newRender(other, { status: 'failed' });
    await actions.setArchived(userId, [archived], true);

    const latest = await read.listRenders(userId, 12, { isFailedHidden: true });
    expect(latest.map((r) => r.id)).toEqual([ok]);
    expect((await read.listRenders(userId)).map((r) => r.id).sort()).toEqual([ok, failed].sort());
    expect(await read.listFailedRenderIds(userId)).toEqual([failed]);
  });

  it('archives out of the lists and brings the render back on unarchive', async () => {
    const { actions, read } = await load();
    const userId = await newUser();
    const keep = await newRender(userId);
    const hide = await newRender(userId, { status: 'failed' });

    expect(await actions.setArchived(userId, [hide], true)).toBe(1);
    expect((await read.listRenders(userId)).map((r) => r.id)).toEqual([keep]);
    expect((await read.listLibrary(userId)).map((r) => r.id)).toEqual([keep]);
    expect((await read.listArchivedRenders(userId)).map((r) => r.id)).toEqual([hide]);
    expect(await read.countArchivedRenders(userId)).toBe(1);
    // Still readable by its owner: archive only hides it from the lists.
    expect((await read.getRender(hide, { userId })).id).toBe(hide);
    // Archiving twice changes nothing.
    expect(await actions.setArchived(userId, [hide], true)).toBe(0);

    expect(await actions.setArchived(userId, [hide], false)).toBe(1);
    expect((await read.listRenders(userId)).map((r) => r.id).sort()).toEqual([keep, hide].sort());
    expect(await read.countArchivedRenders(userId)).toBe(0);
  });

  it('leaves a render that is still being drawn alone', async () => {
    const { actions } = await load();
    const userId = await newUser();
    const id = await newRender(userId, { status: 'rendering' });
    expect(await actions.setArchived(userId, [id], true)).toBe(0);
    await expect(actions.deleteRender(userId, id)).rejects.toMatchObject({
      status: 409,
      code: 'render_busy',
    });
    expect((await db().render.findUniqueOrThrow({ where: { id } })).deletedAt).toBeNull();
  });

  it('deletes a render from every read and stops its public and shared links, but keeps the ledger', async () => {
    const { actions, read } = await load();
    const userId = await newUser();
    const id = await newRender(userId, {
      isPublic: true,
      isLinkShared: true,
      glbKey: 'fake:m.glb',
    });
    await db().creditLedger.create({
      data: { userId, delta: -64, reason: 'render', idempotencyKey: `spend:${id}`, renderId: id },
    });
    const balance = (await db().user.findUniqueOrThrow({ where: { id: userId } })).credits;

    await actions.deleteRender(userId, id);

    await expect(read.getRender(id, { userId })).rejects.toMatchObject({ status: 404 });
    await expect(read.getRender(id, { anonId: 'someone-else' })).rejects.toMatchObject({
      status: 404,
    });
    expect(await read.listPublicRendersByIds([id])).toEqual([]);
    expect((await read.listRenders(userId)).map((r) => r.id)).not.toContain(id);
    expect((await read.listLibrary(userId)).map((r) => r.id)).not.toContain(id);
    expect((await read.listRenderPage(userId)).renders.map((r) => r.id)).not.toContain(id);
    expect((await read.getDashboardStats(userId)).total).toBe(0);
    await expect(actions.renameRender(userId, id, 'Back')).rejects.toMatchObject({ status: 404 });

    // The row, its ledger entry and the owner's balance are untouched.
    const stored = await db().render.findUniqueOrThrow({ where: { id } });
    expect(stored.deletedAt).not.toBeNull();
    expect(stored.isPublic).toBe(false);
    expect(stored.isLinkShared).toBe(false);
    expect(await db().creditLedger.count({ where: { renderId: id } })).toBe(1);
    expect((await db().user.findUniqueOrThrow({ where: { id: userId } })).credits).toBe(balance);
  });
});
