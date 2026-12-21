import { captureException } from '@sentry/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { reportError } from './report';

vi.mock('@sentry/core', () => ({ captureException: vi.fn() }));

describe('reportError', () => {
  afterEach(() => vi.restoreAllMocks());

  it('sends the failure to Sentry with the render it belongs to', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const error = new Error('Replicate POST /predictions: 429');
    reportError(error, { renderId: 'r1' });
    expect(captureException).toHaveBeenCalledWith(error, {
      extra: { renderId: 'r1' },
      level: 'error',
    });
  });

  it('sends a handled outcome as a warning', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const error = new Error('never started');
    reportError(error, { renderId: 'r2' }, 'warning');
    expect(captureException).toHaveBeenCalledWith(error, {
      extra: { renderId: 'r2' },
      level: 'warning',
    });
  });
});

describe('reportError on a database over its limit', () => {
  afterEach(() => vi.restoreAllMocks());

  // The shape @prisma/adapter-pg produced in production (issue #540).
  const quotaError = Object.assign(
    new Error(
      'Invalid `prisma.apiRateWindow.upsert()` invocation: Database error. Code: `53000`. ' +
        'Message: `Your account or project has exceeded the quota.`',
    ),
    {
      code: 'P2039',
      meta: { driverAdapterError: { cause: { originalCode: '53000', kind: 'postgres' } } },
    },
  );

  it('sends one alert that names the limit, grouped by SQLSTATE', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.mocked(captureException).mockClear();
    reportError(quotaError, { route: 'mcp' });
    reportError(quotaError, { route: 'email-webhook' });
    const calls = vi.mocked(captureException).mock.calls;
    expect(calls).toHaveLength(2);
    for (const [sent, hint] of calls) {
      expect(String(sent)).toMatch(/Database over its limit \(SQLSTATE 53000 .*plan quota/);
      expect(hint).toMatchObject({ fingerprint: ['database-capacity', '53000'], level: 'fatal' });
    }
  });
});
