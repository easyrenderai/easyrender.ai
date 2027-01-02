# apps/web as a container (issue #41). Build from the repo root:
#   docker build -f apps/web/Dockerfile -t easyrender-web .
# No secret is needed to build, and none may be passed as a build argument: build arguments stay
# readable. Everything private is read from the environment when the container runs.
FROM oven/bun:1.4.2 AS bun

FROM node:24-bookworm-slim AS build
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
RUN ln -s /usr/local/bin/bun /usr/local/bin/bunx
WORKDIR /app
ENV HUSKY=0 NEXT_TELEMETRY_DISABLED=1

# packages/ comes whole: installing generates the Prisma client from packages/db/prisma.
COPY package.json bun.lock ./
COPY packages ./packages
COPY apps/web/package.json ./apps/web/package.json
RUN bun install --frozen-lockfile

# The downloadable store plugins are zipped from plugins/ at build time (lib/plugin-zip.ts).
COPY plugins ./plugins
COPY apps/web ./apps/web

# These ship to the browser, so they are public and fixed at build time.
ARG SENTRY_ORG=
ARG SENTRY_PROJECT=
ARG SENTRY_RELEASE=
ARG NEXT_PUBLIC_SENTRY_DSN=
ARG NEXT_PUBLIC_POSTHOG_KEY=
ARG NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID=
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY=
ENV NEXT_PUBLIC_SENTRY_DSN=$NEXT_PUBLIC_SENTRY_DSN \
    NEXT_PUBLIC_POSTHOG_KEY=$NEXT_PUBLIC_POSTHOG_KEY \
    NEXT_PUBLIC_POSTHOG_HOST=$NEXT_PUBLIC_POSTHOG_HOST \
    NEXT_PUBLIC_GA_MEASUREMENT_ID=$NEXT_PUBLIC_GA_MEASUREMENT_ID \
    NEXT_PUBLIC_TURNSTILE_SITE_KEY=$NEXT_PUBLIC_TURNSTILE_SITE_KEY \
    NEXT_STANDALONE=1
# The one secret a build can use, for the source maps. A mounted secret leaves no trace in the image.
RUN --mount=type=secret,id=sentry_auth_token,env=SENTRY_AUTH_TOKEN cd apps/web && node --run build

FROM node:24-bookworm-slim
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
# A user of its own, with an id no account on the server has: `node` is 1000, which on the server is
# the administrator. /data is where a copy without S3 keeps its files.
RUN useradd --uid 10041 --no-create-home --shell /usr/sbin/nologin easyrender \
  && install -d -o easyrender -g easyrender /data
# The default memory allocator keeps what image and 3D work frees, so the process grew with every
# build until it hit its limit. jemalloc gives the memory back. MALLOC_CONF says after how long.
RUN apt-get update && apt-get install -y --no-install-recommends libjemalloc2 \
  && rm -rf /var/lib/apt/lists/* \
  && ln -s /usr/lib/*-linux-gnu/libjemalloc.so.2 /usr/local/lib/libjemalloc.so.2
ENV LD_PRELOAD=/usr/local/lib/libjemalloc.so.2 \
    MALLOC_CONF=background_thread:true,dirty_decay_ms:1000,muzzy_decay_ms:0
# Owned by that user: Next.js rewrites the cached pages under .next while it runs.
COPY --from=build --chown=easyrender:easyrender /app/apps/web/.next/standalone ./
COPY --from=build --chown=easyrender:easyrender /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=easyrender:easyrender /app/apps/web/public ./apps/web/public
# A release runs on the server with the scripts it was tested with (infra/server/release.sh).
COPY infra/server/run.sh infra/server/site.sh infra/server/cron.mjs ./server/
USER easyrender
WORKDIR /app/apps/web
# Ties the published image to this repository.
LABEL org.opencontainers.image.source=https://github.com/easyrenderai/easyrender.ai
EXPOSE 3000
# node is process 1, so a stop signal reaches Next.js and it finishes open requests and after() work.
CMD ["node", "server.js"]
