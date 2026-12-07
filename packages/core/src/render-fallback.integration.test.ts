import { db } from '@easyrender/db';
import { ProviderRequestError } from '@easyrender/harness';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Replicate, Runway, storage and error reporting are faked; `advance`, `startBuild` and the refund
// are real. Covers the 3D build moving to the fallback provider when Replicate cannot build it.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const replicate = vi.hoisted(() => ({ get: vi.fn(), start: vi.fn() }));
const runway = vi.hoisted(() => ({ startMesh: vi.fn(), getTask: vi.fn() }));
const reported = vi.hoisted(() => ({ stages: [] as unknown[] }));

vi.mock('@easyrender/harness', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness')>()),
  checkGlb: () => ({ ok: true, warnings: [], measures: { bytes: 50000 } }),
  download: async () => new Uint8Array(50000),
  createReplicate: () => ({
    upload: async () => 'data:x',
    start: replicate.start,
    get: replicate.get,
  }),
  createRunway: () => runway,
}));
vi.mock('./storage', () => ({
  getFile: async () => new Uint8Array([1]),
  putFile: async (path: string) => `fake:${path}`,
}));
vi.mock('./report', () => ({
  reportError: (_error: unknown, context: Record<string, unknown>) => {
    reported.stages.push(context.stage);
  },
}));

const run = describe.skipIf(!url);
const MINUTE = 60 * 1000;
// Other suites leave renders in flight and the pass takes the oldest first; ages stay under the
// 45 minute timeout, and the clock runs behind so these renders sort before the others.
const CLOCK_OFFSET_MS = 10 * 24 * 60 * MINUTE;
const CREDITS = 35;

