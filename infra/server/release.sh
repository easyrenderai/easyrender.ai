#!/usr/bin/env bash
# Puts a release of the site on this server. The Release and Rollback workflows call it through AWS
# (infra/aws/server.yml), and it works by hand too.
#
#   ./release.sh v1.2.3 <link> <sha256>   # downloads the image CI built and tested, then starts it
#   ./release.sh v1.2.3                   # a version still on this server: the way back
#
# The server holds no GitHub token: the link is short-lived and the checksum says the file is ours.
set -euo pipefail
cd "$(dirname "$0")"

tag="${1:?release.sh needs a version}"
url="${2:-}"
digest="${3:-}"
REPOSITORY="${REPOSITORY:-easyrender-web}"
KEEP="${KEEP:-3}"
[[ "${tag}" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Not a version: ${tag}" >&2; exit 1; }
image="${REPOSITORY}:${tag}"

# One release at a time.
exec 9>.release.lock
flock -w 600 9

work="$(mktemp -d -p .)"
trap 'rm -rf "${work}"' EXIT

if [ -n "${url}" ]; then
  [[ "${digest}" =~ ^[a-f0-9]{64}$ ]] || { echo "The checksum is missing." >&2; exit 1; }
  curl -sSf --retry 3 -o "${work}/image.zip" "${url}"
  echo "${digest}  ${work}/image.zip" | sha256sum --check --quiet
  loaded="$(unzip -p "${work}/image.zip" image.tar.zst | zstd -dc | nice -n 19 docker load |
    sed -n 's/^Loaded image: //p' | head -n 1)"
  rm "${work}/image.zip"
  docker tag "${loaded}" "${image}"
  [ "${loaded}" = "${image}" ] || docker rmi "${loaded}" >/dev/null
fi
docker image inspect "${image}" >/dev/null 2>&1 || { echo "${tag} is not on this server." >&2; exit 1; }

# The scripts travel in the image, so a version always runs with its own.
docker run --rm --network none --entrypoint tar "${image}" -C /app/server -cf - . | tar -C "${work}" -xf -
for file in run.sh site.sh cron.mjs; do
  mv "${work}/${file}" "${file}"
done

./site.sh start "${image}"

# Old versions go, and only ours. One that a container still uses stays by itself.
docker images "${REPOSITORY}" --format '{{.Tag}}' | grep -E '^v[0-9]' | sort -rV | tail -n "+$((KEEP + 1))" |
  while read -r old; do docker rmi "${REPOSITORY}:${old}" >/dev/null 2>&1 || true; done
echo "${tag} is live on this server."
