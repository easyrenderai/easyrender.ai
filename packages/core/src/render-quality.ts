import type { Render } from '@easyrender/db';
import type { GlbMeasures, PhotoMeasures, SheetMeasures } from '@easyrender/harness';

import type { StoredFidelity } from './render-fidelity';

// What the guardrails measured on one render, stored on `Render.quality`. It is a quality signal
// to read afterwards (which renders had near-duplicate views, which fell back to the draft); it
// also records the bounded automatic sheet recovery. Every field is optional because a render
// only fills in the stages it has reached.
export type RenderQuality = {
  photo?: PhotoMeasures & { warnings: string[] };
  // The free draft sheet, and the 2K redraw a paid build makes.
  draftSheet?: SheetMeasures & { warnings: string[] };
  // One recovery of an invalid initial sheet at EasyRender's cost. Not a paid user redraw.
  sheetRecoveryAttempts?: number;
  // Set with the ledger refund after a paid correction fails. Cleared when another is requested.
  refundedCorrectionCredits?: number;
  failedStep?: 'preview' | 'model';
  finalSheet?: SheetMeasures & { warnings: string[] };
  // True when the paid build went on with the draft because the redraw failed or was rejected;
  // `finalSheetProblem` says why (a guardrail code, or the model's own failure).
  isDraftUsed?: boolean;
  finalSheetProblem?: string;
  glb?: GlbMeasures;
  fidelity?: StoredFidelity;
  // The free sheet is drawn by one model; when it is slow a second one is drawn alongside and the
  // first good sheet wins. `sheetHedge` is set once that has been decided (started, or not wanted
  // because the sheet already came from the faster model), `sheetHedgeId` is the second prediction.
  sheetHedge?: boolean;
  sheetHedgeId?: string;
  // A hedged draw that finished but failed the sheet checks. It is never used, and the other draw
  // is left running instead of being cancelled; cleared when a new sheet starts.
  sheetRejected?: { id: string; reason: string };
  // Set once a retryable poll failure has gone to Sentry, so the same outage is not reported on
  // every poll. Written by `claimPollFailureReport` in renders.ts.
  pollFailureReported?: boolean;
  // The 3D build moved to the fallback provider after Replicate could not build it. It is claimed
  // first (no `taskId`), then holds the task id once the provider accepted the job. Set once: a
  // fallback that fails too ends the render and refunds it.
  buildFallback?: { claimedAt: string; taskId?: string };
};

export function storedQuality(render: Pick<Render, 'quality'>): RenderQuality {
  const value = render.quality;
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as RenderQuality)
    : {};
}

// The current stored measurements with one stage added, ready to write back.
export function withQuality(render: Pick<Render, 'quality'>, patch: RenderQuality): RenderQuality {
  return { ...storedQuality(render), ...patch };
}
