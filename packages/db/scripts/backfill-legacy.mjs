// Copies the accounts of the old production database into the current one and merges the people who
// signed up again. Read "Backfilling the old Neon data into RDS" in infra/aws/README.md first.
//
//   LEGACY_DATABASE_URL=... TARGET_DATABASE_URL=... bun packages/db/scripts/backfill-legacy.mjs
//     --write            apply it (without this flag both databases are opened read-only)
//     --accept=<key>     accept one reported conflict and its printed outcome; repeat as needed
//
// Everything is planned in memory from two snapshots, then written in one transaction. The report
// shows counts and ids only: never an email, a name or a database URL.
import { Client } from 'pg';
import { buildPgPoolConfig } from '../src/connection.ts';

// What happens to a table. copy: insert the old rows. merge: like copy, with rules for a row the new
// account already has. skip: not copied, for the reason in `why`. `keepNew` lists the unique indexes
// where the row already in the target wins and the old one is left out; a clash on any other unique
// index is a conflict and stops the write.
const copy = (model, keepNew) => ({
  model,
  table: model,
  action: 'copy',
  keepNew,
});
const merge = (model, keepNew, table = model) => ({
  model,
  table,
  action: 'merge',
  keepNew,
});
const skip = (model, why, table = model) => ({
  model,
  table,
  action: 'skip',
  why,
});

// Every model of schema.prisma, parents before children. A test fails when one is missing.
export const STEPS = [
  merge('User', undefined, 'user'),
  // Accounts found on both sides keep the sign-in methods of the new one.
  merge('Account', undefined, 'account'),
  skip('Session', 'people sign in again', 'session'),
  skip('Verification', 'links that expired long ago', 'verification'),
  skip('ApiRateWindow', 'rate limit counters of past windows'),
  skip('OAuthCodeRedemption', 'authorization codes that expired within minutes'),
  skip('CustomerReply', 'the old database stopped before replies were stored'),
  merge('CustomerContact'),
  merge('Referral', ['referredUserId']),
  merge('FirstModelCampaign', ['id']),
  merge('FirstModelEnrollment', ['anonId']),
  merge('LibraryFolder', ['userId,name']),
  copy('Render'),
  copy('ModelFeedback'),
  copy('RenderEdit'),
  copy('SheetTile'),
  copy('ViewSet'),
  copy('ProductView'),
  copy('Upscale'),
  merge('CreditInvite'),
  copy('CreditLedger'),
  copy('AgentChat'),
  copy('AgentMessage'),
  copy('Purchase'),
  // Copied so the upload cleanup still deletes the expired photos from storage.
  copy('ImageUpload'),
  copy('ApiKey'),
  merge('CatalogItem', ['userId,platform,store,externalId']),
  // A shop that reinstalled the app holds newer tokens; the old ones no longer work.
  copy('ShopifyShop', ['shop']),
  copy('ShopifyPurchase'),
  copy('GoogleCheckout'),
  copy('GooglePurchaseDelivery'),
  copy('PosthogDelivery'),
  copy('AdvertisingSpend', ['platform,accountId,campaignId,date,currency']),
  merge('EmailSubscription'),
  copy('EmailConsentEvent'),
  copy('EmailDelivery', ['subscriptionId,kind,messageKey']),
  copy('EmailProviderEvent', ['id']),
  copy('ServiceEmailDelivery'),
  copy('ServiceEmailSuppression', ['email']),
  copy('PhotoStrike'),
];

// Columns that hold a user id, declared as a foreign key or not. A test compares them with the schema.
export const USER_COLUMNS = [
  'userId',
  'updatedById',
  'referrerId',
  'referredUserId',
  'issuerId',
  'redeemedById',
];
// Text keys with a user id between colons, such as `preview_followup:<userId>`.
const KEYS_WITH_USER = {
  Render: 'requestScope',
  CreditLedger: 'idempotencyKey',
  ServiceEmailDelivery: 'dedupeKey',
};
// How an old row finds the one its merged account already has.
const MATCHED_ON = {
  CustomerContact: ['userId'],
  EmailSubscription: ['userId'],
  LibraryFolder: ['userId', 'name'],
  CatalogItem: ['userId', 'platform', 'store', 'externalId'],
};
const FIRST_TOUCH = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'referrer',
  'landing_path',
  'first_seen_at',
  'geo_country',
  'consent_region_at_create',
];
const STRIPE = ['stripeCustomerId', 'subscriptionId', 'subscriptionStatus', 'subscriptionPlan'];
const LIVE_SUBSCRIPTION = ['active', 'trialing', 'past_due'];
const PENDING_EMAIL = ['pending', 'queued', 'retry', 'sending'];
const FREE_CREDITS = /^(admin_gift|outreach_credit_invite|referral_welcome|first_model_trial|dev_)/;
const LOCK = "hashtextextended('easyrender-legacy-backfill', 0)";
const MARK = 'legacy_backfill';

