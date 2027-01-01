import { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { buildPgPoolConfig } from './connection';
import { secretPassword, withSecretPassword } from './secret-password';

const secret = (value: unknown) => ({ SecretString: JSON.stringify(value) });
const clientReturning = (send: () => Promise<unknown>) =>
  ({ send }) as unknown as Parameters<typeof secretPassword>[1];

describe('secretPassword', () => {
  it('reads once for connections opened together, and again for the next one', async () => {
    const send = vi
      .fn()
      .mockResolvedValueOnce(secret({ username: 'app', password: 'first' }))
      .mockResolvedValueOnce(secret({ username: 'app', password: 'second' }));
    const read = secretPassword('db', clientReturning(send));

    expect(await Promise.all([read(), read()])).toEqual([
      { username: 'app', password: 'first' },
      { username: 'app', password: 'first' },
    ]);
    expect(await read()).toEqual({ username: 'app', password: 'second' });
  });

  it('recovers after a failed read', async () => {
    const send = vi
      .fn()
      .mockRejectedValueOnce(new Error('throttled'))
      .mockResolvedValueOnce(secret({ password: 'ok' }));
    const read = secretPassword('db', clientReturning(send));
    await expect(read()).rejects.toThrow('throttled');
    expect((await read()).password).toBe('ok');
  });

  it('never repeats the secret in an error', async () => {
    const read = secretPassword(
      'db',
      clientReturning(async () => ({ SecretString: 'hunter2' })),
    );
    const error = await read().catch((reason: unknown) => String(reason));
    expect(error).toContain('not JSON');
    expect(error).not.toContain('hunter2');
  });
});

describe('withSecretPassword', () => {
  const url = 'postgresql://app:stale@db.example.eu-west-1.rds.amazonaws.com:5432/shop';

  it('keeps the host and the TLS checks, and drops the password of the URL', async () => {
    const config = withSecretPassword(buildPgPoolConfig(url), async () => ({ password: 'fresh' }));
    expect(config).toMatchObject({
      host: 'db.example.eu-west-1.rds.amazonaws.com',
      port: 5432,
      database: 'shop',
      user: 'app',
      ssl: { rejectUnauthorized: true },
    });
    expect(JSON.stringify(config)).not.toContain('stale');
    expect(await (config.password as () => Promise<string>)()).toBe('fresh');
  });

  it('refuses a secret that belongs to another user', async () => {
    const config = withSecretPassword(buildPgPoolConfig(url), async () => ({
      username: 'master',
      password: 'x',
    }));
    await expect((config.password as () => Promise<string>)()).rejects.toThrow('another user');
  });
});

// A real server, because the point is what Postgres accepts. `bun run test:db` and CI provide it.
const testUrl = process.env.TEST_DATABASE_URL;
describe.skipIf(!testUrl)('a password changed while the app runs', () => {
  const role = 'secret_password_test';
  const admin = new Pool({ connectionString: testUrl });
  let current = 'before';

  beforeAll(async () => {
    await admin.query(`DROP ROLE IF EXISTS ${role}`);
    await admin.query(`CREATE ROLE ${role} LOGIN PASSWORD 'before'`);
  });
  afterAll(async () => {
    await admin.query(`DROP ROLE IF EXISTS ${role}`);
    await admin.end();
  });

  it('opens the next connection with the new password, without a restart', async () => {
    const url = new URL(testUrl as string);
    url.username = role;
    url.password = 'never-right';
    const pool = new Pool({
      ...withSecretPassword(buildPgPoolConfig(url.toString()), async () => ({
        username: role,
        password: current,
      })),
      // Every query opens its own connection, so each one has to sign in.
      maxUses: 1,
    });
    const whoami = async () => (await pool.query('SELECT current_user AS name')).rows[0].name;

    expect(await whoami()).toBe(role);
    await admin.query(`ALTER ROLE ${role} PASSWORD 'after'`);
    current = 'after';
    expect(await whoami()).toBe(role);
    await pool.end();
  });
});
