# infra/aws

CloudFormation for everything easyrender.ai keeps in AWS. Nothing here is applied by a Vercel
deploy or by a merge: a change to a template reaches AWS only when someone deploys the stack.

| Template              | Stack                        | Region    | What it holds                                                                               |
| --------------------- | ---------------------------- | --------- | ------------------------------------------------------------------------------------------- |
| `storage.yml`         | `easyrenderai-storage`       | eu-west-1 | Assets bucket, exports bucket, the CloudFront distribution, the Vercel OIDC role            |
| `database.yml`        | `easyrender-database`        | eu-west-1 | PostgreSQL 17 RDS instance (`db.t4g.micro`), TLS enforced, password in Secrets Manager      |
| `cdn-certificate.yml` | `easyrender-cdn-certificate` | us-east-1 | The certificate for `cdn.easyrender.ai` (CloudFront reads certificates from us-east-1 only) |
| `exports.yml`         | `easyrender-exports`         | eu-west-1 | The Blender converter as an on-demand Lambda function, its image registry, its roles        |
| `outage-alarm.yml`    | `easyrender-outage-alarm`    | us-east-1 | Route 53 health check on the production site, CloudWatch alarm, SNS email topic             |
| `backend-alarm.yml`   | `easyrender-backend-alarm`   | us-east-1 | The same for our own server, which the public site does not show; mails to the same topic   |
| `site.yml`            | `easyrender-site`            | us-east-1 | CloudFront in front of our own server. Not created yet: `infra/server/README.md`            |
| `server.yml`          | `easyrender-server`          | us-west-1 | What a release and the app may do around that server. Not created yet                       |

## What is public and what is private

- `renders/*` in the assets bucket is public through CloudFront: anyone with the URL can read it.
- `exports/*` is private. It is a second bucket behind the same distribution, and CloudFront
  answers 403 unless the URL carries a signature made with the exports key. Objects are deleted
  one day after they are written. Never put a private file anywhere else on the distribution.

## Deploy

Review the change set before executing it. `Distribution`, `AssetsBucket` and `VercelRole` must
show `Modify`, never `Replace` or `Remove`.

```bash
# 1. Certificate (once). Waits until DNS validation finishes, a few minutes.
aws cloudformation deploy --region us-east-1 --stack-name easyrender-cdn-certificate \
  --template-file infra/aws/cdn-certificate.yml \
  --parameter-overrides HostedZoneId=<easyrender.ai zone id>

# 2. Exports signing key (once, and again to rotate). The private key goes straight into Secrets
#    Manager and is never printed, committed or pasted.
key="$(mktemp -d)"
openssl genrsa -out "$key/private.pem" 2048
openssl rsa -in "$key/private.pem" -pubout -out "$key/public.pem"
aws secretsmanager create-secret --region eu-west-1 \
  --name easyrender/exports/signing-private-key --secret-string "file://$key/private.pem"
jq -n --rawfile pem "$key/public.pem" --arg cert "<CertificateArn output of step 1>" \
  --arg zone "<easyrender.ai zone id>" '{Parameters: {ExportsPublicKey: $pem,
  CdnDomain: "cdn.easyrender.ai", CertificateArn: $cert, HostedZoneId: $zone}}' > "$key/params.json"

# 3. Storage. Parameters that are not listed keep the value the stack already has.
aws cloudformation deploy --region eu-west-1 --stack-name easyrenderai-storage \
  --template-file infra/aws/storage.yml --capabilities CAPABILITY_IAM \
  --parameter-overrides "file://$key/params.json" --no-execute-changeset
# read the change set it prints, then execute it, then:
rm -rf "$key"
```

To rotate the key: `put-secret-value` with a new private key, then deploy with the new
`ExportsPublicKey` and `ExportsKeyVersion` raised by one.

## Model exports (the converter)

`exports.yml` runs `services/model-export` as a Lambda function from a container image. Nothing
runs between exports and there is no public endpoint: the web app starts one run through its
Vercel role. The stack goes up in two steps, because the registry has to exist before an image
can be pushed and the function cannot exist before an image does.

```bash
# 1. Registry and roles (once). No function yet.
aws cloudformation deploy --region eu-west-1 --stack-name easyrender-exports \
  --template-file infra/aws/exports.yml --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides ExportsBucket=<ExportsBucket output of easyrenderai-storage> \
  VercelRoleName=<role name at the end of the AwsRoleArn output>

# 2. Let CI ship. Set the repository variable to the stack's DeployRoleArn output, then run the
#    "Model export" workflow on main. It pushes the image tagged with the commit SHA.
gh variable set MODEL_EXPORT_DEPLOY_ROLE_ARN --body <DeployRoleArn output>
gh workflow run model-export.yml --ref main

# 3. The function. ImageTag is the commit SHA that run pushed.
aws cloudformation deploy --region eu-west-1 --stack-name easyrender-exports \
  --template-file infra/aws/exports.yml --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides ImageTag=<commit sha>
```

