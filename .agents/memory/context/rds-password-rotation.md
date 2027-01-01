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
green through a database outage on 2027-01-01. Rotation was the suspected cause, not confirmed when
this was written. `GET /api/health` (200 or 503, one `SELECT 1`) and the smoke's `database` check
now cover that gap.
**How to apply:** if static pages answer and `/api/health` does not, compare the secret's last
rotation date with the start of the outage. Copy the current password (URL-encoded) into both Vercel
variables, then redeploy production from Vercel or cut a release: a rollback restores a deployment with the old password. To stop it
for good, the owner picks a fixed password RDS does not manage, or a separate application role with
its own password. Steps: `infra/aws/README.md`, "When the password rotates".
