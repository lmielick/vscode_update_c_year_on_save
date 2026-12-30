#!/usr/bin/env bash
# Clean install, test and build the .vsix, using a pinned npm via corepack.
set -euo pipefail
cd "$(dirname "$0")/.."

export COREPACK_ENABLE_DOWNLOAD_PROMPT=0
# Never download with certificate checks disabled, even if the shell has them off.
unset NODE_TLS_REJECT_UNAUTHORIZED

NPM="corepack npm@10.9.2"
$NPM ci
$NPM test
$NPM run package