From then on every Release (`RELEASING.md`) that includes a change under `services/model-export`
builds, tests and pushes a new image and points the function at it. A merge to `main` ships
nothing; pull requests still build and test the image. The stack's `ImageTag` keeps the tag it was created
with; pass the current one when you deploy a template change.

The converter's own role can only read and write `exports/*` in the exports bucket. The Vercel
role gains two rights here: write the model to convert under `exports/*`, and start the function.

## Outage alarm

`outage-alarm.yml` emails when production is down. A Route 53 health check requests
`https://easyrender.ai/api/health` every 30 seconds from three AWS regions. That path runs one
`SELECT 1` and answers 200, or 503 when the database does not answer. Vercel's edge may repeat a
healthy answer for 60 seconds, never a 503, so an outage can show up to a minute later. Static
pages such as `/` keep answering 200 while the database is down, so they cannot be used here. The
checkers add up to about one request every five seconds (around 17,000 a day), so the endpoint must
stay a trivial query on the shared pool. The alarm goes red after two minutes of failures and mails
again on recovery. Counted from the start of an outage, with the edge cache and the failed checks
before it, expect the mail after about three to five minutes. Route 53 publishes health check metrics in us-east-1 only, so the stack, the alarm
and the SNS topic live there. It runs beside the daily `prod-smoke.yml`, which keeps the deeper checks: this one only says
that the site and its database answer, within a few minutes.

The address is a parameter and is never committed. AWS mails it a confirmation link; **until the
link is clicked the alarm mails nobody**.

```bash
aws cloudformation deploy --region us-east-1 --stack-name easyrender-outage-alarm \
  --template-file infra/aws/outage-alarm.yml \
  --parameter-overrides AlarmEmail=<address> --no-execute-changeset
# read the change set (four resources: topic, subscription, health check, alarm), then:
# (a stack left in ROLLBACK_COMPLETE by a failed first attempt has to be deleted before a retry)
aws cloudformation deploy --region us-east-1 --stack-name easyrender-outage-alarm \
  --template-file infra/aws/outage-alarm.yml --parameter-overrides AlarmEmail=<address>
```

**Changing the stack.** Production watches `/api/health` since 2027-01-02. A merge or a release does not change the alarm: someone
has to deploy the stack. Do it only after a release that contains `/api/health` is in production
(`curl -i https://easyrender.ai/api/health` answers 200), or the alarm fires on a 404. Name the path,
because a stack keeps its stored parameter value and ignores a new default in the template. Rolling back to a release older
than the endpoint also fires the alarm.

```bash
aws cloudformation deploy --region us-east-1 --stack-name easyrender-outage-alarm \
  --template-file infra/aws/outage-alarm.yml \
  --parameter-overrides ResourcePath=/api/health --no-execute-changeset
# read the change set (health check and alarm show Modify; stop if either would be replaced), then
# run it again without --no-execute-changeset
```

Prove it after a change to the template. A second stack watches a path that answers 404, so its
check fails on purpose. It needs no subscription, because the alarm state can be read directly:

```bash
aws cloudformation deploy --region us-east-1 --stack-name easyrender-outage-alarm-test \
  --template-file infra/aws/outage-alarm.yml --parameter-overrides ResourcePath=/alarm-test-404
# within about four minutes the alarm reads ALARM
aws cloudwatch describe-alarms --region us-east-1 --alarm-names easyrender-outage-alarm-test-down \
  --query 'MetricAlarms[0].[StateValue,StateReason]'
aws cloudformation delete-stack --region us-east-1 --stack-name easyrender-outage-alarm-test
```

To see the mail itself, set the real alarm for a moment (it returns to OK on its own when the next
evaluation passes): `aws cloudwatch set-alarm-state --region us-east-1 --alarm-name
easyrender-outage-alarm-down --state-value ALARM --state-reason "test"`. A new alarm reads
`INSUFFICIENT_DATA` for its first minutes, then `OK`, which sends the recovery mail once: that is the
sign it works. The test stack must read `ALARM` with the reason "Threshold Crossed: 2 datapoints
[0.0, 0.0]"; "no datapoints" means it has not measured anything yet.

## Database (AWS RDS PostgreSQL)

`database.yml` provisions an always-on PostgreSQL 17 RDS instance (`db.t4g.micro`, `gp3` 20–100 GiB
with autoscaling, encrypted at rest, 7-day automated backups, `rds.force_ssl=1`). RDS generates and
manages the master password in AWS Secrets Manager (`ManageMasterUserPassword: true`), so no
database password is ever passed through CloudFormation parameters or committed to git.

