import { db } from '@easyrender/db';
import { AppError, notFound } from './errors';

// What an owner does to a render in their lists: rename it, hide it (archive) or delete it. None of
// these touch credits. A delete keeps the row, so the credit ledger, the daily preview count and
// the admin numbers still add up; see `Render.deletedAt`.

const RENDER_NAME_MAX = 120;
const MAX_ARCHIVE = 200;

const IN_FLIGHT = ['drafting', 'rendering'] as const;

export async function renameRender(
  userId: string,
  id: string,
  rawName: unknown,
): Promise<{ id: string; name: string | null }> {
  if (rawName !== null && typeof rawName !== 'string') {
    throw new AppError('name must be text or null', 400, 'bad_name');
  }
  const name = rawName?.replace(/\s+/g, ' ').trim().slice(0, RENDER_NAME_MAX) || null;
  const { count } = await db().render.updateMany({
    where: { id, userId, deletedAt: null },
    data: { name },
  });
  if (count === 0) throw notFound();
  return { id, name };
}

// Hides renders from the side list and the library, or brings them back. A render still being
// drawn is left alone (it has nothing to dismiss yet). Returns how many changed.
export async function setArchived(
  userId: string,
  renderIds: unknown,
  isArchived: unknown,
): Promise<number> {
  if (
    !Array.isArray(renderIds) ||
    renderIds.length === 0 ||
    renderIds.length > MAX_ARCHIVE ||
    !renderIds.every((id) => typeof id === 'string') ||
    typeof isArchived !== 'boolean'
  ) {
    throw new AppError(
      `Send 1 to ${MAX_ARCHIVE} render ids and { "isArchived": true | false }`,
      400,
      'bad_archive',
    );
  }
  const { count } = await db().render.updateMany({
    where: {
      id: { in: renderIds },
      userId,
      deletedAt: null,
      status: { notIn: [...IN_FLIGHT] },
      archivedAt: isArchived ? null : { not: null },
    },
    data: { archivedAt: isArchived ? new Date() : null },
  });
  return count;
}

// Deletes a render for good as far as the owner can tell: it disappears from every list and its
// links (public, store embed, AR) stop working. Credits already spent or refunded stay as they
// are in the ledger. A render still being drawn cannot be deleted: its job would still run.
export async function deleteRender(userId: string, id: string): Promise<void> {
  const render = await db().render.findFirst({
    where: { id, userId, deletedAt: null },
    select: { status: true },
  });
  if (!render) throw notFound();
  if ((IN_FLIGHT as readonly string[]).includes(render.status)) {
    throw new AppError(
      'This render is still being drawn. Delete it when it finishes.',
      409,
      'render_busy',
    );
  }
  const { count } = await db().render.updateMany({
    where: { id, userId, deletedAt: null, status: { notIn: [...IN_FLIGHT] } },
    data: { deletedAt: new Date(), isPublic: false, isLinkShared: false },
  });
  if (count === 0) throw new AppError('This render changed, try again.', 409, 'render_busy');
}
