import { db, type Render } from '@easyrender/db';
import {
  BUILD_MODEL,
  BUILD_MODEL_2,
  buildCostUsd,
  checkGlb,
  checkSheet,
  download,
  findGlbUrl,
  isBuildQuality,
  isLineDrawing,
  isRunwayDone,
  isSettled,
  type Prediction,
  runwayCostUsd,
  runwayGlbUrl,
  SHEET_MODEL,
  sheetOutputUrl,
} from '@easyrender/harness';
import { captureRender } from './analytics';
import { config } from './config';
import { queueFirstModelQuestions, queuePreviewFollowup } from './feedback-email';
import { finishModel, isModelUnderway } from './model-work';
import { finishMaterialFidelity } from './render-fidelity';
import { storedQuality, withQuality } from './render-quality';
import { storeViewModel } from './render-view-model';
import { buildOnFallback } from './renders-build';
import { fail, TerminalRenderError } from './renders-fail';
import {
  DAY_MS,
  harness,
  isUncertainStart,
  renderStage,
  replicate,
  runway,
} from './renders-shared';
import {
  isHedgeableSheet,
  rejectSheetDraw,
  SHEET_HEDGE_MS,
  startSheetHedge,
  startSheetPrediction,
} from './renders-sheet';
import { recoverSheetTiles } from './renders-tiles';
import { reportError } from './report';
import { queueRenderServiceEmail } from './service-email';
import { getFile, putFile } from './storage';

// A sheet takes ~1 minute and a 3D build ~2: anything still running after this has been lost.
const STALE_MS = 45 * 60 * 1000;
// A start request lasts under a minute. A render with no prediction id after this long never
// reached Replicate, so it fails and refunds instead of leaving the visitor waiting.
const NEVER_STARTED_MS = 3 * 60 * 1000;
const RECOVERY_BATCH = 20;

// The sheet to use from the first draw and, when one was started, the second. The first one is
// preferred when both are good; a finished second draw wins while the first is still running. A
// first draw that failed is only the answer when no second draw can still deliver. `null` means
// keep waiting.
function chooseSheetPrediction(
  first: Prediction,
  second: Prediction | null,
): { prediction: Prediction; other: Prediction | null } | null {
  if (first.status === 'succeeded') return { prediction: first, other: second };
  if (second?.status === 'succeeded') return { prediction: second, other: first };
  if (!isSettled(first.status)) return null;
  if (second && !isSettled(second.status)) return null;
  return { prediction: first, other: second };
}

