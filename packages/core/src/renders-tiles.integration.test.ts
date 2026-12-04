import { createHash } from 'node:crypto';
import { db } from '@easyrender/db';
import { DEFAULT_HARNESS, TILE_REDRAW_CREDITS } from '@easyrender/harness';
import sharp from 'sharp';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Replicate and storage are faked with real pictures, so the checks, the pasting and the
// database transitions are the real code; only the model's answer is scripted.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

type Plan = { status: string };
const fake = vi.hoisted(() => ({
  files: new Map<string, Uint8Array>(),
  outputs: new Map<string, Uint8Array>(),
  plans: new Map<string, Plan>(),
  starts: [] as { path: string; body: { input?: Record<string, unknown> } }[],
  counter: 0,
  next: [] as string[],
  startError: null as Error | null,
  make: (() => new Uint8Array()) as () => Uint8Array,
}));

vi.mock('@easyrender/harness', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness')>()),
  loadHarness: async () => DEFAULT_HARNESS,
  download: async (url: string) => fake.outputs.get(url) ?? new Uint8Array(),
  createReplicate: () => ({
    upload: async () => `https://replicate.test/file/${++fake.counter}`,
    start: async (path: string, body: { input?: Record<string, unknown> }) => {
      if (fake.startError) throw fake.startError;
      fake.starts.push({ path, body });
      const id = `pred_${crypto.randomUUID()}`;
      const status = fake.next.shift() ?? 'succeeded';
      fake.plans.set(id, { status });
      if (status === 'succeeded') fake.outputs.set(`https://replicate.test/out/${id}`, fake.make());
      return { id };
    },
    get: async (id: string) => ({
      id,
      status: (fake.plans.get(id) as Plan).status,
      output: `https://replicate.test/out/${id}`,
      error: (fake.plans.get(id) as Plan).status === 'failed' ? 'model error' : null,
    }),
  }),
}));

vi.mock('./storage', () => ({
  getFile: async (key: string) => fake.files.get(key) ?? new Uint8Array(),
  putFile: async (path: string, bytes: Uint8Array) => {
    const key = `fake:${path}:${fake.files.size}`;
    fake.files.set(key, bytes);
    return key;
  },
}));

type Rgb = [number, number, number];

// A striped rectangle on a backdrop; stripes give it edges to measure.
async function picture(size: number, box: number, colour: Rgb) {
  const data = Buffer.alloc(size * size * 3, 255);
  const left = Math.round((size - box) / 2);
  for (let y = left; y < left + box; y++) {
    for (let x = left; x < left + box; x++) {
      const k = Math.floor(x / 8) % 2 === 0 ? 0.6 : 1;
      const i = (y * size + x) * 3;
      for (let c = 0; c < 3; c++) data[i + c] = (colour[c] as number) * k;
    }
  }
  return new Uint8Array(
    await sharp(data, { raw: { width: size, height: size, channels: 3 } })
      .png()
      .toBuffer(),
  );
}

const CELL = 300;
const white = async (size: number) =>
  new Uint8Array(
    await sharp({ create: { width: size, height: size, channels: 3, background: '#fff' } })
      .png()
      .toBuffer(),
  );

// A 3x3 sheet whose cells all differ.
async function sheet() {
  const cells = await Promise.all(
    Array.from({ length: 9 }, async (_, index) => ({
      input: Buffer.from(await picture(CELL, 150 + index * 10, [180, 90, 40])),
      left: (index % 3) * CELL,
      top: Math.floor(index / 3) * CELL,
    })),
  );
  return new Uint8Array(
    await sharp({ create: { width: CELL * 3, height: CELL * 3, channels: 3, background: '#fff' } })
      .composite(cells)
      .png()
      .toBuffer(),
  );
}

// One hash per cell, to tell which cells of a sheet changed.
async function cellHashes(bytes: Uint8Array) {
  const raw = await sharp(bytes).removeAlpha().raw().toBuffer();
  const size = CELL * 3;
  return Array.from({ length: 9 }, (_, index) => {
    const hash = createHash('sha1');
    for (let y = 0; y < CELL; y++) {
      const start = ((Math.floor(index / 3) * CELL + y) * size + (index % 3) * CELL) * 3;
      hash.update(raw.subarray(start, start + CELL * 3));
    }
    return hash.digest('hex');
  });
}

const run = describe.skipIf(!url);

