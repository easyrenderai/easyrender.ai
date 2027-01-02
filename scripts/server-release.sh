#!/usr/bin/env bash
# Starts a release on our own server and waits for its result (release.yml and rollback.yml).
#
#   server-release.sh <vX.Y.Z> [<link to the image> <sha256>]
#
# What the server printed is never shown: the logs of a public repository are public, and the last
# lines of an app that does not start can hold anything. They stay in AWS, under the command's id.
set -euo pipefail

: "${SERVER_INSTANCE_ID:?}" "${AWS_REGION:?}"
parameters="$(jq -cn --arg tag "$1" --arg url "${2:-}" --arg digest "${3:-}" \
  '{Tag: [$tag], Url: [$url], Digest: [$digest]}')"
id="$(aws ssm send-command --document-name easyrender-release --instance-ids "${SERVER_INSTANCE_ID}" \
  --timeout-seconds 60 --parameters "${parameters}" --query Command.CommandId --output text)"

for _ in $(seq "${ATTEMPTS:-200}"); do
  # Right after sending, the server does not know the command yet.
  status="$(aws ssm get-command-invocation --command-id "${id}" --instance-id "${SERVER_INSTANCE_ID}" \
    --query Status --output text 2>/dev/null || echo Pending)"
  case "${status}" in
    Success) echo "$1 is live on the server."; exit 0 ;;
    Pending | InProgress | Delayed) sleep "${PAUSE:-5}" ;;
    *) break ;;
  esac
done
echo "::error::The server did not start $1 (${status}, command ${id}). The version that was running still is."
exit 1