/** An expected stop. Its message is written here, so it is safe to print. */
export class BackfillError extends Error {}

const q = (name) => `"${name.replaceAll('"', '""')}"`;
const str = (value) => (value === null || value === undefined ? '' : String(value));
const num = (value) => Number(value ?? 0);

async function rowsOf(client, table, where = '', params = []) {
  const { rows } = await client.query(
    `SELECT to_jsonb(t) AS row FROM public.${q(table)} t ${where}`,
    params,
  );
  return rows.map(({ row }) => row);
}

async function columnsOf(client) {
  const { rows } = await client.query(
    `SELECT c.table_name AS table, c.column_name AS column,
       c.is_nullable = 'NO' AND c.column_default IS NULL AS required
     FROM information_schema.columns c JOIN information_schema.tables t
       USING (table_schema, table_name)
     WHERE c.table_schema = 'public' AND t.table_type = 'BASE TABLE'`,
  );
  const tables = new Map();
  for (const { table, column, required } of rows) {
    if (!tables.has(table)) tables.set(table, new Map());
    tables.get(table)?.set(column, { isRequired: required });
  }
  return tables;
}

/** The unique indexes of the target with the values they already hold, planned rows included. */
class UniqueKeys {
  indexes = new Map();

  async load(client, table) {
    const { rows } = await client.query(
      `SELECT i.indisprimary AS primary, array_agg(a.attname::text ORDER BY k.n) AS columns
       FROM pg_index i CROSS JOIN LATERAL unnest(i.indkey::int2[]) WITH ORDINALITY k(attnum, n)
       JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = k.attnum
       WHERE i.indisunique AND i.indrelid = ('public.' || quote_ident($1))::regclass
       GROUP BY i.indexrelid, i.indisprimary ORDER BY i.indisprimary DESC`,
      [table],
    );
    const indexes = rows.map(({ columns }) => ({ columns, owners: new Map() }));
    this.indexes.set(table, indexes);
    const names = [...new Set(indexes.flatMap(({ columns }) => columns))];
    const { rows: existing } = await client.query(
      `SELECT jsonb_build_object(${names.map((n) => `'${n}', ${q(n)}`).join(', ')}) AS row
       FROM public.${q(table)}`,
    );
    for (const { row } of existing) this.add(table, row);
  }

  static key(columns, row) {
    const values = columns.map((column) => row[column]);
    return values.some((v) => v === null || v === undefined) ? null : JSON.stringify(values);
  }

  owner(table, row) {
    const primary = this.indexes.get(table)?.[0]?.columns ?? [];
    return primary.map((column) => str(row[column])).join(',');
  }

  add(table, row) {
    for (const { columns, owners } of this.indexes.get(table) ?? []) {
      const key = UniqueKeys.key(columns, row);
      if (key) owners.set(key, this.owner(table, row));
    }
  }

  /** The columns of the first unique index this row clashes on, or null. */
  clash(table, row, isOwnRowAllowed = false) {
    for (const { columns, owners } of this.indexes.get(table) ?? []) {
      const key = UniqueKeys.key(columns, row);
      const owner = key ? owners.get(key) : undefined;
      if (owner === undefined || (isOwnRowAllowed && owner === this.owner(table, row))) continue;
      return columns.join(',');
    }
    return null;
  }
}

async function ledgerSums(client) {
  const { rows } = await client.query(
    'SELECT "userId" AS id, sum(delta) AS sum FROM public."CreditLedger" GROUP BY 1',
  );
  return new Map(rows.map(({ id, sum }) => [id, Number(sum)]));
}

