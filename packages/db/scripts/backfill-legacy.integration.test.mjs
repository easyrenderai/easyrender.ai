import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Client } from 'pg';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { describeError, runBackfill, STEPS, USER_COLUMNS } from './backfill-legacy.mjs';

const pkg = resolve(import.meta.dirname, '..');
const schema = readFileSync(resolve(pkg, 'prisma/schema.prisma'), 'utf8');
const models = [...schema.matchAll(/^model (\w+) \{\n([\s\S]*?)^\}/gm)].map(([, name, body]) => ({
  name,
  body,
  table: /@@map\("(\w+)"\)/.exec(body)?.[1] ?? name,
}));

describe('schema coverage', () => {
  it('classifies every model once, with its table name', () => {
    // A new model fails here: decide in STEPS whether its rows are copied, merged or skipped.
    expect(STEPS.map(({ model, table }) => `${model} ${table}`).sort()).toEqual(
      models.map(({ name, table }) => `${name} ${table}`).sort(),
    );
    for (const step of STEPS) if (step.action === 'skip') expect(step.why).toBeTruthy();
  });

  it('copies parents before children', () => {
    const order = STEPS.map(({ model }) => model);
    for (const { name, body } of models)
      for (const [, parent] of body.matchAll(/^\s*\w+\s+(\w+)\??\s+@relation\([^\n]*fields:/gm))
        expect(order.indexOf(parent), `${parent} before ${name}`).toBeLessThan(order.indexOf(name));
  });

  it('knows every column that holds a user id', () => {
    const found = new Set();
    for (const { body } of models) {
      for (const [, column] of body.matchAll(
        /^\s*\w+\s+User\??\s+@relation\([^\n]*fields: \[(\w+)\]/gm,
      ))
        found.add(column);
      for (const [, column] of body.matchAll(
        /^\s*(\w*(?:[uU]ser|By|issuer|owner|author)Id)\s+String/gm,
      ))
        found.add(column);
    }
    expect([...found].sort()).toEqual([...USER_COLUMNS].sort());
  });
});

const serverUrl = process.env.TEST_DATABASE_URL;

describe.skipIf(!serverUrl)('backfill between two databases', () => {
  const name = `backfill_${process.pid}`;
  const urlOf = (database) => {
    // The body of a skipped suite still runs, so there is always something to parse.
    const url = new URL(serverUrl || 'postgresql://localhost');
    url.pathname = `/${database}`;
    return url.toString();
  };
  const [legacyUrl, targetUrl] = [urlOf(`${name}_old`), urlOf(`${name}_new`)];
  let admin;
  let old;
  let next;
  let ddl = '';

  beforeAll(async () => {
    ddl = execFileSync(
      'bunx',
      [
        'prisma',
        'migrate',
        'diff',
        '--from-empty',
        '--to-schema',
        'prisma/schema.prisma',
        '--script',
      ],
      { cwd: pkg, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
    );
    admin = new Client(serverUrl);
    await admin.connect();
    for (const side of ['old', 'new']) await admin.query(`CREATE DATABASE ${name}_${side}`);
    old = new Client(legacyUrl);
    next = new Client(targetUrl);
    await Promise.all([old.connect(), next.connect()]);
  }, 60_000);

  afterAll(async () => {
    await Promise.all([old?.end(), next?.end()]);
    for (const side of ['old', 'new'])
      await admin?.query(`DROP DATABASE IF EXISTS ${name}_${side} WITH (FORCE)`);
    await admin?.end();
  });

  beforeEach(async () => {
    for (const client of [old, next])
      await client.query(
        `DROP SCHEMA IF EXISTS legacy_backfill CASCADE; DROP SCHEMA public CASCADE; CREATE SCHEMA public; ${ddl}`,
      );
  });

  const OLD = '2026-11-01T10:00:00';
  const NEW = '2026-12-26T10:00:00';
  const LATER = '2030-01-01T00:00:00';

  async function insert(client, table, row) {
    const names = Object.keys(row).map((column) => `"${column}"`);
    await client.query(
      `INSERT INTO "${table}" (${names}) SELECT ${names}
       FROM jsonb_populate_record(NULL::"${table}", $1::jsonb)`,
      [JSON.stringify(row)],
    );
  }
  const dateOf = (client) => (client === old ? OLD : NEW);
  const user = (client, id, email, more = {}) =>
    insert(client, 'user', {
      id,
      email,
      name: 'Private Name',
      emailVerified: true,
      createdAt: dateOf(client),
      updatedAt: dateOf(client),
      ...more,
    });
  const ledger = (client, id, userId, delta, more = {}) =>
    insert(client, 'CreditLedger', {
      id,
      userId,
      delta,
      reason: 'purchase',
      idempotencyKey: `stripe:${id}`,
      ...more,
    });
  const render = (client, id, userId, more = {}) =>
    insert(client, 'Render', {
      id,
      userId,
      status: 'ready',
      sourceKey: `renders/${id}`,
      updatedAt: dateOf(client),
      ...more,
    });
  const purchase = (client, id, userId) =>
    insert(client, 'Purchase', {
      id,
      userId,
      stripeSessionId: `cs_${id}`,
      packId: 'payg',
      credits: 100,
      amountCents: 100,
      status: 'paid',
      updatedAt: dateOf(client),
      paidAt: dateOf(client),
    });
  const all = async (client, sql, params = []) => (await client.query(sql, params)).rows;
  const one = async (client, sql, params = []) => (await all(client, sql, params))[0];

  /** Every row of every table, to prove that a run changed nothing. */
  async function dump(client) {
    const result = {};
    for (const { table } of STEPS)
      result[table] = await all(client, `SELECT to_jsonb(t) r FROM "${table}" t ORDER BY t::text`);
    result.schemas = await all(
      client,
      `SELECT nspname FROM pg_namespace WHERE nspname !~ '^pg_' ORDER BY 1`,
    );
    return result;
  }

  const lines = [];
  const run = (options = {}) => {
    lines.length = 0;
    return runBackfill({ legacyUrl, targetUrl, log: (line) => lines.push(line), ...options });
  };
  const write = (...accept) => run({ isWrite: true, accept });

  /** One person only in the old database, one only in the new one, and one in both. */
  async function seed() {
    await user(old, 'only_old', 'old@example.com', { credits: 40 });
    await ledger(old, 'l1', 'only_old', 40);
    await render(old, 'r_old', 'only_old', {
      sizeCm: { widthCm: 12.5 },
      updatedAt: '2026-11-02T03:04:05.678',
    });
    await user(next, 'only_new', 'new@example.com', { credits: 5 });
    await ledger(next, 'l2', 'only_new', 5);

    await user(old, 'both_old', 'Both@Example.com', {
      credits: 70,
      agentMicroCredits: 300,
      utm_source: 'google',
      referralCode: 'OLDCODE1',
      stripeCustomerId: 'cus_old',
    });
    await ledger(old, 'l3', 'both_old', 100, { purchaseId: 'p_old' });
    await ledger(old, 'l4', 'both_old', -30, { reason: 'render', idempotencyKey: 'render:r_both' });
    await purchase(old, 'p_old', 'both_old');
    await render(old, 'r_both', 'both_old', { requestScope: 'user:both_old', requestKey: 'k1' });
    await user(next, 'both_new', 'both@example.com', { credits: 25, referralCode: 'NEWCODE1' });
    await ledger(next, 'l5', 'both_new', 25);
    await purchase(next, 'p_new', 'both_new');
    await render(next, 'r_new', 'both_new');
  }

  it('copies old accounts, leaves new ones alone and merges the ones on both sides', async () => {
    await seed();
    const report = await write();
    expect(report.status).toBe('written');
    expect(report.merged).toEqual({ both_old: 'both_new' });

    const users = await all(next, 'SELECT id, credits FROM "user" ORDER BY id');
    expect(users).toEqual([
      { id: 'both_new', credits: 95 },
      { id: 'only_new', credits: 5 },
      { id: 'only_old', credits: 40 },
    ]);
    const sums = await all(
      next,
      'SELECT "userId" id, sum(delta)::int credits FROM "CreditLedger" GROUP BY 1 ORDER BY 1',
    );
    expect(sums).toEqual(users);

    const both = await one(next, `SELECT * FROM "user" WHERE id = 'both_new'`);
    expect(both).toMatchObject({
      email: 'both@example.com',
      agentMicroCredits: 300,
      utm_source: 'google',
      referralCode: 'OLDCODE1',
      stripeCustomerId: 'cus_old',
    });
    expect(
      (await one(next, `SELECT "createdAt"::text d FROM "user" WHERE id = 'both_new'`)).d,
    ).toBe('2026-11-01 10:00:00');
    expect(await all(next, 'SELECT id, "userId" FROM "Purchase" ORDER BY id')).toEqual([
      { id: 'p_new', userId: 'both_new' },
      { id: 'p_old', userId: 'both_new' },
    ]);
    expect(
      await all(next, 'SELECT id, "userId", "requestScope" s FROM "Render" ORDER BY id'),
    ).toEqual([
      { id: 'r_both', userId: 'both_new', s: 'user:both_new' },
      { id: 'r_new', userId: 'both_new', s: null },
      { id: 'r_old', userId: 'only_old', s: null },
    ]);
    // Times, JSON and money arrive exactly as they were.
    const row = `SELECT to_jsonb(t) r FROM "Render" t WHERE id = 'r_old'`;
    expect(await one(next, row)).toEqual(await one(old, row));
  });

  it('prints ids and counts, never an address or a name', async () => {
    await seed();
    await run();
    expect(lines.join('\n')).toContain('both_old -> both_new');
    expect(lines.join('\n')).not.toMatch(/@|example\.com|Private|postgres/i);
  });

  it('writes nothing in a dry run, and never touches the old database', async () => {
    await seed();
    const [oldBefore, newBefore] = [await dump(old), await dump(next)];
    expect((await run()).status).toBe('dry-run');
    expect(await dump(next)).toEqual(newBefore);
    await write();
    expect(await dump(old)).toEqual(oldBefore);
  });

  it('changes nothing the second time, even after customers used their accounts', async () => {
    await seed();
    await write();
    await next.query(`UPDATE "user" SET credits = 1 WHERE id = 'both_new'`);
    await next.query(`DELETE FROM "user" WHERE id = 'only_old'`);
    const after = await dump(next);
    expect((await write()).status).toBe('already-applied');
    expect(await dump(next)).toEqual(after);
  });

  it('stops on two Stripe customers and leaves nothing behind, until a person accepts', async () => {
    await seed();
    await next.query(`UPDATE "user" SET "stripeCustomerId" = 'cus_new' WHERE id = 'both_new'`);
    const before = await dump(next);
    await expect(write()).rejects.toThrow('stripe:both_new');
    expect(await dump(next)).toEqual(before);

    await write('stripe:both_new');
    const kept = await one(next, `SELECT "stripeCustomerId" c FROM "user" WHERE id = 'both_new'`);
    expect(kept.c).toBe('cus_new');
    const { report } = await one(next, 'SELECT report FROM legacy_backfill.run');
    expect(report.replaced.both_new.stripe.stripeCustomerId).toBe('cus_old');
  });

  it('refuses two live subscriptions even when accepted, and asks about a single one', async () => {
    await seed();
    const live = (client, id, sub) =>
      client.query(
        `UPDATE "user" SET "subscriptionId" = $2, "subscriptionStatus" = 'active', "stripeCustomerId" = $3 WHERE id = $1`,
        [id, sub, `cus_${sub}`],
      );
    await live(old, 'both_old', 'a');
    await expect(write()).rejects.toThrow('subscription:both_new');
    await live(next, 'both_new', 'b');
    await expect(write('stripe:both_new', 'subscription:both_new')).rejects.toThrow(
      'stripe:both_new',
    );
  });

  it('rolls everything back when a write fails halfway', async () => {
    await seed();
    const before = await dump(next);
    // The last table written refuses its rows.
    await insert(old, 'PhotoStrike', { id: 's1', ipHash: 'x' });
    await next.query('ALTER TABLE "PhotoStrike" ADD CONSTRAINT no_rows CHECK (id IS NULL)');
    const error = await write().catch((e) => e);
    expect(describeError(error)).toMatch(/^Database error 23514 on PhotoStrike no_rows/);
    expect(await dump(next)).toEqual(before);
  });

  it('does not merge into an unverified account unless a person accepts it', async () => {
    await seed();
    await next.query(`UPDATE "user" SET "emailVerified" = false WHERE id = 'both_new'`);
    await expect(write()).rejects.toThrow('unverified:both_new');
    expect((await write('unverified:both_new')).status).toBe('written');
  });

  it('stops when the same movement is in both ledgers', async () => {
    await seed();
    await ledger(next, 'l9', 'only_new', 0, { idempotencyKey: 'stripe:l1' });
    await expect(write()).rejects.toThrow('CreditLedger:l1:idempotencyKey');
  });

  it('refuses the same database twice and swapped URLs', async () => {
    await seed();
    await expect(runBackfill({ legacyUrl: targetUrl, targetUrl, log: () => {} })).rejects.toThrow(
      'same database',
    );
    await expect(
      runBackfill({ legacyUrl: targetUrl, targetUrl: legacyUrl, isWrite: true, log: () => {} }),
    ).rejects.toThrow('newer-old-data');
  });

  it('leaves no email or event waiting to be sent', async () => {
    await seed();
    await render(old, 'r_busy', 'both_old', { status: 'rendering' });
    const mail = { userId: 'only_old', email: 'old@example.com', expiresAt: LATER, updatedAt: OLD };
    await insert(old, 'ServiceEmailDelivery', {
      ...mail,
      id: 'm1',
      purpose: 'preview_followup',
      dedupeKey: 'preview_followup:only_old',
      status: 'queued',
      attempts: 0,
      nextAttemptAt: OLD,
      payloadEncrypted: 'x',
      locale: 'en',
      createdAt: OLD,
    });
    await insert(old, 'EmailSubscription', {
      id: 'sub',
      userId: 'only_old',
      email: 'old@example.com',
      locale: 'en',
      route: 'general',
      timezone: 'UTC',
      status: 'active',
      consentVersion: '1',
      consentNonce: 'n',
      unsubscribeNonce: 'u',
      requestedAt: OLD,
      confirmExpiresAt: OLD,
      confirmedAt: OLD,
      expiresAt: LATER,
      isPaused: false,
      nextCheckAt: OLD,
      createdAt: OLD,
      updatedAt: OLD,
    });
    await insert(old, 'EmailDelivery', {
      id: 'd1',
      subscriptionId: 'sub',
      kind: 'onboarding',
      messageKey: 'd01',
      status: 'retry',
      payload: {},
      recipient: 'old@example.com',
      consentNonce: 'n',
      expiresAt: LATER,
      nextAttemptAt: OLD,
      attempts: 1,
      createdAt: OLD,
    });
    await insert(old, 'PosthogDelivery', {
      id: 'e1',
      userId: 'both_old',
      event: 'signup',
      distinctId: 'both_old',
      subjectId: 'both_old',
      properties: {},
      occurredAt: OLD,
      createdAt: OLD,
      attempts: 0,
      nextAttemptAt: OLD,
    });
    await insert(old, 'GoogleCheckout', {
      id: 'cs_p_old',
      userId: 'both_old',
      clientId: 'c',
      sessionId: 's',
      adMeasurementAllowed: true,
      createdAt: OLD,
      expiresAt: LATER,
    });
    await insert(old, 'GooglePurchaseDelivery', {
      purchaseId: 'p_old',
      checkoutId: 'cs_p_old',
      attempts: 1,
      nextAttemptAt: OLD,
      lastError: 'transport',
    });
    await write();

    const count = async (sql) => (await one(next, `SELECT count(*)::int n FROM ${sql}`)).n;
    // The same filters the crons use to pick work.
    expect(
      await count(
        `"ServiceEmailDelivery" WHERE status IN ('queued','retry','sending') OR "payloadEncrypted" IS NOT NULL`,
      ),
    ).toBe(0);
    expect(await count(`"EmailDelivery" WHERE status IN ('pending','retry','sending')`)).toBe(0);
    expect(await count(`"EmailSubscription" WHERE status = 'active' AND NOT "isPaused"`)).toBe(0);
    expect(await count(`"PosthogDelivery" WHERE "deliveredAt" IS NULL AND "deadAt" IS NULL`)).toBe(
      0,
    );
    expect(
      await count(
        `"GooglePurchaseDelivery" WHERE "deliveredAt" IS NULL AND ("lastError" IS NULL OR "lastError" = 'transport')`,
      ),
    ).toBe(0);
    // A render still running cannot announce its end weeks later: its dedupe keys are used up.
    const keys = await all(
      next,
      `SELECT "dedupeKey" k FROM "ServiceEmailDelivery" WHERE "renderId" = 'r_busy' ORDER BY 1`,
    );
    expect(keys.map(({ k }) => k)).toEqual([
      'first_model_question:both_new',
      'preview_followup:both_new',
      'recommend_question:both_new',
      'render:r_busy:render_failed',
      'render:r_busy:render_ready',
    ]);
  });

  it('keeps the new subscription, the old history and an old complaint', async () => {
    await seed();
    for (const [client, id, status] of [
      [old, 'both_old', 'suppressed'],
      [next, 'both_new', 'active'],
    ]) {
      const at = { createdAt: OLD, expiresAt: LATER };
      await insert(client, 'EmailSubscription', {
        ...at,
        id: `sub_${id}`,
        userId: id,
        email: 'both@example.com',
        locale: 'en',
        route: 'general',
        timezone: 'UTC',
        status,
        consentVersion: '1',
        consentNonce: 'n',
        unsubscribeNonce: 'u',
        requestedAt: OLD,
        confirmExpiresAt: OLD,
        isPaused: false,
        nextCheckAt: OLD,
        updatedAt: OLD,
      });
      for (const messageKey of client === old ? ['d00', 'd01'] : ['d00'])
        await insert(client, 'EmailDelivery', {
          ...at,
          id: `${id}_${messageKey}`,
          subscriptionId: `sub_${id}`,
          kind: 'onboarding',
          messageKey,
          status: 'accepted',
          payload: {},
          recipient: 'both@example.com',
          consentNonce: 'n',
          nextAttemptAt: OLD,
          attempts: 1,
        });
    }
    await write();
    expect(await all(next, 'SELECT id, status FROM "EmailSubscription"')).toEqual([
      { id: 'sub_both_new', status: 'suppressed' },
    ]);
    expect(
      await all(next, 'SELECT id, "subscriptionId" s FROM "EmailDelivery" ORDER BY 1'),
    ).toEqual([
      { id: 'both_new_d00', s: 'sub_both_new' },
      { id: 'both_old_d01', s: 'sub_both_new' },
    ]);
  });

  it('merges folders, products, notes, trials and invites of one person', async () => {
    await seed();
    for (const [client, id, side] of [
      [old, 'both_old', 'o'],
      [next, 'both_new', 'n'],
    ]) {
      await insert(client, 'LibraryFolder', {
        id: `f_${side}`,
        userId: id,
        name: 'Chairs',
        createdAt: OLD,
      });
      await insert(client, 'CustomerContact', {
        userId: id,
        status: 'contacted',
        note: `note ${side}`,
        createdAt: OLD,
        updatedAt: OLD,
      });
      await insert(client, 'CatalogItem', {
        id: `c_${side}`,
        userId: id,
        platform: 'woo',
        store: 's',
        externalId: '1',
        title: 't',
        imageUrl: 'u',
        state: side === 'o' ? 'ready' : 'queued',
        renderId: side === 'o' ? 'r_both' : null,
        createdAt: OLD,
        updatedAt: OLD,
      });
      await insert(client, 'FirstModelCampaign', {
        id: 'camp',
        isActive: true,
        maxOffers: 100,
        startedAt: OLD,
        endsAt: LATER,
        enrolled: 1,
      });
      await insert(client, 'FirstModelEnrollment', {
        id: `t_${side}`,
        campaignId: 'camp',
        anonId: `a_${side}`,
        userId: id,
        ipHash: 'h',
        variant: 'free_model',
        pricingVariant: 'control',
        enrolledAt: OLD,
        boundAt: OLD,
        grantCredits: 0,
      });
      await insert(client, 'CreditInvite', {
        id: `i_${side}`,
        issuerId: 'both_old',
        recipientEmail: '',
        amount: 5,
        campaign: 'c',
        createdAt: OLD,
        expiresAt: LATER,
        redeemedAt: OLD,
        redeemedById: id,
      });
      await ledger(client, `g_${side}`, id, 0, { reason: 'x' });
      await ledger(client, `h_${side}`, id, 5, { reason: 'admin_gift:both_old:for Private Name' });
      await client.query('UPDATE "user" SET credits = credits + 5 WHERE id = $1', [id]);
    }
    await insert(old, 'account', {
      id: 'login',
      accountId: 'g',
      providerId: 'google',
      userId: 'both_old',
      createdAt: OLD,
      updatedAt: OLD,
    });
    await old.query(`UPDATE "Render" SET "folderId" = 'f_o' WHERE id = 'r_both'`);
    const report = await write();

    expect((await one(next, `SELECT "folderId" f FROM "Render" WHERE id = 'r_both'`)).f).toBe(
      'f_n',
    );
    expect(await all(next, 'SELECT note FROM "CustomerContact"')).toEqual([
      { note: 'note n\n\nnote o' },
    ]);
    expect(await all(next, 'SELECT id, state, "renderId" r FROM "CatalogItem"')).toEqual([
      { id: 'c_n', state: 'ready', r: 'r_both' },
    ]);
    expect(await all(next, 'SELECT enrolled FROM "FirstModelCampaign"')).toEqual([{ enrolled: 2 }]);
    expect(await all(next, 'SELECT id, "userId" u FROM "FirstModelEnrollment" ORDER BY 1')).toEqual(
      [
        { id: 't_n', u: 'both_new' },
        { id: 't_o', u: null },
      ],
    );
    expect(
      await all(next, 'SELECT id, "redeemedById" u, "issuerId" i FROM "CreditInvite" ORDER BY 1'),
    ).toEqual([
      { id: 'i_n', u: 'both_new', i: 'both_old' },
      { id: 'i_o', u: null, i: 'both_new' },
    ]);
    expect(await all(next, 'SELECT * FROM account')).toEqual([]);
    // Two gifts are kept, and shown without the free text an admin wrote.
    expect(report.notes.join('\n')).toContain(
      'account both_new: free credits on the new side (admin_gift 5) add to those on the old side (admin_gift 5)',
    );
    expect(lines.join('\n')).not.toContain('Private');
  });

  it('accepts an older schema and reports what only the old database has', async () => {
    await seed();
    await old.query('ALTER TABLE "Render" DROP COLUMN "sheetRedraws"; DROP TABLE "PhotoStrike"');
    await old.query(`ALTER TABLE "user" ADD COLUMN nickname text DEFAULT 'x'`);
    await old.query('CREATE TABLE "Gone" AS SELECT 1 AS id');
    const report = await write();
    expect((await one(next, `SELECT "sheetRedraws" n FROM "Render" WHERE id = 'r_old'`)).n).toBe(0);
    expect(report.notes.join('\n')).toMatch(/user\.nickname: only in the old database, 2 values/);
    expect(report.notes.join('\n')).toMatch(/Gone: only in the old database, 1 rows not copied/);
  });
});
