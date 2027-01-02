import { AppError, createPhotoLink } from '@easyrender/core';
import { resolveActor } from '@/lib/actor';
import { apiHandle } from '@/lib/api-http';
import { appBuildLink } from '@/lib/mac-app';
import { requestOrigin } from '@/lib/request-origin';

// The easyrender:// link that opens this render's photo in the Mac app.
export const POST = (request: Request, { params }: RouteContext<'/api/renders/[id]/app-link'>) =>
  apiHandle(request, async () => {
    if (request.headers.get('origin') !== requestOrigin(request))
      throw new AppError('Same-origin request required', 403, 'unauthorized_origin');
    const { id } = await params;
    const link = await createPhotoLink(id, await resolveActor(request.headers));
    return Response.json({ url: appBuildLink(id, link) });
  });
