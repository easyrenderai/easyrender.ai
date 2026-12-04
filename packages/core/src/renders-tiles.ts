import { hash } from 'node:crypto';
import { db, type Render, type SheetTile } from '@easyrender/db';
import {
  checkNote,
  checkView,
  cutTile,
  download,
  FALLBACK_SHEET_SETTINGS,
  isSettled,
  isTileIndex,
  MAX_TILE_COMMENTS,
  MAX_TILES_PER_REDRAW,
  markTile,
  measureObject,
  ProviderRequestError,
  pasteTile,
  SHEET_MODEL,
  selectMaterialsFrom,
  selectSkillFrom,
  sheetOutputUrl,
  TILE_REDRAW_CREDITS,
  type TileComment,
  tilePrompt,
  tileRequest,
} from '@easyrender/harness';
import { config } from './config';
import { grantCreditsInTransaction, spendCreditsInTransaction } from './credits';
import { AppError, notFound } from './errors';
import {
  type Actor,
  assertAuthorizedCredits,
  assertGenerationConcurrency,
  canAccess,
  enforce,
  extension,
  failureContext,
  harness,
  isUncertainStart,
  lockRenderActor,
  replicate,
} from './renders-shared';
import { reportError } from './report';
import { isSafetyRefusal } from './safety-refusal';
import { getFile, putFile } from './storage';

// Redraws single tiles of the angle sheet of a preview, steered by the comments the owner pinned
// on them. Each tile is one 1K picture (TILE_REDRAW_CREDITS), is refunded if it cannot be drawn,
// and replaces its cell only when the new picture passes the checks: the other eight views and the
// old tile stay as they are until then. The render keeps its status (preview_ready) throughout, so
// the sheet stays on screen while tiles are drawn.

export type TileRedrawInput = { tile: number; comments: TileComment[] };

// A render with its tiles being drawn, and the ones that failed a moment ago, so a view can show
// both without another read.
export type RenderWithTiles = Render & { drawingTiles?: number[]; failedTiles?: number[] };

// How long a failed tile is still reported: long enough to see why the sheet did not change.
const FAILED_SHOWN_MS = 10 * 60 * 1000;

// One picture takes seconds to a minute; anything still running after this has been lost.
const STALE_MS = 15 * 60 * 1000;
// A start request lasts under a minute. A tile with no prediction after this long never started.
const NEVER_STARTED_MS = 3 * 60 * 1000;
// Problems that make a redrawn tile unusable. Colour and sharpness are left alone: the owner may
// have asked for another colour, and the cell is smaller than the picture drawn for it.
const REJECTED = new Set(['empty', 'cropped', 'background']);

const webhook = (renderId: string) =>
  config.webhookUrl(`/api/webhooks/replicate?tiles=${renderId}`);

const noteOf = (tile: TileRedrawInput) =>
  tile.comments.map((comment) => comment.note).join(' / ') || null;

// The tiles of a render that are being drawn right now, and those that failed in the last few
// minutes (a tile drawn again since is not failed), each in sheet order.
export async function tileStates(
  renderId: string,
): Promise<{ drawing: number[]; failed: number[] }> {
  const rows = await db().sheetTile.findMany({
    where: {
      renderId,
      OR: [
        { status: 'drawing' },
        { status: 'failed', updatedAt: { gte: new Date(Date.now() - FAILED_SHOWN_MS) } },
      ],
    },
    select: { tile: true, status: true },
    orderBy: { createdAt: 'asc' },
  });
  const last = new Map<number, string>();
  for (const row of rows) last.set(row.tile, row.status);
  const pick = (status: string) =>
    [...last]
      .filter(([, value]) => value === status)
      .map(([tile]) => tile)
      .sort((x, y) => x - y);
  return { drawing: pick('drawing'), failed: pick('failed') };
}

export async function withDrawingTiles(render: Render): Promise<RenderWithTiles> {
  if (render.status !== 'preview_ready') return render;
  const states = await tileStates(render.id);
  return { ...render, drawingTiles: states.drawing, failedTiles: states.failed };
}

