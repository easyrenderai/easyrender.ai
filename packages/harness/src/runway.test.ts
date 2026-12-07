import { describe, expect, it, vi } from 'vitest';
import { ProviderRequestError } from './replicate';
import {
  createRunway,
  isRunwayDone,
  RUNWAY_USD_PER_CREDIT,
  runwayCostUsd,
  runwayGlbUrl,
  runwayMeshRequest,
} from './runway';

const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

describe('the Runway mesh request', () => {
  it('sends one photo with the default size for Low and Medium and the largest for High', () => {
    expect(runwayMeshRequest('low', 'data:x')).toMatchObject({
      imageUri: 'data:x',
      resolution: 1024,
      textureSize: 2048,
    });
    expect(runwayMeshRequest('medium', 'data:x').resolution).toBe(1024);
    expect(runwayMeshRequest('high', 'data:x')).toMatchObject({
      resolution: 1536,
      textureSize: 4096,
    });
  });
});

describe('the Runway client', () => {
  it('starts a mesh task with the photo inline, the secret and the API version', async () => {
    const fetchImpl = vi.fn(async () => reply(200, { id: 'task-1' }));
    const client = createRunway('secret', fetchImpl as unknown as typeof fetch);

    const task = await client.startMesh(new Uint8Array([1, 2, 3]), 'image/jpeg', 'low');

    expect(task.id).toBe('task-1');
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.dev.runwayml.com/v1/image_to_mesh');
    expect(init.method).toBe('POST');
    expect(init.headers).toMatchObject({
      Authorization: 'Bearer secret',
      'X-Runway-Version': '2024-11-06',
    });
    const body = JSON.parse(init.body as string);
    expect(body.model).toBe('trellis_2');
    expect(body.imageUri).toMatch(/^data:image\/jpeg;base64,/);
  });

  it('reads a task back', async () => {
    const fetchImpl = vi.fn(async () => reply(200, { id: 't', status: 'RUNNING' }));
    const task = await createRunway('s', fetchImpl as unknown as typeof fetch).getTask('t');
    expect(task.status).toBe('RUNNING');
    expect((fetchImpl.mock.calls[0] as unknown as [string])[0]).toBe(
      'https://api.dev.runwayml.com/v1/tasks/t',
    );
  });

  it('treats a refused start as definite, with its status', async () => {
    const client = createRunway('s', (async () =>
      reply(400, { error: 'bad image' })) as typeof fetch);
    const error = await client.startMesh(new Uint8Array([1]), 'image/jpeg', 'low').catch((e) => e);
    expect(error).toBeInstanceOf(ProviderRequestError);
    expect(error).toMatchObject({ status: 400, isAmbiguous: false });
  });

  it('treats a start with no answer, or a 5xx, as unknown so it is never replayed', async () => {
    const down = createRunway('s', (async () => {
      throw new Error('socket hang up');
    }) as typeof fetch);
    expect(
      await down.startMesh(new Uint8Array([1]), 'image/jpeg', 'low').catch((e) => e),
    ).toMatchObject({
      isAmbiguous: true,
      status: undefined,
    });
    const broken = createRunway('s', (async () => reply(502, {})) as typeof fetch);
    expect(
      await broken.startMesh(new Uint8Array([1]), 'image/jpeg', 'low').catch((e) => e),
    ).toMatchObject({
      isAmbiguous: true,
      status: 502,
    });
  });

  it('refuses to run without a secret', () => {
    expect(() => createRunway('')).toThrow('RUNWAYML_API_SECRET');
  });
});

describe('reading a Runway task', () => {
  it('knows which statuses are final', () => {
    for (const status of ['SUCCEEDED', 'FAILED', 'CANCELLED'] as const)
      expect(isRunwayDone(status)).toBe(true);
    for (const status of ['PENDING', 'THROTTLED', 'RUNNING'] as const)
      expect(isRunwayDone(status)).toBe(false);
  });

  it('takes the model from a succeeded task and nothing from a failed one', () => {
    expect(runwayGlbUrl({ id: 't', status: 'SUCCEEDED', output: ['https://x/y'] })).toBe(
      'https://x/y',
    );
    expect(runwayGlbUrl({ id: 't', status: 'SUCCEEDED', output: [] })).toBeNull();
    expect(runwayGlbUrl({ id: 't', status: 'FAILED', output: ['https://x/y'] })).toBeNull();
  });

  it('records the cost from the credits Runway charged', () => {
    expect(runwayCostUsd({ id: 't', status: 'SUCCEEDED', cost: { credits: 30 } })).toBeCloseTo(
      30 * RUNWAY_USD_PER_CREDIT,
    );
    expect(runwayCostUsd({ id: 't', status: 'FAILED', cost: null })).toBe(0);
  });
});
