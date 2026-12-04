// Local browser fixture only: a Library with every kind of tile (ready, waiting with and without a
// sheet, preparing, a photo that cannot be read, failed attempts) spread over two folders. No
// provider calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const dir = join(tmpdir(), 'easyrender-e2e-storage', 'tidy');
mkdirSync(dir, { recursive: true });
for (const file of [
  'armchair.jpg',
  'armchair.glb',
  'armchair-angles.jpg',
  'bedside-table.jpg',
  'bedside-table.glb',
  'clay-vase.jpg',
  'coffee-table.jpg',
]) {
  copyFileSync(join('public/showcase', file), join(dir, file));
}
const key = (file: string) => `local:tidy/${file}`;
const living = await db().libraryFolder.create({ data: { userId, name: 'Living room' } });
await db().libraryFolder.create({ data: { userId, name: 'Garden' } });
const rows = [
  {
    name: 'Armchair',
    status: 'ready',
    photo: 'armchair.jpg',
    glb: 'armchair.glb',
    folder: living.id,
  },
  { name: 'Bedside table', status: 'ready', photo: 'bedside-table.jpg', glb: 'bedside-table.glb' },
  {
    name: 'Armchair with sheet',
    status: 'preview_ready',
    photo: 'armchair.jpg',
    sheet: 'armchair-angles.jpg',
    folder: living.id,
  },
  { name: 'Clay vase', status: 'preview_ready', photo: 'clay-vase.jpg' },
  { name: 'Coffee table', status: 'drafting', photo: 'coffee-table.jpg' },
  { name: 'Lost photo', status: 'preview_ready', photo: 'missing.jpg' },
  { name: 'Failed vase', status: 'failed', photo: 'clay-vase.jpg', folder: living.id },
  { name: 'Failed table', status: 'failed', photo: 'coffee-table.jpg' },
] as const;
for (const row of rows) {
  await db().render.create({
    data: {
      userId,
      name: row.name,
      status: row.status,
      sourceKey: key(row.photo),
      glbKey: 'glb' in row ? key(row.glb) : undefined,
      viewGlbKey: 'glb' in row ? key(row.glb) : undefined,
      sheetKey: 'sheet' in row ? key(row.sheet) : undefined,
      folderId: 'folder' in row ? row.folder : undefined,
    },
  });
}
await db().$disconnect();
