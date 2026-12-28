import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

// Runs the "Plan" step of release-daily.yml as it is written there, with the clock and git faked.
const workflow = readFileSync(
  new URL('../.github/workflows/release-daily.yml', import.meta.url),
  'utf8',
);
const CRONS = [...workflow.matchAll(/- cron: "([^"]+)"/g)].map((match) => match[1]);
const PLAN = workflow
  .slice(workflow.indexOf('id: plan'))
  .match(/run: \|\n((?: {10}.*\n|\n)+)/)[1]
  .replace(/^ {10}/gm, '');

function plan({ utcOffset, hour = '09', event = 'schedule', schedule = '', isOn = 'on' }) {
  const dir = mkdtempSync(join(tmpdir(), 'release-daily-'));
  const command = (name, body) => {
    writeFileSync(join(dir, name), `#!/bin/sh\n${body}\n`);
    chmodSync(join(dir, name), 0o755);
  };
  command('date', `case "$1" in +%z) echo "${utcOffset}" ;; +%H) echo "${hour}" ;; esac`);
  command('git', 'case "$1" in tag) echo v0.5.1 ;; log) echo "feat: something new" ;; esac');
  command('jq', 'echo 0.5.1');
  const output = join(dir, 'output');
  writeFileSync(output, '');
  const run = spawnSync('bash', ['-c', PLAN], {
    encoding: 'utf8',
    env: {
      PATH: `${dir}:${process.env.PATH}`,
      EVENT: event,
      SCHEDULE: schedule,
      DAILY_RELEASE: isOn,
      GITHUB_OUTPUT: output,
      GITHUB_STEP_SUMMARY: join(dir, 'summary'),
    },
  });
  const result = readFileSync(output, 'utf8');
  rmSync(dir, { recursive: true });
  assert.equal(run.status, 0, run.stderr);
  return result;
}
const ships = (input) => plan(input).includes('should_ship=true');

for (const [season, utcOffset] of [
  ['winter', '+0100'],
  ['summer', '+0200'],
]) {
  test(`${season}: exactly one entry a night asks for approval, however late GitHub starts it`, () => {
    for (const hour of ['03', '08', '17']) {
      const asked = CRONS.filter((schedule) => ships({ utcOffset, hour, schedule }));
      assert.equal(asked.length, 1, `at ${hour}: ${asked}`);
      // The entry that is 03:xx in Paris in that season.
      const utcHour = Number(asked[0].split(' ')[1]);
      assert.equal(utcHour + Number(utcOffset.slice(1, 3)), 3);
    }
  });
}

test('the next patch version is what would ship', () => {
  const schedule = CRONS.find((cron) => cron.split(' ')[1] === '2');
  assert.match(plan({ utcOffset: '+0100', schedule }), /tag=v0\.5\.2\nneeds_bump=true/);
});

test('only the hour of the entry counts, so its minute can change', () => {
  assert.equal(ships({ utcOffset: '+0100', schedule: '0 2 * * *' }), true);
  assert.equal(ships({ utcOffset: '+0100', schedule: '0 1 * * *' }), false);
});

test('the switch turns the schedule off, and a run by hand needs no schedule', () => {
  assert.equal(
    CRONS.some((schedule) => ships({ utcOffset: '+0100', schedule, isOn: 'off' })),
    false,
  );
  assert.equal(ships({ utcOffset: '+0100', event: 'workflow_dispatch', isOn: 'off' }), true);
});
