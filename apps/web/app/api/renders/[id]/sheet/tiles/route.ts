import { AppError, redrawSheetTiles, toView } from '@easyrender/core';
import { isTileIndex, parseTileComments } from '@easyrender/harness';
import { NextResponse } from 'next/server';
import { resolveActor } from '@/lib/actor';
import { apiHandle, apiOptions } from '@/lib/api-http';

export const maxDuration = 60;

// Spends credits to redraw single tiles of the angle sheet, each steered by the comments pinned on
// it. A comment is a note and a spot on the tile (a point, or a box) as shares of the tile.
export const POST = (request: Request, { params }: RouteContext<'/api/renders/[id]/sheet/tiles'>) =>
  apiHandle(request, async () => {
    const { id } = await params;
    const actor = await resolveActor(request.headers, 'spend');
    if (!actor.userId) throw new AppError('Sign up to redraw tiles', 401, 'unauthorized');
    const body = (await request.json().catch(() => null)) as { tiles?: unknown } | null;
    if (!Array.isArray(body?.tiles)) {
      throw new AppError('Pick the tiles to redraw', 400, 'bad_tiles');
    }
    const tiles = body.tiles.map((item: unknown) => {
      const { tile, comments } = (item ?? {}) as { tile?: unknown; comments?: unknown };
      const parsed = parseTileComments(comments ?? []);
      if (!isTileIndex(tile) || !parsed) {
        throw new AppError('Each tile needs its number and valid comments', 400, 'bad_tiles');
      }
      return { tile, comments: parsed };
    });
    return NextResponse.json(toView(await redrawSheetTiles(id, actor, tiles)));
  });

export const OPTIONS = apiOptions;
