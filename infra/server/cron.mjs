// Calls the scheduled jobs of the app, as Vercel's cron does. It reads the same list (`crons` in
// apps/web/vercel.json, which is inside the image), in UTC, and sends the same secret. Two runs of a
// job at once are harmless, because every job claims its rows in the database, but only one host
// should call them: see "The switch" in infra/server/README.md.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const RANGES = [
  [0, 59],
  [0, 23],
  [1, 31],
  [1, 12],
  [0, 6],
];

/** The parts of a cron line, or an error: a schedule that is read wrongly must not go unnoticed. */
export function parseSchedule(schedule) {
  const fields = schedule.trim().split(/\s+/);
  if (fields.length !== 5) throw new Error(`Not a cron schedule: ${schedule}`);
  return fields.map((field, index) => {
    if (field === '*') return null;
    const [low, high] = RANGES[index];
    return field.split(',').map((part) => {
      const value = Number(part);
      if (!/^\d+$/.test(part) || value < low || value > high)
        throw new Error(`Only * and lists of numbers are supported: ${schedule}`);
      return value;
    });
  });
}

export function isDue(schedule, date) {
  const now = [
    date.getUTCMinutes(),
    date.getUTCHours(),
    date.getUTCDate(),
    date.getUTCMonth() + 1,
    date.getUTCDay(),
  ];
  return parseSchedule(schedule).every((values, index) => !values || values.includes(now[index]));
}

const log = (entry) =>
  process.stdout.write(`${JSON.stringify({ at: new Date().toISOString(), ...entry })}\n`);

export async function call(path, { appUrl, secret, fetcher = fetch }) {
  const started = Date.now();
  try {
    const response = await fetcher(new URL(path, appUrl), {
      headers: { authorization: `Bearer ${secret}` },
      signal: AbortSignal.timeout(290_000),
    });
    await response.body?.cancel();
    log({ job: path, status: response.status, ms: Date.now() - started });
    return response.ok;
  } catch (error) {
    log({ job: path, error: error instanceof Error ? error.message : 'failed' });
    return false;
  }
}

function main() {
  const {
    APP_URL: appUrl,
    CRON_SECRET: secret,
    CRON_LIST = '/app/apps/web/vercel.json',
  } = process.env;
  if (!appUrl || !secret) throw new Error('APP_URL and CRON_SECRET are required');
  const { crons } = JSON.parse(readFileSync(CRON_LIST, 'utf8'));
  for (const { schedule } of crons) parseSchedule(schedule);
  log({ started: crons.map(({ path, schedule }) => `${schedule} ${path}`) });
  let timer;
  // Every minute once: the next tick is counted from the clock, so a slow job delays nothing.
  const next = () => {
    const now = Date.now();
    timer = setTimeout(
      () => {
        const minute = new Date(Math.round(Date.now() / 60_000) * 60_000);
        for (const { path, schedule } of crons)
          if (isDue(schedule, minute)) call(path, { appUrl, secret });
        next();
      },
      60_000 - (now % 60_000) || 60_000,
    );
  };
  next();
  process.once('SIGTERM', () => {
    clearTimeout(timer);
    process.exit(0);
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
