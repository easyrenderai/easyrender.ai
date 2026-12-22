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

export function buildPgPoolConfig(rawUrl: string): PoolConfig {
  const base: PoolConfig = {
    max: 5,
    connectionTimeoutMillis: 10_000,
    idleTimeoutMillis: 15_000,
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
