// Local browser fixture only: a signed-in user's failed renders with a stored photo, one that was
// charged and refunded and one the sheet guards rejected. No provider calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const dir = join(tmpdir(), 'easyrender-e2e-storage', 'failed');
mkdirSync(dir, { recursive: true });
copyFileSync('public/showcase/armchair.jpg', join(dir, 'photo.jpg'));
const base = { userId, sourceKey: 'local:failed/photo.jpg', status: 'failed' as const };
const model = await db().render.create({
  data: { ...base, name: 'Armchair', credits: 35, quality: { failedStep: 'model' } },
  select: { id: true },
});
const views = await db().render.create({
  data: { ...base, name: 'Lamp', error: 'sheet rejected (sheet_repeated_views): same', credits: 0 },
  select: { id: true },
});
await db().$disconnect();
process.stdout.write(JSON.stringify([model.id, views.id]));