export async function redrawSheetTiles(
  id: string,
  actor: Actor,
  input: TileRedrawInput[],
): Promise<RenderWithTiles> {
  if (!actor.userId) throw new AppError('Sign in to redraw tiles', 401, 'sign_in');
  if (!input.length || input.length > MAX_TILES_PER_REDRAW) {
    throw new AppError('Pick between 1 and 9 tiles to redraw', 400, 'bad_tiles');
  }
  const seen = new Set<number>();
  for (const item of input) {
    if (!isTileIndex(item.tile) || seen.has(item.tile)) {
      throw new AppError('Each tile can be redrawn once at a time', 400, 'bad_tiles');
    }
    seen.add(item.tile);
    if (item.comments.length > MAX_TILE_COMMENTS) {
      throw new AppError(`A tile takes up to ${MAX_TILE_COMMENTS} comments`, 400, 'bad_comments');
    }
    for (const comment of item.comments) enforce(checkNote(comment.note), 400);
  }
  const render = await db().render.findUnique({ where: { id } });
  if (!render || !canAccess(render, actor)) throw notFound();
  if (render.status !== 'preview_ready' || !render.sheetKey) {
    throw new AppError('This render has no angle sheet to redraw', 409, 'bad_state');
  }

  const rows = await db().$transaction(async (tx) => {
    await lockRenderActor(tx, actor);
    const current = await tx.render.findUnique({ where: { id } });
    if (current?.status !== 'preview_ready' || !current.sheetKey) {
      throw new AppError('This render has no angle sheet to redraw', 409, 'bad_state');
    }
    const busy = await tx.sheetTile.findMany({
      where: { renderId: id, status: 'drawing' },
      select: { tile: true },
    });
    if (busy.some((row) => seen.has(row.tile))) {
      throw new AppError('That tile is already being redrawn', 409, 'tile_busy');
    }
    await assertGenerationConcurrency(actor, tx);
    assertAuthorizedCredits(TILE_REDRAW_CREDITS * input.length, actor);
    const created: SheetTile[] = [];
    for (const item of input) {
      const row = await tx.sheetTile.create({
        data: {
          renderId: id,
          tile: item.tile,
          comments: item.comments,
          credits: TILE_REDRAW_CREDITS,
        },
      });
      await spendCreditsInTransaction(tx, {
        userId: actor.userId as string,
        apiKeyId: actor.apiKeyId,
        amount: TILE_REDRAW_CREDITS,
        key: `tile:${row.id}`,
        reason: 'sheet_tile_redraw',
        renderId: id,
      });
      await tx.renderEdit.create({
        data: {
          renderId: id,
          kind: 'sheet_tile',
          note: noteOf(item),
          credits: TILE_REDRAW_CREDITS,
        },
      });
      created.push(row);
    }
    return created;
  });

  const results = await Promise.all(
    rows.map(async (row) => {
      try {
        await startTile(render, row);
        return true;
      } catch (error) {
        if (isUncertainStart(error)) {
          reportError(error, { renderId: id, stage: 'sheet_tile_start_uncertain' });
          return true;
        }
        await failTile(row, error);
        return false;
      }
    }),
  );
  if (results.every((started) => !started)) {
    throw new AppError('Could not redraw the tile. Your credits were refunded.', 502, 'upstream');
  }
  return withDrawingTiles(await db().render.findUniqueOrThrow({ where: { id } }));
}

// Uploads what the model needs and starts the prediction for one tile.
async function startTile(render: Render, row: SheetTile) {
  const client = replicate();
  const comments = row.comments as TileComment[];
  const sheet = await getFile(render.sheetKey as string);
  const tile = await cutTile(sheet, row.tile);
  const marks = comments.length ? await markTile(tile, comments) : null;
  const sourceKey = render.sourceKey;
  const sourceType = sourceKey.endsWith('.png')
    ? 'image/png'
    : sourceKey.endsWith('.webp')
      ? 'image/webp'
      : 'image/jpeg';
  const [recipe, sourceUrl, tileUrl, marksUrl] = await Promise.all([
    harness(),
    (async () =>
      client.upload(await getFile(sourceKey), `source.${extension(sourceType)}`, sourceType))(),
    client.upload(tile, 'tile.png', 'image/png'),
    marks ? client.upload(marks, 'marks.png', 'image/png') : Promise.resolve(null),
  ]);
  const notes = render.prompt;
  const prompt = tilePrompt({
    tile: row.tile,
    comments,
    hasMarks: Boolean(marks),
    skill: selectSkillFrom(recipe.skills, render.name, notes),
    materials: selectMaterialsFrom(recipe.materials, render.name, notes),
    productNote: notes,
  });
  const request = tileRequest(sourceUrl, tileUrl, marksUrl, prompt, recipe.sheet);
  let predictionId: string;
  try {
    predictionId = (await client.start(request.path, request.body, webhook(render.id))).id;
  } catch (error) {
    // Only a server error Replicate actually returned is retried, on the sturdier model.
    if (!(error instanceof ProviderRequestError) || (error.status ?? 0) < 500) throw error;
    reportError(error, {
      renderId: render.id,
      tile: String(row.tile),
      stage: 'sheet_tile_start_fallback',
      ...failureContext(error),
    });
    const fallback = tileRequest(sourceUrl, tileUrl, marksUrl, prompt, FALLBACK_SHEET_SETTINGS);
    predictionId = (await client.start(fallback.path, fallback.body, webhook(render.id))).id;
  }
  await db().sheetTile.updateMany({
    where: { id: row.id, predictionId: null },
    data: { predictionId },
  });
}