async function buildPlan(legacy, target, report) {
  const plan = { inserts: [], updates: [], balances: new Map() };
  const { merged, notes, conflicts, replaced } = report;
  const conflict = (key, message, canAccept = false) => conflicts.push({ key, message, canAccept });

  // ── Schemas ──
  const [oldColumns, newColumns] = [await columnsOf(legacy), await columnsOf(target)];
  if (!oldColumns.has('user')) throw new BackfillError('The old database has no "user" table.');
  const missing = STEPS.filter(({ table }) => !newColumns.has(table)).map(({ table }) => table);
  if (missing.length)
    throw new BackfillError(
      `The target database is missing ${missing.join(', ')}. Deploy the current schema first.`,
    );
  const known = new Set(STEPS.map(({ table }) => table));
  for (const table of oldColumns.keys()) {
    if (known.has(table)) continue;
    const { rows } = await legacy.query(`SELECT count(*)::int AS n FROM public.${q(table)}`);
    if (rows[0].n) notes.push(`${table}: only in the old database, ${rows[0].n} rows not copied`);
  }

  // ── Accounts ──
  const oldUsers = await rowsOf(legacy, 'user');
  const newUsers = await rowsOf(target, 'user');
  const newIds = new Set(newUsers.map(({ id }) => id));
  const shared = oldUsers.filter(({ id }) => newIds.has(id)).length;
  if (shared)
    throw new BackfillError(
      `${shared} accounts have the same id on both sides, so part of the data was already copied by hand. This script needs a target without it.`,
    );
  const newest = (users) =>
    users
      .map(({ createdAt }) => str(createdAt))
      .sort()
      .at(-1) ?? '';
  if (newUsers.length && newest(oldUsers) > newest(newUsers))
    conflict(
      'newer-old-data',
      'the newest account is in the old database: check that the two URLs are not swapped',
      true,
    );
  const byEmail = Map.groupBy(newUsers, (user) => str(user.email).toLowerCase());
  const byShop = new Map(newUsers.map((user) => [user.shopifyShop, user]));
  const mergedPairs = [];
  const taken = new Set();
  for (const old of oldUsers) {
    const sameEmail = byEmail.get(str(old.email).toLowerCase()) ?? [];
    // The Shopify app gives each shop an account with a random address: the shop identifies it.
    const sameShop = old.shopifyShop ? byShop.get(old.shopifyShop) : undefined;
    const matches = new Set([...sameEmail, ...(sameShop ? [sameShop] : [])]);
    if (!matches.size) continue;
    const next = [...matches][0];
    if (matches.size > 1 || taken.has(next.id)) {
      const ids = [...matches].map(({ id }) => id).join(', ');
      conflict(
        `ambiguous:${old.id}`,
        `old account ${old.id} has no single match on the new side (${ids})`,
      );
      continue;
    }
    taken.add(next.id);
    // Sign up does not prove that someone owns the address, so an unverified account could be
    // another person's. Merging would hand over credits, models and API keys.
    if (!sameShop && !(old.emailVerified && next.emailVerified))
      conflict(
        `unverified:${next.id}`,
        `account ${next.id} (old ${old.id}): the email is not verified on ${next.emailVerified ? 'the old' : 'the new'} side. Accept to merge them anyway`,
        true,
      );
    merged[str(old.id)] = str(next.id);
    mergedPairs.push({ old, next });
  }
  const userId = (id) => merged[str(id)] ?? id;
  const mergedIds = mergedPairs.map(({ next }) => next.id);
  const emails = new Map(oldUsers.map((user) => [user.id, user.email]));
  for (const { next } of mergedPairs) emails.set(next.id, next.email);

  // ── Balances: the wallet is user.credits and the ledger is its history. Both add up. ──
  const [oldLedger, newLedger] = [await ledgerSums(legacy), await ledgerSums(target)];
  const nextOf = new Map(mergedPairs.map(({ old, next }) => [old.id, next]));
  for (const old of oldUsers) {
    const next = nextOf.get(old.id);
    const sums = [oldLedger.get(str(old.id)) ?? 0, next ? (newLedger.get(str(next.id)) ?? 0) : 0];
    plan.balances.set(str(userId(old.id)), {
      credits: num(old.credits) + num(next?.credits),
      ledger: sums[0] + sums[1],
    });
    if (num(old.credits) !== sums[0])
      notes.push(
        `account ${old.id}: old balance ${old.credits}, old ledger ${sums[0]}. The balance is kept and the difference is carried over`,
      );
    if (next && num(next.credits) !== sums[1])
      notes.push(
        `account ${next.id}: new balance ${next.credits}, new ledger ${sums[1]}. The balance is kept and the difference is carried over`,
      );
  }

  // Free credits given again after the move: both grants are kept, and shown for a person to judge.
  const freeCredits = async (client, ids) => {
    const totals = new Map();
    for (const row of await rowsOf(client, 'CreditLedger', 'WHERE "userId" = ANY($1)', [ids])) {
      // An admin's gift reason ends in free text, so only its kind is kept.
      const kind = FREE_CREDITS.test(str(row.reason)) ? str(row.reason).split(':')[0] : '';
      if (!kind || num(row.delta) <= 0) continue;
      const own = totals.get(str(row.userId)) ?? new Map();
      own.set(kind, (own.get(kind) ?? 0) + num(row.delta));
      totals.set(str(row.userId), own);
    }
    return totals;
  };
  const freeOld = await freeCredits(
    legacy,
    mergedPairs.map(({ old }) => old.id),
  );
  const freeNew = await freeCredits(target, mergedIds);
  const list = (own) =>
    [...(own ?? [])].map(([kind, total]) => `${kind} ${total}`).join(', ') || 'none';
  for (const { old, next } of mergedPairs) {
    const again = freeNew.get(str(next.id));
    if (again)
      notes.push(
        `account ${next.id}: free credits on the new side (${list(again)}) add to those on the old side (${list(freeOld.get(str(old.id)))})`,
      );
  }

  // ── Rows ──
  const unique = new UniqueKeys();
  const folderIds = new Map();
  const subscriptionIds = new Map();
  const now = new Date().toISOString().slice(0, -1);
  const inFlight = [];

  const planUser = (old) => {
    const next = nextOf.get(old.id);
    if (!next) return old;
    const id = str(next.id);
    const set = {
      credits: num(next.credits) + num(old.credits),
      agentMicroCredits: num(next.agentMicroCredits) + num(old.agentMicroCredits),
      image: next.image ?? old.image,
      shopifyShop: next.shopifyShop ?? old.shopifyShop,
      // Links with the old code have been shared for longer.
      referralCode: old.referralCode ?? next.referralCode,
      createdAt: str(old.createdAt) < str(next.createdAt) ? old.createdAt : next.createdAt,
    };
    if (FIRST_TOUCH.some((column) => old[column]))
      for (const column of FIRST_TOUCH) set[column] = old[column];

    const lost = {};
    if (old.referralCode && next.referralCode && old.referralCode !== next.referralCode) {
      lost.referralCode = next.referralCode;
      notes.push(`account ${id}: keeps its old referral code, the new one stops working`);
    }
    if (old.shopifyShop && next.shopifyShop && old.shopifyShop !== next.shopifyShop)
      conflict(`shop:${id}`, `account ${id} belongs to two different Shopify shops`);

    // Customer and subscription move together: they are one Stripe record.
    const isLive = (user) => LIVE_SUBSCRIPTION.includes(str(user.subscriptionStatus));
    const differs = STRIPE.slice(0, 2).some((c) => old[c] && next[c] && old[c] !== next[c]);
    const isOldKept = isLive(next)
      ? false
      : isLive(old) || Boolean(old.stripeCustomerId && !next.stripeCustomerId);
    const [winner, loser] = isOldKept ? [old, next] : [next, old];
    for (const column of STRIPE) set[column] = winner[column];
    if (differs) {
      lost.stripe = Object.fromEntries(STRIPE.map((column) => [column, loser[column]]));
      if (isLive(old) && isLive(next))
        conflict(
          `stripe:${id}`,
          `account ${id} has two live Stripe subscriptions. Cancel one in Stripe first`,
        );
      else
        conflict(
          `stripe:${id}`,
          `account ${id} has two Stripe customers. Accept to keep the ${isOldKept ? 'old' : 'new'} one; the other is stored in ${MARK}.run`,
          true,
        );
    }
    // Stripe's webhook finds the account by the metadata.userId written at checkout.
    if (isLive(old))
      conflict(
        `subscription:${id}`,
        `old account ${old.id} has a live subscription. Accept once its metadata.userId in Stripe is ${id}, or renewals will add no credits`,
        true,
      );
    if (Object.keys(lost).length) replaced[id] = lost;
    for (const column of Object.keys(set)) if (set[column] === undefined) delete set[column];
    const clash = unique.clash('user', { ...next, ...set }, true);
    if (clash) conflict(`user:${id}:${clash}`, `account ${id}: another account has its ${clash}`);
    plan.updates.push({ table: 'user', id, set });
    return null;
  };

  for (const { model, table, action, why, keepNew = [] } of STEPS) {
    const columns = newColumns.get(table);
    const source = oldColumns.get(table);
    const { rows: counted } = await target.query(
      `SELECT count(*)::int AS n FROM public.${q(table)}`,
    );
    const count = { old: 0, before: counted[0].n, copied: 0, kept: 0 };
    report.tables[table] = count;
    if (!source) {
      notes.push(`${table}: not in the old database`);
      continue;
    }
    if (action === 'skip') {
      const { rows } = await legacy.query(`SELECT count(*)::int AS n FROM public.${q(table)}`);
      count.old = rows[0].n;
      notes.push(`${table}: not copied, ${why}`);
      continue;
    }
    const oldRows = model === 'User' ? oldUsers : await rowsOf(legacy, table);
    count.old = oldRows.length;
    for (const column of source.keys()) {
      if (columns.has(column)) continue;
      const used = oldRows.filter((row) => row[column] !== null).length;
      if (used) notes.push(`${table}.${column}: only in the old database, ${used} values dropped`);
    }
    for (const [column, { isRequired }] of columns)
      if (isRequired && !source.has(column) && oldRows.length)
        conflict(
          `column:${table}.${column}`,
          `${table}.${column} is required and has no old value`,
        );

    await unique.load(target, table);
    // What the merged accounts already have, for the tables whose rules below look at it.
    const current = MATCHED_ON[model]
      ? await rowsOf(target, table, 'WHERE "userId" = ANY($1)', [mergedIds])
      : [];
    const rows = [];
    const leaveOut = (note) => {
      count.kept++;
      if (note) notes.push(note);
    };

    for (const original of oldRows) {
      const row = {};
      for (const [column, value] of Object.entries(original))
        if (columns.has(column)) row[column] = value;
      for (const column of USER_COLUMNS) if (row[column]) row[column] = userId(row[column]);
      const isMerged = original.userId !== undefined && row.userId !== original.userId;
      const next = current.find((own) => MATCHED_ON[model].every((c) => own[c] === row[c]));

      if (model === 'User' && !planUser(row)) {
        leaveOut();
        continue;
      }
      if (model === 'Account' && isMerged) {
        leaveOut(`account ${row.userId}: signs in the new way, an old sign-in method is left out`);
        continue;
      }
      if (model === 'CustomerContact' && next) {
        plan.updates.push({
          table,
          id: str(row.userId),
          set: {
            note: [next.note, row.note].filter(Boolean).join('\n\n'),
            lastContactedAt:
              [str(next.lastContactedAt), str(row.lastContactedAt)].sort().at(-1) || null,
          },
        });
        leaveOut();
        continue;
      }
      if (model === 'EmailSubscription') {
        if (next) {
          // The newest choice wins, except that a bounce or a complaint always stops the emails.
          subscriptionIds.set(row.id, next.id);
          if (row.status === 'suppressed')
            plan.updates.push({ table, id: str(next.id), set: { status: 'suppressed' } });
          leaveOut();
          continue;
        }
        // Otherwise the daily lessons would start again by themselves after weeks of silence.
        if (row.status === 'active') row.isPaused = true;
      }
      if (row.subscriptionId && (model === 'EmailDelivery' || model === 'EmailConsentEvent'))
        row.subscriptionId = subscriptionIds.get(row.subscriptionId) ?? row.subscriptionId;
      if (model === 'LibraryFolder' && next) folderIds.set(row.id, next.id);
      // Do not make the customer pay again for a product that already has its model.
      if (model === 'CatalogItem' && next && !next.renderId && row.renderId)
        plan.updates.push({
          table,
          id: str(next.id),
          set: { renderId: row.renderId, state: row.state, error: row.error },
        });
      if (model === 'Render') {
        if (row.folderId) row.folderId = folderIds.get(row.folderId) ?? row.folderId;
        if (row.userId && ['drafting', 'rendering'].includes(str(row.status))) inFlight.push(row);
      }
      if (model === 'FirstModelCampaign' && row.isActive) {
        row.isActive = false;
        notes.push('FirstModelCampaign: was active, copied as paused so no free offer restarts');
      }
      // One trial and one invite per account: the old row stays, without its link to the account.
      const single = model === 'CreditInvite' ? 'redeemedById' : 'userId';
      if (
        (model === 'CreditInvite' || model === 'FirstModelEnrollment') &&
        row[single] &&
        unique.clash(table, { [single]: row[single] })
      ) {
        notes.push(`account ${row[single]}: used ${model} on both sides (old row ${row.id})`);
        row[single] = null;
      }

      // ── Nothing that was waiting to be sent is sent now ──
      if (
        (model === 'EmailDelivery' || model === 'ServiceEmailDelivery') &&
        PENDING_EMAIL.includes(str(row.status))
      ) {
        Object.assign(row, { status: 'cancelled', lastError: MARK });
        Object.assign(row, { leaseToken: null, leaseUntil: null });
        if (model === 'ServiceEmailDelivery') row.payloadEncrypted = null;
      }
      if (model === 'PosthogDelivery' && !row.deliveredAt && !row.deadAt)
        Object.assign(row, { deadAt: now, lastError: MARK, leaseToken: null, leaseUntil: null });
      if (model === 'GooglePurchaseDelivery' && !row.deliveredAt)
        Object.assign(row, {
          lastError: row.lastError && row.lastError !== 'transport' ? row.lastError : MARK,
          leaseToken: null,
          leaseUntil: null,
        });

      const keyColumn = KEYS_WITH_USER[model];
      if (keyColumn && row[keyColumn]) {
        const before = row[keyColumn];
        row[keyColumn] = str(before)
          .split(':')
          .map((part) => merged[part] ?? part)
          .join(':');
        if (row[keyColumn] !== before && unique.clash(table, row)) row[keyColumn] = before;
      }

      const clash = unique.clash(table, row);
      if (clash && keepNew.includes(clash)) {
        // Only ids are printed: the key of some of these tables is an address or a shop.
        leaveOut(row.userId ? `${table}: account ${row.userId} keeps its new row` : undefined);
        if (model === 'Referral')
          notes.push(
            `Referral ${row.id}: account ${row.referredUserId} was referred on both sides`,
          );
        continue;
      }
      if (clash) {
        const id = columns.has('id') ? str(row.id) : 'natural key';
        conflict(
          `${table}:${id}:${clash}`,
          `${table} ${id}: its ${clash} is already in the target`,
        );
        continue;
      }
      unique.add(table, row);
      rows.push(row);
    }
    count.copied = rows.length;
    if (rows.length) plan.inserts.push({ table, rows });
    const width = Object.keys(rows[0] ?? {}).length;
    if (rows.some((row) => Object.keys(row).length !== width))
      conflict(`shape:${table}`, `${table}: the old table lacks a column this script has to set`);

    if (model === 'CreditInvite') {
      const open = rows.filter(
        (row) => !row.redeemedAt && !row.revokedAt && str(row.expiresAt) > now,
      );
      const total = open.reduce((sum, row) => sum + num(row.amount), 0);
      if (open.length)
        notes.push(`CreditInvite: ${open.length} old invites (${total} credits) work again`);
    }
    if (model === 'FirstModelEnrollment') {
      // Keep the cap of the campaign true when both databases ran it.
      const campaigns = await rowsOf(target, 'FirstModelCampaign');
      for (const campaign of campaigns) {
        const added = rows.filter((row) => row.campaignId === campaign.id).length;
        if (added)
          plan.updates.push({
            table: 'FirstModelCampaign',
            id: str(campaign.id),
            set: { enrolled: num(campaign.enrolled) + added },
          });
      }
    }
    if (model === 'ServiceEmailDelivery') {
      // A render that was running when the old database stopped is finished or refunded by the
      // recovery cron. Its notice would arrive weeks late, so its dedupe key is taken here.
      const silenced = [];
      for (const render of inFlight)
        for (const [purpose, key] of [
          ['render_ready', `render:${render.id}:render_ready`],
          ['render_failed', `render:${render.id}:render_failed`],
          ['preview_followup', `preview_followup:${render.userId}`],
          ['first_model_question', `first_model_question:${render.userId}`],
          ['recommend_question', `recommend_question:${render.userId}`],
        ]) {
          const row = {
            id: `${MARK}:${key}`,
            userId: render.userId,
            purpose,
            dedupeKey: key,
            email: emails.get(render.userId) ?? '',
            locale: 'en',
            renderId: render.id,
            status: 'cancelled',
            attempts: 0,
            nextAttemptAt: now,
            expiresAt: now,
            lastError: MARK,
            createdAt: now,
            updatedAt: now,
          };
          if (unique.clash(table, row)) continue;
          unique.add(table, row);
          silenced.push(row);
        }
      if (silenced.length) {
        plan.inserts.push({ table, rows: silenced });
        count.copied += silenced.length;
        notes.push(
          `Render: ${inFlight.length} were still running. The recovery cron finishes or refunds them; ${silenced.length} cancelled rows keep it from emailing`,
        );
      }
    }
  }
  return plan;
}

