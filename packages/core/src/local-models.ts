import { db, type ImageUpload, type Render } from '@easyrender/db';
import { checkUploadedGlb, MAX_UPLOADED_GLB_BYTES } from '@easyrender/harness';
import { consumeApiRateLimit } from './api-limits';
import { AppError, notFound } from './errors';
import { isModelWorkElsewhere, withModelSlot } from './model-work';
import { storeViewModel } from './render-view-model';
import { type Actor, enforce, extension, lockRenderActor } from './renders-shared';
import { reportError } from './report';
import {
  createDirectUpload,
  deleteUploadFile,
  getFileStream,
  putFile,
  writeLocalUpload,
} from './storage';
import { getUploadedImage, UPLOAD_TTL_SECONDS } from './uploads';

// A model the desktop app built on the user's own computer, saved to their Library. It costs no
// credits because nothing ran here. The file goes straight to temporary storage, and only a copy
// that passed the checks becomes a render.

export const MAX_LOCAL_MODELS = 100;
const SAVES_PER_DAY = 40;
const UPLOAD_LINK_SECONDS = 600;
const GLB_TYPE = 'model/gltf-binary';

function requireUserId(actor: Actor): string {
  if (!actor.userId) throw new AppError('Sign in to save this model', 401, 'unauthorized');
  return actor.userId;
}

const limitReached = () =>
  new AppError(
    `Your Library holds ${MAX_LOCAL_MODELS} models from your computer. Delete one to save another.`,
    409,
    'local_model_limit',
  );

const countSaved = (userId: string, tx: Pick<ReturnType<typeof db>, 'render'> = db()) =>
  tx.render.count({ where: { userId, source: 'studio', deletedAt: null } });

export type LocalModelUpload = {
  id: string;
  url: string | null;
  headers: Record<string, string>;
  expiresAt: string;
};

/** Reserves room for one model file and says where to send it. */
export async function startLocalModelUpload(
  actor: Actor,
  size: unknown,
): Promise<LocalModelUpload> {
  const userId = requireUserId(actor);
  if (typeof size !== 'number' || !Number.isSafeInteger(size) || size < 1)
    throw new AppError('Send the size of the model in bytes', 400, 'bad_body');
  if (size > MAX_UPLOADED_GLB_BYTES)
    throw new AppError('The 3D model is larger than 40 MB.', 413, 'too_large');
  await consumeApiRateLimit(`local-models:${userId}`, SAVES_PER_DAY, 24 * 60 * 60);
  if ((await countSaved(userId)) >= MAX_LOCAL_MODELS) throw limitReached();
  const upload = await createDirectUpload('uploads/model.glb', GLB_TYPE, size, UPLOAD_LINK_SECONDS);
  const row = await db().imageUpload.create({
    data: {
      userId,
      sourceKey: upload.key,
      contentType: GLB_TYPE,
      size,
      expiresAt: new Date(Date.now() + UPLOAD_TTL_SECONDS * 1000),
    },
  });
  return {
    id: row.id,
    url: upload.url,
    headers: upload.headers,
    expiresAt: row.expiresAt.toISOString(),
  };
}

async function findModelUpload(id: unknown, userId: string): Promise<ImageUpload> {
  const row =
    typeof id === 'string' && /^[\w-]{1,64}$/.test(id)
      ? await db().imageUpload.findUnique({ where: { id } })
      : null;
  if (!row || row.userId !== userId || row.contentType !== GLB_TYPE || row.expiresAt <= new Date())
    throw notFound();
  return row;
}

/** Takes the file itself, on a server without a storage bucket (local development). */
export async function receiveLocalModelFile(
  id: string,
  actor: Actor,
  body: ReadableStream<Uint8Array> | null,
) {
  const row = await findModelUpload(id, requireUserId(actor));
  // With a bucket the key is a storage address, and the file never comes through here.
  if (!row.sourceKey.startsWith('local:')) throw notFound();
  await writeLocalUpload(row.sourceKey, await readExactly(body, row.size));
}

