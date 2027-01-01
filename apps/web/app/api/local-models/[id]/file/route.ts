import { receiveLocalModelFile } from '@easyrender/core';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

// Only for a server without a storage bucket, where POST /api/local-models returns no url.
export const PUT = (request: Request, { params }: RouteContext<'/api/local-models/[id]/file'>) =>
  apiHandle(request, async () => {
    const { id } = await params;
    await receiveLocalModelFile(id, await resolveActor(request.headers, 'write'), request.body);
    return new Response(null, { status: 204 });
  });

export const OPTIONS = apiOptions;
