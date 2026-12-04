// Local browser fixture only: three product photo sets (ready, still drawing, failed) for the
// states sweep, and one Agent chat with an answer in it. No provider calls.
import { copyFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const dir = join(tmpdir(), 'easyrender-e2e-storage', 'sweep');
mkdirSync(dir, { recursive: true });
for (const file of ['armchair.jpg', 'clay-vase.jpg']) {
  copyFileSync(join('public/showcase', file), join(dir, file));
}
const key = (file: string) => `local:sweep/${file}`;
const sets = [
  { name: 'Armchair', status: 'ready', photo: 'armchair.jpg', cover: true },
  { name: 'Clay vase', status: 'processing', photo: 'clay-vase.jpg', cover: false },
  { name: 'Failed vase', status: 'failed', photo: 'clay-vase.jpg', cover: false },
] as const;
for (const row of sets) {
  const set = await db().viewSet.create({
    data: { userId, name: row.name, status: row.status, sourceKey: key(row.photo) },
  });
  await db().productView.create({
    data: {
      setId: set.id,
      view: 'front',
      status: row.cover ? 'ready' : 'drawing',
      key: row.cover ? key(row.photo) : undefined,
    },
  });
}
const chat = await db().agentChat.create({ data: { userId, title: 'What do my credits buy?' } });
await db().agentMessage.createMany({
  data: [
    { chatId: chat.id, role: 'user', content: [{ type: 'text', text: 'What do my credits buy?' }] },
    {
      chatId: chat.id,
      role: 'assistant',
      content: [{ type: 'text', text: 'A free preview, then a 3D build from that preview.' }],
      credits: 1,
    },
  ],
});
await db().$disconnect();
