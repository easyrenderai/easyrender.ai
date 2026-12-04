// Local browser fixtures only: renders in each state the side list groups, with no files.
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const userId = process.argv[2];
if (!userId) throw new Error('Pass the local test user ID');
const rows = [
  { name: 'Oak table', status: 'ready' as const },
  { name: 'Brass lamp', status: 'ready' as const },
  { name: 'Broken photo', status: 'failed' as const },
  { name: 'Waiting preview', status: 'preview_ready' as const },
];
const renders = [];
for (const row of rows) {
  renders.push(
    await db().render.create({
      data: { userId, name: row.name, status: row.status, sourceKey: 'local:actions/x.jpg' },
      select: { id: true },
    }),
  );
}
await db().$disconnect();
process.stdout.write(JSON.stringify(renders.map(({ id }) => id)));
