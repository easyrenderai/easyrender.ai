---

name: low-build-sheet
description: Why Low 3D builds look lumpy (the sheet disagrees with itself), the pose rule, the Lite hedge and the flat-slab guard
type: project
---

A Low build is TRELLIS v1 on the photo plus the nine cells of the angle sheet. When the photo shows
a pose from one side only, the sheet model redraws the subject differently in each cell and TRELLIS
blends them into lumps. `sheetPrompt` carries `POSE_RULE` to keep one pose in every cell. Since the
Lite hedge (#442) Lite draws the free sheet whenever Nano Banana 2.1 is slower than 25 s, and Lite
is weaker on hard subjects. `checkGlb` rejects a build whose thinnest side is under 5% of its
longest (TRELLIS.2 Medium once drew a dog as a flat plate).

**Why:** 2026-12 Low recipe bake-off, `docs/benchmarks/2026-12-low-recipe.md`.
**How to apply:** before changing the cells fed to the build, read the bake-off: which cells go in
barely mattered, the sheet did. Re-run `low-recipe-bakeoff.yml` after a sheet prompt or model change.
