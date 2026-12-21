import { captureException } from '@sentry/core';
import { databaseCapacityCode } from './errors';

const CAPACITY_NAMES: Record<string, string> = {
  '53000': 'insufficient_resources: the plan quota (compute hours, storage or data transfer)',
  '53100': 'disk_full: storage',
  '53200': 'out_of_memory: memory',
  '53300': 'too_many_connections: connections',
  '53400': 'configuration_limit_exceeded: a configured limit',
};

/**
 * The operator alert for a database that refuses queries for lack of resources. It names the limit
 * and what to do, and it carries one fingerprint per SQLSTATE so every route that hits it lands in
 * one Sentry issue instead of one issue per query site.
 */
export function databaseCapacityAlert(code: string): Error {
  const limit = CAPACITY_NAMES[code] ?? 'a resource limit';
  return new Error(
    `Database over its limit (SQLSTATE ${code} ${limit}). The provider refuses queries until the ` +
      'limit resets or the plan changes: check usage in the database console. Webhooks answer 503 ' +
      'with Retry-After meanwhile, so senders retry.',
  );
}

export const databaseCapacityFingerprint = (code: string) => ['database-capacity', code];

export function reportError(
  error: unknown,
  context: Record<string, string> = {},
  level: 'error' | 'warning' = 'error',
) {
  console.error(error);
  const capacity = databaseCapacityCode(error);
  if (capacity) {
    captureException(databaseCapacityAlert(capacity), {
      extra: context,
      fingerprint: databaseCapacityFingerprint(capacity),
      level: 'fatal',
      tags: { sqlstate: capacity },
    });
    return;
  }
  captureException(error, { extra: context, level });
}
