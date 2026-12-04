---

name: sheet tile redraw
description: How one tile of the 3x3 preview sheet is redrawn from pinned comments, what it costs and what it may never do
type: project
---

The owner pins comments (a point or a box, as shares of the tile) on single tiles of a preview's angle
sheet and redraws only those. Code: `packages/harness/src/tile.ts` (prompt, marks, cut, paste),
`packages/core/src/renders-tiles.ts` (spend, start, poll, paste, refund), `POST /api/renders/{id}/sheet/tiles`,
MCP `redraw_render_sheet_tiles`, UI `apps/web/components/sheet-tile-editor.tsx`.

**Why:** a whole-sheet redraw changes views the owner liked. Nano Banana has no mask or inpaint, so the
pin is sent as a pink-marked copy of the tile plus words ("upper right, 60% from the left"), and the
result replaces only its own cell.

**How to apply:**
- A tile costs `TILE_REDRAW_CREDITS` (one 1K picture, `pricing.ts`), per tile, refunded in full if it fails.
  It does not count toward the 3D price. Never hard-code the number.
- The render stays `preview_ready`; tile state lives in the `SheetTile` table. While a tile is `drawing`,
  the 3D build and the whole-sheet redraw answer 409 `tile_busy`.
- A finished tile is pasted under a per-render advisory lock, so two tiles landing together never overwrite
  each other. Only `empty`, `cropped` and `background` rejects a tile; colour is left alone on purpose.
- Marks are drawn as shapes, never text: a server without fonts renders text as empty boxes.
- Browser walk: `bun run --cwd apps/web e2e` (`e2e/sheet-tiles.spec.ts`, the mock Replicate answers tile calls).
