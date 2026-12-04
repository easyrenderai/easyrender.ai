# Low recipe bake-off, December 2026

Why does a Low build (angle sheet, then TRELLIS v1) come out lumpy and miss parts? A free-pilot
render of a squatting dog gave a smeared dog with a ghost harness and a tail that did not match the
photo, and some logo and playground sheets had views that disagreed. One dog photo (rebuilt from a
screenshot of the customer render, so lower resolution than the original) and the six showcase
photos went through the production Low path and several variations of it.

**Result:** the sheet is the weak link, not the build settings. On a pose the photo shows from one
side only, the sheet model redraws the subject differently in each cell (the squatting dog is
sitting in the front view) and TRELLIS blends the disagreeing views. A pose rule in the sheet prompt
makes the views agree. TRELLIS.2 Medium, Tripo and Rodin are not better on this photo.

## How it was run

- Script `packages/harness/scripts/low-recipe-bakeoff.ts`, workflow
  `.github/workflows/low-recipe-bakeoff.yml` (manual, `confirm=spend`). It draws one sheet per photo
  with Nano Banana 2.1 (`nb21`) and with Lite (`lite`, the model that wins the free sheet when 2.1
  is slower than 25 s, #442), then builds the same sheet several ways. The `-pose` sheets add the
  pose rule that is now in `sheetPrompt`.
- Tripo and Rodin: `.github/workflows/vendor3d-bakeoff.yml` with `photo_dir=extra-photos`.
- Runs: 46820351556 (dog and armchair, five builds each), 46821894788 (five more showcase photos),
  46822903205 (dog and armchair with the pose rule), 46823650687 (five showcase photos with the pose
  rule), 46822906731 (Tripo and Rodin on the dog). Images are in the project files under
  `benchmarks/low-recipe-2026-12-02/`.
- Judged by eye on software-rendered GLBs; `checkGlb` and `checkSheet` only catch broken files.

## What it found

- **Which cells go in does not matter much.** On the dog, all nine cells, eight (no top-down), the
  four sides and the photo alone gave similar dogs from the same sheet. The difference came from the
  sheet.
- **Lite sheets are weaker on hard subjects.** On the dog, Lite gave spindly floating legs and a
  green tail tip (the ghost in the customer render), and drew faint grid lines between cells. On
  products the two models are close; Lite filled the gap under the coffee table's top with a panel.
  Nano Banana 2.1 took 18 to 31 s of predict time in these runs, so the 25 s hedge lets Lite win
  often. Not changed: the hedge is Vincent's speed decision (#442).
- **The pose rule helps the dog and does not hurt products.** Sheets with the rule keep the squat in
  more cells (Lite most clearly) and the builds are smoother. The six showcase products build as
  before. The `sheet_repeated_views` check still trips on the vases, with or without the rule.
- **TRELLIS.2 Medium can return a flat slab.** On the dog it drew a plate with the photo pasted on
  it (thinnest side 0.036 of the longest). 39 real models (dog, chairs, tables, vases, statues,
  vendor builds) all measure 0.27 or thicker, so `checkGlb` refuses a thin build and the build is
  refunded. The first version refused anything under 0.05, which also refused real flat products
  (mirrors, rugs, framed prints); it now judges a thin build against how thin the sheet drew the
  product.
- **Tripo H3.1 standard ($0.30) and Rodin Gen-2 ($0.40) on the dog:** Tripo's back and head are
  distorted, Rodin's legs are thin and the head is wrong. Neither beats TRELLIS v1 from a sheet.
- **Logo sheets that look mirrored are mostly correct:** the back of a solid letter really is
  mirrored and a flat plate really is a sliver from the side. That is the subject, not a bug.

## Not done

- The original customer photo was not available (admin needs a Google sign-in), so the dog is a
  recreation. The customer GLB was worse than any of these builds; sheet seeds differ run to run.
- No consistency check between cells beyond the existing guardrails.
