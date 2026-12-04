---

name: low-build-sheet
description: Why Low 3D builds look lumpy (the sheet disagrees with itself), the pose rule, the Lite hedge and the flat-slab guard
type: project
---

A Low build is TRELLIS v1 on the photo plus the nine cells of the angle sheet. When the photo shows
a pose from one side only, the sheet model redraws the subject differently in each cell and TRELLIS
blends them into lumps. `sheetPrompt` carries `POSE_RULE` to keep one pose in every cell. Since the
Lite hedge (#442) Lite draws the free sheet whenever Nano Banana 2.1 is slower than 25 s, and Lite
is weaker on hard subjects. `checkGlb` refuses a build that came back as a flat plate (TRELLIS.2
Medium once drew a dog as one). Mirrors, rugs, framed prints and trays are really that thin, so a
thin model is judged against the thinness `checkSheet` read from the angle sheet (`thinness`
in the stored sheet measures), not against one fixed ratio. The limits are in `LIMITS`
(`packages/harness/src/guardrails.ts`).

**Why:** 2026-12 Low recipe bake-off, `docs/benchmarks/2026-12-low-recipe.md`.
**How to apply:** do not tighten the flat limits again without a flat product in the test: the
first guard (a fixed 5%) refused every mirror and rug and refunded them (fixed in #482-ish follow-up
of #450). A sheet that draws a flat product as one repeated view can still trip `sheet_repeated_views`.
Before changing the cells fed to the build, read the bake-off: which cells go in
barely mattered, the sheet did. Re-run `low-recipe-bakeoff.yml` after a sheet prompt or model change.