```bash
# 1. Deploy the stack into the default VPC in eu-west-1.
VPC_ID="$(aws ec2 describe-vpcs --region eu-west-1 --filters Name=isDefault,Values=true --query 'Vpcs[0].VpcId' --output text)"
SUBNET_IDS="$(aws ec2 describe-subnets --region eu-west-1 --filters Name=vpc-id,Values="${VPC_ID}" --query 'Subnets[*].SubnetId' --output text | tr '\t' ',')"

aws cloudformation deploy --region eu-west-1 --stack-name easyrender-database \
  --template-file infra/aws/database.yml \
  --parameter-overrides VpcId="${VPC_ID}" SubnetIds="${SUBNET_IDS}"

# 2. Build DATABASE_URL from the stack outputs + Secrets Manager (never echo it in logs).
ENDPOINT="$(aws cloudformation describe-stacks --region eu-west-1 --stack-name easyrender-database \
  --query "Stacks[0].Outputs[?OutputKey=='EndpointAddress'].OutputValue" --output text)"
SECRET_ARN="$(aws cloudformation describe-stacks --region eu-west-1 --stack-name easyrender-database \
  --query "Stacks[0].Outputs[?OutputKey=='MasterUserSecretArn'].OutputValue" --output text)"
# Retrieve password from AWS Secrets Manager (secret JSON has {"username","password"}).
# Format: postgresql://easyrender:<url-encoded-password>@<ENDPOINT>:5432/easyrender?sslmode=require
```

### When the password rotates

With `ManageMasterUserPassword: true`, RDS rotates the master password **every seven days by
default**. When `DATABASE_URL` in Vercel logs in as the master role, it holds a copy of that password
and stops working at the next rotation. Production logs in as `easyrender_app` instead, so the steps
here only matter if it was put back on the master role.

- **Symptom:** static pages answer 200, every database read answers 500 (sign-in, `/r/{id}`,
  `/embed/{id}`) and `/api/health` answers 503. To confirm the cause, compare the secret's last
  rotation date in Secrets Manager with the start of the outage, and look for a password
  authentication error in the logs.
- **Immediate fix:** read the current password from the secret (step 2 above), URL-encode it, set both
  `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in Vercel, then redeploy the current production deployment from
  the Vercel dashboard, or cut a release (`RELEASING.md`). A variable change does not reach a
  deployment that is already built, and a rollback restores the old password.
  This lasts until the next rotation.
- **Lasting fix:** the application role below, in use on production since 2027-01-01. The rotation
  does not touch it.

### The application role

`packages/db/scripts/app-role.mjs` creates `easyrender_app`, a role with its own password that RDS
never rotates, and makes it the owner of the tables so that the build can still sync the schema. The
master role stays a member of it and keeps full access, so the live release keeps working while it
runs. It is one transaction: if it fails, nothing changed. This writes to production: the owner
approves it first.

1. Read the master URL into the environment and choose a password, without printing either:

   ```bash
   read -rs MASTER_DATABASE_URL && export MASTER_DATABASE_URL
   export APP_DB_PASSWORD="$(openssl rand -hex 24)"
   bun packages/db/scripts/app-role.mjs
   ```

2. Set both `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in Vercel (production) to the same URL with the
   user `easyrender_app` and that password, then `unset MASTER_DATABASE_URL APP_DB_PASSWORD`.
3. Redeploy or cut a release. `/api/health` must answer 200 on the staged build before it is promoted.

The password is kept only in those two Vercel variables, which cannot be read back. If it is lost, set
a new one. To go back, put the master URL with its current password in both variables and redeploy;
that works until the next rotation.

A table that the master role creates later is closed to the app ("permission denied for table"), for
example when a build still had the master URL. Run the script again without `APP_DB_PASSWORD`: it hands
the table over and leaves the password alone.

Running it again with a new `APP_DB_PASSWORD` changes the password; repeat steps 2 and 3 straight
away, because the live release keeps the old one. Use the master role, with its current password from
Secrets Manager, only for administration such as the Neon backfill.

`packages/db` automatically verifies `*.rds.amazonaws.com` connections against the bundled AWS RDS
`eu-west-1` root CA (`packages/db/certs/rds-eu-west-1-bundle.pem`) at both runtime (`PrismaPg`) and
build time (`prisma.config.mjs`).

### Migrating data from Neon to RDS

