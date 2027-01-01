import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { type SecretBox, SignInCancelled, StudioAccount } from './account';
import { SignedOut, saveToLibrary, Unreachable } from './library';

// A stand-in for easyrender.ai: it checks what the real website checks and keeps what it is sent.
const TOKEN = 'er_test-token';
let site: ReturnType<typeof Bun.serve>;
let dir: string;
let challenge = '';
let requests: { route: string; authorization: string | null }[] = [];
let stored: Uint8Array | null = null;
let hasBucket = false;
let refusal: Response | null = null;

const origin = () => `http://127.0.0.1:${site.port}`;
const secrets: SecretBox = {
  isAsyncEncryptionAvailable: async () => true,
  encryptStringAsync: async (text) => Buffer.from(text).reverse(),
  decryptStringAsync: async (data) => ({ result: Buffer.from(data).reverse().toString() }),
};

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'er-save-'));
  requests = [];
  stored = null;
  hasBucket = false;
  refusal = null;
  site = Bun.serve({
    port: 0,
    hostname: '127.0.0.1',
    async fetch(request) {
      const { pathname } = new URL(request.url);
      const authorization = request.headers.get('authorization');
      requests.push({ route: `${request.method} ${pathname}`, authorization });
      if (pathname === '/api/oauth/register') return Response.json({ client_id: 'client' });
      if (pathname === '/api/oauth/token') {
        const form = new URLSearchParams(await request.text());
        const verifier = form.get('code_verifier') ?? '';
        const isMatch =
          crypto.createHash('sha256').update(verifier).digest('base64url') === challenge;
        return isMatch && form.get('code') === 'the-code'
          ? Response.json({ access_token: TOKEN })
          : Response.json({ error: 'invalid_grant' }, { status: 400 });
      }
      if (request.method === 'PUT') {
        stored = new Uint8Array(await request.arrayBuffer());
        return new Response(null, { status: 200 });
      }
      if (authorization !== `Bearer ${TOKEN}`)
        return Response.json({ error: 'Invalid or expired API key' }, { status: 401 });
      if (refusal) return refusal;
      if (pathname === '/api/uploads') return Response.json({ id: 'photo' }, { status: 201 });
      if (pathname === '/api/local-models')
        return Response.json({
          id: 'model',
          url: hasBucket ? `${origin()}/bucket/model.glb` : null,
          headers: { 'content-type': 'model/gltf-binary' },
        });
      return Response.json({ id: 'render', ...((await request.json()) as object) });
    },
  });
});

afterEach(() => {
  site.stop(true);
  fs.rmSync(dir, { recursive: true, force: true });
});

const account = (openBrowser: (url: string) => void) =>
  new StudioAccount({
    origin: origin(),
    tokenPath: path.join(dir, 'account'),
    secrets,
    openBrowser,
  });

/** What the browser does once the person clicks Approve or Deny. */
function answer(url: string, params: Record<string, string>): Promise<Response> {
  const query = new URL(url).searchParams;
  challenge = query.get('code_challenge') ?? '';
  const back = new URL(query.get('redirect_uri') ?? '');
  back.search = new URLSearchParams({ state: query.get('state') ?? '', ...params }).toString();
  return fetch(back);
}

describe('signing in through the browser', () => {
  it('returns with a key, keeps it encrypted, and forgets it on sign-out', async () => {
    const first = account((url) => void answer(url, { code: 'the-code' }));
    expect(await first.signIn()).toBe(TOKEN);
    expect(fs.readFileSync(path.join(dir, 'account'), 'utf8')).not.toContain(TOKEN);

    const afterRestart = account(() => {});
    expect(await afterRestart.getToken()).toBe(TOKEN);
    afterRestart.signOut();
    expect(await afterRestart.getToken()).toBeNull();
    expect(await account(() => {}).getToken()).toBeNull();
  });

  it('ignores a code that does not carry its own state', async () => {
    let forged = 0;
    const signingIn = account(async (url) => {
      forged = (await answer(url, { state: 'guess', code: 'attacker-code' })).status;
      await answer(url, { code: 'the-code' });
    }).signIn();
    expect(await signingIn).toBe(TOKEN);
    expect(forged).toBe(404);
  });

  it('ends quietly when the person says no or cancels in the app', async () => {
    const denied = account((url) => void answer(url, { error: 'access_denied' }));
    await expect(denied.signIn()).rejects.toBeInstanceOf(SignInCancelled);
    const waiting = account(() => waiting.cancelSignIn());
    await expect(waiting.signIn()).rejects.toBeInstanceOf(SignInCancelled);
    expect(await waiting.getToken()).toBeNull();
  });
});

describe('saving a model', () => {
  const save = (token = TOKEN) => {
    const glbPath = path.join(dir, 'model.glb');
    fs.writeFileSync(glbPath, 'the model');
    return saveToLibrary({
      origin: origin(),
      token,
      key: 'job-1',
      name: null,
      glbPath,
      photo: { bytes: new Uint8Array([1]), type: 'image/png' },
    });
  };

  it('sends the whole file and returns its Library id', async () => {
    expect(await save()).toBe('render');
    expect(Buffer.from(stored ?? []).toString()).toBe('the model');
  });

  it('never gives the key to the storage address', async () => {
    hasBucket = true;
    await save();
    const upload = requests.find((item) => item.route.startsWith('PUT'));
    expect(upload).toEqual({ route: 'PUT /bucket/model.glb', authorization: null });
  });

  it('tells a revoked key apart from other problems', async () => {
    await expect(save('er_old')).rejects.toBeInstanceOf(SignedOut);
  });

  it("passes on the website's reason, and sends no model when the photo is refused", async () => {
    refusal = Response.json({ error: 'The photo is too small.' }, { status: 422 });
    await expect(save()).rejects.toThrow('The photo is too small.');
    expect(stored).toBeNull();
  });

  it('survives one dropped connection, and says so when the website is gone', async () => {
    const real = globalThis.fetch;
    let isDropped = false;
    const flaky = async (...args: Parameters<typeof fetch>) => {
      if (!isDropped) {
        isDropped = true;
        throw new TypeError('fetch failed');
      }
      return real(...args);
    };
    globalThis.fetch = Object.assign(flaky, { preconnect: real.preconnect });
    try {
      expect(await save()).toBe('render');
      globalThis.fetch = Object.assign(
        async () => {
          throw new TypeError('fetch failed');
        },
        { preconnect: real.preconnect },
      );
      await expect(save()).rejects.toBeInstanceOf(Unreachable);
    } finally {
      globalThis.fetch = real;
    }
  });
});
