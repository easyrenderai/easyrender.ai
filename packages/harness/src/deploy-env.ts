type Env = Record<string, string | undefined>;

/**
 * Where this server runs: `production`, `preview`, or undefined on a developer's machine.
 *
 * DEPLOY_ENV is ours and names the environment of a server we run ourselves (AWS). Vercel sets
 * VERCEL_ENV on its own. Anything that must happen only for real customers (mail, analytics, the
 * canonical host) asks for `production`, so a server that names no environment never does it.
 */
export function deployEnv(env: Env = process.env): string | undefined {
  return env.DEPLOY_ENV || env.VERCEL_ENV || undefined;
}

/** True on any server we deployed, where files on the local disk would be lost. */
export function isDeployed(env: Env = process.env): boolean {
  return Boolean(env.DEPLOY_ENV || env.VERCEL);
}
