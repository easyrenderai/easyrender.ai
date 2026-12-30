# Local build benchmark

Compares the Local 3D Studio with the plain agent: same photo, same model, same permissions. It runs on
your own signed-in `claude` and `codex` CLIs and uses their plan limits, no paid API. One photo takes
about 5 minutes for the plain agent and 10 to 20 for the studio.

```bash
cd apps/desktop
bun bench/bench.ts build --photos=<folder of .jpg> --out=<empty folder>
bun bench/bench.ts score --out=<same folder> [--truth=<folder of .glb with the photo's name>]
bun bench/bench.ts judge --out=<same folder>
```

- `build` keeps every result, failed builds included, as `<out>/<photo>/<plain|studio>/`.
- `score` opens each GLB in an empty scene and renders eight sides in the same light. With a true shape
  it also reports how well the outlines match over those eight sides.
- `judge` shows the photo and two unnamed sheets to a model from another maker, in both orders. A win
  counts only when both orders agree.

`--jobs` sets how many run at once (2) and `--arms` which two to compare. Every step skips what is done.
