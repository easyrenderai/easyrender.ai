type Env = Record<string, string | undefined>;

/**
 * What the network in front of the app says about a visitor: their country and their address.
 *
 * Each host has its own headers, and only the ones that host overwrites can be believed. Any other
 * is whatever the visitor sent: a made-up country would change the currency and the consent rules,
 * and a made-up address would reset the free preview limit. So the host decides which header is
 * read, and there is no fallback from one to the other.
 *
 * On our own server (DEPLOY_ENV is set) whoever stands in front writes both: CloudFront, or Vercel when
 * it keeps the pages (lib/api-forward.ts). `x-forwarded-for` is not used there, because CloudFront
 * adds to the list a visitor sent instead of replacing it.
 */
const VERCEL_COUNTRY_HEADER = 'x-vercel-ip-country';
export const AWS_COUNTRY_HEADER = 'cloudfront-viewer-country';
/** Set by the viewer-request function of the CloudFront distribution, over any value sent to it. */
export const AWS_CLIENT_IP_HEADER = 'x-easyrender-client-ip';

export function visitorCountry(headers: Headers, env: Env = process.env): string | null {
  return headers.get(env.DEPLOY_ENV ? AWS_COUNTRY_HEADER : VERCEL_COUNTRY_HEADER);
}

export function visitorIp(headers: Headers, env: Env = process.env): string | null {
  if (env.DEPLOY_ENV) return headers.get(AWS_CLIENT_IP_HEADER)?.trim() || null;
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip');
}
