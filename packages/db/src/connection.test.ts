import { describe, expect, it } from 'vitest';
import { buildPgPoolConfig, isAwsRdsHost } from './connection';

describe('buildPgPoolConfig', () => {
  it('detects AWS RDS hosts and attaches the RDS CA bundle with verify-full', () => {
    const url =
      'postgresql://easyrender-prod.abc123.eu-west-1.rds.amazonaws.com:5432/easyrender?sslmode=require';
    expect(isAwsRdsHost(url)).toBe(true);

    const config = buildPgPoolConfig(url);
    expect(config.connectionString).not.toContain('sslmode=');
    expect(config.ssl).toMatchObject({
      rejectUnauthorized: true,
    });
    const ssl = config.ssl as { ca: string };
    expect(ssl.ca).toContain('BEGIN CERTIFICATE');
  });

  it('upgrades sslmode=require to verify-full for non-RDS hosts', () => {
    const url = 'postgresql://ep-cool.eu-central-1.aws.neon.tech/neondb?sslmode=require';
    expect(isAwsRdsHost(url)).toBe(false);

    const config = buildPgPoolConfig(url);
    expect(config.connectionString).toContain('sslmode=verify-full');
    expect(config.ssl).toBeUndefined();
  });

  it('keeps connections open on a server of our own, and drops them soon on Vercel', () => {
    const url = 'postgresql://localhost:5432/easyrender';
    expect(buildPgPoolConfig(url, {})).toMatchObject({ max: 5, idleTimeoutMillis: 15_000 });
    expect(buildPgPoolConfig(url, { DEPLOY_ENV: 'production' })).toMatchObject({
      max: 10,
      idleTimeoutMillis: 600_000,
      keepAlive: true,
    });
  });

  it('leaves local postgres URLs without sslmode untouched', () => {
    const url = 'postgresql://localhost:5432/easyrender';
    expect(isAwsRdsHost(url)).toBe(false);

    const config = buildPgPoolConfig(url);
    expect(config.connectionString).toBe(url);
    expect(config.ssl).toBeUndefined();
  });
});
