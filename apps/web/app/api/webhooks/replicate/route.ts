import {
  advance,
  advanceSheetTiles,
  advanceUpscale,
  advanceViewSet,
  asCapacityError,
  DatabaseCapacityError,
  prepareViewModel,
  reportError,
  tickForRender,
} from '@easyrender/core';
import { NextResponse } from 'next/server';

export const maxDuration = 60;

// A failed step answers non-2xx so Replicate sends the webhook again. A database over its limit
// answers 503 with Retry-After: the step was not stored and waiting is the fix (issue #540).
function failed(error: unknown, context: Record<string, string>) {
  reportError(error, { ...context, stage: 'replicate-webhook' });
  const capacity = asCapacityError(error);
  if (capacity instanceof DatabaseCapacityError)
    return NextResponse.json(
      { ok: false, code: capacity.code },
      { status: 503, headers: { 'retry-after': String(capacity.retryAfter) } },
    );
  return NextResponse.json({ ok: false }, { status: 500 });
}

// The payload is not trusted: advance() re-reads the prediction from Replicate itself. A
// `render` id moves a 3D render on; a `views` id moves a product views set on; a `tiles` id moves the redrawn tiles of a sheet on; an `upscale` id moves an enlargement on.
export async function POST(request: Request) {
  const params = new URL(request.url).searchParams;
  const viewSetId = params.get('views');
  if (viewSetId) {
    try {
      await advanceViewSet(viewSetId);
    } catch (error) {
      return failed(error, { viewSetId });
    }
    return NextResponse.json({ ok: true });
  }
  const upscaleId = params.get('upscale');
  if (upscaleId) {
    try {
      await advanceUpscale(upscaleId);
    } catch (error) {
      return failed(error, { upscaleId });
    }
    return NextResponse.json({ ok: true });
  }
  const tilesRenderId = params.get('tiles');
  if (tilesRenderId) {
    try {
      await advanceSheetTiles(tilesRenderId);
    } catch (error) {
      return failed(error, { renderId: tilesRenderId });
    }
    return NextResponse.json({ ok: true });
  }
  // Sent by our own site to its model worker. It only ever makes a copy that is missing.
  const viewId = params.get('view');
  if (viewId) {
    try {
      await prepareViewModel(viewId);
    } catch (error) {
      return failed(error, { renderId: viewId });
    }
    return NextResponse.json({ ok: true });
  }
  const id = params.get('render');
  if (!id) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await advance(id, { isWaiting: true });
    // A store's product moves on to its next step as soon as its render does.
    await tickForRender(id);
  } catch (error) {
    return failed(error, { renderId: id });
  }
  return NextResponse.json({ ok: true });
}
