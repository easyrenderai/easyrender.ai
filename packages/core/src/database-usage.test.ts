import { captureMessage } from '@sentry/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkDatabaseUsage, databaseUsageAlerts } from './database-usage';

vi.mock('@sentry/core', () => ({ captureMessage: vi.fn() }));

const HOUR = 3600;
const GB = 1024 ** 3;
const project = (fields: Record<string, unknown>) => ({
  consumption_period_start: '2026-12-01T00:00:00Z',
  consumption_period_end: '2027-01-01T00:00:00Z',
  compute_time_seconds: 10 * HOUR,
  synthetic_storage_size: 0.1 * GB,
  data_transfer_bytes: 0.2 * GB,
  ...fields,
});
const neon = (body: unknown, status = 200) =>
  vi.fn<typeof fetch>(async () => Response.json(body, { status }));

describe('databaseUsageAlerts', () => {
  it('says nothing under 80% of the free plan', () => {
    expect(databaseUsageAlerts(project({ compute_time_seconds: 79 * HOUR }))).toEqual([]);
  });

  it('warns at 80% and calls 100% fatal, worst first', () => {
    const alerts = databaseUsageAlerts(
      project({ compute_time_seconds: 100 * HOUR, data_transfer_bytes: 4.2 * GB }),
    );
    expect(alerts).toEqual([
      { metric: 'compute', share: 1, level: 'fatal' },
      { metric: 'transfer', share: expect.closeTo(0.84), level: 'warning' },
    ]);
  });

  it("uses the project's own quota when it sets one", () => {
    const alerts = databaseUsageAlerts(
      project({ settings: { quota: { compute_time_seconds: 12 * HOUR } } }),
    );
    expect(alerts).toEqual([{ metric: 'compute', share: 10 / 12, level: 'warning' }]);
  });
});

describe('checkDatabaseUsage', () => {
  beforeEach(() => {
    vi.stubEnv('NEON_API_KEY', 'neon-test-key');
    vi.stubEnv('NEON_PROJECT_ID', 'proj-1');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('raises one grouped alert per crossing for the billing period', async () => {
    const fetcher = neon({ project: project({ compute_time_seconds: 85 * HOUR }) });
    expect(await checkDatabaseUsage(fetcher)).toHaveLength(1);
    expect(fetcher.mock.calls[0]?.[0]).toBe('https://console.neon.tech/api/v2/projects/proj-1');
    expect(captureMessage).toHaveBeenCalledWith(
      'Database compute is at 85% of its limit (85.0 CU-hours used, resets 2027-01-01). Check usage in the database console before it stops production.',
      {
        fingerprint: ['database-usage', 'compute', 'warning', '2026-12-01'],
        level: 'warning',
        tags: { database_metric: 'compute' },
      },
    );
  });

  it('skips quietly without a key, on an API error or a network failure', async () => {
    expect(await checkDatabaseUsage(neon({ message: 'unauthorized' }, 401))).toEqual([]);
    const offline = vi.fn<typeof fetch>(async () => {
      throw new TypeError('fetch failed');
    });
    expect(await checkDatabaseUsage(offline)).toEqual([]);
    vi.stubEnv('NEON_API_KEY', '');
    const unused = neon({});
    expect(await checkDatabaseUsage(unused)).toEqual([]);
    expect(unused).not.toHaveBeenCalled();
    expect(captureMessage).not.toHaveBeenCalled();
  });
});