// Moves a render forward if its Replicate job finished. Called by polling and by the webhook;
// it always re-reads the prediction from Replicate, so it is safe to call with any input.
// A finished build is checked and prepared in a model slot (model-work.ts). Where those are limited,
// only a caller that `isWaiting` stays until it is done; anyone else gets the render as it is.
export async function advance(
  id: string,
  { isWaiting = false }: { isWaiting?: boolean } = {},
): Promise<Render | null> {
  const render = await db().render.findUnique({ where: { id } });
  if (!render) return null;
  if (!['drafting', 'rendering'].includes(render.status)) return render;
  // Its model is here already, being prepared or next in line: waiting is not a timeout.
  if (isModelUnderway(id)) return render;

  const age = Date.now() - render.updatedAt.getTime();
  const stale = age > STALE_MS;
  const isUnstarted = age > NEVER_STARTED_MS;
  // A build the fallback provider took over has no Replicate prediction to wait for.
  const fallback = storedQuality(render).buildFallback;
  // What a failure is committed against: the render as read, or as stored after a claim moved it.
  let failAgainst: Render = render;

  try {
    // Never started (the request died between claiming the render and starting Replicate).
    if (
      isUnstarted &&
      ((render.status === 'drafting' && !render.sheetPredictionId) ||
        (render.status === 'rendering' && !render.buildPredictionId && !fallback))
    ) {
      throw new TerminalRenderError(
        'never started',
        render.status === 'drafting' ? 'preview_never_started' : 'build_never_started',
      );
    }
    // The build was claimed but its 3D prediction never started (the worker died in between).
    if (
      stale &&
      render.status === 'rendering' &&
      render.buildClaimedAt &&
      !render.buildPredictionId &&
      !fallback
    ) {
      throw new TerminalRenderError('3D render never started', 'build_never_started');
    }
    if (render.status === 'drafting' && render.sheetPredictionId) {
      const first = await replicate().get(render.sheetPredictionId);
      // A reading failure of the second draw must never hold up the first.
      const second = storedQuality(render).sheetHedgeId
        ? await replicate()
            .get(storedQuality(render).sheetHedgeId as string)
            .catch(() => null)
        : null;
      // A draw that already failed the checks counts as failed, so the other one is waited for.
      const rejected = storedQuality(render).sheetRejected;
      const unlessRejected = (draw: Prediction): Prediction =>
        rejected && draw.id === rejected.id
          ? { ...draw, status: 'failed', error: rejected.reason }
          : draw;
      const chosen = chooseSheetPrediction(unlessRejected(first), second && unlessRejected(second));
      if (!chosen) {
        // Still waiting. A slow first draw of a free preview gets the faster model alongside it.
        if (
          !isSettled(first.status) &&
          !storedQuality(render).sheetHedge &&
          isHedgeableSheet(render) &&
          age > SHEET_HEDGE_MS &&
          !stale
        )
          await startSheetHedge(render);
        if (stale) throw new TerminalRenderError('angle sheet timed out');
        return render;
      }
      const { prediction, other } = chosen;
      const url = prediction.status === 'succeeded' ? sheetOutputUrl(prediction.output) : null;
      if (!url) throw new TerminalRenderError(prediction.error ?? `sheet ${prediction.status}`);
      const sheet = await download(url);
      const quality = await checkSheet(sheet, (await harness()).limits);
      // The draw that lost is only stopped once the winner has passed the checks: a sheet that
      // fails them must leave the other draw running as the way out. Best effort: it is only a
      // saving.
      if (quality.ok && other && !isSettled(other.status))
        await replicate()
          .cancel(other.id)
          .catch(() => null);
      if (!quality.ok && other && ['starting', 'processing', 'succeeded'].includes(other.status)) {
        // Remember the bad draw, then take the other one: waiting for it, or checking it now.
        await rejectSheetDraw(render, {
          id: prediction.id,
          reason: `sheet rejected (${quality.code}): ${quality.message}`,
        });
        return advance(id, { isWaiting });
      }
      if (
        !quality.ok &&
        ['sheet_repeated_views', 'sheet_inconsistent_structure'].includes(quality.code) &&
        !render.sheetKey &&
        !storedQuality(render).sheetRecoveryAttempts
      ) {
        // Claim before any provider call: polling/webhooks cannot both retry the same sheet.
        // A cleared prediction with no saved replacement is recovered by the normal timeout;
        // an ambiguous start must never cause another provider request.
        const { count } = await db().render.updateMany({
          where: renderStage(render),
          data: {
            sheetPredictionId: null,
            quality: withQuality(render, { sheetRecoveryAttempts: 1, sheetHedgeId: undefined }),
            costUsd: { increment: SHEET_MODEL.costUsd },
          },
        });
        if (!count) return db().render.findUnique({ where: { id } });
        const claimed = await db().render.findUniqueOrThrow({ where: { id } });
        try {
          return await startSheetPrediction(claimed);
        } catch (error) {
          if (isUncertainStart(error)) {
            reportError(error, { renderId: id, stage: 'sheet_recovery_start_uncertain' });
          } else {
            await fail(id, error, claimed);
          }
          return db().render.findUnique({ where: { id } });
        }
      }
      if (!quality.ok)
        throw new TerminalRenderError(`sheet rejected (${quality.code}): ${quality.message}`);
      const sheetKey = await putFile('sheets/sheet.png', sheet, 'image/png');
      const previewCompletedAt = render.previewCompletedAt ?? (render.sheetKey ? null : new Date());
      const { count } = await db().render.updateMany({
        where: renderStage(render),
        data: {
          status: 'preview_ready',
          previewCompletedAt,
          sheetKey,
          quality: withQuality(render, {
            draftSheet: { ...quality.measures, warnings: quality.warnings },
          }),
          costUsd: { increment: SHEET_MODEL.costUsd },
        },
      });
      if (count === 0) return db().render.findUnique({ where: { id } });
      // A redraw is not a new preview: it was never counted as one, nor does it use the allowance.
      const isRedraw = Boolean(render.sheetKey);
      if (!isRedraw)
        await queuePreviewFollowup(id).catch(() =>
          reportError(new Error('Unable to plan the preview follow-up email'), {
            renderId: id,
            component: 'email',
          }),
        );
      const duration = Date.now() - render.createdAt.getTime();
      if (!isRedraw)
        try {
          const used = await db().render.count({
            where: {
              createdAt: { gte: new Date(Date.now() - DAY_MS) },
              status: { not: 'failed' },
              OR: [
                ...(render.userId ? [{ userId: render.userId }] : []),
                ...(render.anonId ? [{ anonId: render.anonId }] : []),
                ...(render.ipHash ? [{ ipHash: render.ipHash }] : []),
              ],
            },
          });
          await captureRender(
            'preview_ready',
            render,
            {
              duration_ms: duration,
              free_previews_left_today: Math.max(0, config.freePreviewsPerDay() - used),
            },
            { occurredAt: previewCompletedAt ?? undefined },
          );
        } catch {
          reportError(new Error('Unable to record preview analytics'), { component: 'analytics' });
        }
    }

    if (render.status === 'rendering' && (render.buildPredictionId || fallback)) {
      let build: { url: string; costUsd: number } | null;
      if (fallback) {
        // Claimed but never started (the worker died, or the answer was lost): nothing to read.
        if (!fallback.taskId) {
          if (isUnstarted)
            throw new TerminalRenderError('3D render never started', 'build_never_started');
          return render;
        }
        build = await readFallbackBuild(fallback.taskId, stale);
      } else {
        const prediction = await replicate().get(render.buildPredictionId as string);
        if (!isSettled(prediction.status)) {
          if (stale) throw new TerminalRenderError('3D render timed out');
          return render;
        }
        const url = prediction.status === 'succeeded' ? findGlbUrl(prediction.output) : null;
        if (!url) {
          const reason =
            prediction.error ??
            `${render.buildQuality ? BUILD_MODEL_2.name : BUILD_MODEL.name} ${prediction.status}`;
          // Replicate could not build it: the fallback provider gets one go, unless the photo was
          // refused on content grounds, which the other provider would refuse too.
          const quality = isBuildQuality(render.buildQuality) ? render.buildQuality : 'low';
          const taken = await buildOnFallback(
            render,
            quality,
            new TerminalRenderError(reason),
            'build_fallback',
          );
          if (taken) return taken;
          // A refused fallback start has moved the render's timestamp, so it fails against what is
          // stored now, not against what this pass first read.
          failAgainst = (await db().render.findUnique({ where: { id } })) ?? render;
          throw new TerminalRenderError(reason);
        }
        build = { url, costUsd: buildCostUsd(prediction.metrics?.predict_time) };
      }
      if (!build) return render;
      const finished = build;
      await finishModel(
        id,
        () =>
          finishBuild(render, finished).catch((error) =>
            settleFailure(id, error, failAgainst, stale),
          ),
        { isWaiting },
      );
    }
  } catch (error) {
    await settleFailure(id, error, failAgainst, stale);
  }
  return db().render.findUnique({ where: { id } });
}

