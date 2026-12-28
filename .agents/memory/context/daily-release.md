---

name: daily-release
description: Releases ship nightly at 03:00 Paris after Vincent approves; patch bumps only
type: project
---

`release-daily.yml` ships `main` every night at 03:00 Paris time. It waits for an approval on the
`release-approval` environment, opens and merges a patch-bump PR, then dispatches Release.

**Why:** Vincent does not want to pay for a Vercel seat for Jorge, so merges ship without anyone
needing Vercel access, but he still taps approve before anything goes live (2026-11-30).

**How to apply:** do not dispatch Release by hand for a routine merge; it ships that night. The
schedule is off until the repository variable `DAILY_RELEASE` is `on`. Steps and the setup commands
are in `RELEASING.md`, "Daily release". GitHub often starts the schedule hours late, so never make the
workflow check the hour: until 2026-12-28 it did, skipped almost every night and asked nobody. Patch bumps only ([release versioning](release-versioning.md)).
