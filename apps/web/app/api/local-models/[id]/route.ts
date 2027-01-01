import { saveLocalModel, toView } from '@easyrender/core';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

export const maxDuration = 60;

// Body: { "photoUploadId", "key", "name"? }. Checks the uploaded model and adds it to the Library,
// for free. The same key again returns the render it made the first time.
export const POST = (request: Request, { params }: RouteContext<'/api/local-models/[id]'>) =>
  apiHandle(request, async () => {
    const { id } = await params;
    const actor = await resolveActor(request.headers, 'write');
    const body = await request.json().catch(() => null);
    const { render, isNew } = await saveLocalModel(actor, {
      modelUploadId: id,
      photoUploadId: body?.photoUploadId,
      key: body?.key,
      name: body?.name,
    });
    return Response.json(toView(render), { status: isNew ? 201 : 200 });
  });

export const OPTIONS = apiOptions;
