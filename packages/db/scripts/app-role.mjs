// Gives the app its own database role, so the weekly rotation of the RDS master password no longer
// reaches it. Read "The application role" in infra/aws/README.md first.
//
//   MASTER_DATABASE_URL=... APP_DB_PASSWORD=... bun packages/db/scripts/app-role.mjs
//
// The role owns the tables, sequences and types of the public schema, because the production build
// syncs the schema with it. The master role becomes a member of it and keeps full access, so the
// release that is live while this runs keeps working. One transaction, safe to run again: with a
// password it sets that password, without one it only hands over what the master created since.
// Never prints a URL or a password.
import { createHash, createHmac, pbkdf2Sync, randomBytes } from 'node:crypto';
import { Client, escapeIdentifier, escapeLiteral } from 'pg';
import { buildPgPoolConfig } from '../src/connection.ts';

// The server receives this hash and never the password, so no statement log can hold the password.
function scramVerifier(password) {
  const salt = randomBytes(16);
  const salted = pbkdf2Sync(password, salt, 4096, 32, 'sha256');
  const hmac = (text) => createHmac('sha256', salted).update(text).digest();
  const storedKey = createHash('sha256').update(hmac('Client Key')).digest('base64');
  const serverKey = hmac('Server Key').toString('base64');
  return `SCRAM-SHA-256$4096:${salt.toString('base64')}$${storedKey}:${serverKey}`;
}

// Sequences that belong to a column follow their table, and Postgres refuses to move them alone.
const OWNED_BY_MASTER = `
  select case c.relkind when 'S' then 'sequence' when 'v' then 'view'
           when 'm' then 'materialized view' else 'table' end as kind, c.relname as name
  from pg_class c
  where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm', 'S')
    and c.relowner = current_user::regrole
    and not exists (select 1 from pg_depend d
      where d.classid = 'pg_class'::regclass and d.objid = c.oid and d.deptype in ('a', 'i'))
  union all
  select 'type', t.typname from pg_type t
  where t.typnamespace = 'public'::regnamespace and t.typtype in ('e', 'd')
    and t.typowner = current_user::regrole`;

export async function createAppRole({ masterUrl, password, role = 'easyrender_app' }) {
  if (password !== undefined && !/^[A-Za-z0-9]{32,}$/.test(password))
    throw new Error('APP_DB_PASSWORD must be at least 32 letters and digits');
  const client = new Client(buildPgPoolConfig(masterUrl));
  await client.connect();
  try {
    const { rows } = await client.query(
      'select current_user as master, exists(select 1 from pg_roles where rolname = $1) as found',
      [role],
    );
    const [{ master, found }] = rows;
    if (master === role) throw new Error('Connect with the master role, not the application role');
    if (!found && password === undefined) throw new Error('A new role needs APP_DB_PASSWORD');
    const app = escapeIdentifier(role);
    await client.query('begin');
    // Changing an owner locks the table for an instant: give up rather than queue behind a long query.
    await client.query("set local lock_timeout = '5s'");
    if (password !== undefined)
      await client.query(
        `${found ? 'alter' : 'create'} role ${app} login password ${escapeLiteral(scramVerifier(password))}`,
      );
    await client.query(`grant ${app} to current_user with inherit true, set true`);
    await client.query(`grant usage, create on schema public to ${app}`);
    const { rows: owned } = await client.query(OWNED_BY_MASTER);
    for (const { kind, name } of owned)
      await client.query(`alter ${kind} public.${escapeIdentifier(name)} owner to ${app}`);
    await client.query('commit');
    return { isNew: !found, moved: owned.length };
  } catch (error) {
    await client.query('rollback').catch(() => {});
    throw error;
  } finally {
    await client.end();
  }
}

if (import.meta.main) {
  try {
    const { isNew, moved } = await createAppRole({
      masterUrl: process.env.MASTER_DATABASE_URL,
      password: process.env.APP_DB_PASSWORD,
    });
    console.log(`Role ${isNew ? 'created' : 'updated'}; objects moved to it: ${moved}.`);
  } catch (error) {
    console.error(`Nothing changed: ${error instanceof Error ? error.message : 'unknown error'}`);
    process.exitCode = 1;
  }
}
