# DAHN constrained-viewport verification fixture

This archived frontend review uses the production navigation and visualizer
modules from the sibling map-holons checkout, with deterministic mocked SDK data.
The [recorded observations](observations.json) and [parent report](../verification-gap-resolution.md)
retain the verification boundary: no live conductor or independent human acceptance.
The source was adapted from map-holons's path-navigator.test.ts.

The fixture frame is 760 × 440 px, with a 760 × 410 px inner path viewport.
Actual controls, row activation and relationships were used in the recorded review.
The archive relocation changes source and HTTP paths only; it adds no acceptance
results. Original dated fixture hashes remain in the parent structured findings.

To rebuild, run from map-dev-docs with the sibling implementation checkout present:

```sh
MAP_HOLONS_ROOT="$(cd ../map-holons && pwd)"
PATH="/Users/stevemelville/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH" node "$MAP_HOLONS_ROOT/node_modules/esbuild/bin/esbuild" docs/core/hx/evidence/2026-q4/verification-review/review.ts --bundle --format=esm --platform=browser --target=es2022 --alias:map-holons="$MAP_HOLONS_ROOT" --outfile=docs/core/hx/evidence/2026-q4/verification-review/review.js
cd ..
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/map-dev-docs/docs/core/hx/evidence/2026-q4/verification-review/fixture.html`.
The server root is the common parent of the two checkouts so production-artifact
requests under `/map-holons/host/` resolve. Stop the local server after review.
No package installation is required. This harness is an audit artifact, not a
production app or a new semantic/backend test.
