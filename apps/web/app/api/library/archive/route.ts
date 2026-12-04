import { listArchivedRenders, setArchived } from '@easyrender/core';
import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

// The signed-in person's archived renders, newest archived first.
export const GET = (request: Request) =>
  apiHandle(request, async () => {
    const user = await requireUser();
    const renders = await listArchivedRenders(user.id);
    return NextResponse.json(
      {
        renders: renders.map((render) => ({
          id: render.id,
          name: render.name,
          prompt: render.prompt,
          status: render.status,
          createdAt: render.createdAt.toISOString(),
        })),
      },
      { headers: { 'cache-control': 'no-store' } },
    );
  });

// Body: { "renderIds": string[], "isArchived": boolean }. Hides renders from the side list and the
// library, or brings them back. Only the signed-in person's own finished renders change.
export const POST = (request: Request) =>
  apiHandle(request, async () => {
    const user = await requireUser();
    const body = await request.json().catch(() => null);
    return NextResponse.json({
      changed: await setArchived(user.id, body?.renderIds, body?.isArchived),
    });
  });

export const OPTIONS = apiOptions;