// Moves the tiles of a render forward if their Replicate jobs finished. Called by polling, the
// webhook and the recovery worker; it always re-reads the prediction from Replicate itself.
export async function advanceSheetTiles(renderId: string): Promise<void> {
  const rows = await db().sheetTile.findMany({
    where: { renderId, status: 'drawing' },
    orderBy: { createdAt: 'asc' },
  });
  for (const row of rows) {
    try {
      await advanceTile(row);
    } catch (error) {
      if (Date.now() - row.createdAt.getTime() > STALE_MS) await failTile(row, error);
      else reportError(error, { renderId, tile: String(row.tile), stage: 'sheet_tile_poll' });
    }
  }
}

async function advanceTile(row: SheetTile) {
  const age = Date.now() - row.createdAt.getTime();
  if (!row.predictionId) {
    if (age > NEVER_STARTED_MS) await failTile(row, new Error('tile never started'));
    return;
  }
  const prediction = await replicate().get(row.predictionId);
  if (!isSettled(prediction.status)) {
    if (age > STALE_MS) await failTile(row, new Error('tile timed out'));
    return;
  }
  const url = prediction.status === 'succeeded' ? sheetOutputUrl(prediction.output) : null;
  if (!url) {
    await failTile(row, new Error(prediction.error ?? `tile ${prediction.status}`));
    return;
  }
  const bytes = await download(url);
  const render = await db().render.findUnique({ where: { id: row.renderId } });
  if (!render?.sheetKey) {
    await failTile(row, new Error('the sheet is gone'));
    return;
  }
  const check = await checkView(
    bytes,
    await measureObject(await getFile(render.sourceKey)),
    (await harness()).limits,
  );
  const rejected = check.problems.filter((problem) => REJECTED.has(problem));
  if (rejected.length) {
    await failTile(row, new Error(`tile rejected (${rejected.join(', ')})`), SHEET_MODEL.costUsd);
    return;
  }
  await pasteAndFinish(row, bytes);
}

// Pastes the new tile over the current sheet. Tiles of one render finish one at a time, each
// reading the sheet the one before it wrote, so two that land together cannot overwrite each other.
async function pasteAndFinish(row: SheetTile, bytes: Uint8Array) {
  await db().$transaction(
    async (tx) => {
      const key = hash('sha256', `sheet-tiles:${row.renderId}`, 'buffer').readBigInt64BE();
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(${key})`;
      const current = await tx.sheetTile.findUnique({ where: { id: row.id } });
      if (current?.status !== 'drawing') return;
      const render = await tx.render.findUnique({ where: { id: row.renderId } });
      if (!render?.sheetKey) throw new Error('the sheet is gone');
      const next = await pasteTile(await getFile(render.sheetKey), row.tile, bytes);
      const sheetKey = await putFile('sheets/sheet.png', next, 'image/png');
      await tx.render.update({
        where: { id: row.renderId },
        data: { sheetKey, costUsd: { increment: SHEET_MODEL.costUsd } },
      });
      await tx.sheetTile.update({ where: { id: row.id }, data: { status: 'done' } });
    },
    { timeout: 30_000, maxWait: 10_000 },
  );
}

// A tile that could not be drawn goes back to the sheet's old tile, and its credits are returned.
async function failTile(row: SheetTile, error: unknown, costUsd = 0) {
  if (!isSafetyRefusal(error))
    reportError(
      error,
      {
        renderId: row.renderId,
        tile: String(row.tile),
        stage: 'sheet_tile_failed',
        ...failureContext(error),
      },
      'warning',
    );
  await db().$transaction(async (tx) => {
    const { count } = await tx.sheetTile.updateMany({
      where: { id: row.id, status: 'drawing' },
      data: { status: 'failed' },
    });
    if (!count) return;
    const render = await tx.render.findUnique({
      where: { id: row.renderId },
      select: { userId: true },
    });
    if (render?.userId) {
      await grantCreditsInTransaction(tx, {
        userId: render.userId,
        amount: row.credits,
        key: `refund:tile:${row.id}`,
        reason: 'sheet_tile_failed',
        renderId: row.renderId,
      });
      await tx.renderEdit.create({
        data: { renderId: row.renderId, kind: 'sheet_tile_refund', credits: row.credits },
      });
    }
    if (costUsd) {
      await tx.render.update({
        where: { id: row.renderId },
        data: { costUsd: { increment: costUsd } },
      });
    }
  });
}

// The recovery worker's pass: renders with a tile still drawing, oldest first.
export async function recoverSheetTiles(
  take: number,
): Promise<{ checked: number; failed: number }> {
  const rows = await db().sheetTile.findMany({
    where: { status: 'drawing' },
    select: { renderId: true },
    distinct: ['renderId'],
    orderBy: { createdAt: 'asc' },
    take: Math.min(Math.max(take, 1), 50),
  });
  let failed = 0;
  for (const row of rows) {
    try {
      await advanceSheetTiles(row.renderId);
    } catch (error) {
      failed++;
      reportError(error, { renderId: row.renderId, stage: 'sheet_tile_recovery' });
    }
  }
  return { checked: rows.length, failed };
}
