import { afterAll, expect, test } from 'bun:test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fetchLinkedPhoto } from './linked-photo';

const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'easyrender-linked-'));
const server = Bun.serve({
  port: 0,
  fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/photo')
      return new Response('picture', { headers: { 'content-type': 'image/png' } });
    if (pathname === '/page')
      return new Response('<p>hi</p>', { headers: { 'content-type': 'text/html' } });
    if (pathname === '/away') return Response.redirect('https://example.com/a.png');
    return new Response(null, { status: 404 });
  },
});
const open = (pathname: string) => fetchLinkedPhoto(new URL(pathname, server.url).href, dir);
afterAll(async () => {
  await server.stop(true);
  await fs.rm(dir, { recursive: true });
});

test('keeps the photo in a file the studio can open', async () => {
  const file = await open('/photo');
  expect(path.extname(file)).toBe('.png');
  expect(await fs.readFile(file, 'utf8')).toBe('picture');
});

test('says why a link did not open', async () => {
  await expect(open('/gone')).rejects.toThrow('expired');
  await expect(open('/page')).rejects.toThrow('could not be opened');
  await expect(open('/away')).rejects.toThrow('Could not reach');
});
