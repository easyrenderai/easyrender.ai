import { reportError } from './report';

// Checking and preparing a finished 3D model takes up to 1 GB of memory and most of a minute of
// processor time. On Vercel every request has its own memory, so nothing has to wait. On one server
// that runs everything, a few at once use up the memory and the pages stop answering, so
// MODEL_WORK_SLOTS says how many may run together. The rest wait in line, first come first served.
//
// The line lives in this process. A restart empties it, and nothing is lost: the render is still
// `rendering` in the database, so the next poll or the recovery cron puts it back in line.

const line: (() => void)[] = [];
const underway = new Set<string>();
let running = 0;

/** How many models may be worked on at once, or null when there is no limit. */
function slots(): number | null {
  const value = Number(process.env.MODEL_WORK_SLOTS);
  return Number.isInteger(value) && value > 0 ? value : null;
}

/** Whether work that could also be skipped should be: it would have to wait. */
export function isModelWorkFull(): boolean {
  const limit = slots();
  return limit !== null && running >= limit;
}

/** Runs the work when there is a slot for it. Never call it from inside other model work. */
export async function withModelSlot<T>(work: () => Promise<T>): Promise<T> {
  if (slots() === null) return work();
  // A slot that frees up is handed to the first in line, so a newcomer cannot take it.
  if (isModelWorkFull()) await new Promise<void>((resolve) => line.push(resolve));
  else running += 1;
  try {
    return await work();
  } finally {
    const next = line.shift();
    if (next) next();
    else running -= 1;
  }
}

/** Whether this render's model is being prepared here, or is waiting for its turn. */
export const isModelUnderway = (renderId: string) => underway.has(renderId);

/**
 * Runs the work of one render in a slot, once at a time per render. A caller that only wants the
 * current state, such as a page that polls, passes `isWaiting: false`: with a limit in force the
 * work then goes on without it. The work handles its own errors.
 */
export async function finishModel(
  renderId: string,
  work: () => Promise<void>,
  { isWaiting }: { isWaiting: boolean },
): Promise<void> {
  if (slots() === null) return work();
  if (underway.has(renderId)) return;
  underway.add(renderId);
  const task = withModelSlot(work).finally(() => underway.delete(renderId));
  if (isWaiting) await task;
  else task.catch((error) => reportError(error, { renderId, stage: 'model_work' }));
}
