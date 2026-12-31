# Issue 926 capture: persistent obligation activation in Commit validation

**Captured** 2026-12-31 UTC on one machine (macOS 26.7.3, arm64, 10 cores), from clean trees, with
DevDocs at `72dd37f3`. See [#926](https://github.com/evomimic/map-holons/issues/926) for the change.

Three revisions separate the cost of the larger schema from the cost of the new runtime:

| Capture | map-holons | Contents |
| --- | --- | --- |
| A, `a-baseline` | `dc444645` | Before #926 |
| B, `b-corpus` | `82a1ee97` | Core v0.0.15 with authored activation; validation code unchanged |
| C, `c-runtime` | `11337af8` | Completed #926 |

A to B shows the effect of the schema. B to C shows the effect of the runtime. The captures ran in that
order, once each, so machine drift between them is not controlled. Work counts are exact; small
timing differences are not reliable.

## Summary

- **Ordinary Commits do no extra storage work at runtime.** B to C leaves backend calls, link queries
  and node reads unchanged. The larger schema adds one node read.
- **Ordinary Commit time shows no consistent change.** From B to C, median validation falls 16 ms in one
  workload and rises 15 ms in the other, with widely overlapping ranges.
- **Bootstrap validation is about 2.0 s (34%) faster**, 5.85 s to 3.85 s, with no overlap between runs.
  The largest measured reduction was in binding dispatch, consistent with resolving each exact Rule
  version once per assessment.
- **Total bootstrap time did not improve.** Link writes were about 1.2 s slower in C with identical
  counts and no change to that code, and time outside the loader also varied by several seconds.
- **These workloads show no need for further optimization in #926.**

## Ordinary Commit

Each Commit creates one holon, over five runs of six samples. "Repeated" is the 25 samples after the
first of each run. `usage` computes its governor; `registry-thirtytwo-hit` restores it from the registry.

### Work

Totals across all assessment phases. They were identical in every repeated sample of a capture.

| Repeated samples | `usage` A | B | C | Restored A | B | C |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend calls for links | 174 | 174 | 174 | 166 | 166 | 166 |
| Link queries | 203 | 203 | 203 | 190 | 190 | 190 |
| Node reads | 138 | 139 | 139 | 138 | 139 | 139 |
| Logical read requests | 1,463 | 1,464 | 1,465 | 1,444 | 1,445 | 1,446 |
| Logical requests that missed the cache | 260 | 261 | 261 | 257 | 258 | 258 |

- **A to B:** the extra node read is the new `ValidationActivation` property definition, which is now
  part of each Constraint's effective contract.
- **B to C:** ten more content requests, which include the activation reads, and nine fewer membership
  requests. All are served from definitions already loaded, so none reaches storage.
- **First samples** follow the same pattern: link queries are unchanged (209 and 192) and node reads rise
  by one from A to B only.
- **Key lookup:** there is still one per Commit. It moved from `SubjectPreparation` to
  `PreparedProducts`, because it now waits until a binding is known to require it. Those two phases
  should be compared together, not separately.

### Time

Medians in milliseconds, with minimum–maximum in brackets.

| Repeated samples | A | B | C |
| --- | ---: | ---: | ---: |
| `usage`: host command | 486 [445–542] | 517 [461–587] | 494 [433–549] |
| `usage`: validation | 428 [374–485] | 453 [402–505] | 437 [377–481] |
| `usage`: construction without the key lookup | 403 [355–441] | 415 [380–483] | 403 [362–447] |
| Restored: host command | 589 [568–664] | 607 [581–662] | 633 [579–887] |
| Restored: validation | 337 [321–405] | 350 [327–404] | 365 [328–563] |
| Restored: construction without the key lookup | 319 [302–380] | 333 [308–372] | 338 [310–536] |

The restored C capture was uneven. Its per-run validation medians were 375, 354, 453, 341 and 439 ms.
The same work took much longer in the third and fifth runs, so the higher median is not evidence of a
regression. The key lookup itself also varies widely, from 9 to 45 ms per Commit for one link query.

This capture cannot rule out a change of a few tens of milliseconds in either direction.

**Constraint selection:** in these workloads, checking activation, applicability and evaluator support for
each value has no visible cost in WASM. All of `InstanceValidation` takes about 1 ms (1.06 ms in B, 1.01 ms
in C for `usage`). The cost for values with many Constraints or for large arrays was not measured. Caching
the selection stays deferred until a workload shows that it matters.

## Bootstrap

Three profiled runs per capture. Validation makes no storage reads, because every definition is staged.

### Schema growth

| Per run | A | B | C |
| --- | ---: | ---: | ---: |
| Candidates | 1,391 | 1,395 | 1,395 |
| SmartLinks written | 15,604 | 15,644 | 15,644 |

The four extra candidates are the activation enum, its two variants and the property. A to B shows no
measurable slowdown: validation is 4.1 ms per candidate in A and 4.2 ms in B.

### Time

Medians, with minimum–maximum in brackets.

| | A | B | C |
| --- | ---: | ---: | ---: |
| **Validation** | 5.73 s [5.57–5.85] | 5.85 s [5.51–5.91] | **3.85 s [3.81–4.39]** |
| Validation per candidate | 4.1 ms | 4.2 ms | 2.8 ms |
| Relationship pass | 8.58 s [8.36–8.99] | 8.19 s [8.06–8.42] | 9.42 s [9.25–9.50] |
| Whole guest Commit | 17.1 s [17.0–17.3] | 16.8 s [16.3–17.0] | 16.0 s [15.9–16.7] |
| Total bootstrap | 88.8 s [88.3–90.8] | 86.7 s [83.6–87.1] | 88.9 s [86.4–89.1] |

**Where validation improved, B to C:**

| Span | B | C |
| --- | ---: | ---: |
| `PreparedProducts` | 1,873 ms | 707 ms |
| of which `BindingDispatch` | 1,445 ms | 178 ms |
| `PackageValidation` | 1,258 ms | 682 ms |
| `SubjectPreparation` | 551 ms | 409 ms |
| `InstanceValidation` | 143 ms | 91 ms |

`BindingDispatch` prepares the Holon-level bindings of every candidate. Before #926, that step read each
Rule's key and resolved its describing family again for every subject. Each exact Rule version is now
resolved once per assessment. The fall in this span is consistent with that change, but the
instrumentation does not isolate it from the other changes in B to C. The same function prepares value bindings during `PackageValidation` and
`InstanceValidation`, which is the likely reason those spans also fell, although they have no separate
timer.

Key evidence moved from `SubjectPreparation` to `PreparedProducts`, so the fall in `SubjectPreparation` is
at least partly a transfer. Compare the two together: a median of 2,439 ms per run in B and 1,115 ms in C.

Demand-driven preparation also reduced work: full property preparation fell from 161 visits to 65, because
default values are prepared only for the 13 properties that declare one. Its time was not isolated.

**Why the total did not improve:** the validation saving was offset by about 1.2 s in the relationship
pass, where B and C do not overlap. Both wrote the same links, and nearly all the difference is in the
host calls that create them. #926 does not change that code, so this looks like machine variation, but one
capture per revision cannot confirm it. Time outside the loader ranged from 62.6 to 68.8 s across all
nine runs, which is more than the validation saving.

## Reproduction

From a clean map-holons checkout of the #926 branch:

```sh
nix develop -c bash ../map-dev-docs/docs/core/performance/evidence/2026-12-issue-926/capture.sh
```

The script records capture C from the current branch head; check out `11337af8` on a branch to repeat it
exactly. It skips captures that already exist, so point a copy of the script at an empty directory.

Each directory keeps `metadata.json`, `measurements.json` and `working-tree.patch`. Raw `.log` files are
not committed, so the bootstrap spans and counters are extracted into `commit-observations.json` beside
each bootstrap measurement: [A](a-baseline/bootstrap/commit-observations.json),
[B](b-corpus/bootstrap/commit-observations.json) and [C](c-runtime/bootstrap/commit-observations.json).

**Instrumentation label:** each bootstrap `metadata.json` says `822-v2`, but the guest logs and
`commit-observations.json` report `822-v3`, which is correct. `scripts/measure-bootstrap-performance.py`
hardcodes the older label. All three captures used the same instrumentation, so the comparisons are
unaffected.

## Correctness

Every sampled Commit made the same number of SmartLink attempts (8), and all nine bootstraps completed. The focused activation
sweetest and `npm run sweet:scalar-audit` passed at `3afc6045`; `11337af8` changes only diagnostic wording
and a comment after that. The full `npm run sweetest` and `npm run sweet:rejection-writes` runs passed at
`11337af8`.
