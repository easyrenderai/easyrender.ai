import { deleteRender, renameRender } from '@easyrender/core';
import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

// Body: { "name": string | null }. Renames the signed-in person's render; null clears the name.
export const PATCH = (request: Request, { params }: RouteContext<'/api/library/render/[id]'>) =>
  apiHandle(request, async () => {
    const user = await requireUser();
    const { id } = await params;
    const body = await request.json().catch(() => null);
    return NextResponse.json(await renameRender(user.id, id, body?.name));
  });

// Deletes the signed-in person's render from their account. Credits are not touched.
export const DELETE = (request: Request, { params }: RouteContext<'/api/library/render/[id]'>) =>
  apiHandle(request, async () => {
    const user = await requireUser();
    const { id } = await params;
    await deleteRender(user.id, id);
    return NextResponse.json({ deleted: true });
  });

export const OPTIONS = apiOptions;
