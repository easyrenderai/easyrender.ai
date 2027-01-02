import { config } from '@easyrender/core';

type Env = Record<string, string | undefined>;

/**
 * The address visitors use for this site, to compare with a browser's Origin header.
 *
 * On Vercel the request URL carries it, staged deployments included. On a server we run ourselves
 * (DEPLOY_ENV is set) Next.js builds the request URL from the address it listens on, such as
 * http://0.0.0.0:3000, so every browser write would look like it came from another site. The
 * public address is configured there. The Host header is not used: the caller chooses it.
 */
export function requestOrigin(request: Request, env: Env = process.env): string {
  return new URL(env.DEPLOY_ENV ? config.appUrl() : request.url).origin;
}
