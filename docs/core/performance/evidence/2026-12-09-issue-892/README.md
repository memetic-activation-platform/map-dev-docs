# Issue 892 capture: Commit Pass 2 reuses facts established in the same Commit

## Independent maintainer verification

The [December 10 maintainer capture](maintainer-2026-12-10/README.md) independently compares
main after PR #904 (`7a2f4f8e`) with the merged PR #905 head (`2d74e2b7`). Five-run medians
show unprofiled bootstrap falling from 140.60 s to 105.90 s (24.7%), and repeated host-command
Commit time falling from 510.5 ms to 427.6 ms for one holon (16.3%) and 1,127.0 ms to
840.5 ms for eight (25.4%). Read-count reductions match the original capture and measured
write counts remain unchanged. The linked record retains the original samples, provenance,
bootstrap counter excerpts, ranges and limitations.

The results below are the original author capture, with its own revisions and conditions.

## Original author capture

**Captured** 2026-12-09 (before) and 2026-12-10 (after, UTC) on one machine, with matching
settings. Before is map-holons `44d980f7`; after is `a7a54abd`. Both trees were clean, and the
DevDocs revision was `9cde481c`. See
[#892](https://github.com/evomimic/map-holons/issues/892) for the change.

From the map-holons root inside `nix develop`, with `before` replaced by `after` for the second
capture:

```sh
evidence=../map-dev-docs/docs/core/performance/evidence/2026-12-09-issue-892/before
npm run sweet:bootstrap-perf 2>&1 | tee "$evidence/bootstrap.log"
python3 scripts/measure-bootstrap-performance.py --profile --runs 1 \
  --output "$evidence/bootstrap-profiled"
npm run sweet:commit-perf -- --mode create --subjects 1 --output "$evidence/commit-create-1"
npm run sweet:commit-perf -- --mode create --subjects 8 --output "$evidence/commit-create-8"
```

Raw `.log` files are not committed. Each capture directory keeps `metadata.json`,
`measurements.json` and `working-tree.patch`. The unprofiled bootstrap totals below are taken
from the `sweettest_bootstrap_measurement` line in `bootstrap.log`.

Ordinary Commits use five runs of six samples, reported as medians. Bootstrap is one run per
side, so its times are directional. Work counts are the primary evidence.

## Results

**Bootstrap** (1,369 candidates). Unprofiled total: 138.4 s before, 96.2 s after (−30.5%).

| Profiled bootstrap | Before | After |
| --- | ---: | ---: |
| Total | 147.0 s | 95.6 s |
| Validation / Pass 1 | 6.4 s / 0.69 s | 6.2 s / 0.68 s |
| Pass 2 | 53.2 s | 7.8 s |
| Keyed `Owns` lookups | 1,369 (29.3 s) | 0 (1,369 skipped) |
| SmartLink bucket reads (write path + inverse dedup) | 8,544 + 123 | 0 (8,421 + 123 skipped) |
| Lineage-root reads | 5,229 (3.9 s) | 0 (5,229 skipped) |
| Inverse-name and binding resolutions | 6,928 each | 290 each |
| SmartLink creates | 15,294 | 15,294 |

The profiled "before" run also emitted 13,856 per-resolution profiling lines, against 580
after. So the unprofiled totals are the better measure of end-to-end change. The remaining
Pass 2 time is mostly the 15,294 link creates (7.1 s).

**Ordinary Commits** (the Space's `Owns` bucket holds about 1,370–1,530 links), medians of the
repeated samples. The total is `commit-adapter.total_us`, not the host-command timer
`commit-baseline.command_us` printed by the capture script:

| Workload | Guest adapter total | Pass 2 | Validation |
| --- | ---: | ---: | ---: |
| `--subjects 1` | 619 → 479 ms | 131 → 19 ms | 484 → 456 ms |
| `--subjects 8` | 1,168 → 765 ms | 413 → 48 ms | 748 → 704 ms |

- No Pass 2 SmartLink bucket read or keyed `Owns` lookup remains. Before, every Commit loaded the
  Space's whole `Owns` bucket twice, so Pass 2 grew with the Space (81–159 ms and 350–641 ms).
  After, Pass 2 is flat (19–27 ms and 47–58 ms).
- One lineage-root read remains per Commit: the saved Space, which is the target of `OwnedBy`.
  For 8 subjects, inverse-name and binding resolutions fell from 32 to 4.
- Validation changes are outside the changed code paths and within run-to-run variance.

## Correctness

Inserted SmartLinks, write attempts and already-present counts are identical before and after in
every capture. The skipped reads changed no write. The opt-in audit build
(`npm run sweet:scalar-audit`) also covers this change. It checks per-Commit read and
write-effect counts, `Owns` key history, retry, removal and lineage roots in
`commit_fact_reuse_tests`.