This works only when the RDS database is **empty**. If people already use it, go to
[Backfilling the old Neon data into RDS](#backfilling-the-old-neon-data-into-rds).

```bash
# Dump from the old Neon direct URL and restore into the new RDS instance:
pg_dump --no-owner --no-acl --format=custom "$OLD_NEON_DIRECT_URL" -f easyrender-neon.dump
pg_restore --no-owner --no-acl --dbname="$NEW_RDS_DATABASE_URL" easyrender-neon.dump
rm -f easyrender-neon.dump
```

Then set both `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in Vercel to the new RDS URL and cut a
release (`RELEASING.md`). Keep the Neon project untouched until 24 hours after cutover.

### Backfilling the old Neon data into RDS

Use this when RDS went live empty and already has accounts, purchases and renders of its own.
`packages/db/scripts/backfill-legacy.mjs` copies the old rows and merges the people who signed up
again. It opens Neon read-only, writes to RDS in one transaction (all or nothing), checks every
balance before the commit, and does nothing when it runs a second time.

1. Take a manual RDS snapshot. It is the way back once the data is committed.
2. RDS must have the current schema (any release after the move). Use the **direct** Neon URL, not
   the pooled one, and run it from a machine the RDS security group accepts.
3. Put both URLs in the environment without leaving them in the shell history, then simulate:

   ```bash
   read -rs LEGACY_DATABASE_URL && export LEGACY_DATABASE_URL   # old: Neon
   read -rs TARGET_DATABASE_URL && export TARGET_DATABASE_URL   # current: RDS
   bun packages/db/scripts/backfill-legacy.mjs
   ```

4. Read the report. It has counts, ids and credit amounts only. Each conflict says how to go on: fix
   it first, or accept the printed outcome with `--accept=<key>`.
5. Apply it with the same `--accept` flags, at a quiet time:

   ```bash
   bun packages/db/scripts/backfill-legacy.mjs --write
   unset LEGACY_DATABASE_URL TARGET_DATABASE_URL
   ```

   If a customer changes a merged account in those seconds, it stops with error `40001` and writes
   nothing: run it again.
6. In Stripe, resend the webhook events that failed from the start of the outage until now. Payments
   and renewals of old accounts could not find their account. Each one adds its credits only once.
   Events of a **merged** account still name its old id and keep failing: settle those by hand.

What it decides:

| Subject               | Rule                                                                                                                                                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Same person           | Same email, ignoring case, or the same Shopify shop. The **new** account id stays and the old rows move to it. An unverified email on either side is a conflict: signing up does not prove that the address is yours                                                     |
| Credits               | `user.credits` is the balance and `CreditLedger` its history. Both are added up, so the balance is old plus new and matches the ledger. A difference that was already there is reported and carried over                                                                 |
| Free credits          | Gifts, invites, trials and referral bonuses on both sides are all **kept** and listed by account. Take back a repeated one afterwards if you decide so                                                                                                                   |
| Account fields        | New: name, email, sign-in methods. Old, when it has them: referral code, first-touch attribution, creation date. Image and Shopify shop: whichever exists                                                                                                                |
| Stripe                | Customer and subscription move together; a live subscription wins. Two customers, or an old live subscription on a merged account, are conflicts. For the second one, set `metadata.userId` of the subscription to the new id in Stripe, or renewals will add no credits |
| Emails and events     | Anything waiting to be sent is copied as cancelled or dead, so no cron sends it. Old lesson subscriptions are copied paused (`isPaused`); setting it to false resumes them                                                                                               |
| Renders still running | Copied as they are. The recovery cron finishes or refunds them, without an email                                                                                                                                                                                         |
| First model campaign  | Copied paused, so the free offer does not start again by itself                                                                                                                                                                                                          |
| Not copied            | Sessions, verification links, rate limit windows and used OAuth codes: all short-lived. Everybody signs in again                                                                                                                                                         |

The result is stored in the table `legacy_backfill.run`, with the old and new ids of the merged
accounts and any value that had to give way. It is outside the schema Prisma manages. Keep it: it
also tells the script that the work is done.

## Outputs the app uses

| Output                                            | Vercel variable                                                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `S3Bucket`, `AwsRoleArn`                          | `S3_BUCKET`, `AWS_ROLE_ARN`                                                                                      |
| `AssetsCdnUrl`                                    | `ASSETS_CDN_URL`. Leave the `*.cloudfront.net` value in place: stored asset URLs and upload clean-up match on it |
| `ExportsBucket`, `ExportsUrl`, `ExportsKeyPairId` | `EXPORTS_BUCKET`, `EXPORTS_CDN_URL`, `EXPORTS_KEY_PAIR_ID`. None is a secret                                     |
| `FunctionName` (`easyrender-exports`)             | `MODEL_EXPORT_FUNCTION`. Not a secret. With these four set, the export buttons appear                            |