async function applyPlan(target, plan, report) {
  for (const { table, id, set } of plan.updates) {
    const names = Object.keys(set).map(q).join(', ');
    const key = table === 'CustomerContact' ? 'userId' : 'id';
    const { rowCount } = await target.query(
      `UPDATE public.${q(table)} SET (${names}) = ROW(${Object.keys(set)
        .map((name) => `r.${q(name)}`)
        .join(', ')})
       FROM jsonb_populate_record(NULL::public.${q(table)}, $1::jsonb) r
       WHERE public.${q(table)}.${q(key)} = $2`,
      [JSON.stringify(set), id],
    );
    if (rowCount !== 1) throw new BackfillError(`${table} ${id} could not be updated.`);
  }
  for (const { table, rows } of plan.inserts) {
    const names = Object.keys(rows[0]).map(q).join(', ');
    for (let start = 0; start < rows.length; start += 200)
      await target.query(
        `INSERT INTO public.${q(table)} (${names})
         SELECT ${names} FROM jsonb_populate_recordset(NULL::public.${q(table)}, $1::jsonb)`,
        [JSON.stringify(rows.slice(start, start + 200))],
      );
  }

  // Check the result before it becomes visible: a difference rolls everything back.
  for (const [table, { before, copied }] of Object.entries(report.tables)) {
    const { rows } = await target.query(`SELECT count(*)::int AS n FROM public.${q(table)}`);
    if (rows[0].n !== before + copied)
      throw new BackfillError(`${table} has ${rows[0].n} rows, expected ${before + copied}.`);
  }
  const ledger = await ledgerSums(target);
  const { rows: wallets } = await target.query(
    'SELECT id, credits FROM public."user" WHERE id = ANY($1)',
    [[...plan.balances.keys()]],
  );
  const credits = new Map(wallets.map((wallet) => [wallet.id, wallet.credits]));
  for (const [id, expected] of plan.balances)
    if (credits.get(id) !== expected.credits || (ledger.get(id) ?? 0) !== expected.ledger)
      throw new BackfillError(`Account ${id} does not have the expected balance and ledger.`);

  // Its own schema, so Prisma does not see it. A second run finds this row and changes nothing.
  await target.query(`CREATE SCHEMA ${MARK}`);
  await target.query(
    `CREATE TABLE ${MARK}.run ("finishedAt" timestamptz NOT NULL DEFAULT now(), report jsonb NOT NULL)`,
  );
  await target.query(`INSERT INTO ${MARK}.run (report) VALUES ($1)`, [
    JSON.stringify({ ...report, status: 'written' }),
  ]);
}

