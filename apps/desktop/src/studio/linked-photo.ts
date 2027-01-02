import fs from 'node:fs/promises';
import path from 'node:path';

const MAX_BYTES = 25_000_000;
const TIMEOUT_MS = 30_000;
const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/** Downloads the photo a link from the website points at, and returns where it is on disk. */
export async function fetchLinkedPhoto(url: string, dir: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new Error('Could not reach Easy Render. Check your connection and try again.');
  }
  if (!response.ok)
    throw new Error('This link has expired. Open the photo from the website again.');
  const extension = EXTENSIONS[response.headers.get('content-type')?.split(';')[0] ?? ''];
  if (!extension || Number(response.headers.get('content-length') ?? 0) > MAX_BYTES)
    throw new Error('This photo could not be opened.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength > MAX_BYTES) throw new Error('This photo could not be opened.');
  await fs.mkdir(dir, { recursive: true });
  // A new name each time: the window would show its cached copy of an older photo.
  const file = path.join(await fs.mkdtemp(path.join(dir, 'photo-')), `My photo.${extension}`);
  await fs.writeFile(file, bytes);
  return file;
}
