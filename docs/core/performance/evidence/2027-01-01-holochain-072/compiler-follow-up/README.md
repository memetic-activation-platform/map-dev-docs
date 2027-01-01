# Guest compiler follow-up and performance acceptance

On January 1, 2027, the maintainer accepted the approximately 5% repeated-Commit
increase in the [whole-upgrade comparison](../README.md) as within tolerance for
Holochain 0.7.2 / #930. This records a release decision, not statistical equivalence,
a general performance threshold, or a claim that the upgrade has no effect.
The earlier first-Commit results remain unchanged and visible in that comparison.

## Controlled guest compiler comparison

The original checkout `/Users/stevemelville/dev/map-holons` ran all six processes.
Only the guest compiler changed: Rust 1.95.0 versus 1.96.1, with the same 0.7.2
HDK/HDI, dependency locks, source, generated inputs, release optimization and probes.
The native Holochain 0.7.2 executable was frozen byte-for-byte, compiled with Rust
1.96.1; port mapping stayed disabled. Each case used a fresh disposable conductor.
No installed user environment was opened or reset.

| Paired block | Rust 1.95 guest, ms | Rust 1.96.1 guest, ms | Change |
| --- | ---: | ---: | ---: |
| 1 | 416.876 | 437.560 | +5.0% |
| 2 | 442.169 | 420.435 | -4.9% |
| 3 | 417.847 | 428.238 | +2.5% |

Each cell is the median of five repeated Commits in one process. Every process
also has one first Commit, preserved separately in the JSON. There are three
processes and 15 repeated samples per compiler, clustered by process. Orders were
1.96/1.95, 1.95/1.96, 1.95/1.96 (seeded third order). Builds finished before capture,
followed by a 60-second quiet interval; unrelated activity and thermal state were
not controlled. No timed samples were dropped.

The median within-block host change was **+2.5%**, with a **−4.9% to +5.0%** range.
The corresponding guest-adapter change was **+0.8%** (−4.3% to +3.6%). Direction
reversed between pairs. These small local samples do not establish a consistent
compiler regression, prove equivalence, or explain the original upgrade difference.
The two first Rust 1.95 process medians themselves differed by about 6%.

All **36 timed Commits passed**, including expected completion, saved-count and
forward/inverse membership assertions. The selected work counts match across
both compilers. Repeated Commits use 162 backend calls, 191 link queries and 131
exact node reads; first Commits use 168, 197 and 134 respectively. Every measured
Commit has one validation candidate and eight SmartLink inserts.

## Attribution limits and disposition

Native compiler, guest SDK, native Holochain stack and port-mapping comparisons
were planned but not measured independently. Preparing their native harness
stalled before timing, including normal-shell and two-worker attempts. No timed
native/transport case exists; interrupted builds are not benchmark samples. The
maintainer accepted performance before further isolation, so those experiments
were stopped. No compiler rollback or runtime/transport policy change is justified
by this follow-up.

The measured Sweettest request calls `SweetConductor.call_fallible` directly.
Iroh port mapping is not its request transport, though background effects cannot
be excluded. The whole-upgrade comparison still combines native/compiler/SDK/
transport-version differences and must not be presented as a pure Holochain-crate
measurement or a UI latency result.

A temporary unlinked harness override was removed; the capture used the original
frozen executable, not that override. The `diagnostic_patch_sha256` in the exact
capture metadata identifies that preparation artifact only. Native compilation
was stopped before timing. Ordinary non-profiling DNA and hApp bundles were
restored byte-for-byte. No runtime code, toolchain selection, lockfiles or transport
settings changed. The maintainer will rerun `npm test` and `npm start`; those new
manual results remain pending and are separate from this performance acceptance.

## Evidence and reproduction

- [Summary](summary.json): paired contrasts, first/repeated pooled ranges and count sets.
- [Exact capture conditions](experiment.json): case order and frozen DNA/native SHA-256 values.
- [Per-process medians and load averages](progress.json).
- [Individual parsed measurements](runs/block-01-A-current.json); the `runs/` directory contains all six files.
- [Raw-log manifest](raw-log-manifest.json): locally retained log paths, sizes and hashes.
- [Capture driver](capture.py): original defaults with configurable root/output/artifact paths.

Reproduction requires the profiled 0.7.2 guest built with each complete Rust
compiler using `npm run build:commit-perf -w map-happ`, and a frozen 0.7.2 native
`commit_performance_tests` executable built under Rust 1.96.1 with the locked
Sweettest manifest. Preserve ordinary bundles before preparing profile artifacts.
Populate the case paths shown in the driver, select the normal Nix runtime
libraries, then run it from the original checkout. Set `MAP_BENCH_ROOT`,
`MAP_BENCH_OUTPUT` and `MAP_BENCH_ARTIFACTS` to override the local defaults; the
output directory must not exist. The reproduction driver omits the unused
preparation-patch hash from newly generated metadata. The native executable runs
with `tests/sweetests` as its current directory and loads the selected DNA from
`../../happ/workdir/map_holons.dna`. The driver sets six samples, one subject,
create mode, MAP_PROFILE=1, 60-second startup allowance and 822-v3/declared-demand
validation with cache capacity 10,000. Registry/reuse/index overrides are cleared.
It alternates the cases, checks the selected DNA hash and restores ordinary
bundles in `finally`. Restore normal artifacts even if reproduction is interrupted.
