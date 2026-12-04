---

name: render-actions
description: Rename, archive and delete a render from the side list; what each does to reads, credits and quotas
type: project
---

The renders list in the app shell (`components/app-shell/renders-panel.tsx`) has a "..." menu and a
right-click menu per row (shadcn `DropdownMenu` / `ContextMenu`, `AlertDialog` for delete), shared
through `render-menu.tsx`. Core: `packages/core/src/render-actions.ts`. Routes (browser session
only, not in the public OpenAPI): `PATCH`/`DELETE /api/library/render/[id]`, `GET`/`POST
/api/library/archive`.

- Archive is `Render.archivedAt`: hides from the side list and `listLibrary` (so the library page
  and the mobile list), nothing else. The render stays readable by its owner. "Archive all" per
  group and an "Archived" view in the panel bring it back. A render still being drawn is skipped.
- Delete is a soft delete, `Render.deletedAt`. `canAccess`, `isListed` and `isShared` return false
  for it, so every owner and public read 404s; list queries filter `deletedAt: null`. It also
  clears `isPublic` and `isLinkShared`. A render still being drawn cannot be deleted (409
  `render_busy`).
- Storage files are not purged on delete yet.

**Why:** a hard delete would hand back the daily free-preview allowance (`assertPreviewAllowance`
counts renders by owner), orphan nothing in the credit ledger (its `renderId` is a plain string) but
would break admin numbers. Soft delete keeps credits, ledger, quotas and analytics as they were.
**How to apply:** a new read of renders for a person's own use must filter `deletedAt: null` (or go
through `canAccess`). Quota and admin counts deliberately do not.
