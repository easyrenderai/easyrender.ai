#!/usr/bin/env bash
# The live site on the shared server: the pages, the model worker and the scheduled jobs, all from one
# image. Runs on the server. Nothing outside the easyrender- containers is touched.
#
#   ./site.sh start <image>    # the new version beside the old one, then the swap; no request is lost
#   ./site.sh back             # the previous version again, without a download
#   ./site.sh crons on|off     # who calls the scheduled jobs; off until the switch
#   ./site.sh status
set -euo pipefail
cd "$(dirname "$0")"

export NETWORK="${NETWORK:-easyrender}"
PAGES="${PAGES:-easyrender-web}"
WORKER="${WORKER:-easyrender-models}"
CRON="${CRON:-easyrender-cron}"
# The settings and secrets of the site, one NAME=value a line. Readable by its owner only.
SETTINGS="${SETTINGS:-${PWD}/site.env}"
export VOLUME="${VOLUME:-${PAGES}-data}"
# The address of the proxy's Docker network on this server. Other machines cannot reach it.
export BIND="${BIND:-172.18.0.1}"
PAGE_PORTS="${PAGE_PORTS:-3011 3012}"

exists() { docker container inspect "$1" >/dev/null 2>&1; }

crons_on() {
  local image="$1" secret
  secret="$(mktemp)"
  # The only secret this container gets.
  grep '^CRON_SECRET=' "${SETTINGS}" >"${secret}" || { rm -f "${secret}"; echo "CRON_SECRET is missing." >&2; exit 1; }
  docker rm -f "${CRON}" >/dev/null 2>&1 || true
  docker run -d --name "${CRON}" --network "${NETWORK}" --memory 96m --memory-swap 96m --cpus 0.1 \
    --pids-limit 32 --oom-score-adj 600 --cap-drop ALL --security-opt no-new-privileges --read-only \
    --log-driver json-file --log-opt max-size=5m --log-opt max-file=2 --restart unless-stopped \
    --env-file "${secret}" -e APP_URL="http://${PAGES}:3000" \
    -v "${PWD}/cron.mjs:/cron.mjs:ro" "${image}" node --max-old-space-size=32 /cron.mjs >/dev/null
  rm -f "${secret}"
}

start() {
  local image="$1"
  [ -f "${SETTINGS}" ] || { echo "${SETTINGS} is missing." >&2; exit 1; }
  trap 'rm -f "${SETTINGS}.pages" "${SETTINGS}.worker"' EXIT
  (
    umask 077
    { cat "${SETTINGS}"; echo; echo "MODEL_WORKER_URL=http://${WORKER}:3000"; } >"${SETTINGS}.pages"
    { cat "${SETTINGS}"; echo; echo "MODEL_WORK_SLOTS=1"; } >"${SETTINGS}.worker"
  )
  NAME="${WORKER}" MEMORY=1152m SHARES=256 ENV_FILE="${SETTINGS}.worker" ./run.sh start "${image}"
  # The pages are what visitors see: if they do not start, the worker goes back too.
  if ! NAME="${PAGES}" PORTS="${PAGE_PORTS}" ENV_FILE="${SETTINGS}.pages" ./run.sh start "${image}"; then
    if exists "${WORKER}-previous"; then NAME="${WORKER}" ./run.sh back; fi
    exit 1
  fi
  if exists "${CRON}"; then crons_on "${image}"; fi
}

back() {
  NAME="${PAGES}" ./run.sh back
  NAME="${WORKER}" ./run.sh back
  if exists "${CRON}"; then crons_on "$(docker container inspect "${PAGES}" --format '{{.Config.Image}}')"; fi
}

case "${1:-}" in
  start) start "${2:?start needs an image}" ;;
  back) back ;;
  crons)
    case "${2:-}" in
      on) crons_on "$(docker container inspect "${PAGES}" --format '{{.Config.Image}}')" ;;
      off) docker rm -f "${CRON}" >/dev/null 2>&1 || true ;;
      *) echo "usage: site.sh crons on | off" >&2; exit 1 ;;
    esac
    ;;
  status)
    NAME="${PAGES}" ./run.sh status
    NAME="${WORKER}" ./run.sh status
    if exists "${CRON}"; then docker logs --tail 5 "${CRON}"; else echo "The scheduled jobs are off here."; fi
    ;;
  *) echo "usage: site.sh start <image> | back | crons on|off | status" >&2; exit 1 ;;
esac
