export class AppError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
  }
}

export function isDatabaseDisconnect(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.message === 'Connection terminated unexpectedly' ||
      error.message.endsWith('\nConnection terminated unexpectedly'))
  );
}

export const notFound = () => new AppError('Render not found', 404, 'not_found');

// Statuses a caller can wait out: a limit (429) or a provider or gateway failure (502, 503, 504).
// A 500 is not here: nothing says whether it ran, so a paid call is never replayed on it.
const RETRYABLE_STATUSES: ReadonlySet<number> = new Set([429, 502, 503, 504]);

// 503s that a missing setting or a fixed state causes (billing, mailing, service email, webhook
// secret, model exports not set up). Waiting does not fix them, so an agent would only loop. A real
// outage is a different code (`upstream_unavailable`, 502, 504) and stays retryable.
const CONFIG_CODES: ReadonlySet<string> = new Set([
  'no_stripe',
  'not_configured',
  'price_mismatch',
  'mailing_unavailable',
  'service_email_unavailable',
  'webhook_unavailable',
  'exports_unavailable',
]);

/**
 * The one answer to "may the caller try again?" for REST (`retryable`) and MCP (`error.retryable`).
 * It decides by status, minus the config codes above, so both surfaces agree for every code.
 * It never authorizes a second paid submission: read the resource first (docs/api.md).
 */
export function isRetryable(error: unknown): boolean {
  return (
    error instanceof AppError &&
    RETRYABLE_STATUSES.has(error.status) &&
    !CONFIG_CODES.has(error.code)
  );
}

// SQLSTATE class 53, "insufficient resources": the database refuses work because it is out of
// something (53000 plan quota, 53100 disk, 53200 memory, 53300 connections). Waiting can fix it, so
// it is a retryable 503, never a 500 that looks like a bug.
const CAPACITY_SQLSTATE = /^53[0-9A-Z]{3}$/;
const CAPACITY_IN_MESSAGE = /Code: `(53[0-9A-Z]{3})`/;

function sqlState(value: unknown): string | null {
  return typeof value === 'string' && CAPACITY_SQLSTATE.test(value) ? value : null;
}

function field(value: unknown, key: string): unknown {
  return value !== null && typeof value === 'object' ? Reflect.get(value, key) : undefined;
}

/**
 * The SQLSTATE when the database refused a query for lack of resources, else null. It reads the
 * code from pg (`code`), from Prisma's driver adapter (`meta.driverAdapterError.cause.originalCode`)
 * and from Prisma's message (`Code: \`53000\``), following `cause` a few levels down.
 */
export function databaseCapacityCode(error: unknown, depth = 0): string | null {
  if (error instanceof DatabaseCapacityError) return error.sqlState;
  if (error === null || typeof error !== 'object' || depth > 4) return null;
  const adapterCause = field(field(field(error, 'meta'), 'driverAdapterError'), 'cause');
  const message = field(error, 'message');
  const inMessage =
    typeof message === 'string' ? CAPACITY_IN_MESSAGE.exec(message)?.[1] : undefined;
  return (
    sqlState(field(error, 'code')) ??
    sqlState(field(adapterCause, 'originalCode')) ??
    inMessage ??
    databaseCapacityCode(field(error, 'cause'), depth + 1)
  );
}

export const DATABASE_RETRY_AFTER_SECONDS = 300;

/** The database is over a limit: a retryable 503, so webhook senders and agents try again later. */
export class DatabaseCapacityError extends AppError {
  readonly retryAfter = DATABASE_RETRY_AFTER_SECONDS;
  constructor(readonly sqlState: string) {
    super('The database is temporarily unavailable. Retry later.', 503, 'database_unavailable');
  }
}

/** A capacity refusal as a `DatabaseCapacityError`; any other error as it was. */
export function asCapacityError(error: unknown): unknown {
  if (error instanceof DatabaseCapacityError) return error;
  const code = databaseCapacityCode(error);
  return code ? new DatabaseCapacityError(code) : error;
}
