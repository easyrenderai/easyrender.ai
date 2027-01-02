import { isDatabaseReachable } from '@easyrender/core';

export const dynamic = 'force-dynamic';
// The pool gives up on a connection after 10 seconds. A query that hangs must not hold the function.
export const maxDuration = 15;

// The alarm asks about 46,000 times a day and each answer ran a function. The edge may repeat a
// healthy answer for a minute: Vercel reads a header of its own, CloudFront only s-maxage. A failure
// is never kept, so a dead database shows at most a minute later.
const HEALTHY_EDGE_SECONDS = 60;

/**
 * Whether the app and its database answer. Static pages stay up when the database is down, so the
 * outage alarm (infra/aws/outage-alarm.yml), the production smoke and the Release workflow ask here.
 */
export async function GET() {
  const isOk = await isDatabaseReachable();
  const isBehindCloudFront = Boolean(process.env.DEPLOY_ENV);
  return Response.json(
    { ok: isOk },
    {
      status: isOk ? 200 : 503,
      headers: {
        'cache-control':
          isOk && isBehindCloudFront
            ? `public, max-age=0, s-maxage=${HEALTHY_EDGE_SECONDS}`
            : 'no-store',
        'vercel-cdn-cache-control': isOk ? `max-age=${HEALTHY_EDGE_SECONDS}` : 'no-store',
      },
    },
  );
}
