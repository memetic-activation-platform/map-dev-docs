# Holochain 0.7.2: local Commit and bootstrap benchmarks

Captured January 1, 2027, for [map-holons #930](https://github.com/evomimic/map-holons/issues/930).
The primary comparison reruns the immediately preceding patched Holochain 0.7.1 revision on the
same Mac. The [December 27 archive](../2026-12-issue-923/README.md) is retained as a historical
comparison, with its different machine and schema inputs identified below.

The repeated host-command medians increased **5.5%** for ordinary Commit and
**4.7%** for registry-restored Commit against this fresh control. Selected work
counts match. The maintainer subsequently accepted the approximately 5% difference
as within tolerance for this upgrade. The [guest compiler follow-up](compiler-follow-up/README.md)
preserves the additional paired measurements and attribution limits; this acceptance
does not establish statistical equivalence or a general performance threshold.

## Same-machine results

Medians with minimum–maximum in brackets. Commit times are milliseconds. Each workload has
five independent fresh processes and six Commits per process; repeated results use the five
post-first samples from each process (25 samples clustered within five runs). Bootstrap has
three fresh processes per side. Negative change means less elapsed time. No timed sample is discarded.

| Measurement | Patched 0.7.1 control | 0.7.2 candidate | Time change |
| --- | ---: | ---: | ---: |
| Ordinary Commit: host command | 398.378 [346.979–433.242] | 420.168 [380.347–541.533] | +5.5% |
| Ordinary Commit: guest adapter | 373.175 [324.770–408.057] | 391.392 [346.992–516.037] | +4.9% |
| Ordinary Commit: conductor call | 397.989 [346.593–432.819] | 419.761 [379.938–541.105] | +5.5% |
| Ordinary Commit: validation | 355.000 [307.000–383.000] | 370.000 [327.000–492.000] | +4.2% |
| Registry-restored Commit: host command | 483.372 [459.464–549.326] | 505.943 [460.398–613.723] | +4.7% |
| Registry-restored Commit: guest adapter | 362.919 [346.467–438.301] | 387.809 [348.340–490.469] | +6.9% |
| Registry-restored Commit: conductor call | 452.991 [429.075–518.920] | 475.530 [431.242–583.196] | +5.0% |
| Registry-restored Commit: validation | 275.000 [255.000–352.000] | 288.000 [259.000–374.000] | +4.7% |
| Ordinary Commit: paired outside-adapter residual | 24.254 [21.743–43.156] | 26.103 [23.974–65.625] | +7.6% |
| Registry-restored Commit: paired outside-adapter residual | 83.675 [80.619–103.193] | 87.721 [82.000–101.878] | +4.8% |
| Fresh bootstrap, seconds | 99.490 [94.109–119.999] | 75.528 [75.403–76.078] | -24.1% |

The first Commit of each process is reported separately (five samples per workload):

| First host command, ms | 0.7.1 | 0.7.2 | Time change |
| --- | ---: | ---: | ---: |
| Ordinary Commit | 438.019 | 486.791 | +11.1% |
| Registry-restored Commit | 588.701 | 640.883 | +8.9% |

[Comparison JSON](comparison.json) preserves exact statistics, per-run medians and work-count sets.
The comparison JSON also calculates the outside-adapter residual for each matched
sample as conductor-call duration minus that same call’s guest-adapter duration,
then summarizes those paired differences. This is elapsed residual time, including
transport, queueing and work outside the adapter; it does not identify a CPU component.
Raw candidate and control logs are checked for one adapter and one transport record per sample.

Host command, conductor call, guest adapter and validation are overlapping boundaries and must
not be added together. The host timer is `commit-baseline.command_us`; the adapter timer is
`commit-adapter.total_us`. Bootstrap is `sweettest_bootstrap_measurement.total_ms`, including
`init_test_runtime` and transaction archival, excluding Cargo/Nix compilation and process launch.

## Work counts and correctness

The observed value sets across repeated samples match on both sides:

| Counter | Ordinary Commit: control / candidate | Registry-restored: control / candidate |
| --- | ---: | ---: |
| Package-discovery link backend calls | 162 / 162 | 154 / 154 |
| Package-discovery link queries | 191 / 191 | 178 / 178 |
| Package-discovery node reads | 131 / 131 | 131 / 131 |
| Validation candidates | 1 / 1 | 1 / 1 |
| SmartLinks inserted | 8 / 8 | 8 / 8 |

Both versions pass every sampled Commit's expected completion, saved-count and
forward/inverse membership assertions. Bootstrap stages 1,390 loader holons and
validates 1,391 candidates on each side. These selected counts are not CPU work units.

## Conditions and scope

| Condition | Control | Candidate |
| --- | --- | --- |
| Source revision | `dc444645119cb8c22110e20d3ba13d72d5150894` | `67264ac41f2994f25a92672b0c4e8c4f126285b1` |
| Runtime | Patched Holochain 0.7.1 | Official Holochain 0.7.2, retained state/data/transport patches |
| Rust | 1.95.0 | 1.96.1 |
| Host | Same arm64 Mac, macOS 26.5.2, 14 logical CPUs | Same |
| Guest / native profile | Release `opt-level=z`, LTO / native dev `opt-level=z` | Same |
| Commit instrumentation | `822-v3`, `declared-demand`, aggregate probes, per-read detail disabled | Same |
| Guest cache capacity | 10,000 | Same |
| Startup allowance | 60 seconds | Same |
| Input / workload source | Pre-upgrade HEAD, including Query PropertySelector | Identical generated inputs and benchmark workload source |

The control uses an isolated checkout; the active upgrade branch is unchanged. Both sides use
fresh disposable conductors, with local rendezvous and publishing/gossip disabled. The
0.7.2 harness additionally sets the transport port-mapping opt-out explicitly;
version-specific dependency and harness construction changes remain part of the treatment. No user
installation is opened or reset. Setup can warm caches; a fresh transaction does not imply a
cold guest cache. Repeated creation grows shared inverse buckets.

The control native prebuild used one Cargo job after an idle compiler restart;
optimization profiles and benchmark source were unchanged.
All candidate runs preceded the control build and runs; groups were not randomized or
interleaved. Builds finish before timing. Thermal state and unrelated machine activity were
not experimentally controlled. These are local screening results, not production latency
percentiles or evidence of UI rendering or wide-area DHT performance.

The control first failed to link its old guest under Rust 1.96, before any measurements.
It was rebuilt with its original complete Rust 1.95 toolchain. Current Nix libraries and `hc`
0.7.2 packing tools were reused. The measured conductor is linked from each checkout's locked
Rust dependencies, independently of the installed conductor CLI. This compares the upgrade
and selected dependency/compiler changes together; it does not isolate the Holochain crate.
See [runtime resolutions](runtime-versions.json), [input and machine provenance](provenance.json),
[control conditions](control/capture-conditions.json) and [candidate conditions](candidate/capture-conditions.json).

The bootstrap driver's metadata retains its legacy `822-v2` label. The extracted guest
`commit-instrumentation` probes identify `822-v3`; the report uses the observed probes and keeps
the generated metadata unchanged. Ordinary non-profiling hApp artifacts were restored afterward.

## Historical December 27 comparison

| Measurement | December 27, patched 0.7.1 | January 1, 0.7.2 | Time change |
| --- | ---: | ---: | ---: |
| Ordinary repeated host command | 502.847 ms | 420.168 ms | −16.4% |
| Registry-restored repeated host command | 709.891 ms | 505.943 ms | −28.7% |
| Profiled bootstrap | 101.808 s | 75.528 s | −25.8% |

The archive used macOS 26.7.3 and 10 logical CPUs; the candidate uses macOS 26.5.2 and 14.
The archive has 1,384 bootstrap validation candidates versus 1,391 now. Query schema JSON and
the generated manifest changed. Ordinary and registry-restored selected work counts match,
including eight SmartLink writes per Commit; nevertheless this historical timing comparison
cannot establish an upgrade-only improvement. See [historical comparison JSON](historical-comparison.json).

## Reproduction and evidence

Use the recorded source revisions and their committed lockfiles. Build the profiling guest
with `npm run build:commit-perf -w map-happ`; prebuild both benchmark binaries with:

```sh
cargo test --locked --manifest-path tests/sweetests/Cargo.toml \
  --test commit_performance_tests --test bootstrap_performance_tests --no-run
```

Then run from the selected checkout, using a new output directory:

```sh
MAP_SWEET_STARTUP_TIMEOUT_SECS=60 python3 scripts/measure-commit-manifest.py \
  --skip-build --output /tmp/new-holochain-capture \
  --runs 5 --samples 6 --bootstrap-runs 3 \
  --exclude slot --exclude shared-type --exclude descriptor --exclude new-version \
  --exclude mixed --exclude no-op --exclude graph-only --exclude registry-zero \
  --exclude registry-eight-miss --exclude registry-eight-hit \
  --exclude registry-thirtytwo-affected-schema
```

Restore ordinary guest artifacts with `npm run build:happ -w map-happ`, including after failures.
Use Rust 1.95 for the 0.7.1 control and 1.96.1 for the candidate, both with the WASM standard library.

- [Control data](control/manifest.json) and [candidate data](candidate/manifest.json) retain every
  sample, generated metadata and working-tree patch.
- [Control bootstrap probes](control/bootstrap/commit-observations.json) and
  [candidate bootstrap probes](candidate/bootstrap/commit-observations.json) preserve the
  instrumentation identity, validation candidates, phase timings and work counts.
- Direct measurements: [control ordinary Commit](control/usage/measurements.json),
  [candidate ordinary Commit](candidate/usage/measurements.json),
  [control registry-restored Commit](control/registry-thirtytwo-hit/measurements.json),
  [candidate registry-restored Commit](candidate/registry-thirtytwo-hit/measurements.json),
  [control bootstrap](control/bootstrap/measurements.json), and
  [candidate bootstrap](candidate/bootstrap/measurements.json).
- [Control native hashes](control/native-binaries.json), [candidate native hashes](candidate/native-binaries.json),
  [control raw-log hashes](control/raw-log-manifest.json), and [candidate raw-log hashes](candidate/raw-log-manifest.json)
  preserve artifact/log provenance. Raw logs and
  build diagnostics remain locally in `/private/tmp/map-holochain-071-control-2027-01-01` and
  `/private/tmp/map-holochain-072-performance-2027-01-01`, following the existing evidence convention
  of publishing structured measurements rather than verbose logs or binaries.
