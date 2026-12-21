import { createHash } from 'node:crypto';
import {
  bearerToken,
  consumeApiRateLimit,
  consumeLocalRateLimit,
  verifyApiKeyPrincipal,
} from '@easyrender/core';
import { serveMcpRequest } from '@easyrender/mcp/http';
import { privacyRegion } from '@/lib/analytics/privacy-region';

// Matches /api/renders/[id]/exports (110s Lambda export timeout + S3 I/O).
export const maxDuration = 120;
export const runtime = 'nodejs';

const serve = (request: Request) =>
  serveMcpRequest(request, async (incoming) => {
    const principal = await verifyApiKeyPrincipal(bearerToken(incoming.headers));
    if (!principal) {
      const ip =
        incoming.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        incoming.headers.get('x-real-ip') ||
        'unknown';
      const subject = createHash('sha256').update(ip).digest('hex');
      // Anonymous calls are discovery only (initialize, tools/list) and must not touch the
      // database: a write per request kept it from suspending until its quota ran out (#540).
      consumeLocalRateLimit(`mcp:anonymous:${subject}`, 120);
      return null;
    }
    await consumeApiRateLimit(`api:${principal.id}`, 120);
    return {
      userId: principal.userId,
      source: 'mcp',
      apiKeyId: principal.id,
      apiKeyScopes: principal.scopes,
      geoCountry: privacyRegion(incoming.headers).country,
    };
  });

export { serve as DELETE, serve as GET, serve as POST, serve as OPTIONS };
