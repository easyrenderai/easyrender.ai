import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';

// Signs the studio in to easyrender.ai through the system browser, where Google sign-in works. The
// website already has OAuth with PKCE for other programs on a user's computer: the browser comes
// back to a port only this computer can reach, with a one-time code the app trades for its key.

const SIGN_IN_TIMEOUT_MS = 5 * 60_000;
const REQUEST_TIMEOUT_MS = 30_000;
const CALLBACK_PATH = '/signed-in';

export class SignInCancelled extends Error {}

/** Electron's safeStorage: the key is only ever written encrypted by the system's own keychain. */
export interface SecretBox {
  isAsyncEncryptionAvailable: () => Promise<boolean>;
  encryptStringAsync: (text: string) => Promise<Buffer>;
  decryptStringAsync: (data: Buffer) => Promise<{ result: string }>;
}

interface AccountOptions {
  origin: string;
  tokenPath: string;
  secrets: SecretBox;
  openBrowser: (url: string) => void;
}

const randomText = () => crypto.randomBytes(32).toString('base64url');

async function readJson(response: Response): Promise<Record<string, unknown>> {
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok || !body || typeof body !== 'object') {
    throw new Error('Could not sign in to Easy Render. Try again.');
  }
  return body as Record<string, unknown>;
}

export class StudioAccount {
  /** Undefined until the saved key has been read. */
  private token: string | null | undefined;
  private cancelCurrent: (() => void) | null = null;

  constructor(private readonly options: AccountOptions) {}

  async getToken(): Promise<string | null> {
    if (this.token === undefined) this.token = await this.load();
    return this.token;
  }

  signOut(): void {
    this.token = null;
    fs.rmSync(this.options.tokenPath, { force: true });
  }

  cancelSignIn(): void {
    this.cancelCurrent?.();
  }

  async signIn(): Promise<string> {
    this.cancelSignIn();
    const cancelled = new AbortController();
    const cancel = () => cancelled.abort();
    this.cancelCurrent = cancel;
    try {
      const token = await this.authorize(cancelled.signal);
      if (cancelled.signal.aborted) throw new SignInCancelled();
      this.token = token;
      await this.save(token);
      return token;
    } catch (error) {
      if (cancelled.signal.aborted) throw new SignInCancelled();
      throw error;
    } finally {
      if (this.cancelCurrent === cancel) this.cancelCurrent = null;
    }
  }

  private async authorize(signal: AbortSignal): Promise<string> {
    const { origin, openBrowser } = this.options;
    const post = (pathname: string, body: string, type: string) =>
      fetch(`${origin}${pathname}`, {
        method: 'POST',
        headers: { 'content-type': type },
        body,
        signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
      }).catch(() => {
        throw new Error('Could not reach Easy Render. Check your connection and try again.');
      });
    const state = randomText();
    const verifier = randomText();
    const callback = await listenForCode(state, signal);
    try {
      const client = await readJson(
        await post(
          '/api/oauth/register',
          JSON.stringify({
            client_name: 'Easy Render desktop',
            redirect_uris: [callback.redirectUri],
          }),
          'application/json',
        ),
      );
      const clientId = String(client.client_id);
      openBrowser(
        `${origin}/oauth/authorize?${new URLSearchParams({
          response_type: 'code',
          client_id: clientId,
          redirect_uri: callback.redirectUri,
          code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'),
          code_challenge_method: 'S256',
          state,
        })}`,
      );
      const code = await callback.code;
      const grant = await readJson(
        await post(
          '/api/oauth/token',
          new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            client_id: clientId,
            redirect_uri: callback.redirectUri,
            code_verifier: verifier,
          }).toString(),
          'application/x-www-form-urlencoded',
        ),
      );
      if (typeof grant.access_token !== 'string') {
        throw new Error('Could not sign in to Easy Render. Try again.');
      }
      return grant.access_token;
    } finally {
      callback.close();
    }
  }

  private async load(): Promise<string | null> {
    try {
      const { result } = await this.options.secrets.decryptStringAsync(
        fs.readFileSync(this.options.tokenPath),
      );
      return result || null;
    } catch {
      // No key yet, or one this computer can no longer read: the user signs in again.
      return null;
    }
  }

  private async save(token: string): Promise<void> {
    const { secrets, tokenPath } = this.options;
    // Without a system keychain the key stays in memory until the app closes.
    if (!(await secrets.isAsyncEncryptionAvailable())) return;
    fs.mkdirSync(path.dirname(tokenPath), { recursive: true });
    fs.writeFileSync(tokenPath, await secrets.encryptStringAsync(token), { mode: 0o600 });
  }
}

/** Waits on a local port for the browser to come back with the code for this one sign-in. */
async function listenForCode(
  state: string,
  signal: AbortSignal,
): Promise<{ redirectUri: string; code: Promise<string>; close: () => void }> {
  const result = Promise.withResolvers<string>();
  // The caller may fail before it waits for the code. That is not an unhandled error.
  result.promise.catch(() => {});
  const server = http.createServer((request, response) => {
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    // Anything else on this computer can reach the port. Only the browser we sent knows the state.
    if (url.pathname !== CALLBACK_PATH || url.searchParams.get('state') !== state) {
      response.writeHead(404).end();
      return;
    }
    const code = url.searchParams.get('code');
    response
      .writeHead(200, { 'content-type': 'text/html; charset=utf-8', connection: 'close' })
      .end(
        `<!doctype html><meta charset="utf-8"><title>Easy Render</title><meta name="color-scheme" content="dark"><body style="font:16px system-ui;display:grid;place-items:center;height:90vh">${code ? 'Signed in. Go back to the Easy Render app.' : 'Sign-in cancelled.'}</body>`,
      );
    if (code) result.resolve(code);
    else result.reject(new SignInCancelled());
  });
  server.listen(0, '127.0.0.1');
  await new Promise<void>((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const stop = () => result.reject(new SignInCancelled());
  signal.addEventListener('abort', stop);
  if (signal.aborted) stop();
  const timer = setTimeout(
    () => result.reject(new Error('Sign-in took too long. Try again.')),
    SIGN_IN_TIMEOUT_MS,
  );
  return {
    redirectUri: `http://127.0.0.1:${(server.address() as AddressInfo).port}${CALLBACK_PATH}`,
    code: result.promise,
    close: () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', stop);
      server.close();
    },
  };
}
