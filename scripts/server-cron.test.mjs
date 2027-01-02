import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { call, isDue, parseSchedule } from '../infra/server/cron.mjs';

const { crons } = JSON.parse(
  readFileSync(new URL('../apps/web/vercel.json', import.meta.url), 'utf8'),
);
const dueOn = (date) =>
  crons
    .filter(({ schedule }) => isDue(schedule, new Date(date)))
    .map(({ path }) => path.split('/').pop());

test('our server runs every job of vercel.json, as often as Vercel does', () => {
  const runs = {};
  for (let minute = 0; minute < 24 * 60; minute++)
    for (const job of dueOn(Date.UTC(2027, 0, 2, 0, minute))) runs[job] = (runs[job] ?? 0) + 1;
  assert.deepEqual(runs, { renders: 48, email: 48, analytics: 1, publish: 1 });
});

test('the times are UTC', () => {
  assert.deepEqual(dueOn('2027-01-02T04:00:00Z').sort(), ['analytics', 'email', 'renders']);
  assert.deepEqual(dueOn('2027-01-02T00:30:00Z').sort(), ['email', 'publish', 'renders']);
  assert.deepEqual(dueOn('2027-01-02T04:01:00Z'), []);
});

test('a schedule it cannot read is refused instead of never running', () => {
  for (const schedule of ['*/5 * * * *', '0 25 * * *', '0 4 * *', '1-5 * * * *'])
    assert.throws(() => parseSchedule(schedule), /schedule|supported/);
});

test('a job is called with the secret, and a failure does not stop the schedule', async () => {
  const seen = [];
  const answer = (status) => async (url, init) => {
    seen.push([String(url), init.headers.authorization]);
    return new Response(null, { status });
  };
  const options = { appUrl: 'http://app:3000', secret: 's' };
  assert.equal(await call('/api/cron/email', { ...options, fetcher: answer(200) }), true);
  assert.equal(await call('/api/cron/email', { ...options, fetcher: answer(500) }), false);
  const down = async () => {
    throw new Error('refused');
  };
  assert.equal(await call('/api/cron/email', { ...options, fetcher: down }), false);
  assert.deepEqual(seen[0], ['http://app:3000/api/cron/email', 'Bearer s']);
});
