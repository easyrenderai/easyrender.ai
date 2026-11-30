# Sculpture bake-off, November 2026

Should easyrender support sculptures, and which build tier suits them? Three public-domain or CC0
sculpture photos (`packages/harness/scripts/fixtures/sculptures/`, sources and licences in its
README) went through production TRELLIS v1 (Low), TRELLIS.2 Medium and TRELLIS.2 High. One Hunyuan
3.1 probe ran on David.

**Result:** TRELLIS.2 Medium is the best cost-to-detail point for sculptures. TRELLIS v1 fed the
photo alone comes out dark and faceted on all three (see the real Low section: with the angle sheet
it is far better). High adds finer surface detail (ear and brow on the Thinker, hair
strands on Venus) for roughly 2x to 3x the Medium cost. Hunyuan 3.1 could not be judged: Replicate
returned `ResourceInsufficient` on both tries, as on every earlier attempt.

## How it was run

- Script `packages/harness/scripts/model3d-bakeoff.ts` with `--photo-dir`, workflow
  `.github/workflows/sheet-bakeoff.yml` (`kind=models3d`, `photo_dir`). Medium and High use the same
  settings as `HIGHER_BUILD_SETTINGS`.
- Workflow run [46451629311](https://github.com/easyrenderai/easyrender.ai/actions/runs/46451629311)
  (three candidates, three photos). Hunyuan: runs
  [46451636976](https://github.com/easyrenderai/easyrender.ai/actions/runs/46451636976) and the one
  retry [46455244640](https://github.com/easyrenderai/easyrender.ai/actions/runs/46455244640), both
  failed. Artifact `sheet-bakeoff` holds the GLBs (GitHub keeps it 90 days).
- Like for like: each model got the photo alone. Production also feeds TRELLIS the angle sheet.
- Raw rows: `data/2026-11-30-sculptures.json`. Grids (photo, then front, three-quarter and head
  close-up per tier): `images/2026-11-30-sculptures/`.

## Results

| photo   | candidate        | seconds | cost   | GLB size |
| ------- | ---------------- | ------- | ------ | -------- |
| David   | Low (TRELLIS v1) | 29      | $0.040 | 3.7 MB   |
| David   | Medium           | 255     | $0.357 | 6.8 MB   |
| David   | High             | 321     | $0.450 | 18.7 MB  |
| David   | Hunyuan 3.1      | failed  | n/a    | n/a      |
| Thinker | Low              | 38      | $0.053 | 5.0 MB   |
| Thinker | Medium           | 223     | $0.312 | 7.3 MB   |
| Thinker | High             | 302     | $0.422 | 18.1 MB  |
| Venus   | Low              | 27      | $0.038 | 3.9 MB   |
| Venus   | Medium           | 112     | $0.156 | 7.2 MB   |
| Venus   | High             | 418     | $0.585 | 18.6 MB  |

Spend on the nine builds: $2.41. The two failed Hunyuan runs list at $0.50 each; failed predictions
are normally not billed, so the total is $2.41, at most $3.41.

## By eye

- **David:** High has the best face and hair; Medium is close. Low is faceted and dark, with
  sandal-like feet and legs partly fused with the stump.
- **Thinker:** Low is near black, unusable as a texture. Medium and High are both good; High has
  finer ear, brow and rock detail.
- **Venus:** High has the crispest hair, drapery and face (one small dark speck at the hairline).
  Medium is very close. Low is faceted and dark, but its silhouette is acceptable.
- No holes, see-through surfaces or fused limbs on Medium or High. `checkGlb` only catches broken
  files, so these are visual judgements.

## Real Low (production path: sheet, then TRELLIS v1)

The first table fed TRELLIS v1 the photo alone, which is not what the Low tier does. Production
Low draws a 1K angle sheet with Nano Banana 2.1, then builds from the photo plus the 9 cells. Run
[46512056196](https://github.com/easyrenderai/easyrender.ai/actions/runs/46512056196), branch
`chore/sculpture-low-real`, same three photos (`kind=sheets`, candidate `nb21-1k`, builds on).

| photo   | sheet guardrails | sheet cost | build cost | total  |
| ------- | ---------------- | ---------- | ---------- | ------ |
| David   | pass             | $0.034     | $0.070     | $0.104 |
| Thinker | pass             | $0.034     | $0.070     | $0.104 |
| Venus   | pass             | $0.034     | $0.072     | $0.106 |

Spend: about $0.31 in all. Images: `images/2026-11-30-sculptures/low-real-*` (sheet strips and a
two-angle viewer grid).

By eye (software-rendered viewer, so a rough read):

- **Real Low is a clear step up from photo-only Low.** Smooth, correctly coloured, no faceting at
  normal viewing size. Venus is the best of the three (face, hair, drapery read well).
- **Weak spots:** David's plinth and stump are dark and muddy, and his face is soft. The Thinker
  comes out dark teal-green (plausible for a patinated bronze, but dim). Fine detail (face, hands)
  is softer than Medium or High.
- Not compared side by side with Medium and High on the same viewer; use the earlier grids.

## Decision (Vincent, 2026-11-30)

Sculptures offer all three build tiers: Low (sheet, then TRELLIS v1) is the cheap draft, Medium
(TRELLIS.2) is the preselected default for sculptures, High is for hero pieces. Credit values come
from `packages/harness/src/pricing.ts`. Not implemented yet: the sculpture default needs a way to
tell a sculpture from a product.