run('3D build fallback (real database)', () => {
  const load = () => import('./renders');
  const users: string[] = [];
  const newUser = async () => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    users.push(id);
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 0 } });
    return id;
  };
  const building = (userId: string, minutesAgo = 5) =>
    db().render.create({
      data: {
        userId,
        sourceKey: 'fake:source.jpg',
        status: 'rendering',
        credits: CREDITS,
        buildPredictionId: `pred-${userId}`,
        buildClaimedAt: new Date(Date.now() - minutesAgo * MINUTE),
        updatedAt: new Date(Date.now() - minutesAgo * MINUTE),
      },
    });
  const reload = (id: string) => db().render.findUniqueOrThrow({ where: { id } });
  const credits = async (userId: string) =>
    (await db().user.findUniqueOrThrow({ where: { id: userId } })).credits;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(Date.now() - CLOCK_OFFSET_MS));
    replicate.get.mockReset();
    replicate.start.mockReset();
    runway.startMesh.mockReset();
    runway.getTask.mockReset();
    reported.stages.length = 0;
    process.env.REPLICATE_API_TOKEN = 'test';
    process.env.RUNWAYML_API_SECRET = 'test';
  });

  afterEach(async () => {
    vi.useRealTimers();
    const ids = users.splice(0);
    await db().render.deleteMany({ where: { userId: { in: ids } } });
    await db().creditLedger.deleteMany({ where: { userId: { in: ids } } });
    await db().user.deleteMany({ where: { id: { in: ids } } });
  });

  afterAll(async () => {
    await db().$disconnect();
  });

  it('builds on the fallback when Replicate fails, and the buyer pays nothing more', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({
      id: render.buildPredictionId,
      status: 'failed',
      error: 'boom',
    });
    runway.startMesh.mockResolvedValue({ id: 'task-1' });

    const taken = await advance(render.id);

    expect(taken?.status).toBe('rendering');
    expect(runway.startMesh).toHaveBeenCalledTimes(1);
    expect((await reload(render.id)).quality).toMatchObject({
      buildFallback: { taskId: 'task-1' },
    });
    expect(await credits(userId)).toBe(0);

    // Polling again reads the Runway task, never starts a second one, and finishes the render.
    runway.getTask.mockResolvedValue({
      id: 'task-1',
      status: 'RUNNING',
    });
    expect((await advance(render.id))?.status).toBe('rendering');
    runway.getTask.mockResolvedValue({
      id: 'task-1',
      status: 'SUCCEEDED',
      output: ['https://provider.invalid/mesh'],
      cost: { credits: 30 },
    });
    const done = await advance(render.id);

    expect(done?.status).toBe('ready');
    expect(done?.glbKey).toBe('fake:models/model.glb');
    expect(done?.costUsd).toBeCloseTo(0.3);
    expect(runway.startMesh).toHaveBeenCalledTimes(1);
    expect(await credits(userId)).toBe(0);
  });

  it('fails and refunds once when the fallback fails too', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({ status: 'failed', error: 'boom' });
    runway.startMesh.mockResolvedValue({ id: 'task-2' });
    await advance(render.id);

    runway.getTask.mockResolvedValue({ id: 'task-2', status: 'FAILED', failureCode: 'INTERNAL' });
    const failed = await advance(render.id);
    await advance(render.id);

    expect(failed?.status).toBe('failed');
    expect(failed?.error).toContain('INTERNAL');
    expect(await credits(userId)).toBe(CREDITS);
  });

  it('refunds as before when no fallback is configured', async () => {
    process.env.RUNWAYML_API_SECRET = '';
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({ status: 'failed', error: 'boom' });

    expect((await advance(render.id))?.status).toBe('failed');

    expect(runway.startMesh).not.toHaveBeenCalled();
    expect(await credits(userId)).toBe(CREDITS);
  });

  it('does not send a photo the provider refused on content grounds to another provider', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({ status: 'failed', error: 'Flagged as sensitive (E005)' });

    expect((await advance(render.id))?.status).toBe('failed');

    expect(runway.startMesh).not.toHaveBeenCalled();
    expect(await credits(userId)).toBe(CREDITS);
  });

  it('fails an unreachable fallback start with a refund', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({ status: 'failed', error: 'boom' });
    runway.startMesh.mockRejectedValue(new ProviderRequestError('Runway POST: 400', false, 400));

    expect((await advance(render.id))?.status).toBe('failed');

    expect(await credits(userId)).toBe(CREDITS);
  });

  it('keeps an unknown fallback start, does not replay it, and refunds when it never resolves', async () => {
    const { advance } = await load();
    const userId = await newUser();
    const render = await building(userId);
    replicate.get.mockResolvedValue({ status: 'failed', error: 'boom' });
    runway.startMesh.mockRejectedValue(new ProviderRequestError('no response', true));

    expect((await advance(render.id))?.status).toBe('rendering');
    expect((await advance(render.id))?.status).toBe('rendering');
    expect(runway.startMesh).toHaveBeenCalledTimes(1);
    expect(await credits(userId)).toBe(0);

    // Four minutes later nothing has come back: it ends and refunds like any lost start.
    vi.setSystemTime(new Date(Date.now() + 4 * MINUTE));
    expect((await advance(render.id))?.status).toBe('failed');
    expect(await credits(userId)).toBe(CREDITS);
  });

  it('builds on the fallback when Replicate rejects the start of a paid build', async () => {
    const { startBuild } = await load();
    const { BUILD_QUALITY_CREDITS } = await import('@easyrender/harness');
    const userId = await newUser();
    const price = BUILD_QUALITY_CREDITS.low;
    await db().user.update({ where: { id: userId }, data: { credits: price } });
    const render = await db().render.create({
      data: { userId, sourceKey: 'fake:source.jpg', status: 'preview_ready', credits: 0 },
    });
    replicate.start.mockRejectedValue(new ProviderRequestError('Replicate POST: 500', false, 500));
    runway.startMesh.mockResolvedValue({ id: 'task-3' });

    const started = await startBuild(render.id, { userId });

    expect(started.status).toBe('rendering');
    expect(started.quality).toMatchObject({ buildFallback: { taskId: 'task-3' } });
    expect(await credits(userId)).toBe(0);
    expect(reported.stages).toContain('render_start_fallback');
  });
});
