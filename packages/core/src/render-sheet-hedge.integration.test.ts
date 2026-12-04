import { db } from '@easyrender/db';
import { FALLBACK_SHEET_SETTINGS } from '@easyrender/harness';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Replicate, storage and error reporting are faked; `advance` and the SQL claim are real.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const provider = vi.hoisted(() => ({
  get: vi.fn(),
  start: vi.fn(),
  cancel: vi.fn(),
}));
const reported = vi.hoisted(() => ({ stages: [] as unknown[] }));

vi.mock('@easyrender/harness', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@easyrender/harness')>();
  return {
    ...actual,
    loadHarness: async () => actual.DEFAULT_HARNESS,
    // The fake download returns the url itself, so a url that contains `bad` is a sheet that fails.
    checkSheet: async (bytes: Uint8Array) =>
      new TextDecoder().decode(bytes).includes('bad')
        ? { ok: false, code: 'sheet_blank', message: 'bad sheet' }
        : { ok: true, warnings: [], measures: { side: 1024 } },
    download: async (url: string) => new TextEncoder().encode(url),
    createReplicate: () => ({
      upload: async () => 'data:image/jpeg;base64,AA==',
      start: provider.start,
      get: provider.get,
      cancel: provider.cancel,
    }),
  };
});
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
const SECOND = 1000;
// Other suites share this database and leave renders in flight; this suite's renders are older
// than all of them and stay under the 45 minute timeout.
const CLOCK_OFFSET_MS = 10 * 24 * 60 * 60 * SECOND;
const LITE_PATH = FALLBACK_SHEET_SETTINGS.path;