// Fails the render when its error is final or it has run out of time. Anything else clears on a
// later poll, so it is only reported.
async function settleFailure(id: string, error: unknown, failAgainst: Render, stale: boolean) {
  const current = await db().render.findUnique({ where: { id }, select: { status: true } });
  if (
    (error instanceof TerminalRenderError || stale) &&
    (current?.status === 'drafting' || current?.status === 'rendering')
  ) {
    await fail(id, error, failAgainst);
  } else if (!isTransientTimeout(error) && (await claimPollFailureReport(id))) {
    reportError(error, { renderId: id, stage: 'render_poll_retryable' });
  }
}

// Downloads a finished build, checks it, prepares the files people see and marks the render ready.
async function finishBuild(render: Render, build: { url: string; costUsd: number }) {
  const { id } = render;
  const glb = await download(build.url);
  // The angle sheet says whether a thin model is a flat product or a broken slab. The paid
  // redraw, when there is one, is the sheet the build ran from.
  const sheets = storedQuality(render);
  // A sketch cannot be told from a flat product by its own sheet, so the source says which.
  const isDrawing = await sourceIsDrawing(render.sourceKey);
  const quality = checkGlb(glb, {
    sheetThinness: (sheets.finalSheet ?? sheets.draftSheet)?.thinness,
    isDrawing,
  });
  if (!quality.ok)
    throw new TerminalRenderError(`model rejected (${quality.code}): ${quality.message}`);
  const finished = await finishMaterialFidelity(glb, render);
  // The upload of the original and the making of the copy viewers load are independent, so they
  // run together. A failure making the copy leaves it null and the first view makes it.
  const storing = putFile('models/model.glb', finished.bytes, 'model/gltf-binary');
  const [glbKey, viewGlbKey] = await Promise.all([
    storing,
    storeViewModel(finished.bytes, storing),
  ]);
  const completedAt = render.completedAt ?? new Date();
  const { count } = await db().$transaction(async (tx) => {
    const result = await tx.render.updateMany({
      where: renderStage(render),
      data: {
        status: 'ready',
        completedAt,
        glbKey,
        viewGlbKey,
        quality: withQuality(render, {
          glb: { ...quality.measures, bytes: finished.bytes.byteLength },
          fidelity: finished.fidelity,
        }),
        costUsd: { increment: build.costUsd },
      },
    });
    if (result.count) await queueRenderServiceEmail(id, tx);
    return result;
  });
  // A rebuild keeps its first finishing time, so it is never taken for a first model.
  if (count && !render.completedAt)
    await queueFirstModelQuestions(id).catch(() =>
      reportError(new Error('Unable to plan the first model emails'), {
        renderId: id,
        component: 'email',
      }),
    );
  if (count)
    await captureRender(
      'render_ready',
      render,
      {
        model_id: id,
        duration_ms: Date.now() - (render.buildClaimedAt ?? render.updatedAt).getTime(),
        in_public_gallery: render.isPublic,
        formats: 'glb,usdz',
      },
      { occurredAt: completedAt },
    );
}

