# Independent maintainer verification of Commit fact reuse

Captured December 10, 2026, for [map-holons PR #905](https://github.com/evomimic/map-holons/pull/905)
and [issue #892](https://github.com/evomimic/map-holons/issues/892). This repeats the
[original author capture](../README.md#original-author-capture) against main after PR #904,
including the conflict-resolution merge in the measured treatment.

## Provenance and conditions

| Condition | Before | After |
| --- | --- | --- |
| map-holons revision | `7a2f4f8e674c3db88da1a3fc2d243853f48d40fa` | `2d74e2b7e582ae94212103e5804e968f0e6b439b` |
| Meaning | main after PR #904 | PR #905 merged with that main |
| Bootstrap runs | 5 unprofiled and 5 profiled | 5 unprofiled and 5 profiled |
| Ordinary Commit runs, per workload | 5 runs × 6 samples | 5 runs × 6 samples |

Both sides ran on the same arm64 Mac, under `nix develop`. Ordinary capture metadata records
macOS 26.5.2, Rust/Cargo 1.95.0, Holochain/HDK 0.7.1, HDI 0.8.1, instrumentation `822-v3`,
`declared-demand`, and the 10,000-entry guest cache. The conductor startup allowance was
60 seconds on both sides. This allowance applies before timed Commit samples.

The DevDocs revision recorded by the captures is `73c5f364eb50ae69f15c3a25df738ebcd8ddfd4f`.
Both ordinary capture trees report only `M package-lock.json`; that file's hash and recorded
patch match between sides. All recorded dependency lockfile and generated bootstrap JSON hashes
also match. Guest artifact hashes differ as expected. Bootstrap metadata is narrower than
ordinary capture metadata; it does not independently record the full platform/toolchain inventory.

Each ordinary run starts an isolated conductor. Sample zero is the first Commit; the other
five are repeated Commits in separate transactions, growing the shared inverse buckets.
Tables below use the 25 repeated samples per workload unless marked otherwise. They are
clustered within five runs, not 25 independently initialized conductors. All baseline captures
preceded all treatment captures; the experiment was not interleaved.

## Timing results

All values are medians. Reductions compare the same timer boundary and profiling configuration.

| Measurement | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Unprofiled bootstrap total | 140.597 s | 105.900 s | 24.7% |
| Profiled bootstrap total | 139.359 s | 110.926 s | 20.4% |
| Profiled bootstrap Pass 2 | 40.529 s | 6.182 s | 84.7% |
| One holon: host command | 510.521 ms | 427.566 ms | 16.3% |
| One holon: guest adapter | 480.795 ms | 400.935 ms | 16.6% |
| One holon: Pass 2 | 99 ms | 15 ms | 84.8% |
| Eight holons: host command | 1,127.024 ms | 840.490 ms | 25.4% |
| Eight holons: guest adapter | 931.103 ms | 650.935 ms | 30.1% |
| Eight holons: Pass 2 | 327 ms | 38 ms | 88.4% |

The host-command timer is `commit-baseline.command_us`, printed by the capture script.
The guest-adapter timer is `commit-adapter.total_us`, used for the original author's
"Commit total" figures. Pass 2 is `guest_commit.pass_2_ms`. These timers overlap and must not
be added. Component medians need not sum to the total median.

First-sample host-command medians also improved: 528.684 → 435.875 ms for one holon,
and 995.949 → 740.733 ms for eight. Validation is outside the optimized paths: repeated
validation medians were 380 → 380 ms and 593 → 598 ms respectively.

### Spread and limitations

| Measurement | Before range | After range |
| --- | ---: | ---: |
| Unprofiled bootstrap total | 137.967–142.452 s | 103.959–160.988 s |
| Profiled bootstrap Pass 2 | 38.214–40.894 s | 5.899–6.961 s |
| One holon: repeated host command | 435.628–580.545 ms | 389.119–460.825 ms |
| Eight holons: repeated host command | 1,012.817–1,297.973 ms | 744.104–937.796 ms |
| One holon: repeated Pass 2 | 80–117 ms | 14–17 ms |
| Eight holons: repeated Pass 2 | 217–413 ms | 35–42 ms |

The 160.988-second after-bootstrap run remains included; no outlier was discarded.
The result establishes a median improvement, not that every bootstrap run was faster.
Profiled timings include instrumentation and the cost of emitting fewer resolution records.
Use the unprofiled bootstrap comparison for end-to-end bootstrap latency. These Sweettest
workloads do not establish a full application-startup or UI speedup, or scaling beyond the
measured bucket sizes.

## Work counts and correctness controls

All five profiled bootstrap runs on each side report the same work counts:

| Bootstrap count | Before | After |
| --- | ---: | ---: |
| Validation candidates / node publications | 1,369 / 1,369 | 1,369 / 1,369 |
| SmartLink bucket reads, write path + inverse dedup | 8,544 + 123 | 0 + 0 |
| Keyed Owns lookups | 1,369 | 0 |
| Lineage-root reads | 5,229 | 0 |
| Inverse-name resolutions | 6,928 | 290 |
| Relationship-binding resolutions | 6,928 | 290 |
| SmartLink creates / inserted | 15,294 / 15,294 | 15,294 / 15,294 |
| Forward / inverse write attempts | 7,647 / 7,647 | 7,647 / 7,647 |
| Already-present outcomes | 0 | 0 |

Ordinary counts are constant across all 30 samples per side, including the first sample:

| Count per Commit | One holon, before → after | Eight holons, before → after |
| --- | ---: | ---: |
| SmartLink bucket reads, write path + inverse dedup | 8 + 1 → 0 + 0 | 36 + 1 → 0 + 0 |
| Keyed Owns lookups | 1 → 0 | 8 → 0 |
| Lineage-root reads | 3 → 1 | 24 → 1 |
| Inverse-name resolutions | 4 → 4 | 32 → 4 |
| Relationship-binding resolutions | 4 → 4 | 32 → 4 |
| SmartLink creates / inserted | 8 / 8 → 8 / 8 | 64 / 64 → 64 / 64 |
| Forward / inverse write attempts | 4 / 4 → 4 / 4 | 32 / 32 → 32 / 32 |
| Already-present outcomes | 0 → 0 | 0 → 0 |

The remaining ordinary lineage-root read resolves the saved Space. Comparing all corresponding
sample pairs confirms unchanged creates, inserted outcomes, already-present outcomes, forward
and inverse attempts, and keyed-index write attempts. These counts support equivalent measured
work; they do not by themselves prove complete persisted graph equality or retry correctness.
The PR's unit, audit and integration coverage supplies those separate checks.

The independent run confirms the original capture's read-count reductions with the later baseline.
Do not pool the two captures or attribute differences between their absolute timings to PR #904:
their baseline revisions, environments and startup allowances differ.

## Evidence layout

- `before/` and `after/` retain the original `metadata.json`, `measurements.json`, and
  `working-tree.patch` for `bootstrap`, `bootstrap-profiled`, `usage` (one subject), and
  `shared-type` (eight subjects), byte-for-byte.
- Each `bootstrap-profiled/commit-observations.json` retains all five runs' parsed Commit,
  relationship-preparation and instrumentation records, plus the corresponding ANSI-stripped
  log lines and original log SHA-256 hashes. Bootstrap `measurements.json` alone stores totals,
  not Pass 2 counters.
- [comparison.json](comparison.json) stores timing summaries, counter sets and write-count checks.
- [source-manifest.json](source-manifest.json) records SHA-256 hashes for all original capture
  files, including the raw logs. Raw logs are not committed. The compact records above preserve
  the evidence used here without depending on a temporary filesystem path; full raw logs were
  locally retained at capture time and have no durable external retention guarantee.

The bootstrap script's metadata labels profiled captures `822-v2` unconditionally. The actual
guest instrumentation records say `version=822-v3 substrate=declared-demand` on both sides;
the original metadata is preserved rather than corrected after capture.

## Reproduction

From the map-holons root, enter `nix develop` and set
`MAP_SWEET_STARTUP_TIMEOUT_SECS=60`. Run the commands below at each exact revision above,
using a new output directory for each side. Keep the runtime, dependencies and workload fixed,
and avoid concurrent app/test/build work. The output paths are examples, not evidence dependencies.

```sh
export MAP_SWEET_STARTUP_TIMEOUT_SECS=60
evidence=/tmp/commit-fact-reuse-before
revision=$(git rev-parse HEAD)

python3 scripts/measure-bootstrap-performance.py --runs 5 \
  --output "$evidence/bootstrap"
python3 scripts/measure-bootstrap-performance.py --profile --runs 5 \
  --output "$evidence/bootstrap-profiled"
npm run sweet:commit-perf -- --runs 5 --samples 6 --mode create \
  --semantic-revision "$revision" --guest-artifact-revision "$revision" \
  --output "$evidence/usage"
npm run sweet:commit-perf -- --runs 5 --samples 6 --mode create --subjects 8 \
  --semantic-revision "$revision" --guest-artifact-revision "$revision" \
  --output "$evidence/shared-type"
```

Rebuild the ordinary hApp with `npm run build:happ` after captures before normal app use;
the ordinary Commit captures leave a profiling-enabled artifact.
