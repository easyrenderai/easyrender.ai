import { Prisma } from '@easyrender/db';
import { describe, expect, it } from 'vitest';
import {
  AppError,
  asCapacityError,
  DatabaseCapacityError,
  databaseCapacityCode,
  isRetryable,
} from './errors';

describe('isRetryable', () => {
  it.each([
    [429, 'rate_limit', true],
    [429, 'preview_limit', true],
    [429, 'concurrent_limit', true],
    [502, 'upstream', true],
    [503, 'upstream_unavailable', true],
    [504, 'upstream_timeout', true],
    // Config 503s: a missing setting, waiting cannot fix it.
    [503, 'no_stripe', false],
    [503, 'not_configured', false],
    [503, 'price_mismatch', false],
    [503, 'mailing_unavailable', false],
    [503, 'service_email_unavailable', false],
    [503, 'webhook_unavailable', false],
    [503, 'exports_unavailable', false],
    [400, 'bad_request', false],
    [401, 'unauthorized', false],
    [402, 'insufficient_credits', false],
    [403, 'forbidden', false],
    [404, 'not_found', false],
    [409, 'conflict', false],
    [500, 'internal', false],
  ])('answers %i %s with %s', (status, code, expected) => {
    expect(isRetryable(new AppError('x', status, code))).toBe(expected);
  });

  it('is false for anything that is not an AppError', () => {
    expect(isRetryable(new Error('boom'))).toBe(false);
    expect(isRetryable({ status: 502 })).toBe(false);
    expect(isRetryable(undefined)).toBe(false);
  });
});

describe('databaseCapacityCode', () => {
  // What @prisma/adapter-pg threw in production when the plan quota ran out (issue #540).
  const prismaQuota = new Prisma.PrismaClientKnownRequestError(
    'Invalid `prisma.apiRateWindow.upsert()` invocation: Database error. Code: `53000`. ' +
      'Message: `Your account or project has exceeded the quota. Upgrade your plan to increase limits.`',
    {
      code: 'P2039',
      clientVersion: '7.10.1',
      meta: { driverAdapterError: { cause: { originalCode: '53000', kind: 'postgres' } } },
    },
  );

  it('reads the SQLSTATE from Prisma, pg, a raw query and a wrapped cause', () => {
    expect(databaseCapacityCode(prismaQuota)).toBe('53000');
    expect(databaseCapacityCode(Object.assign(new Error('too many'), { code: '53300' }))).toBe(
      '53300',
    );
    expect(
      databaseCapacityCode(new Error('Raw query failed. Code: `53100`. Message: `disk full`')),
    ).toBe('53100');
    expect(databaseCapacityCode(new Error('outer', { cause: prismaQuota }))).toBe('53000');
  });

  it('ignores other database errors', () => {
    const unique = new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
      code: 'P2002',
      clientVersion: '7.10.1',
    });
    expect(databaseCapacityCode(unique)).toBeNull();
    expect(databaseCapacityCode(Object.assign(new Error('x'), { code: '23505' }))).toBeNull();
    expect(databaseCapacityCode(new Error('Connection terminated unexpectedly'))).toBeNull();
    expect(databaseCapacityCode('53000')).toBeNull();
  });

  it('turns a capacity refusal into a retryable 503', () => {
    const error = asCapacityError(prismaQuota);
    expect(error).toBeInstanceOf(DatabaseCapacityError);
    expect(error).toMatchObject({ status: 503, code: 'database_unavailable', sqlState: '53000' });
    expect(isRetryable(error)).toBe(true);
    const other = new Error('boom');
    expect(asCapacityError(other)).toBe(other);
  });
});
