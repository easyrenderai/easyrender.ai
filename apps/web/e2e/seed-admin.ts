// Local browser fixture only: marks the e2e admin's email as verified, which the admin area
// requires and email sign-up never does. No provider calls.
import { db } from '@easyrender/db';

const url = process.env.DATABASE_URL;
if (!url || !['127.0.0.1', 'localhost'].includes(new URL(url).hostname) || process.env.VERCEL)
  throw new Error('Local database required');
const email = process.argv[2];
if (!email) throw new Error('Pass the admin email');
await db().user.update({ where: { email }, data: { emailVerified: true } });
