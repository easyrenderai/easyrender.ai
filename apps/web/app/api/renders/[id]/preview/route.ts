import { canView, getFile, isListed, isShared, notFound } from '@easyrender/core';
import { db } from '@easyrender/db';
import { lockedPreview, resizedPreview, watermark } from '@easyrender/harness';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

export const maxDuration = 60;

// The angle sheet, watermarked until the render has been paid for. A visitor without an account
// gets a blurred copy of a private sheet; the gallery and shared renders stay readable. Reads the
// row directly (no pipeline nudge or tileStates lookup), so thumbnail grids never call Replicate.
export const GET = (request: Request, { params }: RouteContext<'/api/renders/[id]/preview'>) =>
  apiHandle(request, async () => {
    const { id } = await params;
    const [actor, render] = await Promise.all([
      resolveActor(request.headers),
      db().render.findUnique({ where: { id } }),
    ]);
    if (!render || !canView(render, actor)) throw notFound();
    const key = render.sheetKey ?? (render.status === 'drafting' ? null : render.sourceKey);
    if (!key || key.startsWith('pending:')) throw notFound();
    const original = await getFile(key);
    const paid = render.credits > 0;
    const isLocked = !actor.userId && !paid && !isListed(render) && !isShared(render);
    // A paid sheet is the stored master, which can be several MB. The page asks for ?w=<pixels> to
    // draw it and gets a WebP of that width; the download link has no width and gets the master.
    const url = new URL(request.url);
    const width = Number(url.searchParams.get('w'));
    const hasVersion = Boolean(url.searchParams.get('v'));
    const isResized = paid && !isLocked && Number.isInteger(width) && width >= 64;
    const bytes = isLocked
      ? await lockedPreview(original)
      : paid
        ? isResized
          ? await resizedPreview(original, width)
          : original
        : await watermark(original);
    return new Response(bytes as BodyInit, {
      headers: {
        'content-type': paid && !isLocked && !isResized ? 'image/png' : 'image/webp',
        'cache-control': hasVersion ? 'private, max-age=3600' : 'private, max-age=300',
      },
    });
  });

export const OPTIONS = apiOptions;
