import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { Client } from 'pg';
import { beforeAll, describe, expect, it } from 'vitest';
import { createAppRole } from './app-role.mjs';

const pkg = resolve(import.meta.dirname, '..');
const serverUrl = process.env.TEST_DATABASE_URL;
const password = 'a1B2'.repeat(10);

it('refuses a weak password before it connects', async () => {
  await expect(createAppRole({ masterUrl: 'postgresql://x', password: 'short' })).rejects.toThrow(
    'at least 32',
  );
});

// Uses its own database and roles, and leaves them on the scratch server.
describe.skipIf(!serverUrl)('the application role', () => {
  const name = `app_role_${Date.now()}`;
  const [master, app] = [`${name}_master`, `${name}_app`];
  const urlOf = (user) => {
    const url = new URL(serverUrl || 'postgresql://localhost');
    url.pathname = `/${name}`;
    [url.username, url.password] = [user, password];
    return url.toString();
  };
  const run = async (url, sql) => {
    const client = new Client({ connectionString: url });
    await client.connect();
    try {
      return (await client.query(sql)).rows;
    } finally {
      await client.end();
    }
  };
  const prismaOutput = (command, args, url) =>
    execFileSync(command, args, {
      cwd: pkg,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${pkg}/node_modules/.bin:${process.env.PATH}`,
        DATABASE_URL: url,
        DATABASE_URL_UNPOOLED: url,
      },
    });

  beforeAll(async () => {
    // Like the RDS master: it may create roles and databases, but it is not a superuser.
    await run(serverUrl, `create role ${master} login createrole createdb password '${password}'`);
    await run(serverUrl, `create database ${name} owner ${master}`);
    const diff = [
      'migrate',
      'diff',
      '--from-empty',
      '--to-schema',
      'prisma/schema.prisma',
      '--script',
    ];
    await run(urlOf(master), prismaOutput('prisma', diff, urlOf(master)));
  }, 120_000);

  it('takes over every table and can read and change the schema', async () => {
    const first = await createAppRole({ masterUrl: urlOf(master), password, role: app });
    expect(first.isNew).toBe(true);
    expect(first.moved).toBeGreaterThan(30);
    // The comparison the production build starts with.
    expect(prismaOutput('node', ['scripts/deploy.mjs', '--check'], urlOf(app))).toContain(
      'already matches the schema',
    );
    // What an additive release does: a new column on an old table, and a new table.
    await run(urlOf(app), 'alter table "CustomerContact" add column scratch text');
    await run(urlOf(app), 'create table made_by_app (id serial primary key, note text)');
  }, 60_000);

  it('leaves the master, and so the release that is still live, with full access', async () => {
    await run(urlOf(app), "insert into made_by_app (note) values ('app')");
    await run(urlOf(master), "insert into made_by_app (note) values ('master')");
    expect(await run(urlOf(master), 'select note from made_by_app order by id')).toEqual([
      { note: 'app' },
      { note: 'master' },
    ]);
    expect(await run(urlOf(master), 'select scratch from "CustomerContact"')).toEqual([]);
  });

  it('only sets the password the second time', async () => {
    expect(await createAppRole({ masterUrl: urlOf(master), password, role: app })).toEqual({
      isNew: false,
      moved: 0,
    });
  });

  it('hands over what the master created later, without the password', async () => {
    await run(urlOf(master), 'create table made_by_master (id int)');
    await expect(run(urlOf(app), 'select * from made_by_master')).rejects.toThrow('permission');
    expect(await createAppRole({ masterUrl: urlOf(master), role: app })).toEqual({
      isNew: false,
      moved: 1,
    });
    // Logging in again proves that the password did not change.
    expect(await run(urlOf(app), 'select * from made_by_master')).toEqual([]);
  });

  it('needs a password for a new role', async () => {
    await expect(
      createAppRole({ masterUrl: urlOf(master), role: `${name}_other` }),
    ).rejects.toThrow('needs APP_DB_PASSWORD');
  });

  it('has no rights over other roles or databases', async () => {
    const [rights] = await run(
      serverUrl,
      `select rolsuper, rolcreaterole, rolcreatedb from pg_roles where rolname = '${app}'`,
    );
    expect(rights).toEqual({ rolsuper: false, rolcreaterole: false, rolcreatedb: false });
  });
});