/** The bytes of a stream that must hold exactly `size` of them. It never reads past that. */
async function readExactly(
  body: ReadableStream<Uint8Array> | null,
  size: number,
): Promise<Uint8Array> {
  const wrongSize = () =>
    new AppError('The model did not arrive complete. Try again.', 422, 'upload_incomplete');
  if (!body) throw wrongSize();
  const bytes = new Uint8Array(size);
  let received = 0;
  const reader = body.getReader();
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    if (received + next.value.byteLength > size) {
      await reader.cancel();
      throw wrongSize();
    }
    bytes.set(next.value, received);
    received += next.value.byteLength;
  }
  if (received !== size) throw wrongSize();
  return bytes;
}

/** Turns an uploaded model and its photo into a finished render in the user's Library. */
export async function saveLocalModel(
  actor: Actor,
  input: { modelUploadId: unknown; photoUploadId: unknown; key: unknown; name: unknown },
): Promise<{ render: Render; isNew: boolean }> {
  const userId = requireUserId(actor);
  const { key, photoUploadId } = input;
  // The desktop app's id for the build, so saving one build twice gives one render.
  if (typeof key !== 'string' || !/^[\w-]{1,100}$/.test(key))
    throw new AppError('Send the id of the build as key', 400, 'bad_body');
  if (typeof photoUploadId !== 'string')
    throw new AppError('Send photoUploadId from POST /api/uploads', 400, 'bad_body');
  const name = typeof input.name === 'string' ? input.name.trim().slice(0, 120) || null : null;
  const saved = {
    requestScope_requestKey: { requestScope: `user:${userId}`, requestKey: `studio:${key}` },
  };
  const before = await db().render.findUnique({ where: saved });
  if (before && !before.deletedAt) return { render: before, isNew: false };

  const upload = await findModelUpload(input.modelUploadId, userId);
  const photo = await getUploadedImage(photoUploadId, actor);
  const { glbKey, viewGlbKey, sourceKey, bytes } = await withModelSlot(async () => {
    const stream = await getFileStream(upload.sourceKey).catch(() => null);
    const model = await readExactly(stream, upload.size);
    enforce(await checkUploadedGlb(model));
    const storing = putFile('models/model.glb', model, GLB_TYPE);
    const [glbKey, viewGlbKey, sourceKey] = await Promise.all([
      storing,
      // Without a copy the first visitor is shown the original while the other process makes one.
      isModelWorkElsewhere() ? null : storeViewModel(model, storing),
      putFile(`sources/source.${extension(photo.contentType)}`, photo.bytes, photo.contentType),
    ]);
    return { glbKey, viewGlbKey, sourceKey, bytes: model.byteLength };
  });
  const result = await db().$transaction(async (tx) => {
    await lockRenderActor(tx, { userId });
    const existing = await tx.render.findUnique({ where: saved });
    if (existing && !existing.deletedAt) return { render: existing, isNew: false };
    // The user deleted the first copy and saves the build again: the key moves to the new one.
    if (existing)
      await tx.render.update({
        where: { id: existing.id },
        data: { requestScope: null, requestKey: null, updatedAt: existing.updatedAt },
      });
    if ((await countSaved(userId, tx)) >= MAX_LOCAL_MODELS) throw limitReached();
    const now = new Date();
    const render = await tx.render.create({
      data: {
        ...saved.requestScope_requestKey,
        userId,
        name,
        source: 'studio',
        status: 'ready',
        createdAt: now,
        completedAt: now,
        sourceKey,
        glbKey,
        viewGlbKey,
        quality: { glb: { bytes } },
      },
    });
    return { render, isNew: true };
  });
  // The render has its own copies now. What is left here is removed by the clean-up job anyway.
  await Promise.all([
    deleteUploadFile(upload.sourceKey),
    db().imageUpload.deleteMany({ where: { id: upload.id, userId } }),
  ]).catch((error: unknown) => reportError(error, { operation: 'local_model_cleanup' }));
  return result;
}