export async function runBackfill(input) {
  const { isWrite = false, accept = [], log = console.log } = input;
  const legacy = new Client(buildPgPoolConfig(input.legacyUrl));
  const target = new Client(buildPgPoolConfig(input.targetUrl));
  // A dropped connection also rejects the query in progress, which is where it is handled.
  for (const client of [legacy, target]) client.on('error', () => {});
  const report = {
    status: 'dry-run',
    tables: {},
    merged: {},
    conflicts: [],
    notes: [],
    replaced: {},
  };
  try {
    await legacy.connect();
    await target.connect();
    await legacy.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    // A customer who changes their account meanwhile makes the write fail and roll back.
    await target.query(
      `BEGIN ISOLATION LEVEL REPEATABLE READ ${isWrite ? 'READ WRITE' : 'READ ONLY'}`,
    );
    // Advisory locks belong to one database, so this also works when the two URLs look different.
    const lock = `SELECT pg_try_advisory_xact_lock(${LOCK}) AS "isFree"`;
    if (!(await target.query(lock)).rows[0].isFree)
      throw new BackfillError('Another backfill is running on the target database.');
    if (!(await legacy.query(lock)).rows[0].isFree)
      throw new BackfillError('LEGACY_DATABASE_URL and TARGET_DATABASE_URL are the same database.');

    const { rows } = await target.query(
      `SELECT to_regclass('${MARK}.run') IS NOT NULL AS "isDone"`,
    );
    if (rows[0].isDone) {
      log('The backfill was already applied to this database. Nothing to do.');
      return { ...report, status: 'already-applied' };
    }

    const plan = await buildPlan(legacy, target, report);
    const blocking = report.conflicts.filter((c) => !c.canAccept || !accept.includes(c.key));
    printReport(report, accept, log);
    if (!isWrite) {
      log('\nDry run: nothing was written. Add --write to apply it.');
      return report;
    }
    if (blocking.length)
      throw new BackfillError(
        `Nothing was written: ${blocking.length} conflicts to resolve (${blocking.map((c) => c.key).join(', ')}).`,
      );
    await applyPlan(target, plan, report);
    await target.query('COMMIT');
    log('\nWritten and committed.');
    return { ...report, status: 'written' };
  } finally {
    // Closing the connection rolls back whatever was not committed.
    await Promise.allSettled([legacy.end(), target.end()]);
  }
}

