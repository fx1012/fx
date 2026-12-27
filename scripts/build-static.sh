#!/usr/bin/env bash
set -euo pipefail

backup_dir="$(mktemp -d)"
had_api=0
restore_api() {
  rm -rf app/api
  if [[ "$had_api" == "1" ]]; then
    mkdir -p app
    mv "$backup_dir/api" app/api
  fi
  rm -rf "$backup_dir"
}
if [[ -d app/api ]]; then
  had_api=1
  mv app/api "$backup_dir/api"
fi
trap restore_api EXIT
rm -rf out
STATIC_EXPORT=1 npm run build
