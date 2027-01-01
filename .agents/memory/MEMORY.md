# Project Memory Map

Read the entries relevant to your task before editing. Add detail as new files in this folder and
a line here. Keep this map short.

## Invariants

- Never commit secrets. Never paste one in chat, a PR or a memory file.
- Credits and Stripe code paths follow [credits and pricing](context/credits-and-pricing.md).
- Production-breaking mistakes: [CRITICAL-NEVER-DO](system/CRITICAL-NEVER-DO.md).
- Every release is a patch bump until Vincent says otherwise: [release versioning](context/release-versioning.md).
- Nightly release at 03:00 Paris, with no approval step: [daily release](context/daily-release.md).
- Merge every draft PR (undraft, green, merge), never offer to close one: [draft pull requests](context/draft-pull-requests.md).

## Task entry points

- **Where things live:** [project structure](context/project-structure.md).
- **Marketing pages and the edge cache (what a layout may never read):** [cached marketing pages](context/cached-marketing-pages.md).
- **Money, credits, pricing, Stripe:** [credits and pricing](context/credits-and-pricing.md).
- **Deploys, env vars, database:** [deploys and environments](context/deploys-and-environments.md). Shipping to prod: `RELEASING.md` (release based, merge does not deploy). Version numbers: [release versioning](context/release-versioning.md).
- **React effects (useEffect ratchet, baseline, how to remove one):** [react effects](context/react-effects.md).
- **UI work:** `DESIGN.md` at the repo root.
- **Material realism (what stone, wood, metal can do):** [marble and stone](context/materials-marble-stone.md),
  [wood](context/materials-wood.md), [metal tube](context/materials-metal-tube.md),
  [PBR values](context/materials-pbr-reference.md). Code: `packages/harness/src/materials.ts`.
- **Material edits (owner swaps shine and tint, part pipeline next):** [material edits](context/material-edits.md).
- **Render page speed (viewing copy of the GLB, resized sheet, what stays original):** [render viewing copy](context/render-viewing-copy.md).
- **Rename, archive, delete a render (soft flags, what reads filter them):** [render actions](context/render-actions.md).
- **Redrawing one tile of the preview sheet (pinned comments, cost, tile_busy):** [sheet tile redraw](context/sheet-tile-redraw.md).
- **Models saved from the desktop studio (source `studio`, file checks, what counts them):** [local models](context/local-models.md).
- **Real size (Render.sizeCm, AR at true size, store sync):** [real size](context/real-size.md).
- **Render models and cost (sheet model, TRELLIS build, bake-off results):** [render models](context/render-models.md); results in `docs/benchmarks/`.
- **Lumpy Low builds (sheet views disagree, pose rule, Lite hedge, flat-slab guard):** [low build sheet](context/low-build-sheet.md); results in `docs/benchmarks/2026-12-low-recipe.md`.
- **Staged room scenes, lived-in look:** [staging rules](context/staging-lived-in-rooms.md).
- **Upscaling (the paid Upscale action, which model and why):** [upscalers](context/upscalers.md).
- **Referral program (share link, cookie, payout rules):** [referrals](context/referrals.md).
- **Issues, board, priority, status columns:** [project board](context/project-board.md).
- **Sentry (tokens in links, trace lifecycle, shared options):** [sentry privacy](context/sentry-privacy.md).
- **Bots, BotID, robots, Vercel firewall (agents are welcome, Expo caveat):** [bot protection](context/bot-protection.md).
- **Mail (Google Workspace inbound, Resend sending, Route 53):** [email and domains](context/email-and-domains.md).
- **Production outage alarm (AWS, not Sentry uptime):** [outage alarm](context/outage-alarm.md).
- **Database password rotation (static pages 200, every database read 500):** [RDS password rotation](context/rds-password-rotation.md).
- **Shopify credit packs and the Billing API decision:** [shopify billing](context/shopify-billing.md).
- **Admin in six languages (language switch, CI check, translation test):** [admin languages](context/admin-languages.md).
- **UI copy (no hint or helper text, icons first):** [ui copy minimal](context/ui-copy-minimal.md).
- **Register: "tu" in every language, French and Portuguese included:** [copy register](context/copy-register.md).
- **Agent chat (model choice, spec):** [agent chat model](context/agent-chat-model.md).
- **Tests (Paid flow e2e traps, scratch Postgres):** [e2e paid flow](context/e2e-paid-flow.md), [scratch Postgres](context/scratch-postgres.md).
