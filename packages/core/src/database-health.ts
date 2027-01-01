import { db } from '@easyrender/db';

/**
 * Whether the database answers. One `SELECT 1` through the shared pool, because the outage alarm asks
 * about every two seconds. Never throws and never says why: the caller is anonymous.
 */
export async function isDatabaseReachable(): Promise<boolean> {
  try {
    await db().$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