// Whether the photo the render started from is a line drawing. A source that cannot be read is
// treated as a photo: the check then stays as it was.
async function sourceIsDrawing(sourceKey: string): Promise<boolean> {
  try {
    return await isLineDrawing(await getFile(sourceKey));
  } catch {
    return false;
  }
}

// Reads the fallback provider's task. Null while it is still running; a task that ended without a
// model ends the render, which refunds it.
async function readFallbackBuild(
  taskId: string,
  stale: boolean,
): Promise<{ url: string; costUsd: number } | null> {
  const client = runway();
  if (!client) throw new Error('The 3D fallback provider is not configured');
  const task = await client.getTask(taskId);
  if (!isRunwayDone(task.status)) {
    if (stale) throw new TerminalRenderError('3D render timed out');
    return null;
  }
  const url = runwayGlbUrl(task);
  if (!url) {
    const code = task.failureCode ? ` (${task.failureCode})` : '';
    throw new TerminalRenderError(`3D fallback ${task.status.toLowerCase()}${code}`);
  }
  return { url, costUsd: runwayCostUsd(task) };
}

// A fetch that hit its own AbortSignal.timeout (a slow provider download) clears on the next poll.
// A render that never recovers goes stale and fails through fail(), which reports it, so the
// timeout alone is not worth a Sentry event.
function isTransientTimeout(error: unknown): boolean {
  return error instanceof Error && error.name === 'TimeoutError';
}

// A retryable poll failure (provider read outage, a download that dropped) repeats on every poll
// and every cron pass until it clears, so only the first one per render goes to Sentry. The marker
// is written with raw SQL so `updatedAt`, which is the render's timeout deadline, does not move,
// and the conditional update lets exactly one concurrent caller win the report.
async function claimPollFailureReport(id: string): Promise<boolean> {
  const claimed = await db().$executeRaw`UPDATE "Render"
    SET "quality" = COALESCE("quality", '{}'::jsonb) || '{"pollFailureReported": true}'::jsonb
    WHERE "id" = ${id} AND COALESCE("quality"->>'pollFailureReported', 'false') <> 'true'`;
  return claimed > 0;
}

// A bounded recovery pass for the authenticated worker. Oldest requests first; failures do not
// prevent another render from progressing. Provider start claims are never replayed. The default
// is wide enough that a few slow jobs, which stay in flight until they go stale, cannot hide a
// newer render whose webhook was lost.
export async function recoverRenders(
  take = RECOVERY_BATCH,
): Promise<{ checked: number; failed: number }> {
  const rows = await db().render.findMany({
    where: { status: { in: ['drafting', 'rendering'] } },
    select: { id: true },
    orderBy: { updatedAt: 'asc' },
    take: Math.min(Math.max(take, 1), 50),
  });
  let failed = 0;
  for (const row of rows) {
    try {
      await advance(row.id, { isWaiting: true });
    } catch (error) {
      failed++;
      reportError(error, { renderId: row.id, stage: 'render_recovery' });
    }
  }
  const tiles = await recoverSheetTiles(take);
  return { checked: rows.length + tiles.checked, failed: failed + tiles.failed };
}