function printReport(report, accept, log) {
  log('Table: old rows, copied, not copied, already in the target');
  for (const [table, { old, before, copied, kept }] of Object.entries(report.tables))
    log(`  ${table}: ${old}, ${copied}, ${kept}, ${before}`);
  const pairs = Object.entries(report.merged);
  log(`\nAccounts on both sides: ${pairs.length}`);
  for (const [old, next] of pairs) log(`  ${old} -> ${next}`);
  log(`\nNotes: ${report.notes.length}`);
  for (const note of report.notes) log(`  ${note}`);
  log(`\nConflicts: ${report.conflicts.length}`);
  for (const { key, message, canAccept } of report.conflicts) {
    const isAccepted = canAccept && accept.includes(key);
    const how = isAccepted ? 'accepted' : canAccept ? `--accept=${key}` : 'must be fixed first';
    log(`  ${message} [${how}]`);
  }
}

/** Driver errors can quote a row or a host, so only their code and location are shown. */
export function describeError(error) {
  if (error instanceof BackfillError) return error.message;
  const { code, table, constraint } = error ?? {};
  if (!code) return `Unexpected ${error?.name ?? 'error'}. Nothing was written.`;
  const where = [table, constraint].filter(Boolean).join(' ');
  return `Database error ${code}${where ? ` on ${where}` : ''}. Nothing is half written: a run without --write says whether it was applied.`;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const unknown = args.filter((arg) => arg !== '--write' && !arg.startsWith('--accept='));
  const { LEGACY_DATABASE_URL: legacyUrl, TARGET_DATABASE_URL: targetUrl } = process.env;
  try {
    if (unknown.length) throw new BackfillError('Use only --write and --accept=<key>.');
    if (!legacyUrl || !targetUrl)
      throw new BackfillError('Set LEGACY_DATABASE_URL (old) and TARGET_DATABASE_URL (current).');
    await runBackfill({
      legacyUrl,
      targetUrl,
      isWrite: args.includes('--write'),
      accept: args.filter((a) => a.startsWith('--accept=')).map((a) => a.slice(9)),
    });
  } catch (error) {
    console.error(`backfill-legacy: ${describeError(error)}`);
    process.exit(1);
  }
}
