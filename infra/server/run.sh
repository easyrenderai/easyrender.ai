#!/usr/bin/env bash
# Starts a version of the web app on the shared server, next to the one that answers now, and swaps
# them only when the new one is healthy. Runs on the server. It touches nothing but the containers,
# network and volume named after $NAME: the other projects on the server are never read or changed.
#
#   NAME=easyrender-web ENV_FILE=/path/web.env ./run.sh start <image>
#   NAME=easyrender-web ./run.sh back      # the previous version again, without a download
#   NAME=easyrender-web ./run.sh status
#   NAME=easyrender-web ./run.sh remove    # takes the app away; its volume and network stay
#
# The site is two containers of one image: the pages, and a model worker that prepares finished 3D
# models, so that this heavy work never holds up a page (MODEL_WORKER_URL in .env.example).
set -euo pipefail

: "${NAME:?NAME is the container name}"
NETWORK="${NETWORK:-easyrender}"
# Ceilings, not reservations. SHARES is the weight when the processor is busy; the default is 1024.
MEMORY="${MEMORY:-896m}"
CPUS="${CPUS:-1}"
SHARES="${SHARES:-512}"
VOLUME="${VOLUME:-${NAME}-data}"
# A published port is for the test copy only, on the loopback address.
PUBLISH="${PUBLISH:-}"
# The live pages take turns on two ports of an address only this server can reach (BIND). The proxy
# knows both, so the new version answers before the old one stops and no request is lost.
PORTS="${PORTS:-}"
BIND="${BIND:-127.0.0.1}"
HEALTH_SECONDS="${HEALTH_SECONDS:-90}"

[[ "${NAME}" == easyrender-* ]] || { echo "NAME must start with easyrender-" >&2; exit 1; }

exists() { docker container inspect "$1" >/dev/null 2>&1; }

# The port a container has, also while it is stopped.
port_of() {
  docker container inspect "$1" \
    --format '{{range .HostConfig.PortBindings}}{{range .}}{{.HostPort}}{{end}}{{end}}' 2>/dev/null || true
}

wait_healthy() {
  local health
  for _ in $(seq "${HEALTH_SECONDS}"); do
    health="$(docker container inspect "$1" --format '{{.State.Health.Status}}' 2>/dev/null || echo gone)"
    [ "${health}" = healthy ] && return 0
    [ "${health}" = gone ] && return 1
    sleep 1
  done
  return 1
}

# The proxy finds the app by container name, so renaming is the switch. The old version keeps
# answering what it already started, then stops and stays on disk as the way back.
swap() {
  local candidate="$1"
  if exists "${NAME}"; then
    docker rename "${NAME}" "${NAME}-leaving"
  fi
  docker rename "${candidate}" "${NAME}"
  if exists "${NAME}-leaving"; then
    sleep "${DRAIN_SECONDS:-5}"
    docker stop -t 30 "${NAME}-leaving" >/dev/null
    docker update --restart no "${NAME}-leaving" >/dev/null
    docker rename "${NAME}-leaving" "${NAME}-previous"
  fi
}

start() {
  local image="$1" next="${NAME}-next"
  : "${ENV_FILE:?ENV_FILE holds the settings of the app}"
  docker network inspect "${NETWORK}" >/dev/null 2>&1 || docker network create "${NETWORK}" >/dev/null
  docker volume create "${VOLUME}" >/dev/null
  if exists "${next}"; then docker rm -f "${next}" >/dev/null; fi
  local port=""
  for candidate in ${PORTS}; do
    [ "${candidate}" = "$(port_of "${NAME}")" ] || { port="${candidate}"; break; }
  done
  # A published port belongs to one container at a time, so the test copy has a short gap.
  if [ -n "${PUBLISH}" ] && exists "${NAME}"; then docker stop -t 30 "${NAME}" >/dev/null; fi

  # --memory-swap equal to --memory: the app may not push the other projects into swap.
  # --oom-score-adj: if the whole server runs out of memory, this app is stopped first, not them.
  # --cpu-shares: below the default, so the others go first when the processor is busy.
  docker run -d --name "${next}" --network "${NETWORK}" \
    --memory "${MEMORY}" --memory-swap "${MEMORY}" --cpus "${CPUS}" --cpu-shares "${SHARES}" \
    --pids-limit 256 --oom-score-adj 500 \
    --cap-drop ALL --security-opt no-new-privileges \
    --tmpfs /tmp:rw,noexec,nosuid,size=128m \
    --log-driver json-file --log-opt max-size=10m --log-opt max-file=3 \
    --restart unless-stopped \
    --health-cmd "node -e \"fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))\"" \
    --health-interval 60s --health-timeout 15s --health-start-period 60s --health-start-interval 3s \
    --health-retries 3 \
    --env-file "${ENV_FILE}" \
    -v "${VOLUME}:/data" \
    ${PUBLISH:+-p "127.0.0.1:${PUBLISH}:3000"} \
    ${port:+-p "${BIND}:${port}:3000"} \
    "${image}" >/dev/null

  if ! wait_healthy "${next}"; then
    echo "The new version did not become healthy. Its last lines:" >&2
    docker logs --tail 40 "${next}" >&2 || true
    docker rm -f "${next}" >/dev/null || true
    if [ -n "${PUBLISH}" ] && exists "${NAME}"; then docker start "${NAME}" >/dev/null; fi
    echo "The version that was running is unchanged." >&2
    exit 1
  fi
  if exists "${NAME}-previous"; then docker rm "${NAME}-previous" >/dev/null; fi
  swap "${next}"
  status
}

back() {
  exists "${NAME}-previous" || { echo "There is no previous version on this server." >&2; exit 1; }
  docker rename "${NAME}-previous" "${NAME}-next"
  if [ -n "${PUBLISH}" ] && exists "${NAME}"; then docker stop -t 30 "${NAME}" >/dev/null; fi
  docker update --restart unless-stopped "${NAME}-next" >/dev/null
  docker start "${NAME}-next" >/dev/null
  if ! wait_healthy "${NAME}-next"; then
    docker stop -t 5 "${NAME}-next" >/dev/null
    docker rename "${NAME}-next" "${NAME}-previous"
    if [ -n "${PUBLISH}" ] && exists "${NAME}"; then docker start "${NAME}" >/dev/null; fi
    echo "The previous version is not healthy. The version that was running is unchanged." >&2
    exit 1
  fi
  swap "${NAME}-next"
  status
}

status() {
  for container in "${NAME}" "${NAME}-previous"; do
    exists "${container}" || continue
    docker container inspect "${container}" --format \
      '{{.Name}} {{.Config.Image}} {{.State.Status}} {{with .State.Health}}{{.Status}}{{end}} out-of-memory={{.State.OOMKilled}} restarts={{.RestartCount}}'
  done
}

remove() {
  for container in "${NAME}-next" "${NAME}-previous" "${NAME}-leaving" "${NAME}"; do
    if exists "${container}"; then docker rm -f "${container}" >/dev/null; fi
  done
}

case "${1:-}" in
  start) start "${2:?start needs an image}" ;;
  back | status | remove) "$1" ;;
  *) echo "usage: run.sh start <image> | back | status | remove" >&2; exit 1 ;;
esac
