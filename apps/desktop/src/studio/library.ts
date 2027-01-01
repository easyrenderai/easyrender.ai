import fs from 'node:fs';

// Sends one finished model and its photo to the user's Library on easyrender.ai. The model goes
// straight to storage, because it is larger than what the website itself accepts.

const REQUEST_TIMEOUT_MS = 90_000;
const UPLOAD_TIMEOUT_MS = 10 * 60_000;
const MAX_MODEL_BYTES = 40 * 1024 * 1024;

/** The website no longer knows this key: it was revoked, or the account is gone. */
export class SignedOut extends Error {}

/** The website could not be reached at all. */
export class Unreachable extends Error {
  constructor() {
    super('Could not reach Easy Render. Check your connection and try again.');
  }
}

/**
 * Sends a request, once more when the connection drops: one left open from an earlier request may
 * have been closed by the other side. Every step here gives the same result when it is repeated.
 */
async function send(url: string, timeoutMs: number, init: RequestInit): Promise<Response> {
  const attempt = () => fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
  try {
    return await attempt().catch((error: unknown) => {
      if (error instanceof TypeError) return attempt();
      throw error;
    });
  } catch {
    throw new Unreachable();
  }
}

export interface LibraryUpload {
  origin: string;
  token: string;
  /** The id of the build, so sending it twice gives one model. */
  key: string;
  name: string | null;
  glbPath: string;
  photo: { bytes: Uint8Array; type: string };
}

async function check(response: Response): Promise<Record<string, unknown>> {
  const body = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (response.status === 401) throw new SignedOut('Signed out');
  if (!response.ok || !body) {
    // The website's own sentence says what is wrong with the file or the account.
    const reason = response.status < 500 && typeof body?.error === 'string' ? body.error : null;
    throw new Error(reason ?? 'Easy Render could not save the model. Try again.');
  }
  return body;
}

/** Returns the id of the model in the Library. */
export async function saveToLibrary(upload: LibraryUpload): Promise<string> {
  const { origin, token } = upload;
  const { size } = fs.statSync(upload.glbPath);
  if (size > MAX_MODEL_BYTES) throw new Error('The 3D model is larger than 40 MB.');
  const authorization = `Bearer ${token}`;
  const post = async (pathname: string, body: unknown) =>
    check(
      await send(`${origin}${pathname}`, REQUEST_TIMEOUT_MS, {
        method: 'POST',
        headers: {
          authorization,
          ...(body instanceof FormData ? {} : { 'content-type': 'application/json' }),
        },
        body: body instanceof FormData ? body : JSON.stringify(body),
      }),
    );

  // The photo first: if it is refused, the larger file is never sent.
  const form = new FormData();
  form.append(
    'image',
    new Blob([new Uint8Array(upload.photo.bytes)], { type: upload.photo.type }),
    'photo',
  );
  const photo = await post('/api/uploads', form);
  const model = await post('/api/local-models', { size });
  const id = String(model.id);
  // The key goes to the website only, never to the storage address.
  const isDirect = typeof model.url === 'string';
  const sent = await send(
    isDirect ? String(model.url) : `${origin}/api/local-models/${encodeURIComponent(id)}/file`,
    UPLOAD_TIMEOUT_MS,
    {
      method: 'PUT',
      headers: {
        ...(model.headers as Record<string, string>),
        ...(isDirect ? {} : { authorization }),
      },
      body: new Uint8Array(fs.readFileSync(upload.glbPath)),
    },
  );
  if (!sent.ok) throw new Error('The model could not be sent. Try again.');
  const render = await post(`/api/local-models/${encodeURIComponent(id)}`, {
    photoUploadId: photo.id,
    key: upload.key,
    name: upload.name,
  });
  return String(render.id);
}
