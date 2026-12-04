// Local browser fixtures only. Existing showcase bytes, no provider or remote database calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const assetDir = join(tmpdir(), 'easyrender-e2e-storage', 'viewer-polish');
mkdirSync(assetDir, { recursive: true });
for (const extension of ['glb', 'jpg']) {
  copyFileSync(`public/showcase/armchair.${extension}`, join(assetDir, `chair.${extension}`));
}
// A ready render the owner has not rated, so the rating card is on the page.
const render = await db().render.create({
  data: {
    userId,
    name: 'Viewer polish fixture',
    sourceKey: 'local:viewer-polish/chair.jpg',
    status: 'ready',
    glbKey: 'local:viewer-polish/chair.glb',
    isPublic: false,
  },
  select: { id: true },
});
await db().$disconnect();
process.stdout.write(render.id);
