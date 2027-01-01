import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const run = describe.skipIf(!url);

run('saving a model built on a computer (real database)', () => {
  let glb: Uint8Array;
  let photo: Uint8Array;
  const load = async () => ({
    ...(await import('./local-models')),
    ...(await import('./uploads')),
    ...(await import('./renders')),
    ...(await import('./render-actions')),
    ...(await import('./storage')),
  });
  const newActor = async () => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 7 } });
    return { userId: id };
  };
  const streamOf = (bytes: Uint8Array) => new Response(Buffer.from(bytes)).body;
  const upload = async (actor: { userId: string }, bytes = glb) => {
    const api = await load();
    const model = await api.startLocalModelUpload(actor, bytes.byteLength);
    await api.receiveLocalModelFile(model.id, actor, streamOf(bytes));
    const picture = await api.createUploadedImage(actor, photo, 'image/png');
    return { modelUploadId: model.id, photoUploadId: picture.id, key: 'job-1', name: ' Chair ' };
  };

  beforeAll(async () => {
    vi.stubEnv('S3_BUCKET', '');
    vi.stubEnv('VERCEL', '');
    vi.stubEnv('DATA_DIR', await mkdtemp(join(tmpdir(), 'er-local-models-')));
    const showcase = new URL('../../../apps/web/public/showcase/', import.meta.url);
    const { readdir } = await import('node:fs/promises');
    const name = (await readdir(showcase)).find((file) => file.endsWith('.glb')) as string;
    glb = new Uint8Array(await readFile(new URL(name, showcase)));
    const raw = Buffer.alloc(800 * 600 * 3);
    for (let y = 0; y < 600; y++)
      for (let x = 0; x < 800; x++)
        raw.set(
          [x > 200 && x < 600 ? 30 : 235, Math.round((y / 600) * 255), 150],
          (y * 800 + x) * 3,
        );
    photo = new Uint8Array(
      await sharp(raw, { raw: { width: 800, height: 600, channels: 3 } })
        .png()
        .toBuffer(),
    );
  });

  afterAll(async () => {
    vi.unstubAllEnvs();
    await db().$disconnect();
  });

  it('adds a finished private model to the Library and charges nothing', async () => {
    const api = await load();
    const actor = await newActor();
    const input = await upload(actor);
    const { render, isNew } = await api.saveLocalModel(actor, input);
    expect(isNew).toBe(true);
    expect(render).toMatchObject({
      status: 'ready',
      source: 'studio',
      name: 'Chair',
      credits: 0,
      isPublic: false,
      isLinkShared: false,
    });
    expect(await api.getFile(render.glbKey as string)).toEqual(glb);
    expect((await api.getFile(render.sourceKey)).byteLength).toBeGreaterThan(0);
    expect((await api.listLibrary(actor.userId)).map((item) => item.id)).toEqual([render.id]);
    const user = await db().user.findUniqueOrThrow({ where: { id: actor.userId } });
    expect(user.credits).toBe(7);
    expect(await db().creditLedger.count({ where: { userId: actor.userId } })).toBe(0);
    // The temporary copy is gone at once.
    expect(await db().imageUpload.count({ where: { id: input.modelUploadId } })).toBe(0);
  });

  it('makes one render when the same build is saved twice, and a new one after a delete', async () => {
    const api = await load();
    const actor = await newActor();
    const [a, b] = [await upload(actor), await upload(actor)];
    const both = await Promise.all([api.saveLocalModel(actor, a), api.saveLocalModel(actor, b)]);
    expect(both[0].render.id).toBe(both[1].render.id);
    expect(both.filter((item) => item.isNew)).toHaveLength(1);

    await api.deleteRender(actor.userId, both[0].render.id);
    const again = await api.saveLocalModel(actor, await upload(actor));
    expect(again.isNew).toBe(true);
    expect(again.render.id).not.toBe(both[0].render.id);
  });

  it('refuses a file that is not a model, says why, and stores nothing', async () => {
    const api = await load();
    const actor = await newActor();
    const input = await upload(actor, new Uint8Array(30_000).fill(65));
    await expect(api.saveLocalModel(actor, input)).rejects.toMatchObject({
      status: 422,
      code: 'glb_invalid',
    });
    expect(await db().render.count({ where: { userId: actor.userId } })).toBe(0);
  });

  it("never reads or saves another person's upload", async () => {
    const api = await load();
    const [owner, other] = [await newActor(), await newActor()];
    const theirs = await upload(owner);
    const mine = await upload(other);
    await expect(
      api.saveLocalModel(other, { ...mine, modelUploadId: theirs.modelUploadId }),
    ).rejects.toMatchObject({ status: 404 });
    await expect(
      api.saveLocalModel(other, { ...mine, photoUploadId: theirs.photoUploadId }),
    ).rejects.toMatchObject({ status: 404 });
    await expect(
      api.receiveLocalModelFile(theirs.modelUploadId, other, streamOf(glb)),
    ).rejects.toMatchObject({ status: 404 });
    // A model cannot stand in for a photo.
    await expect(
      api.saveLocalModel(other, { ...mine, photoUploadId: mine.modelUploadId }),
    ).rejects.toMatchObject({ status: 404 });
  });

  it('refuses a file of another size than announced, too large, or sent signed out', async () => {
    const api = await load();
    const actor = await newActor();
    const { id } = await api.startLocalModelUpload(actor, 10);
    for (const size of [9, 11])
      await expect(
        api.receiveLocalModelFile(id, actor, streamOf(new Uint8Array(size))),
      ).rejects.toMatchObject({ code: 'upload_incomplete' });
    await expect(api.startLocalModelUpload(actor, 41 * 1024 * 1024)).rejects.toMatchObject({
      status: 413,
    });
    for (const size of [0, -1, 1.5, '10', null])
      await expect(api.startLocalModelUpload(actor, size)).rejects.toMatchObject({ status: 400 });
    await expect(api.startLocalModelUpload({ anonId: 'a' }, 10)).rejects.toMatchObject({
      status: 401,
    });
  });

  it('stops at the number of models one account may keep', async () => {
    const api = await load();
    const actor = await newActor();
    const input = await upload(actor);
    await db().render.createMany({
      data: Array.from({ length: api.MAX_LOCAL_MODELS }, () => ({
        userId: actor.userId,
        sourceKey: 'fake:photo.jpg',
        source: 'studio',
      })),
    });
    const refusal = { status: 409, code: 'local_model_limit' };
    await expect(api.startLocalModelUpload(actor, 10)).rejects.toMatchObject(refusal);
    await expect(api.saveLocalModel(actor, input)).rejects.toMatchObject(refusal);
  });
});
