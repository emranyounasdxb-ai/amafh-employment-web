#!/bin/bash
set -euo pipefail
umask 027
export PATH=/bin:/usr/bin:/usr/local/bin
exec 9>"$HOME/amafh-deploy/worker.lock"
flock -n 9 || exit 0
cd "$(readlink -f "$HOME/amafh-deploy/current")"
export NODE_ENV=production
exec /bin/node node_modules/tsx/dist/cli.mjs scripts/worker.ts
