import { db, type Render } from '@easyrender/db';
import { optimizeGlbForViewing } from '@easyrender/harness/glb-view';
import {
  isModelWorkElsewhere,
  isModelWorkFull,
  requestViewModel,
  withModelSlot,
} from './model-work';
import { findRender } from './renders-shared';
import { reportError } from './report';
import { getFile, putFile } from './storage';

// The lighter copy of a finished model that viewers and AR load (see harness glb-view.ts). The
// stored GLB stays what is downloaded and what material edits start from.

/**
 * Stores the viewing copy of a model and returns its key: the original's key when the file could
 * not be made lighter, and null when storing failed (the copy is then made on first view). The
 * original's key may still be on its way (its upload runs alongside this work).
 */
export async function storeViewModel(
  original: Uint8Array,
  glbKey: string | Promise<string>,
): Promise<string | null> {
  try {
    const light = await optimizeGlbForViewing(original);
    if (!light) return await glbKey;
    return await putFile('models/model-view.glb', light, 'model/gltf-binary');
  } catch (error) {
    reportError(error, { stage: 'view_model' });
    return null;
  }
}

// Renders made before the viewing copy existed are converted the first time one is viewed. Two
// viewers arriving together share one conversion.
const converting = new Map<string, Promise<string>>();

/** The key of the file a viewer should load for this render. Falls back to the original. */
export async function viewModelKey(
  render: Pick<Render, 'id' | 'glbKey' | 'viewGlbKey' | 'updatedAt'>,
): Promise<string> {
  const original = render.glbKey;
  if (!original) throw new Error('The render has no model');
  if (render.viewGlbKey) return render.viewGlbKey;
  const pending = converting.get(render.id);
  if (pending) return pending;
  if (isModelWorkElsewhere()) {
    requestViewModel(render.id);
    return original;
  }
  // The original shows the same model, so a viewer never stands in line behind other builds.
  if (isModelWorkFull()) return original;
  const task = withModelSlot(async () => {
    const viewGlbKey = await storeViewModel(await getFile(original), original);
    if (!viewGlbKey) return original;
    // Only while the model is still the one that was converted, and without moving updatedAt:
    // it is the model's cache version in every viewer URL.
    await db().render.updateMany({
      where: { id: render.id, glbKey: original },
      data: { viewGlbKey, updatedAt: render.updatedAt },
    });
    return viewGlbKey;
  })
    .catch((error) => {
      reportError(error, { renderId: render.id, stage: 'view_model' });
      return original;
    })
    .finally(() => converting.delete(render.id));
  converting.set(render.id, task);
  return task;
}

/** Makes the viewing copy of a finished model that has none yet. */
export async function prepareViewModel(id: string): Promise<void> {
  const render = await findRender(id);
  if (render?.glbKey && !render.viewGlbKey) await viewModelKey(render);
}
