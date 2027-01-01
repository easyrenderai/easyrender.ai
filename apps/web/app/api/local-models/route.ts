import { startLocalModelUpload } from '@easyrender/core';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

// Body: { "size": bytes }. Returns an id and where to PUT the GLB, which goes straight to storage.
// A null url means this server has no bucket: PUT it to /api/local-models/{id}/file instead.
export const POST = (request: Request) =>
  apiHandle(request, async () => {
    const actor = await resolveActor(request.headers, 'write');
    const body = await request.json().catch(() => null);
    return Response.json(await startLocalModelUpload(actor, body?.size), { status: 201 });
  });

export const OPTIONS = apiOptions;
