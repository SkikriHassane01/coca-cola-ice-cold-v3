#!/usr/bin/env bash
# Build with the GitHub Pages base path and publish dist/ to the gh-pages branch.
# Usage: bash scripts/deploy-pages.sh [repo-name]   (default: coca-cola-ice-cold-v3)
set -euo pipefail
REPO="${1:-coca-cola-ice-cold-v3}"
cd "$(dirname "$0")/.."
BASE_PATH="/$REPO/" npx vite build
TMP="$(mktemp -d)"
cp -r dist/. "$TMP/" && touch "$TMP/.nojekyll"
git -C "$TMP" init -q -b gh-pages
git -C "$TMP" add -A
git -C "$TMP" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" commit -qm "deploy: GitHub Pages build"
git -C "$TMP" push -f "$(git remote get-url origin)" gh-pages
rm -rf "$TMP"
echo "Deployed. Rebuild the default dist with: npx vite build"
