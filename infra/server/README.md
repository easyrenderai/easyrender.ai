# The web app on our own server

`apps/web` runs as one container on a server it shares with other projects (issue #41). The image is
built and tested by `.github/workflows/web-container.yml`, and a release hands it to the server through
a link that works for a few minutes. Nothing is ever built on the server, and it holds no GitHub token.

Status: test copy only. Production still runs on Vercel and ships through `release.yml`.

## Rules for a shared server

- `run.sh` only touches containers, volumes and networks whose name starts with `easyrender-`.
- The site is two containers of one image: the pages (896 MB at most) and a model worker (1152 MB at
  most) that prepares finished 3D models. In one process, a High build stopped every page for up to
  seven seconds. Each also has no swap, one processor at low priority, 256 processes, 30 MB of logs
  and 500 MB of resized pictures. If the whole server runs out of memory, these two stop first.
- It has its own Docker network and its own user id (10041). It gets no Linux capabilities.
- `MODEL_WORK_SLOTS=1` on the worker: one finished 3D model is prepared at a time and the rest wait in line,
  because one High model can take 1 GB.

## Test copy

`test-copy/up.sh <image> schema.sql` starts the app, an empty PostgreSQL and stand-ins for Replicate
and OpenRouter on a network of their own. No production secret, mail, payment or cron. It listens on
the server's loopback address, so it is reached through an SSH tunnel and never through the internet:

```bash
# On your computer: the schema for the first run, without a database
bunx prisma migrate diff --from-empty --to-schema packages/db/prisma/schema.prisma --script > schema.sql
ssh -L 3010:127.0.0.1:3010 <server>   # then open http://localhost:3010
```

`test-copy/up.sh down` takes all of it away, test data included.

## Versions

`run.sh start <image>` starts the new version beside the old one and swaps them when `/api/health`
answers. If it never does, the old one keeps running. `run.sh back` returns to the previous version
without a download.

After a reboot of the server Docker starts the current version of both containers again, and never
the previous one. CI restarts Docker on every change and checks it (`web-container.yml`).

## How a visitor reaches it

```
visitor -> CloudFront (infra/aws/site.yml) -> the server's proxy (Caddyfile) -> easyrender-web
```

- CloudFront keeps files, resized pictures, embedded models and a healthy `/api/health`. It never keeps
  a page: language, currency and the price experiment are decided per visitor in `apps/web/proxy.ts`.
- The proxy answers only requests with CloudFront's secret, so nobody can make up an address or a
  country. It takes cookies off what CloudFront keeps.

## Releases

With the repository variable `SERVER_RELEASE` set to `on`, every Release also starts the same commit here
(`release.sh`), and still promotes the Vercel deployment, which brings the database up to date and
stays ready as the way back. Rollback starts one of the last three versions again, in about a minute.
GitHub can make the server do this one thing and nothing else (`infra/aws/server.yml`).

| Where                         | Name                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Repository variables (public) | `SERVER_RELEASE`, `TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| Environment `production`      | variables `SERVER_INSTANCE_ID`, `SERVER_RELEASE_ROLE_ARN`                                                                                                    |
| Repository secret, optional   | `SENTRY_AUTH_TOKEN`: with it an error names a line of our code                                                                                               |
| On the server, `site.env`     | the settings from Vercel, and the lines under "Prepare"                                                                                                      |

The image carries the public settings, so changing one needs a release. After a change to `site.env`, run
`./release.sh <running version>`.

## Only the API here, pages on Vercel

The other way to use this server (`apps/web/lib/api-forward.ts`). Vercel keeps every page, the address and the
DNS, and hands `/api/*` to the server. CloudFront, Turnstile and the steps under "The switch" are not needed.

```
visitor -> Vercel (pages, bot check) -> /api/* -> the server's proxy (Caddyfile) -> easyrender-web
```

- Vercel writes the visitor's address, country and bot verdict over whatever was sent, and adds the secret
  the proxy asks for.
- Sign-up, sign-in and the free preview run Vercel's bot check in their own route first.
- Eight paths stay on Vercel (`STAYS_ON_VERCEL`): three clear pages Vercel keeps, four need no server, and
  the daily analytics job has the key that sends purchases to Google. The server only records them.
- Vercel keeps the clock of every scheduled job and its calls are handed over like any other, so a job
  cannot be scheduled twice. `./site.sh crons` stays off. Vercel stops waiting after 120 seconds; the
  server finishes the job.
- On and off: the item `api-on-server` in Vercel's Global Config, `true` or `false`. No deployment. Both
  sides run the same release on the same database, so a request can land on either.

It needs `API_ORIGIN`, `API_ORIGIN_SECRET` and `GLOBAL_CONFIG` in Vercel, a DNS name for the server, the
block of `Caddyfile`, and `DEPLOY_ENV=production` in `site.env`.

Two alarms say which side failed, in the name of the alarm in the mail. `easyrender-outage-alarm-down` asks
the public site: the pages on Vercel and the database. `easyrender-backend-alarm-down` asks the server itself
(`infra/aws/backend-alarm.yml`), with nothing kept in between. Neither sees a wrong `API_ORIGIN_SECRET`, so
call one API address through the public site after changing it.

The server gets no reporting key, so it always charges the normal price. Setting `API_ORIGIN` therefore
turns the price experiment off on Vercel too: every page shows the normal price, also when the flag is
active in PostHog. To run the experiment again, remove `API_ORIGIN` from Vercel and release.

## The switch

Both sites use the same database, files and secrets, so a visitor stays signed in and can land on
either while addresses change. No step below takes the site down.

**Prepare** (no visitor notices):

1. Deploy `infra/aws/server.yml` in the server's region and `infra/aws/site.yml` in us-east-1. Make the
   access key of `easyrender-app` and the origin secret on the server, never on paper.
2. Settings: `node settings.mjs key` on the server prints a public key. Save a presigned upload link to the
   private exports bucket as the secret `SETTINGS_UPLOAD_URL` of the environment `production`, and run
   **Settings handover** with the key, first as a rehearsal with made-up values. A Vercel build locks the
   settings of the list `MOVED` and uploads them; nothing of them is in a log. `settings.mjs open` on the
   server turns the upload into `site.env`. Delete the upload, the secret and `settings.key`; the workflow
   deletes the build. Then add `DEPLOY_ENV=production`, `TURNSTILE_SECRET_KEY` and the two `AWS_` keys of
   `easyrender-app`.
3. Add `Caddyfile`, filled in, to the proxy: `caddy validate`, then `caddy reload`, which keeps the other
   sites running. Create the DNS name first: until it exists the proxy cannot get a certificate, and failed
   tries count for every site on the server. The secret is a file of its own, not in the proxy's file. The
   way back is the copy made before, and another reload.
4. Set the variables above and release. The crons stay off.
5. Ask the new front before it has visitors:
   `PRODUCTION_URL=https://easyrender.ai node scripts/prod-smoke.mjs` with easyrender.ai pointed at CloudFront in
   the hosts file of one computer. Sign in, make a preview, open the Library.

**Switch** (about five minutes):

6. Publish the privacy page that names the new host.
7. Turn the crons off on Vercel (project settings), wait for a running one, then `./site.sh crons on`.
   All jobs claim their rows, so even an overlap sends nothing twice.
8. `node infra/server/address.mjs server <distribution domain> > change.json`, then
   `aws route53 change-resource-record-sets`. Names are remembered for 300 seconds.

**Way back:** `address.mjs vercel`, the same command, then the crons the other way round: off here first.
Nothing has to be built or copied, because every release reaches both.
