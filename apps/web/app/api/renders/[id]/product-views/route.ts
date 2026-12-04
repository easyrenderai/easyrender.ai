import { AppError, createViewSetFromRender, toViewSetView } from '@easyrender/core';
import { NextResponse } from 'next/server';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

export const maxDuration = 60;

// Product photos from the photo this render was made from: no upload. Charges the set and starts
// drawing its nine views, like `POST /api/product-views`; the result is listed in the Library.
export const POST = (
  request: Request,
  { params }: RouteContext<'/api/renders/[id]/product-views'>,
) =>
  apiHandle(request, async () => {
    const { id } = await params;
    const actor = await resolveActor(request.headers, 'spend');
    if (!actor.userId) throw new AppError('Sign in to make product photos', 401, 'unauthorized');
    return NextResponse.json(toViewSetView(await createViewSetFromRender(id, actor)), {
      status: 201,
    });
  });

export const OPTIONS = apiOptions;
