---

name: rds-password-rotation
description: RDS rotates its managed master password every seven days by default, so the copy in Vercel's DATABASE_URL stops working; symptom, fix and lasting options
type: project
---

`infra/aws/database.yml` sets `ManageMasterUserPassword: true`. By default RDS then rotates the
master password every seven days. Vercel's `DATABASE_URL` and `DATABASE_URL_UNPOOLED` hold a fixed
copy, which stops working at the next rotation. Static pages keep answering 200 while every
database read (sign-in, `/r/{id}`, `/embed/{id}`, `/api/renders/{id}`) answers 500.

**Why:** the daily smoke and the outage alarm only read pages that need no database, so both stayed
green through a database outage on 2027-01-01. The RDS logs confirm the cause: the password was
reset on 2026-12-31 at 00:16 UTC and the first refused login followed at 00:30. `GET /api/health` (200 or 503, one `SELECT 1`) and the smoke's `database` check
now cover that gap.
**How to apply:** if static pages answer and `/api/health` does not, compare the secret's last
rotation date with the start of the outage. Copy the current password (URL-encoded) into both Vercel
variables, then redeploy production from Vercel or cut a release: a rollback restores a deployment with the old password. To stop it
for good, the app connects as `easyrender_app`, a role with its own password that the rotation does not
touch (`packages/db/scripts/app-role.mjs`). In use on production since 2027-01-01. Steps: `infra/aws/README.md`, "The application role".