run('slow free sheets are drawn twice (real database)', () => {
  const load = () => import('./renders');
  const users: string[] = [];
  const draft = async (secondsAgo: number, quality: object = {}, extra: object = {}) => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    users.push(id);
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits: 0 } });
    return db().render.create({
      data: {
        userId: id,
        sourceKey: 'fake:source.jpg',
        status: 'drafting',
        sheetPredictionId: `first-${id}`,
        quality,
        updatedAt: new Date(Date.now() - secondsAgo * SECOND),
        ...extra,
      },
    });
  };
  const reload = (id: string) => db().render.findUniqueOrThrow({ where: { id } });
  const answers = (table: Record<string, { status: string; output?: unknown }>) =>
    provider.get.mockImplementation(async (id: string) => ({
      id,
      ...(table[id] ?? { status: 'processing' }),
    }));

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(Date.now() - CLOCK_OFFSET_MS));
    provider.get.mockReset();
    provider.start.mockReset().mockResolvedValue({ id: 'hedge-1', status: 'starting' });
    provider.cancel.mockReset().mockResolvedValue({});
    reported.stages.length = 0;
    process.env.REPLICATE_API_TOKEN = 'test';
  });

  afterEach(async () => {
    vi.useRealTimers();
    await db().render.deleteMany({ where: { userId: { in: users.splice(0) } } });
  });

  afterAll(async () => {
    await db().$disconnect();
  });

  it('does not start a second draw while the first is young', async () => {
    const { advance } = await load();
    const render = await draft(10);
    answers({});

    await advance(render.id);

    expect(provider.start).not.toHaveBeenCalled();
  });

  it('starts the faster model once when the first draw is slow, and keeps the deadline', async () => {
    const { advance } = await load();
    const render = await draft(30);
    answers({});

    await Promise.all([advance(render.id), advance(render.id)]);
    await advance(render.id);

    expect(provider.start).toHaveBeenCalledTimes(1);
    expect(provider.start.mock.calls[0]?.[0]).toBe(LITE_PATH);
    const stored = await reload(render.id);
    expect(stored.quality).toMatchObject({ sheetHedge: true, sheetHedgeId: 'hedge-1' });
    expect(stored.status).toBe('drafting');
    // The marker must not push the 45 minute deadline back.
    expect(stored.updatedAt.getTime()).toBe(render.updatedAt.getTime());
  });

  it('uses the second sheet when it finishes first, and stops the first', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({ 'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/lite.png' } });

    const done = await advance(render.id);

    expect(done?.status).toBe('preview_ready');
    expect(done?.sheetKey).toBeTruthy();
    expect(provider.cancel).toHaveBeenCalledWith(render.sheetPredictionId);
  });

  it('keeps the first draw running when the second one fails the checks', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/bad-lite.png' },
    });

    const waiting = await advance(render.id);
    await advance(render.id);

    expect(waiting?.status).toBe('drafting');
    expect(provider.cancel).not.toHaveBeenCalled();
    // The bad draw is remembered, and the deadline stays put.
    const stored = await reload(render.id);
    expect(stored.quality).toMatchObject({ sheetRejected: { id: 'hedge-1' } });
    expect(stored.updatedAt.getTime()).toBe(render.updatedAt.getTime());

    const first = render.sheetPredictionId as string;
    answers({
      [first]: { status: 'succeeded', output: 'https://provider.invalid/first.png' },
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/bad-lite.png' },
    });
    expect((await advance(render.id))?.status).toBe('preview_ready');
    expect(provider.cancel).not.toHaveBeenCalled();
  });

  it('takes the other draw at once when both are done and the first fails the checks', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({
      [render.sheetPredictionId as string]: {
        status: 'succeeded',
        output: 'https://provider.invalid/bad-first.png',
      },
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/lite.png' },
    });

    expect((await advance(render.id))?.status).toBe('preview_ready');
    expect(provider.cancel).not.toHaveBeenCalled();
  });

  it('fails the render when both draws fail the checks', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({
      [render.sheetPredictionId as string]: {
        status: 'succeeded',
        output: 'https://provider.invalid/bad-first.png',
      },
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/bad-lite.png' },
    });

    expect((await advance(render.id))?.status).toBe('failed');
  });

  it('does not hedge a paid redraw or a paid sheet, however slow', async () => {
    const { advance } = await load();
    const redraw = await draft(60, {}, { sheetKey: 'fake:sheets/old.png', sheetRedraws: 1 });
    const paid = await draft(60, {}, { credits: 1 });
    answers({});

    await advance(redraw.id);
    await advance(paid.id);

    expect(provider.start).not.toHaveBeenCalled();
  });

  it('prefers the first sheet when both are done, and stops nothing', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({
      [render.sheetPredictionId as string]: {
        status: 'succeeded',
        output: 'https://provider.invalid/first.png',
      },
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/lite.png' },
    });

    expect((await advance(render.id))?.status).toBe('preview_ready');
    expect(provider.cancel).not.toHaveBeenCalled();
  });

  it('waits for the second draw when the first one failed', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    const first = render.sheetPredictionId as string;
    answers({ [first]: { status: 'failed' } });

    expect((await advance(render.id))?.status).toBe('drafting');

    answers({
      [first]: { status: 'failed' },
      'hedge-1': { status: 'succeeded', output: 'https://provider.invalid/lite.png' },
    });
    expect((await advance(render.id))?.status).toBe('preview_ready');
  });

  it('keeps waiting for the first draw when the second one failed', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({ 'hedge-1': { status: 'failed' } });

    expect((await advance(render.id))?.status).toBe('drafting');
  });

  it('fails the render once both draws have failed', async () => {
    const { advance } = await load();
    const render = await draft(40, { sheetHedge: true, sheetHedgeId: 'hedge-1' });
    answers({
      [render.sheetPredictionId as string]: { status: 'failed' },
      'hedge-1': { status: 'failed' },
    });

    expect((await advance(render.id))?.status).toBe('failed');
  });

  it('survives a second draw that cannot start', async () => {
    const { advance } = await load();
    const render = await draft(30);
    answers({});
    provider.start.mockRejectedValue(new Error('provider down'));

    expect((await advance(render.id))?.status).toBe('drafting');
    await advance(render.id);

    expect(provider.start).toHaveBeenCalledTimes(1);
    expect(reported.stages).toContain('sheet_hedge_start');
  });
});
