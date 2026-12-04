// Local browser fixture only: one ready render with no name (titled from its prompt) and a run of
// failed attempts of the same product. No provider calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const dir = join(tmpdir(), 'easyrender-e2e-storage', 'fold');
mkdirSync(dir, { recursive: true });
copyFileSync('public/showcase/armchair.jpg', join(dir, 'photo.jpg'));
const prompt =
  'Rectangular dining table, 220 x 100 x 75 cm. Solid travertine top, a thick slab, on two roughly hewn travertine blocks. Unpolished porous stone, cut and carved, never bent.';
const base = { userId, sourceKey: 'local:fold/photo.jpg', prompt };
const ready = await db().render.create({
  data: { ...base, status: 'ready' },
  select: { id: true },
});
for (let index = 0; index < 4; index += 1) {
  await db().render.create({ data: { ...base, status: 'failed' }, select: { id: true } });
}
await db().$disconnect();
process.stdout.write(JSON.stringify([ready.id]));