run(
  'redrawing tiles of the angle sheet (real database, scripted model)',
  { timeout: 20_000 },
  () => {
    const load = async () => ({
      tiles: await import('./renders-tiles'),
      renders: await import('./renders'),
    });
    const newUser = async (credits: number) => {
      const id = `u_${Math.random().toString(36).slice(2)}`;
      await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits } });
      return id;
    };
    const balance = async (id: string) =>
      (await db().user.findUniqueOrThrow({ where: { id } })).credits;
    let original: Uint8Array;

    // A preview whose sheet is ready, owned by `userId`.
    const preview = async (userId: string) => {
      const key = `fake:sheet:${Math.random()}`;
      fake.files.set(key, original);
      fake.files.set('src.png', await picture(800, 400, [180, 90, 40]));
      return db().render.create({
        data: {
          userId,
          sourceKey: 'src.png',
          sheetKey: key,
          status: 'preview_ready',
          name: 'Armchair',
        },
      });
    };
    const currentSheet = async (id: string) =>
      fake.files.get(
        (await db().render.findUniqueOrThrow({ where: { id } })).sheetKey as string,
      ) as Uint8Array;
    const settle = async (id: string, userId: string) => {
      const { renders } = await load();
      for (let i = 0; i < 5; i++) {
        await db().$executeRaw`UPDATE "Render" SET "pollAfter" = NULL WHERE "id" = ${id}`;
        const render = await renders.getRender(id, { userId });
        if (!render.drawingTiles?.length) return render;
      }
      throw new Error('still drawing');
    };
    const pin = { note: 'The seat edge is too flat', x: 0.6, y: 0.4 };

    beforeEach(async () => {
      fake.files.clear();
      fake.outputs.clear();
      fake.plans.clear();
      fake.starts.length = 0;
      fake.next = [];
      fake.startError = null;
      process.env.REPLICATE_API_TOKEN = 'test';
      original = await sheet();
      const redraw = await picture(1024, 700, [200, 70, 30]);
      fake.make = () => redraw;
    });

    afterAll(async () => {
      await db().$disconnect();
    });

    it('draws one tile again from the photo, the tile and the marks, and changes only that cell', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      const started = await renders.redrawSheetTiles(render.id, { userId }, [
        { tile: 1, comments: [pin] },
      ]);
      expect(started.status).toBe('preview_ready');
      expect(started.drawingTiles).toEqual([1]);
      expect(await balance(userId)).toBe(100 - TILE_REDRAW_CREDITS);
      expect(fake.starts).toHaveLength(1);
      const input = fake.starts[0]?.body.input as { image_input: string[]; prompt: string };
      expect(input.image_input).toHaveLength(3);
      expect(input.prompt).toContain('front-right');
      expect(input.prompt).toContain('The seat edge is too flat');

      const done = await settle(render.id, userId);
      expect(done.status).toBe('preview_ready');
      const before = await cellHashes(original);
      const after = await cellHashes(await currentSheet(render.id));
      expect(after.map((hash, index) => hash !== before[index])).toEqual(
        before.map((_, index) => index === 1),
      );
      const row = await db().sheetTile.findFirstOrThrow({ where: { renderId: render.id } });
      expect(row.status).toBe('done');
      expect(
        (await db().renderEdit.findMany({ where: { renderId: render.id } })).map((e) => e.kind),
      ).toEqual(['sheet_tile']);
      // The paid redraw is not part of what the 3D build charges.
      expect((await db().render.findUniqueOrThrow({ where: { id: render.id } })).credits).toBe(0);
    });

    it('draws a tile again with no comment, without marks', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      await renders.redrawSheetTiles(render.id, { userId }, [{ tile: 8, comments: [] }]);
      const input = fake.starts[0]?.body.input as { image_input: string[] };
      expect(input.image_input).toHaveLength(2);
      expect((await settle(render.id, userId)).status).toBe('preview_ready');
    });

    it('refunds a tile the model failed to draw and leaves the sheet alone', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      fake.next = ['failed'];
      await renders.redrawSheetTiles(render.id, { userId }, [{ tile: 3, comments: [pin] }]);
      await settle(render.id, userId);
      expect(await balance(userId)).toBe(100);
      expect(await cellHashes(await currentSheet(render.id))).toEqual(await cellHashes(original));
      expect(
        (await db().sheetTile.findFirstOrThrow({ where: { renderId: render.id } })).status,
      ).toBe('failed');
      expect(
        (await db().renderEdit.findMany({ where: { renderId: render.id } }))
          .map((e) => e.kind)
          .sort(),
      ).toEqual(['sheet_tile', 'sheet_tile_refund']);
    });

    it('refunds a tile that came back empty instead of pasting it', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      const blank = await white(1024);
      fake.make = () => blank;
      await renders.redrawSheetTiles(render.id, { userId }, [{ tile: 0, comments: [pin] }]);
      await settle(render.id, userId);
      expect(await balance(userId)).toBe(100);
      expect(await cellHashes(await currentSheet(render.id))).toEqual(await cellHashes(original));
    });

    it('refunds every tile when the provider refuses to start, and says so', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      const { ProviderRequestError } = await import('@easyrender/harness');
      fake.startError = new ProviderRequestError('rejected', false, 422);
      await expect(
        renders.redrawSheetTiles(render.id, { userId }, [
          { tile: 0, comments: [pin] },
          { tile: 2, comments: [] },
        ]),
      ).rejects.toMatchObject({ code: 'upstream', status: 502 });
      expect(await balance(userId)).toBe(100);
      expect(
        await db().sheetTile.count({ where: { renderId: render.id, status: 'drawing' } }),
      ).toBe(0);
    });

    it('pastes two tiles that finish together without losing either', async () => {
      const { renders, tiles } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      await renders.redrawSheetTiles(render.id, { userId }, [
        { tile: 2, comments: [pin] },
        { tile: 6, comments: [pin] },
      ]);
      expect(await balance(userId)).toBe(100 - 2 * TILE_REDRAW_CREDITS);
      await Promise.all([tiles.advanceSheetTiles(render.id), tiles.advanceSheetTiles(render.id)]);
      const before = await cellHashes(original);
      const after = await cellHashes(await currentSheet(render.id));
      expect(after.map((hash, index) => hash !== before[index])).toEqual(
        before.map((_, index) => index === 2 || index === 6),
      );
      expect(await db().sheetTile.count({ where: { renderId: render.id, status: 'done' } })).toBe(
        2,
      );
    });

    it('refuses a tile that is already being drawn, and holds back a build and a whole-sheet redraw', async () => {
      const { renders } = await load();
      const userId = await newUser(500);
      const render = await preview(userId);
      fake.next = ['processing'];
      await renders.redrawSheetTiles(render.id, { userId }, [{ tile: 4, comments: [pin] }]);
      await expect(
        renders.redrawSheetTiles(render.id, { userId }, [{ tile: 4, comments: [] }]),
      ).rejects.toMatchObject({ code: 'tile_busy' });
      await expect(renders.startBuild(render.id, { userId })).rejects.toMatchObject({
        code: 'tile_busy',
      });
      await expect(renders.redrawSheet(render.id, { userId }, 'fix it')).rejects.toMatchObject({
        code: 'tile_busy',
      });
      // Another tile of the same sheet can still be drawn.
      const other = await renders.redrawSheetTiles(render.id, { userId }, [
        { tile: 5, comments: [] },
      ]);
      expect(other.drawingTiles).toEqual([4, 5]);
      expect(await balance(userId)).toBe(500 - 2 * TILE_REDRAW_CREDITS);
    });

    it('charges nothing and starts nothing when the balance is short', async () => {
      const { renders } = await load();
      const userId = await newUser(TILE_REDRAW_CREDITS);
      const render = await preview(userId);
      await expect(
        renders.redrawSheetTiles(render.id, { userId }, [
          { tile: 0, comments: [] },
          { tile: 1, comments: [] },
        ]),
      ).rejects.toBeDefined();
      expect(await balance(userId)).toBe(TILE_REDRAW_CREDITS);
      expect(await db().sheetTile.count({ where: { renderId: render.id } })).toBe(0);
      expect(fake.starts).toHaveLength(0);
    });

    it("only lets the owner redraw a render's tiles", async () => {
      const { renders } = await load();
      const owner = await newUser(100);
      const other = await newUser(100);
      const render = await preview(owner);
      await expect(
        renders.redrawSheetTiles(render.id, { userId: other }, [{ tile: 0, comments: [] }]),
      ).rejects.toMatchObject({ status: 404 });
      expect(await balance(other)).toBe(100);
    });

    it('refuses tiles that do not exist, repeat, or carry a note the harness rejects', async () => {
      const { renders } = await load();
      const userId = await newUser(100);
      const render = await preview(userId);
      const actor = { userId };
      await expect(renders.redrawSheetTiles(render.id, actor, [])).rejects.toMatchObject({
        code: 'bad_tiles',
      });
      await expect(
        renders.redrawSheetTiles(render.id, actor, [{ tile: 9, comments: [] }]),
      ).rejects.toMatchObject({ code: 'bad_tiles' });
      await expect(
        renders.redrawSheetTiles(render.id, actor, [
          { tile: 1, comments: [] },
          { tile: 1, comments: [] },
        ]),
      ).rejects.toMatchObject({ code: 'bad_tiles' });
      expect(await balance(userId)).toBe(100);
    });

    it('refunds a tile whose start never reached the model once it is overdue', async () => {
      const { tiles } = await load();
      const userId = await newUser(0);
      const render = await preview(userId);
      await db().sheetTile.create({
        data: {
          renderId: render.id,
          tile: 7,
          comments: [],
          credits: TILE_REDRAW_CREDITS,
          createdAt: new Date(Date.now() - 10 * 60 * 1000),
        },
      });
      await tiles.advanceSheetTiles(render.id);
      expect(await balance(userId)).toBe(TILE_REDRAW_CREDITS);
      expect(
        (await db().sheetTile.findFirstOrThrow({ where: { renderId: render.id } })).status,
      ).toBe('failed');
      // A second pass does not refund it again.
      await tiles.advanceSheetTiles(render.id);
      expect(await balance(userId)).toBe(TILE_REDRAW_CREDITS);
    });
  },
);
