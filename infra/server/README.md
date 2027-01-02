# The web app on our own server

`apps/web` runs as one container on a server it shares with other projects (issue #41). The image is
built and tested by `.github/workflows/web-container.yml` and published to
`ghcr.io/easyrenderai/web:<commit>`. Nothing is ever built on the server.

Status: test copy only. Production still runs on Vercel and ships through `release.yml`.

## Rules for a shared server

- `run.sh` only touches containers, volumes and networks whose name starts with `easyrender-`.
- The site is two containers of one image: the pages (768 MB at most) and a model worker (1152 MB at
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
