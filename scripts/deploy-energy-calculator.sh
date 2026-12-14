#!/usr/bin/env bash
# Build and deploy energycalculator.semanticmachines.fyi (Cloudflare Pages project energy-calculator).
# Same rules as scripts/deploy.sh: --preview from a feature branch, --production from clean main.
set -euo pipefail
cd "$(dirname "$0")/.."
mode="${1:---production}"
branch="$(git branch --show-current)"
case "$mode" in
  --preview) [[ "$branch" == main || -z "$branch" ]] && { echo 'Preview deployment needs a named feature branch.' >&2; exit 1; } ;;
  --production)
    [[ "$branch" != main ]] && { echo 'Production deployment must be built from main.' >&2; exit 1; }
    [[ -n "$(git status --porcelain --untracked-files=normal)" ]] && { echo 'Commit the reviewed changes before production deployment.' >&2; exit 1; } ;;
  *) echo 'Usage: scripts/deploy-energy-calculator.sh [--preview|--production]' >&2; exit 1 ;;
esac
[[ -f dist-energy/index.html ]] || bun run build
wrangler pages deploy dist-energy --project-name energy-calculator --branch "$branch" \
  --commit-hash "$(git rev-parse HEAD)" --commit-message "$(git log -1 --format=%s)"
