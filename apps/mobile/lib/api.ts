import { API_URL } from './config';
import { cookieFromSetCookie, getCookie, setCookie } from './session';

export type RenderStatus = 'drafting' | 'preview_ready' | 'rendering' | 'ready' | 'failed';

// Mirrors RenderView in @easyrender/core.
export type RenderView = {
  id: string;
  status: RenderStatus;
  prompt: string | null;
  name: string | null;
  error: string | null;
  hasPreview: boolean;
  hasSheet: boolean;
  hasModel: boolean;
  credits: number;
  renderCredits: number;
  sheetCredits: number;
  isPublic: boolean;
  source: string;
  createdAt: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
  }
}

let onUnauthorized: (() => void) | null = null;
export const setUnauthorizedHandler = (handler: (() => void) | null) => {
  onUnauthorized = handler;
};

// better-auth checks the Origin of cookie requests; native fetch sends none, so send the site's own.
const ORIGIN = (() => {
  try {
    return new URL(API_URL).origin;
  } catch {
    return 'https://easyrender.ai';
  }
})();

export async function authHeaders(): Promise<Record<string, string>> {
  const cookie = await getCookie();
  return { origin: ORIGIN, ...(cookie ? { cookie } : {}) };
}

// Proves the request comes from the app, not a browser: the server skips BotID for it only when the
// key matches (apps/web/lib/bot-check.ts). Unset in local builds, then BotID applies as for any client.
const APP_KEY = process.env.EXPO_PUBLIC_APP_KEY;
const DEFAULT_TIMEOUT_MS = 15_000;

async function call(
  path: string,
  init: RequestInit = {},
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<Response> {
  const controller = init.signal ? null : new AbortController();
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: init.signal ?? controller?.signal,
      // The cookie is managed by hand; keep the native cookie jar out of it.
      credentials: 'omit',
      headers: {
        ...(await authHeaders()),
        ...(APP_KEY ? { 'x-easyrender-app-key': APP_KEY } : {}),
        ...(init.headers as Record<string, string>),
      },
    });
  } finally {
    if (timer) clearTimeout(timer);
  }
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
      message?: string;
      code?: string;
    };
    if (response.status === 401 && (await getCookie())) onUnauthorized?.();
    throw new ApiError(
      body.error ?? body.message ?? 'Something went wrong',
      response.status,
      body.code ?? 'error',
    );
  }
  return response;
}

const json = async <T>(response: Response) => (await response.json()) as T;

export type User = { id: string; email: string; name: string };

async function authenticate(path: string, body: Record<string, string>): Promise<User> {
  const response = await call(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const cookie = cookieFromSetCookie(response.headers.get('set-cookie'));
  if (!cookie) throw new ApiError('Could not start a session', 500, 'no_session');
  await setCookie(cookie);
  const data = await json<{ user: User }>(response);
  return data.user;
}

export const signIn = (email: string, password: string) =>
  authenticate('/api/auth/sign-in/email', { email, password });

export const signUp = (name: string, email: string, password: string) =>
  authenticate('/api/auth/sign-up/email', { name, email, password });

export async function signOut(): Promise<void> {
  await call('/api/auth/sign-out', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{}',
  }).catch(() => undefined);
  await setCookie(null);
}

// The current user, or null when there is no live session.
export async function currentUser(): Promise<User | null> {
  if (!(await getCookie())) return null;
  const response = await call('/api/auth/get-session').catch((error) => {
    if (error instanceof ApiError) return null;
    throw error;
  });
  const data = response ? await json<{ user?: User } | null>(response) : null;
  return data?.user ?? null;
}

export async function listLibrary(): Promise<{ renders: RenderView[]; balance: number }> {
  return json(await call('/api/renders', { headers: { 'cache-control': 'no-store' } }));
}

export async function getRender(id: string): Promise<RenderView> {
  return json(await call(`/api/renders/${id}`, { headers: { 'cache-control': 'no-store' } }));
}

export async function uploadPhoto(input: {
  uri: string;
  mimeType: string;
  name?: string;
  prompt?: string;
}): Promise<RenderView> {
  const form = new FormData();
  // React Native's FormData takes a file descriptor in place of a Blob.
  form.append('image', {
    uri: input.uri,
    name: `photo.${input.mimeType === 'image/png' ? 'png' : 'jpg'}`,
    type: input.mimeType,
  } as unknown as Blob);
  if (input.name) form.append('name', input.name);
  if (input.prompt) form.append('prompt', input.prompt);
  return json(await call('/api/renders', { method: 'POST', body: form }, 60_000));
}

export async function startBuild(id: string): Promise<RenderView> {
  return json(await call(`/api/renders/${id}/render`, { method: 'POST' }));
}

export async function startSheet(id: string): Promise<RenderView> {
  return json(await call(`/api/renders/${id}/sheet`, { method: 'POST' }));
}

export async function setPublic(id: string, isPublic: boolean): Promise<RenderView> {
  return json(
    await call(`/api/renders/${id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ isPublic }),
    }),
  );
}

// Resized WebP preview and lighter viewer GLB keep mobile bandwidth and memory low.
export const previewUrl = (id: string) => `${API_URL}/api/renders/${id}/preview?w=512`;
export const modelUrl = (id: string) => `${API_URL}/api/renders/${id}/model?view=1`;
export const shareUrl = (id: string) => `${API_URL}/r/${id}`;
