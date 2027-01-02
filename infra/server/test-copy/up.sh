#!/usr/bin/env bash
# The test copy of the site on the shared server: its own empty database, stand-ins for Replicate and
# OpenRouter, no mail, no Stripe and no cron. Nothing here can reach production data, and the site
# listens on the server's loopback address only, so visitors and search engines cannot open it.
#
#   ./up.sh <image> [schema.sql]     # schema.sql builds the database the first time
#   ./up.sh down                     # takes everything away, test data included
set -euo pipefail
cd "$(dirname "$0")"

NETWORK=easyrender-test
APP=easyrender-test-web
WORKER=easyrender-test-models
DB=easyrender-test-db
PROVIDERS=easyrender-test-providers
PORT=3010
ENV_FILE="${PWD}/test.env"
LIMITS=(--cap-drop ALL --security-opt no-new-privileges --pids-limit 128 --oom-score-adj 600
  --log-driver json-file --log-opt max-size=5m --log-opt max-file=2 --restart unless-stopped)

if [ "${1:-}" = down ]; then
  NAME="${APP}" ../run.sh remove
  NAME="${WORKER}" ../run.sh remove
  docker rm -f "${DB}" "${PROVIDERS}" >/dev/null 2>&1 || true
  docker volume rm "${DB}" "${APP}-data" >/dev/null 2>&1 || true
  docker network rm "${NETWORK}" >/dev/null 2>&1 || true
  rm -f "${ENV_FILE}"
  exit 0
fi

IMAGE="${1:?up.sh needs an image}"
SCHEMA="${2:-}"

docker network inspect "${NETWORK}" >/dev/null 2>&1 || docker network create "${NETWORK}" >/dev/null

if ! docker container inspect "${DB}" >/dev/null 2>&1; then
  : "${SCHEMA:?the first run needs schema.sql}"
  docker run -d --name "${DB}" --network "${NETWORK}" --memory 256m --memory-swap 256m --cpus 0.5 \
    "${LIMITS[@]}" --cap-add CHOWN --cap-add SETUID --cap-add SETGID --cap-add FOWNER --cap-add DAC_OVERRIDE \
    -e POSTGRES_PASSWORD=test -e POSTGRES_DB=easyrender -v "${DB}:/var/lib/postgresql/data" \
    postgres:17-alpine -c shared_buffers=32MB -c max_connections=30 >/dev/null
  for _ in $(seq 60); do
    docker exec "${DB}" pg_isready -q -h 127.0.0.1 -U postgres && break
    sleep 1
  done
  docker exec -i "${DB}" psql -q -v ON_ERROR_STOP=1 -U postgres easyrender <"${SCHEMA}" >/dev/null
fi

docker rm -f "${PROVIDERS}" >/dev/null 2>&1 || true
docker run -d --name "${PROVIDERS}" --network "${NETWORK}" --memory 384m --memory-swap 384m --cpus 0.5 \
  "${LIMITS[@]}" -v "${PWD}/providers.mjs:/providers.mjs:ro" --entrypoint node \
  "${IMAGE}" /providers.mjs >/dev/null

if [ ! -f "${ENV_FILE}" ]; then
  (
    umask 077
    cat >"${ENV_FILE}" <<SETTINGS
DEPLOY_ENV=preview
APP_URL=http://localhost:${PORT}
BETTER_AUTH_URL=http://localhost:${PORT}
BETTER_AUTH_SECRET=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')
DATABASE_URL=postgresql://postgres:test@${DB}:5432/easyrender
DATA_DIR=/data
REPLICATE_API_TOKEN=test
REPLICATE_API_BASE_URL=http://${PROVIDERS}:3917/v1
OPENROUTER_API_KEY=test
OPENROUTER_BASE_URL=http://${PROVIDERS}:3917/openrouter
FREE_PREVIEWS_PER_DAY=1000
SETTINGS
  )
fi

# The same settings for both, apart from who prepares the models.
export NETWORK VOLUME="${APP}-data"
trap 'rm -f "${ENV_FILE}.pages" "${ENV_FILE}.models"' EXIT
umask 077
{ cat "${ENV_FILE}"; echo "MODEL_WORKER_URL=http://${WORKER}:3000"; } >"${ENV_FILE}.pages"
{ cat "${ENV_FILE}"; echo "MODEL_WORK_SLOTS=1"; } >"${ENV_FILE}.models"
NAME="${WORKER}" MEMORY=1152m SHARES=256 ENV_FILE="${ENV_FILE}.models" ../run.sh start "${IMAGE}"
NAME="${APP}" PUBLISH="${PORT}" ENV_FILE="${ENV_FILE}.pages" ../run.sh start "${IMAGE}"
