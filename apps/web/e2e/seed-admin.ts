// Local browser fixture only: marks the e2e admin's email as verified, which the admin area
// requires and email sign-up never does, and gives a customer two replies. No provider calls.
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const email = process.argv[2];
if (!email) throw new Error('Pass the admin email');
await db().user.update({ where: { email }, data: { emailVerified: true } });
const customer =
  process.argv[3] && (await db().user.findUnique({ where: { email: process.argv[3] } }));
if (customer)
  await db().customerReply.createMany({
    data: [
      { receivedAt: new Date('2026-12-02T09:00:00Z'), body: null },
      {
        receivedAt: new Date('2026-12-05T09:00:00Z'),
        body: `Hi Jorge,\n\nIt was the <b>price</b>.\n${'long'.repeat(60)}`,
      },
    ].map((reply) => ({
      ...reply,
      providerId: crypto.randomUUID(),
      userId: customer.id,
      email: customer.email,
      subject: 'Re: your 3D model',
    })),
  });
