import { captureMessage } from '@sentry/core';

// Warns before the database plan runs out (issue #540: production stopped when the Neon compute
// quota was used up, and nothing said so in advance). The cron calls this every half hour. It
// reads Neon's API, which does not wake the database, and never throws: a missing key or an API
// failure only skips the check.
//
// One Sentry issue per metric, threshold and billing period: the alert rule fires on a new issue,
// so each crossing alerts once and the next period starts fresh.

const NEON_API = 'https://console.neon.tech/api/v2';

/** The share of a limit that raises the early warning. */
const DATABASE_USAGE_WARNING = 0.8;

type Metric = 'compute' | 'storage' | 'transfer';

// Neon's Free plan per project when the project sets no quota of its own: 100 CU-hours of compute
// a month (in CU-seconds), 1 GB of storage and 5 GB of public network transfer a month.
const FREE_PLAN_LIMITS: Record<Metric, number> = {
  compute: 100 * 3600,
  storage: 1024 ** 3,
  transfer: 5 * 1024 ** 3,
};

const UNITS: Record<Metric, (value: number) => string> = {
  compute: (value) => `${(value / 3600).toFixed(1)} CU-hours`,
  storage: (value) => `${(value / 1024 ** 3).toFixed(2)} GB`,
  transfer: (value) => `${(value / 1024 ** 3).toFixed(2)} GB`,
};

type NeonProject = {
  compute_time_seconds?: number;
  synthetic_storage_size?: number;
  data_transfer_bytes?: number;
  consumption_period_start?: string;
  consumption_period_end?: string;
  settings?: { quota?: { compute_time_seconds?: number; data_transfer_bytes?: number } };
};

export type DatabaseUsageAlert = {
  metric: Metric;
  share: number;
  level: 'warning' | 'fatal';
};

const positive = (value: number | undefined) =>
  typeof value === 'number' && value > 0 ? value : undefined;

/** Which metrics are at or past the warning share, worst first. Pure, so it is tested alone. */
export function databaseUsageAlerts(project: NeonProject): DatabaseUsageAlert[] {
  const quota = project.settings?.quota ?? {};
  const used: Record<Metric, number | undefined> = {
    compute: project.compute_time_seconds,
    storage: project.synthetic_storage_size,
    transfer: project.data_transfer_bytes,
  };
  const limits: Record<Metric, number> = {
    compute: positive(quota.compute_time_seconds) ?? FREE_PLAN_LIMITS.compute,
    storage: FREE_PLAN_LIMITS.storage,
    transfer: positive(quota.data_transfer_bytes) ?? FREE_PLAN_LIMITS.transfer,
  };
  return (Object.keys(used) as Metric[])
    .flatMap((metric) => {
      const value = used[metric];
      if (typeof value !== 'number') return [];
      const share = value / limits[metric];
      if (share < DATABASE_USAGE_WARNING) return [];
      return [{ metric, share, level: share >= 1 ? 'fatal' : 'warning' } as const];
    })
    .sort((a, b) => b.share - a.share);
}

function describe(project: NeonProject, alert: DatabaseUsageAlert): string {
  const used = {
    compute: project.compute_time_seconds ?? 0,
    storage: project.synthetic_storage_size ?? 0,
    transfer: project.data_transfer_bytes ?? 0,
  }[alert.metric];
  const resets = project.consumption_period_end?.slice(0, 10) ?? 'the next billing period';
  const state =
    alert.level === 'fatal'
      ? 'is at its limit: the provider suspends the database until it resets or the plan changes'
      : `is at ${Math.round(alert.share * 100)}% of its limit`;
  return `Database ${alert.metric} ${state} (${UNITS[alert.metric](used)} used, resets ${resets}). Check usage in the database console before it stops production.`;
}

/** Reads the project's usage from Neon and raises one alert per crossing. Never throws. */
export async function checkDatabaseUsage(
  fetcher: typeof fetch = fetch,
): Promise<DatabaseUsageAlert[]> {
  const key = process.env.NEON_API_KEY;
  const projectId = process.env.NEON_PROJECT_ID;
  if (!key || !projectId) return [];
  try {
    const response = await fetcher(`${NEON_API}/projects/${encodeURIComponent(projectId)}`, {
      headers: { accept: 'application/json', authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return [];
    const { project } = (await response.json()) as { project?: NeonProject };
    if (!project) return [];
    const alerts = databaseUsageAlerts(project);
    const period = project.consumption_period_start?.slice(0, 10) ?? 'current';
    for (const alert of alerts)
      captureMessage(describe(project, alert), {
        fingerprint: ['database-usage', alert.metric, alert.level, period],
        level: alert.level,
        tags: { database_metric: alert.metric },
      });
    return alerts;
  } catch {
    return [];
  }
}
