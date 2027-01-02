# Deploys and environments

- Release based. Merging to `main` deploys nothing (`git.deploymentEnabled` is false in
  `apps/web/vercel.json`, so no branch or PR previews either). `.github/workflows/release.yml` verifies, applies `infra/aws` when it
  changed, stages a production build with `--skip-domain`, smokes it, promotes it, then tags the
  release. `rollback.yml` promotes an earlier release's deployment. Steps, secrets and variables:
  `RELEASING.md`. No PR previews: check UI work locally.
  Project root is `apps/web`; the build command is `bun run vercel-build`, which syncs the
  schema (production builds only, so at stage time) and runs `next build`.
- CI (`.github/workflows/ci.yml`) runs Biome, the UI guard, typecheck and tests on every PR. It
  does not deploy.
- Env vars live in Vercel; `.env.example` lists them all and `turbo.json` `build.env` must list
  every one the build reads.
- Storage: S3 bucket behind CloudFront (`infra/aws/storage.yml`), assumed through the Vercel OIDC
  role (`AWS_ROLE_ARN`). Local dev writes to `.data/`. Objects are written under `renders/`.
  Production stack: `easyrenderai-storage` in eu-west-1, created by running
  `aws cloudformation deploy --stack-name easyrenderai-storage --region eu-west-1
  --template-file infra/aws/storage.yml --capabilities CAPABILITY_IAM` (CloudShell in the console;
  the CLI IAM user cannot read CloudFormation). The Vercel vars `S3_BUCKET`, `AWS_REGION`,
  `AWS_ROLE_ARN` and `ASSETS_CDN_URL` come from the stack outputs. `ASSETS_CDN_URL` is the
  `*.cloudfront.net` address until a custom host is added: redeploy the stack with the `CdnDomain`
  and `CertificateArn` parameters (ACM certificate from us-east-1, DNS validated in Route 53), point
  a CNAME at the `DistributionDomain` output, then switch `ASSETS_CDN_URL`.
- Private files: `renders/*` is public to anyone with the URL. Converted models (OBJ, FBX, BLEND)
  go to the separate exports bucket in the same stack, served only as signed, short-lived links
  under `/exports/*` and deleted after one day. Steps, key handling and rotation:
  `infra/aws/README.md`. Never put a private file on any other path of the distribution.
- Env var changes only reach a deployment built after the change: cut a release (`RELEASING.md`).
- `REPLICATE_API_TOKEN` (Vercel production, and the GitHub Actions secret on `easyrenderai/evals`) belongs to the shipshitdev Replicate org. A dead or empty-balance token returns 401/402 and renders and previews fail for users. Rotated 2026-11-16 after an outage: replace the Vercel value, then cut a release so a new deployment picks it up. Never store the value anywhere in the repo.
- Functions run in Dublin (`regions` in `apps/web/vercel.json`), next to the database and the files.
  Vercel's default is Washington, where every database question crossed the Atlantic. The file wins
  over the project setting. `proxy.ts` runs near the visitor whatever this says.
- Database: PostgreSQL 17 on AWS RDS in eu-west-1 since 2026-12-24 (release v0.5.11, issue #540);
  before that it was Neon. Stack, connection URL and backups: `infra/aws/README.md`. Vercel's
  `DATABASE_URL` and `DATABASE_URL_UNPOOLED` both hold the RDS URL.
- RDS went live empty. The rows from before the move stay in the old Neon database until
  `packages/db/scripts/backfill-legacy.mjs` copies them (same README). Never use a plain
  `pg_restore` for that: it clashes with accounts created since.
- RDS is always on, so a cron no longer has to let the database sleep. The `crons` in
  `apps/web/vercel.json` still run at :00/:30, a schedule chosen for Neon's compute quota.
