import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { db } from '@easyrender/db';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Replicate and storage are faked. Each download waits until the test lets it go, so the test sees
// how many models are in memory at the same time.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const downloads = vi.hoisted(() => ({
  open: [] as { url: string; release: () => void; fail: (error: Error) => void }[],
  started: [] as string[],
  current: 0,
  most: 0,
}));
const isBadModel = vi.hoisted(() => ({ value: false }));

vi.mock('@easyrender/harness', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness')>()),
  checkGlb: () =>
    isBadModel.value
      ? { ok: false, code: 'flat', message: 'flat', warnings: [], measures: {} }
      : { ok: true, warnings: [], measures: { bytes: 50000 } },
  download: async (from: string) => {
    downloads.started.push(from);
    downloads.current += 1;
    downloads.most = Math.max(downloads.most, downloads.current);
    try {
      await new Promise<void>((release, fail) =>
        downloads.open.push({ url: from, release: () => release(), fail }),
      );
    } finally {
      downloads.current -= 1;
    }
    return new Uint8Array(50000);
  },
  createReplicate: () => ({
    upload: vi.fn(),
    start: vi.fn(),
    get: async (id: string) => ({
      status: 'succeeded',
      output: `https://provider.invalid/${id}.glb`,
    }),
  }),
}));
vi.mock('./storage', () => ({
  getFile: async () => new Uint8Array([1]),
  putFile: async (path: string) => `fake:${path}`,
}));
vi.mock('./report', () => ({ reportError: vi.fn() }));

const run = describe.skipIf(!url);

run('finished builds on a server with one model slot (real database)', () => {
  const load = () => import('./renders');
  const users: string[] = [];
  const newUser = async () => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    users.push(id);
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 0 } });
    return id;
  };
  const building = (userId: string, tag: string) =>
    db().render.create({
      data: {
        userId,
        sourceKey: 'fake:source.jpg',
        status: 'rendering',
        credits: 35,
        buildPredictionId: `${tag}-${userId}`,
      },
    });
  const status = async (id: string) =>
    (await db().render.findUniqueOrThrow({ where: { id } })).status;
  const nextDownload = async () => {
    await vi.waitFor(() => expect(downloads.open.length).toBeGreaterThan(0), 5000);
    return downloads.open.shift() as (typeof downloads.open)[number];
  };

  beforeEach(() => {
    vi.stubEnv('MODEL_WORK_SLOTS', '1');
    vi.stubEnv('REPLICATE_API_TOKEN', 'test');
    Object.assign(downloads, { open: [], started: [], current: 0, most: 0 });
    isBadModel.value = false;
  });
  afterEach(async () => {
    vi.unstubAllEnvs();
    await db().render.deleteMany({ where: { userId: { in: users.splice(0) } } });
  });
  afterAll(async () => {
    await db().$disconnect();
  });

  it('finishes four builds that end together, one after the other', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const renders = await Promise.all(['a', 'b', 'c', 'd'].map((tag) => building(userId, tag)));
    const done = Promise.all(renders.map(({ id }) => advance(id, { isWaiting: true })));
    for (const _ of renders) (await nextDownload()).release();

    expect((await done).map((render) => render?.status)).toEqual(Array(4).fill('ready'));
    expect(downloads.most).toBe(1);
  });

  it('answers a page that polls at once, and works on the model only once', async () => {
    const { advance } = await load();
    const render = await building(await newUser(), 'polled');

    expect((await advance(render.id))?.status).toBe('rendering');
    expect((await advance(render.id))?.status).toBe('rendering');
    (await nextDownload()).release();

    await vi.waitFor(async () => expect(await status(render.id)).toBe('ready'), 5000);
    expect(downloads.started).toHaveLength(1);
  });

  it('does not time out a render while it waits in line', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const [first, second] = [await building(userId, 'first'), await building(userId, 'second')];
    await advance(first.id);
    await advance(second.id);
    await db().$executeRaw`UPDATE "Render" SET "updatedAt" = now() - interval '2 hours'
      WHERE id = ${second.id}`;

    expect((await advance(second.id))?.status).toBe('rendering');
    (await nextDownload()).release();
    (await nextDownload()).fail(new Error('dropped'));
    await vi.waitFor(async () => expect(await status(first.id)).toBe('ready'), 5000);
  });

  it('refunds a rejected model and moves on to the next in line', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const [bad, good] = [await building(userId, 'bad'), await building(userId, 'good')];
    await advance(bad.id);
    await advance(good.id);
    isBadModel.value = true;
    (await nextDownload()).release();
    await vi.waitFor(async () => expect(await status(bad.id)).toBe('failed'), 5000);
    isBadModel.value = false;
    (await nextDownload()).release();

    await vi.waitFor(async () => expect(await status(good.id)).toBe('ready'), 5000);
    const user = await db().user.findUniqueOrThrow({ where: { id: userId } });
    expect(user.credits).toBe(35);
  });

  describe('with a separate model worker', () => {
    const asked: string[] = [];
    let answer = 200;
    let workMs = 20;
    const worker = createServer((request, response) => {
      asked.push(`${request.method} ${request.url}`);
      setTimeout(() => response.writeHead(answer).end(), workMs);
    });

    beforeEach(async () => {
      asked.length = 0;
      answer = 200;
      workMs = 20;
      await new Promise<void>((resolve) => worker.listen(0, '127.0.0.1', resolve));
      const { port } = worker.address() as AddressInfo;
      vi.stubEnv('MODEL_WORKER_URL', `http://127.0.0.1:${port}`);
    });
    afterEach(async () => {
      worker.closeAllConnections();
      await new Promise((resolve) => worker.close(resolve));
    });

    it('hands the model over once and never loads it here', async () => {
      const { advance } = await load();
      const render = await building(await newUser(), 'handed');
      workMs = 1000;
      await Promise.all([advance(render.id), advance(render.id), advance(render.id)]);
      await advance(render.id, { isWaiting: true });

      await vi.waitFor(() => expect(asked.length).toBeGreaterThan(0), 5000);
      expect(new Set(asked)).toEqual(new Set([`POST /api/webhooks/replicate?render=${render.id}`]));
      expect(asked).toHaveLength(1);
      expect(downloads.started).toHaveLength(0);
    });

    it('asks again on the next poll when the worker failed', async () => {
      const { advance } = await load();
      const render = await building(await newUser(), 'retried');
      answer = 500;
      expect((await advance(render.id, { isWaiting: true }))?.status).toBe('rendering');
      await advance(render.id, { isWaiting: true });
      expect(asked).toHaveLength(2);
    });

    it('fails and refunds a render whose model the worker never manages', async () => {
      const { advance } = await load();
      const userId = await newUser();
      const render = await building(userId, 'hopeless');
      await db().$executeRaw`UPDATE "Render" SET "updatedAt" = now() - interval '2 hours'
        WHERE id = ${render.id}`;
      answer = 500;

      expect((await advance(render.id, { isWaiting: true }))?.status).toBe('failed');
      const user = await db().user.findUniqueOrThrow({ where: { id: userId } });
      expect(user.credits).toBe(35);
    });
  });
});
