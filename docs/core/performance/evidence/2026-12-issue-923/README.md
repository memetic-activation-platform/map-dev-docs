# Issue 923 capture: endpoint usability and navigation reuse in Commit validation

**Captured** 2026-12-27 UTC at map-holons `3705e8b1`, from a clean tree, with DevDocs at
`eafc3860`. See [#923](https://github.com/evomimic/map-holons/issues/923) for the change.

This is one capture of the completed work. There is no matching "before" capture, so it does not
support a measured latency improvement. The three kinds of evidence are kept apart:

1. [Measured](#measured) work and time at `3705e8b1`.
2. [Demand change](#demand-change), from regression tests and from earlier captures.
3. [Estimated savings](#estimated-savings), derived from the first two.

## Summary

- An ordinary Commit's navigation now makes 3 link queries, against 76 in the #892 captures. With
  a registry-restored governor it makes none.
- The new endpoint check costs 10 link queries and 10 node reads per Commit, about 18 ms or 4% of
  validation.
- Across package discovery, backend calls for links fall from 228 to 162 (−66, or 29%) and link
  queries from 249 to 191 (−58), against #892. Node reads rise from 121 to 131 (+10).
- The net saving is roughly estimated at 26 ms per ordinary Commit. Total validation time is within
  the range of the earlier captures.
- Bootstrap reads nothing from storage during validation, so it has no reads to save. Its
  navigation work takes slightly more elapsed time.

## Measured

Medians, with minimum–maximum in brackets. Ordinary Commits create one holon, over five runs of
six samples. "Repeated" is the 25 samples after the first of each run.

| Repeated samples | `usage` (computed governor) | `registry-thirtytwo-hit` (restored governor) |
| --- | ---: | ---: |
| Host command | 503 ms [438–683] | 710 ms [625–918] |
| Guest adapter total | 470 ms [408–644] | 556 ms [469–763] |
| Validation | 446 ms [384–615] | 427 ms [340–620] |
| Package discovery | 332 ms [303–512] | 335 ms [271–467] |
| Package discovery backend calls | 162 | 154 |
| Package discovery link queries / node reads | 191 / 131 | 178 / 131 |

The restored workload also transports 32 registry products, so its command total is not
comparable with `usage`. The first sample of each run had validation medians of 485 ms and 573 ms.

**Navigation and endpoint spans.** Work counts were identical in every repeated sample.

| Span | `usage` queries / nodes | `usage` time | Restored queries / nodes | Restored time |
| --- | ---: | ---: | ---: | ---: |
| `Navigation` | 3 / 62 | 56.3 ms [52.9–90.5] | 0 / 62 | 56.9 ms [45.3–73.9] |
| `EndpointDeclarations` | 22 / 0 | 14.2 ms [13.2–28.4] | 22 / 0 | 16.9 ms [13.4–22.6] |
| `EndpointClassification` | 10 / 10 | 18.0 ms [16.1–33.7] | 10 / 10 | 20.6 ms [16.2–28.7] |
| All three | 35 / 72 | 88.5 ms [82.4–152.5] | 32 / 72 | 94.6 ms [75.4–125.3] |

The last row is the median of per-sample sums. The `usage` runs were uneven: their medians for
that row were 87.7, 85.6, 88.1, 106.2 and 112.3 ms.

**Logical counters**, the same for both workloads:

| Counter | Value |
| --- | ---: |
| `navigation_endpoint_resolutions` | 0 |
| `structural_endpoint_resolutions` | 22 |
| `endpoint_declaration_reuses` | 0 |
| `endpoint_classifications` | 22 |
| `endpoint_diagnosis_reuses` | 13 |
| `structural_diagnoses` (all of package discovery) | 107 |

The governor has 11 declared relationships, so 22 endpoints. All 11 are listed in the stored
`SourceOf` index, so navigation resolves no authored source. Thirteen of the endpoint types were
already diagnosed, and classification diagnosed the other nine.

**Bootstrap**, profiled, 1,384 candidates, three runs:

| | Run 1 | Run 2 | Run 3 |
| --- | ---: | ---: | ---: |
| Total | 101.1 s | 101.8 s | 106.1 s |
| `Navigation` + `NameIndexes` | 319 ms | 242 ms | 317 ms |
| `EndpointDeclarations` | 4.7 ms | 4.6 ms | 4.6 ms |
| `EndpointClassification` | 2.2 ms | 2.0 ms | 2.1 ms |

Validation made no storage reads, because every definition is staged. All 392 endpoint
classifications reused an existing diagnosis. Of 1,625 requests for an authored endpoint, 392 were
resolved and 1,233 were served from the shared entry.

## Demand change

**Regression test.** `relationship_preparation_demand_is_exact_for_cold_warm_and_restored_governors`
pins relationship evidence for a fixture with two declared members, three navigation-only members
and three relationship ancestors. It was committed before any production change, so its history is
the exact before and after.

| Governor | `SourceOf`, `SourceType` and `TargetType` reads | Structural diagnoses |
| --- | ---: | ---: |
| Cold | 16 → 7 | 17 → 14 |
| Warm | 0 → 0 | 17 → 14 |
| Registry-restored | 16 → 4 | 16 → 14 |

The remaining cold reads are three `SourceOf` indexes and the two endpoints of each declared
member. Without endpoint classification, the restored governor would need 13 diagnoses.

**Compared with #892.** Both [#892 "after" captures](../2026-12-09-issue-892/README.md) used the same
workload and settings and recorded identical counts. The governor's content (121 definitions) and
11 declared members are also unchanged here, so the counts are comparable.

| `usage`, repeated samples | #892 | #923 | Change |
| --- | ---: | ---: | ---: |
| `Navigation` link queries | 76 | 3 | −73 |
| Declared-member endpoint link queries | 17 | 22 | +5 |
| `EndpointClassification` link queries | — | 10 | +10 |
| **Package discovery link queries** | **249** | **191** | **−58** |
| `Navigation` backend calls | 76 | 3 | −73 |
| Declared-member endpoint backend calls | 14 | 11 | −3 |
| `EndpointClassification` backend calls | — | 10 | +10 |
| **Package discovery backend calls** | **228** | **162** | **−66** |
| Package discovery node reads | 121 | 131 | +10 |
| `RelationshipMember` visits | 14 | 11 | −3 |
| Structural diagnoses | 101 | 107 | +6 |

- A backend call can carry several link queries. Each declared member's two endpoints are now read
  in one call. Calls count link reads only; node reads are listed separately.
- The 73 queries read the `SourceType` of every navigable relationship. The stored index already
  settles that.
- The 11 declared members still need their `SourceType`. Those reads moved out of `Navigation`,
  which is why its reduction is not a saving on its own. The endpoint queries rise only by 5
  because the six endpoint queries for three relationship ancestors are gone.
- Classification adds nine diagnoses and the ancestor change removes three.

**Compared with #812.** The only earlier restored-governor capture is
[#812](../2026-11-16-issue-812/README.md), at an older revision with a smaller schema (112 definitions
and 10 declared members). Its `Navigation` span made 67 link queries, against none here. Its other
totals are not comparable.

## Estimated savings

These are estimates, not measurements.

| Step | Basis | Estimate |
| --- | --- | ---: |
| 73 navigation queries removed | × 0.65 ms per query | −47 ms |
| 5 endpoint queries added | × 0.65 ms per query | +3 ms |
| Endpoint classification added | measured span | +18 ms |
| **Net per ordinary Commit** | | **about −26 ms** |

Treat this as an order of magnitude. The 0.65 ms is this capture's `EndpointDeclarations` cost,
14.2 ms for 22 queries, but those were batched into 11 backend calls. The removed navigation work
made a separate call for each query, so its marginal cost may differ considerably. Dividing the old
`Navigation` span by its query count gives 1.2–1.4 ms, but that also charges the queries with the 62
node reads in the same span, so it is not a clean per-query cost either.

As a rough check, the original #892 capture used the same OS version and core count. Its navigation and
declared-member endpoint spans sum to 121.2 ms [116.8–130.1], against 88.5 ms [82.4–152.5] here
including classification. That is consistent with the estimate, but it is not a controlled
comparison:

- The revisions differ. #834, #866, #902, #909, #914, #916 and other work landed between them.
- Machine load was not controlled, and this capture's runs varied more.
- The other #892 capture, on a different machine, measured 101.9 ms for the same spans.

Validation medians were 456 ms and 380 ms in the two #892 captures and 446 ms here. A saving of this
size cannot be separated from run-to-run variation in the total.

## Follow-up evidence

- **Remaining navigation cost.** With no link queries left, a restored governor still spends about
  57 ms in `Navigation`, loading the content of 62 navigable relationships. Any further saving
  there has to avoid those node reads.
- **Classification for restored governors.** It costs 20.6 ms, about 5% of validation. Prepared
  products could carry endpoint facts to avoid it. #923 leaves the serialized products unchanged.
- **Bootstrap navigation.** The single #892 profiled bootstrap spent 187 ms in `Navigation` and
  `NameIndexes`, against 242–319 ms here. The two are added because navigation is now computed in
  its own span rather than while building the index. The schema has 15 more candidates, and other
  spans in runs 1 and 3 were also slower than in run 2. At most this is about 0.1 s of a 100 s
  bootstrap.

No baseline capture was needed. The counts match their explanations, classification is a small
share of validation, and total validation time is within the earlier range.

## Reproduction

From the map-holons root, inside `nix develop`:

```sh
python3 scripts/measure-commit-manifest.py \
  --output ../map-dev-docs/docs/core/performance/evidence/2026-12-issue-923/after \
  --runs 5 --samples 6 --bootstrap-runs 3 \
  --exclude slot --exclude shared-type --exclude descriptor --exclude new-version \
  --exclude mixed --exclude no-op --exclude graph-only --exclude registry-zero \
  --exclude registry-eight-miss --exclude registry-eight-hit \
  --exclude registry-thirtytwo-affected-schema
```

Each directory keeps `metadata.json`, `measurements.json` and `working-tree.patch`. Raw `.log` files
are not committed, so the bootstrap spans and counters used here are extracted into
[`after/bootstrap/commit-observations.json`](after/bootstrap/commit-observations.json).

## Correctness

`npm run sweet:scalar-audit` and the full `npm run sweetest` passed on the captured revision. Every
sampled Commit wrote the same number of SmartLinks (8) as in the #892 captures.
