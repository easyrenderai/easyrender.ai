import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasBrowserProof, TURNSTILE_HEADER } from '@/lib/turnstile';
import { initTurnstile } from '@/lib/turnstile-client';

afterEach(() => vi.unstubAllGlobals());

describe('the proof on the server', () => {
  const check = (
    answer: unknown,
    headers: Record<string, string> = { [TURNSTILE_HEADER]: 'p' },
  ) => {
    const fetcher = vi.fn(async (_url: unknown, _init?: RequestInit) => Response.json(answer));
    const result = hasBrowserProof(new Headers(headers), { secret: 'secret', fetcher });
    return { fetcher, result };
  };

  it('accepts a proof Cloudflare confirms, and tells it the visitor address', async () => {
    const { fetcher, result } = check(
      { success: true },
      { [TURNSTILE_HEADER]: 'p', 'x-easyrender-client-ip': '203.0.113.9' },
    );
    expect(await result).toBe(true);
    expect(Object.fromEntries(fetcher.mock.calls[0]?.[1]?.body as URLSearchParams)).toEqual({
      secret: 'secret',
      response: 'p',
      remoteip: '203.0.113.9',
    });
  });

  it('refuses a request without a proof, without asking Cloudflare', async () => {
    const { fetcher, result } = check({ success: true }, {});
    expect(await result).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it.each(['invalid-input-response', 'timeout-or-duplicate'])(
    'refuses a proof: %s',
    async (code) => {
      expect(await check({ success: false, 'error-codes': [code] }).result).toBe(false);
    },
  );

  it('says so when the fault is ours, instead of calling a person a bot', async () => {
    await expect(
      check({ success: false, 'error-codes': ['invalid-input-secret'] }).result,
    ).rejects.toThrow('invalid-input-secret');
    await expect(check(null).result).rejects.toThrow('without a verdict');
    await expect(hasBrowserProof(new Headers(), { secret: '' })).rejects.toThrow('not set');
  });
});

describe('the proof in the browser', () => {
  const page = (prove: () => Promise<string | null>) => {
    const sent: Array<{ url: string; proof: string | null; type: string | null }> = [];
    const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : {}));
      sent.push({
        url: input instanceof Request ? input.url : String(input),
        proof: headers.get(TURNSTILE_HEADER),
        type: headers.get('content-type'),
      });
      return new Response();
    };
    const window = {
      fetch: fetch as typeof globalThis.fetch,
      location: { href: 'https://easyrender.ai/try', origin: 'https://easyrender.ai' },
    };
    vi.stubGlobal('window', window);
    initTurnstile('site-key', prove);
    return { sent, window };
  };

  it('goes with sign-up, sign-in and the upload, and with nothing else', async () => {
    const prove = vi.fn(async () => 'proof');
    const { sent, window } = page(prove);
    await window.fetch('/api/renders', { method: 'POST', body: new FormData() });
    await window.fetch('https://easyrender.ai/api/auth/sign-in/email', {
      method: 'post',
      headers: { 'content-type': 'application/json' },
    });
    await window.fetch(
      new Request('https://easyrender.ai/api/auth/sign-up/email', { method: 'POST' }),
    );
    expect(sent.map(({ proof }) => proof)).toEqual(['proof', 'proof', 'proof']);
    expect(sent[1]?.type).toBe('application/json');
    await window.fetch('/api/renders');
    await window.fetch('/api/renders/1/render', { method: 'POST' });
    await window.fetch('https://other.example/api/renders', { method: 'POST' });
    expect(sent.slice(3).map(({ proof }) => proof)).toEqual([null, null, null]);
    // A proof works once, so each request gets its own.
    expect(prove).toHaveBeenCalledTimes(3);
  });

  it('still sends the request when Cloudflare cannot be loaded, and the server decides', async () => {
    const { sent, window } = page(async () => {
      throw new Error('blocked');
    });
    await window.fetch('/api/renders', { method: 'POST' });
    expect(sent).toEqual([{ url: '/api/renders', proof: null, type: null }]);
  });
});
