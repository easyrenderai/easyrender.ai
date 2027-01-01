import { GetSecretValueCommand, SecretsManagerClient } from '@aws-sdk/client-secrets-manager';
import type { PoolConfig } from 'pg';

type Credentials = { username?: string; password: string };
type ReadCredentials = () => Promise<Credentials>;

function parseCredentials(value: string | undefined): Credentials {
  // Never put the value in an error: it would reach the logs.
  let parsed: unknown;
  try {
    parsed = JSON.parse(value ?? '');
  } catch {
    throw new Error('The database secret is not JSON');
  }
  const { username, password } = (parsed ?? {}) as Record<string, unknown>;
  if (typeof password !== 'string' || !password)
    throw new Error('The database secret has no password');
  return { username: typeof username === 'string' ? username : undefined, password };
}

/** Reads the current credentials from Secrets Manager. Connections opened together share one read. */
export function secretPassword(
  secretId: string,
  client: Pick<SecretsManagerClient, 'send'> = new SecretsManagerClient({ maxAttempts: 3 }),
): ReadCredentials {
  let pending: Promise<Credentials> | undefined;
  return () => {
    pending ??= (
      client.send(new GetSecretValueCommand({ SecretId: secretId }), {
        abortSignal: AbortSignal.timeout(5_000),
      }) as Promise<{ SecretString?: string }>
    )
      .then((secret) => parseCredentials(secret.SecretString))
      .finally(() => {
        pending = undefined;
      });
    return pending;
  };
}

/**
 * The same pool, asking for the password each time it opens a connection. Nothing is remembered, so
 * the first connection after a rotation already uses the new password. Open ones are not affected.
 */
export function withSecretPassword(config: PoolConfig, read: ReadCredentials): PoolConfig {
  const { connectionString, ...rest } = config;
  if (!connectionString) throw new Error('DATABASE_URL is not set');
  const url = new URL(connectionString);
  const user = decodeURIComponent(url.username);
  return {
    ...rest,
    // Spelled out, because pg lets the (empty) password of a connection string win over this one.
    host: url.hostname,
    port: Number(url.port || 5432),
    database: decodeURIComponent(url.pathname.slice(1)),
    user,
    password: async () => {
      const { username, password } = await read();
      if (username && username !== user)
        throw new Error('The database secret is for another user than DATABASE_URL');
      return password;
    },
  };
}
