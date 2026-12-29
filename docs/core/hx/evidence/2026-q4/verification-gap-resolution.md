# DAHN: resolution of the three verification gaps

Assessment: **December 21, 2026**. Two criteria are now met; the third is a confirmed delivery gap on the audited path. No production implementation was changed.

| Criterion | Result | Score effect |
| --- | --- | --- |
| SN-13-AC9 — collection exploration and retained paths | Met after interactive browser verification and passing targeted tests | Navigation +1 |
| SN-14-AC9 — singular switching and retained paths | Met after interactive browser verification and passing targeted tests | Navigation +1 |
| SN-40-AC2 — effective available Dance actions | Partial: permission/role filtering absent from audited action-list path | No completion credit |

Navigation & view context changes from **68/73 = 93.2% to 70/73 = 95.9%**. Every other component percentage is unchanged. The 323 original authored bullets still comprise **319 active / 4 superseded**: **218 met, 56 partial, 45 unmet**, with zero remaining verification-only classifications. The 101 delivery/integration-gap rows include partial criteria with delivered subclauses; they are not 101 wholly absent capabilities. No overall percentage is calculated.

## Collection exploration — SN-13-AC9

The production PathNavigator, Path Inspector, Holon Inspector and Table were loaded into a real browser at **760 × 440 px** (the path viewport below its controls was **760 × 410 px**). The reviewer used actual UI controls, row activation, Restore, Zoom to Fit and Actual Size. Semantic references, resolved composition and SDK responses came from the deterministic fixtures adapted from the existing navigator test. No replacement navigation/layout algorithm was introduced in the harness.

The interactive scenario opened root Members → A, traversed onward from A, restored root and activated sibling B. A and its onward child were retained in shifted columns with their occurrence identities and original provenance. Restoring retained A and traversing Second remained usable; B stayed intact. Fit showed both routes, and Actual Size returned to 100%. No rendered contract-violation region appeared. The repeated semantic A subjects had distinct occurrence IDs.

This supplies the previously missing interactive visual check, together with the freshly passing topology/artifact tests. It does not claim a live-conductor, actual Rust selection or production-data round trip. The separate exact remembered-descendant-mode Restore mismatch remains partial at 18 AC4; broad path recoverability does not erase it.

## Singular switching — SN-14-AC9

The second scenario used root First → A → First → another A, then restored root and switched to Second. The new B occupied the canonical right-hand cell. The original A and its descendant were retained in a displaced lower row with stable identities and source provenance. Zoom to Fit showed the two routes. The reviewer restored displaced A, activated Second from it, and returned to Actual Size; root and its newer B branch remained intact. No rendered contract-violation region appeared.

This closes the missing interactive constrained-viewport switching/recovery clause. The full targeted suite also covers repeated alternatives, displaced anchors, mixed axes, stale completions and failure recovery; the browser scenario is not represented as exhaustively exercising every automated fixture.

## Effective Dance availability — SN-40-AC2

The evidence gap is resolved as a **delivery gap**, not as completion. The source trace is:

1. `DahnHolonView.availableDances()` reads `effectiveDescriptor().affordedDances()`.
2. Rust `EffectiveHolonDescriptor::afforded_dances()` returns the prepared `EffectiveAffordsDance` targets; descriptor assembly obtains declared/inherited affordances from `AffordsDance`.
3. The existing `GetAvailableDances` command returns these same descriptor targets.
4. `classifyNodeAffordances()` maps every returned descriptor to an action.
5. `composeNodeActions()` tests local supported interaction (currently LoadHolons), rather than applying agent/role permission filtering.

PR40 explicitly includes effective permission/role filtering in its Scope. Declared/inherited action presentation is delivered; actor-aware availability filtering is absent from this audited listing path. Passing classification/action tests verify the current behavior, not an authorization filter. This finding does **not** assert that backend invocation lacks authorization checks or request weakening any protection.

## Evidence and source currency

- [Structured findings, exact criterion text and test command](verification-gap-resolution.json)
- [Interactive scenario steps and checkpoint observations](verification-review/observations.json)
- [Replayable browser fixture](verification-review/README.md)
- [Nine-file current-main comparison](verification-source-manifest.json)

Seven files were identical to fetched current-main blobs, including the navigator and its Path/Node artifacts plus the action adapter/classifier/composition. The two differing descriptor files add restrictive instance-versioning permission support and related test-fixture completion; the inspected Dance-affordance assembly/reading methods are unchanged. Local commit: `bdad4e15aa4733ac57a2ae642b7107d787bbc15a`. No fresh main checkout was compiled or tested. The manifest uses per-file fetched blob IDs, not an asserted immutable repository-wide main snapshot.

## Targeted automated checks

**7 files / 130 tests passed**, in 17.52 seconds. Files:

```text
runtime/path-navigator.test.ts
visualizers/path-inspector.artifact.test.ts
runtime/traversal-layout.test.ts
map-adapter/classify-node-affordances.test.ts
map-adapter/dahn-holon-view.test.ts
runtime/subject-actions.test.ts
runtime/action-activation.test.ts
```

These tests were run from `host/`, under the matching bundled arm64 Node runtime, using Vitest with `--root ui`. The full exact invocation is in the structured findings. The current fixtures/artifacts were also bundled successfully with the installed esbuild runtime. No dependency installation or runtime source edit was needed.

The 130 tests are a rerun of a subset of the earlier **1,141 passing local tests** and are not added as new distinct tests. The earlier conditional web skip was outside this run. Prior typechecks/schema checks are retained historical evidence; they were not rerun for this assessment-only update.

## Verification boundary

This was agent-operated interactive browser verification and visual inspection, not independent human user acceptance. The browser used production frontend code with deterministic mock semantic/SDK responses, not a live conductor or full application launch. The findings close the specific missing frontend visual exercise in the two authored criteria. The previously documented Restore behavior remains an implementation gap. No production source or normative plan was changed.

## Dashboard and regeneration

[Current dashboard](component-completion-dashboard.html) · [Complete inventory](component-completion-assessment.md). The inventory builder applies this three-row resolution after the earlier source audits and later-design reconciliation, asserting exact text, previous status and previous verification-gap identity. It does not rewrite those historical findings.

Artifact verification checks the unchanged 323 source rows, 319/4 active/excluded split, 218/56/45 status arithmetic, four unchanged design exclusions, zero verification-only rows and all local evidence links. The SVG/text bounds and exported PNG are also checked.

Q1 2027 · Support Arcos → Harvest visualizers → Grow DAHN reuse
