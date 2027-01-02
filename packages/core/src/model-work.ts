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

// Preparing a model keeps the processor busy for many seconds at a stretch, and nothing else in the
// same process is answered meanwhile. On our own server the site therefore hands it to a second copy
// of this app, whose address is MODEL_WORKER_URL. That copy reads everything from the database and
// the provider itself, so it is only told which render.
const workerUrl = () => process.env.MODEL_WORKER_URL?.trim() || null;
const WORKER_TIMEOUT_MS = 4 * 60_000;

/** Whether another process prepares the models, so that this one must not. */
export const isModelWorkElsewhere = () => workerUrl() !== null;

async function askWorker(job: 'render' | 'view', renderId: string): Promise<void> {
  const url = new URL('/api/webhooks/replicate', workerUrl() as string);
  url.searchParams.set(job, renderId);
  const response = await fetch(url, {
    method: 'POST',
    signal: AbortSignal.timeout(WORKER_TIMEOUT_MS),
  });
  await response.body?.cancel();
  if (!response.ok) throw new Error(`The model worker answered ${response.status}`);
}

/** Asks the other process for the viewing copy of a model. Nobody waits for it. */
export function requestViewModel(renderId: string): void {
  const key = `view:${renderId}`;
  if (underway.has(key)) return;
  underway.add(key);
  askWorker('view', renderId)
    .catch((error) => reportError(error, { renderId, stage: 'view_model' }))
    .finally(() => underway.delete(key));
}

/**
 * Has the model of one render prepared, once at a time per render: in a slot here, or by the other
 * process. A caller that only wants the current state, such as a page that polls, passes
 * `isWaiting: false`: the work then goes on without it, unless there is neither a limit nor another
 * process. A failure goes to `onError`, whoever is waiting.
 */
export async function finishModel(
  renderId: string,
  work: () => Promise<void>,
  { isWaiting, onError }: { isWaiting: boolean; onError: (error: unknown) => Promise<void> },
): Promise<void> {
  const isElsewhere = isModelWorkElsewhere();
  if (slots() === null && !isElsewhere) return work().catch(onError);
  if (underway.has(renderId)) return;
  underway.add(renderId);
  const task = (isElsewhere ? askWorker('render', renderId) : withModelSlot(work))
    .catch(onError)
    .finally(() => underway.delete(renderId));
  if (isWaiting) await task;
  else task.catch((error) => reportError(error, { renderId, stage: 'model_work' }));
}
