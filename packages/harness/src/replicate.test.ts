import sharp from 'sharp';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createReplicate,
  download,
  isSafetyRefusal,
  ProviderRequestError,
  replicateBaseUrl,
} from './replicate';

afterEach(() => vi.useRealTimers());

it('does not create a second prediction after an ambiguous server error', async () => {
  let created = 0;
  const fetchImpl = (async () => {
    created++;
    return created === 1
      ? new Response('unknown outcome', { status: 503 })
      : Response.json({ id: 'duplicate', status: 'starting' });
  }) as typeof fetch;
  const request = createReplicate('test', fetchImpl).start('/predictions', {});
  await expect(request).rejects.toThrow();
  expect(created).toBe(1);
});

it('bounds provider requests with an abort signal', async () => {
  const fetchImpl = (async (_url: unknown, init: RequestInit) => {
    expect(init.signal).toBeInstanceOf(AbortSignal);
    return Response.json({ id: 'p1', status: 'processing' });
  }) as typeof fetch;
  expect((await createReplicate('test', fetchImpl).get('p1')).status).toBe('processing');
});

it('keeps safe polling retries bounded and returns the eventual status', async () => {
  vi.useFakeTimers();
  let requests = 0;
  const fetchImpl = (async () => {
    requests++;
    return requests === 1
      ? new Response('', { status: 503 })
      : Response.json({ id: 'p1', status: 'processing' });
  }) as typeof fetch;
  const pending = createReplicate('test', fetchImpl).get('p1');
  await vi.runAllTimersAsync();
  expect((await pending).status).toBe('processing');
});

it('also bounds result downloads', async () => {
  const fetchImpl = (async (_url: unknown, init: RequestInit) => {
    expect(init.signal).toBeInstanceOf(AbortSignal);
    return new Response(new Uint8Array([1, 2, 3]));
  }) as typeof fetch;
  expect(await download('https://provider.test/result.glb', fetchImpl)).toEqual(
    new Uint8Array([1, 2, 3]),
  );
});

async function startError(response: Response): Promise<ProviderRequestError> {
  const fetchImpl = (async () => response) as typeof fetch;
  const error = await createReplicate('test', fetchImpl)
    .start('/predictions', {})
    .catch((caught: unknown) => caught);
  expect(error).toBeInstanceOf(ProviderRequestError);
  return error as ProviderRequestError;
}

it('puts what Replicate said in the error, so a server error can be diagnosed', async () => {
  const error = await startError(new Response('{"detail":"model is cold"}\n', { status: 500 }));
  expect(error.message).toContain('500');
  expect(error.message).toContain('model is cold');
  expect(error.status).toBe(500);
  expect(error.isAmbiguous).toBe(true);
});

it('tells a provider safety refusal apart from a provider failure', () => {
  for (const message of [
    'The input or output was flagged as sensitive. Please try again with different inputs. (E005)',
    'Prediction failed: Async prediction failed: ModelError: The input or output was flagged as sensitive. Please try again with different inputs. (E005) (abc123): Prompt was flagged by safety filters (finishReason=IMAGE_SAFETY).',
    'Prediction failed: Prompt was blocked by safety filters (blockReason=PROHIBITED_CONTENT).',
  ])
    expect(isSafetyRefusal(message)).toBe(true);
  for (const message of [
    'Prediction failed: Out of memory',
    'Replicate POST /models/google/nano-banana/predictions: 500 - {"detail":"Internal server error"}',
    'sheet rejected (sheet_repeated_views): the sheet repeats the same view',
    'sheet failed',
    '',
    null,
    undefined,
  ])
    expect(isSafetyRefusal(message)).toBe(false);
});

it.each([401, 402, 403])(
  'fails at once on a %i and says the token or billing was rejected',
  async (status) => {
    const error = await startError(new Response('{"detail":"no"}', { status }));
    expect(error.isAmbiguous).toBe(false);
    expect(error.status).toBe(status);
    expect(error.message).toContain('token or billing');
  },
);

