#!/usr/bin/env bash
# Capture #926 Commit performance at three revisions on one machine, so corpus growth can be
# separated from runtime overhead. Run from a clean map-holons checkout inside `nix develop`:
#
#   bash ../map-dev-docs/docs/core/performance/evidence/2026-12-issue-926/capture.sh
#
# It checks out each revision in place and returns to the starting branch, even on failure.
# Rerunning skips finished revisions; first delete the directory of an interrupted one.
set -euo pipefail

evidence=$(cd "$(dirname "$0")" && pwd)
cd "$(git rev-parse --show-toplevel)"
[[ -f scripts/measure-commit-manifest.py ]] || { echo "Run this from map-holons." >&2; exit 1; }
[[ -z $(git status --porcelain) ]] || { echo "Commit or stash map-holons changes first." >&2; exit 1; }
start=$(git symbolic-ref --quiet --short HEAD) || { echo "Check out the #926 branch first." >&2; exit 1; }
runtime=$(git rev-parse HEAD)

restore() {
  local status=$?
  trap - EXIT
  git checkout --quiet "$start"
  # Leave an ordinary artifact in place of the profiling build.
  npm run build:happ || status=1
  exit "$status"
}
trap restore EXIT

capture() {
  local name=$1 revision=$2
  if [[ -f $evidence/$name/bootstrap/measurements.json ]]; then
    echo "Skipping $name: already captured."
    return
  fi
  git checkout --quiet --detach "$revision"
  python3 scripts/measure-commit-manifest.py \
    --output "$evidence/$name" \
    --runs 5 --samples 6 --bootstrap-runs 3 \
    --exclude slot --exclude shared-type --exclude descriptor --exclude new-version \
    --exclude mixed --exclude no-op --exclude graph-only --exclude registry-zero \
    --exclude registry-eight-miss --exclude registry-eight-hit \
    --exclude registry-thirtytwo-affected-schema
}

capture a-baseline dc444645119cb8c22110e20d3ba13d72d5150894  # before #926
capture b-corpus 82a1ee97                                    # v0.0.15 corpus, unchanged runtime
capture c-runtime "$runtime"                                 # completed #926
