// Local browser fixture only: a signed-in user's preview with a finished angle sheet, from the
// existing showcase pictures, and enough credits to redraw a few tiles. No provider calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const dir = join(tmpdir(), 'easyrender-e2e-storage', 'tiles');
mkdirSync(dir, { recursive: true });
copyFileSync('public/showcase/armchair.jpg', join(dir, 'photo.jpg'));
copyFileSync('public/showcase/armchair-angles.jpg', join(dir, 'sheet.jpg'));
await db().user.update({ where: { id: userId }, data: { credits: 100 } });
const render = await db().render.create({
  data: {
    userId,
    name: 'Armchair',
    sourceKey: 'local:tiles/photo.jpg',
    sheetKey: 'local:tiles/sheet.jpg',
    status: 'preview_ready',
  },
  select: { id: true },
});
await db().$disconnect();
process.stdout.write(render.id);
