---

name: daily-release
description: Releases ship nightly at 03:00 Paris with no approval; patch bumps only
type: project
---

`release-daily.yml` ships `main` every night at 03:00 Paris time. Nobody approves it: it opens
and merges a patch-bump PR, then dispatches Release.

**Why:** Vincent does not want to pay for a Vercel seat for Jorge, so merges ship without anyone
needing Vercel access (2026-11-30). It waited for an approval until 2026-12-29, when Vincent dropped
release reviewers altogether: do not add one back.

**How to apply:** do not dispatch Release by hand for a routine merge; it ships that night. The
schedule is off until the repository variable `DAILY_RELEASE` is `on`. Steps and the setup commands
are in `RELEASING.md`, "Daily release". GitHub often starts the schedule hours late, so never make the
workflow check the hour: until 2026-12-28 it did, skipped almost every night without asking. The bump PR must be opened with the `easyrender-release` GitHub App token, never
`GITHUB_TOKEN`: GitHub holds CI on that PR until a person approves the run (2026-12-29). Patch bumps only ([release versioning](release-versioning.md)).