// Replicate answers 500 to any prediction whose image input is a URL, so uploads stay inline.
it("hands images over as a data URI and never calls Replicate's file store", async () => {
  const calls: string[] = [];
  const fetchImpl = (async (url: string) => {
    calls.push(String(url));
    return Response.json({});
  }) as typeof fetch;
  const bytes = new Uint8Array([1, 2, 3]);
  const reference = await createReplicate('test', fetchImpl).upload(bytes, 'a.png', 'image/png');
  expect(reference).toBe('data:image/png;base64,AQID');
  expect(calls).toEqual([]);
});

it('re-encodes a large image to a bounded JPEG before inlining it', async () => {
  const noise = Buffer.alloc(3000 * 3000 * 3);
  for (let i = 0; i < noise.length; i++) noise[i] = (i * 2654435761) >>> 24;
  const big = await sharp(noise, { raw: { width: 3000, height: 3000, channels: 3 } })
    .png({ compressionLevel: 0 })
    .toBuffer();
  expect(big.byteLength).toBeGreaterThan(3 * 1024 * 1024);
  const reference = await createReplicate('test', fetch).upload(
    new Uint8Array(big),
    'big.png',
    'image/png',
  );
  expect(reference.startsWith('data:image/jpeg;base64,')).toBe(true);
  const out = Buffer.from(reference.split(',')[1] as string, 'base64');
  const { width, height } = await sharp(out).metadata();
  expect(Math.max(width ?? 0, height ?? 0)).toBeLessThanOrEqual(2048);
  expect(reference.length).toBeLessThan(6 * 1024 * 1024);
});

describe('REPLICATE_API_BASE_URL', () => {
  it('defaults to the Replicate API', () => {
    expect(replicateBaseUrl({})).toBe('https://api.replicate.com/v1');
    expect(replicateBaseUrl({ REPLICATE_API_BASE_URL: '  ' })).toBe('https://api.replicate.com/v1');
  });

  it('sends requests to a local mock outside production', async () => {
    const urls: string[] = [];
    const fetchImpl = (async (url: string) => {
      urls.push(url);
      return Response.json({ id: 'p1', status: 'processing' });
    }) as unknown as typeof fetch;
    vi.stubEnv('REPLICATE_API_BASE_URL', 'http://127.0.0.1:4010/v1/');
    vi.stubEnv('NODE_ENV', 'development');
    await createReplicate('test', fetchImpl).get('p1');
    vi.unstubAllEnvs();
    expect(urls).toEqual(['http://127.0.0.1:4010/v1/predictions/p1']);
  });

  it('is refused in production, so a stray variable cannot redirect real traffic', () => {
    const override = { REPLICATE_API_BASE_URL: 'http://127.0.0.1:4010/v1' };
    expect(() => replicateBaseUrl({ ...override, NODE_ENV: 'production' })).toThrow(/production/);
    expect(() => replicateBaseUrl({ ...override, VERCEL_ENV: 'production' })).toThrow(/production/);
    // Even a development-looking runtime is refused when Vercel says production.
    expect(() =>
      replicateBaseUrl({ ...override, NODE_ENV: 'development', VERCEL_ENV: 'production' }),
    ).toThrow(/production/);
  });

  it('stops createReplicate itself in production, before any request is made', () => {
    vi.stubEnv('REPLICATE_API_BASE_URL', 'http://127.0.0.1:4010/v1');
    vi.stubEnv('VERCEL_ENV', 'production');
    try {
      expect(() => createReplicate('test')).toThrow(/production/);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('is allowed on a Vercel preview build, which config.isProduction() also allows', () => {
    expect(
      replicateBaseUrl({
        REPLICATE_API_BASE_URL: 'https://mock.example.test/v1',
        NODE_ENV: 'production',
        VERCEL_ENV: 'preview',
      }),
    ).toBe('https://mock.example.test/v1');
  });

  it('refuses a value that is not an http or https URL', () => {
    expect(() => replicateBaseUrl({ REPLICATE_API_BASE_URL: 'not a url' })).toThrow(/valid URL/);
    expect(() => replicateBaseUrl({ REPLICATE_API_BASE_URL: 'file:///etc/passwd' })).toThrow(
      /http or https/,
    );
  });
});
