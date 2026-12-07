---

name: render-models
description: Why the preview sheet and the 3D build use the models they do, and where the bake-off results live
type: project
---

# Render models

Decisions, not values. The models and prices are in `packages/harness/src/models.ts` and
`pricing.ts`; read those for what runs now.

- The free preview's sheet comes from Nano Banana 2.1 at 1K, with Nano Banana 2 Lite as the fallback
  on a provider error. Product views draw a 2K sheet with the same model.
- The paid build runs TRELLIS on the preview sheet. There is no 2K redraw.
- The private harness repo cannot change the sheet model or resolution (`parseHarness` ignores
  `sheet`). A `sheet` key in `harness.json` does nothing.
- The watermark (the brand mark once in each of the nine views) is added when the preview is
  served. The stored sheet (`sheetKey`) is the clean
  master that the build reads.
- Bake-off results, scripts and how to re-run: `docs/benchmarks/README.md`.

**Why:** the 2K redraw bought no visible quality and roughly doubled what a paid render cost us.
Nano Banana Pro cost far more per sheet and failed the checks more often. TRELLIS.2 looked better
than TRELLIS but returned very large files and cost several times more at its default settings;
whether its settings fix that is being tested.
**How to apply:** change a model only after a bake-off (`sheet-bakeoff.yml`, which costs real
credits). Keep `costUsd` in `models.ts` in step with `pricing.ts`; credits follow from the pricing
rule.

**TRELLIS v1 colour and detail (2026-11-18):** extra settings (`mesh_simplify`, sampler steps) did not
add visible detail, so v1 stays as is and detail goes to the TRELLIS.2 tier. Its textures run dark
and the per-texel correction often skips, so `matchColorToPhoto` runs as a fallback.
**Why:** colour drift is a model habit that a cheap texture scale fixes; detail is a model limit.
**How to apply:** do not spend on v1 setting sweeps again; judge new detail work on TRELLIS.2.

**TRELLIS.2 as a High tier (2026-11-19):** it beats v1 on colour and shape on five of six showcase photos
and finishes reliably when two runs go at once. It breaks on a plain box seen from the front (the
bedside table) at every setting, and nothing we run detects that. Decision: release without a High
tier first; build it later as an opt-in choice with a free rebuild in Standard that refunds the
difference, not as an automatic fallback.
**Why:** a tier that sometimes charges for a see-through model is worse than none, and an automatic
check does not exist yet.
**How to apply:** do not put TRELLIS.2 on the default path. Before building the tier, look for a check
that catches the bedside-table case (or a way to feed TRELLIS.2 the sheet views).

**Quality tiers shipped (2026-11-20, #306):** the build takes `quality` low (default, TRELLIS v1 on the
photo and sheet views), medium or high (TRELLIS.2 on the photo alone). Prices come from
`BUILD_QUALITY_CREDITS` in `packages/harness/src/pricing.ts`: measured average build cost plus the one
margin. A Medium or High model can be rebuilt in Standard for free; the credit difference is refunded
once (ledger key `rebuild-refund:<id>`, same transaction as the state change). The prompt bar and build
panel say Low, Medium, High and never a model name. Tier model settings stay in code, not in the harness repo.
**Why:** TRELLIS.2 is better on most photos but sometimes returns a see-through model, so the buyer
must be able to back out without paying the difference.
**How to apply:** do not make Medium or High the default or an automatic fallback. Re-measure the tier
costs before changing a price; the quality check for the see-through case is still open.

**Slow free sheet is hedged with Lite (2026-12-01):** Nano Banana 2.1 drew a sheet in 31 to 54 s in
the bake-off, Lite in about 6 s. If the 2.1 draw is still running after `SHEET_HEDGE_MS` (25 s), the
next poll, webhook or recovery pass starts Lite on the same photo; the first sheet that comes back
and passes the checks is used and the other draw is cancelled. A finished 2.1 sheet wins a tie. The
claim is one conditional SQL update (`quality.sheetHedge`), the second prediction is
`quality.sheetHedgeId`, and starting it never fails the render.
**Why:** Vincent chose this over switching the free preview to Lite: it keeps the cleaner 2.1 sheet
for the paid build but caps the wait.
**Fixed 2026-12-04:** the losing draw is cancelled only after the winner passes `checkSheet`; a
winner that fails the checks is stored as `quality.sheetRejected` and the other draw is waited for
or taken. Only the free preview is hedged (`isHedgeableSheet`: no sheet yet, no credits on the
render): a paid sheet or paid redraw is the buyer's pick of the better model, so Lite never
replaces it. A rejected draw is not re-checked for the repeated-view recovery when the other draw
then fails.
**How to apply:** do not widen it to the paid build or to redraws. Cost is one extra Lite sheet only on slow
draws; whether Replicate bills the cancelled draw is unverified. Tune `SHEET_HEDGE_MS` only from
real durations (the admin duration chart), not from the bake-off.

## 3D build fallback (2026-12-07)

When Replicate cannot build the model (the start is rejected, or the prediction ends without a GLB),
`buildOnFallback` in `renders-build.ts` sends the photo to Runway once (`packages/harness/src/runway.ts`,
task id in `quality.buildFallback`). **Why:** Vincent chose "fallback only"; Runway adds no model and
no saving, it is insurance. **How to apply:** it is off until `RUNWAYML_API_SECRET` is set in Vercel.
The buyer pays nothing more; if the fallback fails too the render fails and refunds as before. A photo
refused on content grounds is never sent on. Never name Runway on a public page.
