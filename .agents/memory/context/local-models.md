---

name: local-models
description: Models built in the desktop studio and saved to the Library (source "studio"), how the file travels, what counts them and what does not
type: project
---

A render with `source: 'studio'` was built on the user's computer and saved with "Save to Library".
It starts at `ready`, costs no credits, and has no angle sheet, preview step or cloud cost.

- Code: `packages/core/src/local-models.ts`, `packages/harness/src/uploaded-glb.ts`,
  `apps/web/app/api/local-models`, and in the app `src/studio/account.ts` and `library.ts`.
- The GLB goes straight to S3 on a signed link (`createDirectUpload`), because a hosted function takes
  about 4.5 MB and these files reach 26 MB. Without a bucket it goes through `/file` on the app.
- The way in from the website is the `mac` page and the button under the paid build
  (`components/mac`, `lib/mac-app.ts`). Both follow `ROUTES.mac.published`. The button carries the
  render id, and the app reads the photo on a ten-minute signed link (`photo-links.ts`).
- People use their own Claude or ChatGPT plan through Claude Code or Codex, signed in by themselves,
  the way other local coding apps do. Vincent settled this on 2027-01-01: do not ask the vendors, and
  do not hold a feature for it. The app never handles their login.
- The admin funnel, activation and the `render_ready` event leave these renders out.

**Why:** the file comes from outside, so it is the only model on the site we did not make. A GLB can
point at other servers, unpack to gigabytes or loop, and every visitor's phone opens it.
**How to apply:** never store or serve an uploaded model that `checkUploadedGlb` has not passed. A new
query that counts finished renders has to say whether it means these too. A page that shows a render's
angles has to cope with a ready render that has none.
