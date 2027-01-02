import type { PoolConfig } from 'pg';
import { AWS_RDS_EU_WEST_1_CA } from './rds-ca';

export function isAwsRdsHost(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.endsWith('.rds.amazonaws.com');
  } catch {
    return false;
  }
}

// On Vercel many short-lived instances share the database, so each keeps few connections and drops
// them soon. A server of our own (DEPLOY_ENV is set) is one process that stays. Opening a connection
// takes about five round trips, which a visitor after a quiet moment would wait for, so it keeps
// them, and has enough for all the reads a page makes at once.
const ON_VERCEL = { max: 5, idleTimeoutMillis: 15_000 };
const ON_OUR_SERVER = { max: 10, idleTimeoutMillis: 10 * 60_000, keepAlive: true };

export function buildPgPoolConfig(
  rawUrl: string,
  env: Record<string, string | undefined> = process.env,
): PoolConfig {
  const base: PoolConfig = {
    connectionTimeoutMillis: 10_000,
    ...(env.DEPLOY_ENV ? ON_OUR_SERVER : ON_VERCEL),
  };

  if (isAwsRdsHost(rawUrl)) {
    const parsed = new URL(rawUrl);
    // pg-connection-string overwrites PoolConfig.ssl when sslmode is in the URL; strip it so our
    // explicit CA-verified TLS configuration takes effect.
    parsed.searchParams.delete('sslmode');
    parsed.searchParams.delete('sslrootcert');
    return {
      ...base,
      connectionString: parsed.toString(),
      ssl: {
        ca: AWS_RDS_EU_WEST_1_CA,
        rejectUnauthorized: true,
      },
    };
  }

  // pg already treats sslmode=require as verify-full; saying so explicitly silences its deprecation warning.
  const connectionString = rawUrl.replace(
    /sslmode=(prefer|require|verify-ca)\b/,
    'sslmode=verify-full',
  );
  return {
    ...base,
    connectionString,
  };
}
