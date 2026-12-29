# Dance presentation acceptance audit

**Audited December 21, 2026.** This replaces the provisional classifications for
integrated-plan slices 40–42 with source- and test-grounded findings. No production
code or acceptance criteria were changed.

## Current scoring method

The dashboard now counts completed acceptance criteria. The source findings below
are unchanged: PR 40 has 2/4 met, PR 41 has 2/3 met and PR 42 has 2/4 met. With
PR 43 at 0/2, Dance presentation is **6/13 = 46.2%**. The 20% slice calculation
below is retained as historical accounting and is no longer the dashboard score.
LoadHolons contributes directly to completed action and result criteria rather
than an extra workflow point. See the [current criterion inventory](component-completion-assessment.md).

## Result

| Unit | Result | Delivered behavior | Remaining acceptance/scope |
| --- | --- | --- | --- |
| PR 40 — Effective Dance Actions | Partial | Effective Dance metadata drives a selected generic ActionBar; LoadHolons invokes through the semantic MAP pipeline. | Node still hard-codes LoadHolons activation; general activation and permission/role-filtered availability are not established. |
| PR 41 — Single-Holon Dance Results | Partial | The loader response receives ordinary Node selection/composition and a navigable rooted Path Inspector. | No generic pre-execution response-shape dispatch, rightward result occurrence on the invoking path, or Dance-result traversal provenance. |
| PR 42 — Collection Dance Results | Partial | Shared selected Collection Visualizers, typed projections, sorting, retained view state and contextual inspection exist. | Column filtering and a complete generic result-source/provenance path remain; the primary loader path inspects response relationships rather than generically dispatching Dance collection returns. |
| PR 40.a replacement — LoadHolons workflow | Delivered | Canonical action, invocation, ordinary response inspection, diagnostics and result/member inspection. | Its implementation is counted once as a delivered workflow; internal DL slices are not counted again. |
| PR 43 — Scalar and No-Result Dances | Outstanding, unchanged | Outside this audit. | No new completion credit assigned. |

Under the **superseded slice metric**, the Dance component was **1/5 fully delivered = 20.0%**, with three partial
units and one outstanding. That percentage follows the dashboard's explicit rule:
equal weight per named unit, no fractional completion credit for partial units.
The amber segment acknowledges implemented work; 20% is not an estimate of code,
effort or elapsed development. The loader and general slices overlap in reusable
infrastructure, so no claim of independent effort is implied.

## Authority and implementation boundary

- [Integrated plan, slices 40–42](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/space-navigator/space-navigator-impl-plan.md#13-phase-10--dances), including scope as well as the short acceptance lists.
- [Load Holons replacement plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/dancers/data-loader/data-loader-impl-plan.md), which supersedes integrated-plan 40.a. Baseline PR #791 and follow-on PR #796 remain the delivery evidence.
- Local implementation/test snapshot: `bdad4e15aa4733ac57a2ae642b7107d787bbc15a`.
- Current GitHub main was fetched for eight relevant production files. Six were
  byte-identical to the local checkout. `space-navigator-experience.ts` differs
  only in ordinary root-label selection; its result path is unchanged.
  `load-holons-dialog.service.ts` refreshes only after Complete rather than the
  former Complete/Incomplete pair, plus a comment change; its canonical invocation
  and result presentation path remains. These newer changes do not complete the
  missing general presentation behavior. See the [blob manifest](dance-presentation-source-manifest.json).
- Tests below ran against the local checkout, not an updated checkout of main.
  The audit does not assert whole-repository parity with main or a live conductor
  acceptance run. Other dashboard components were not re-audited.

## PR 40 — Effective Dance Actions

| Acceptance criterion | Finding | Evidence |
| --- | --- | --- |
| Raw type hierarchy is not blindly displayed. | Met. | `DahnHolonView.availableDances()` reads `effectiveDescriptor().affordedDances()`; classification converts those results into action metadata. It does not render a raw inheritance tree. |
| Effective available dances drive actions. | Met for effective affordance enumeration; permission/role-filtered availability remains unestablished. | `classifyNodeAffordances()` enumerates available Dances and binds descriptor identities and labels. The audited adapter reads `EffectiveAffordsDance`; the presentation path does not demonstrate agent/role filtering. Disabling unsupported interactions is a capability check, not proof of permission filtering. |
| Node does not need domain-specific action code. | Not met. | `composeNodeActions()` checks `action.dance.key() === 'LoadHolons.DanceType'` and calls `interactions.openLoadHolons()`. Other Dances are presented disabled with a reason. |
| Dance invocation goes through existing semantic MAP operations. | Met for the enabled workflow. | The dialog calls `transaction.invokeLoadHolons()`. The SDK constructs a DanceInvocation with AffordingHolon and Request and invokes `danceV2()`. General activation is still absent. |

Scope also requires directly declared and inherited Dances: the shared descriptor
assembly traverses effective `AffordsDance` relationships, with existing Rust test
sources for direct/inherited ordering and multi-step inheritance. These Rust tests
were inspected, not rerun. The generic selected ActionBar implementation is
delivered; it does not remove the Node activation discriminator.

Production anchors:

- [Effective Dance adapter](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/map-adapter/dahn-holon-view.ts#L48)
- [Classification](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/map-adapter/classify-node-affordances.ts#L33)
- [LoadHolons-specific Node activation](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/node-actions.ts#L81)
- [Semantic invocation](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/map-sdk/src/sdk/transaction.ts#L576)
- [Shared effective descriptor access](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/shared_crates/holons_core/src/descriptors/effective_holon_descriptor.rs#L750)
- [Inheritance assembly and tests](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/shared_crates/holons_core/src/descriptors/holon_descriptor.rs#L114)

## PR 41 — Single-Holon Dance Results

| Acceptance criterion | Finding | Evidence |
| --- | --- | --- |
| Result shape is known from descriptor before execution. | Schema support exists; generic presentation dispatch is not implemented. | Rust `DanceDescriptor.response_type()` and the response-body descriptor exist. The active Node action path binds a Dance reference but does not use a general response-shape contract to choose a result route. The loader uses its known workflow and receives the actual response before presenting it. |
| Normal Node selection/runtime resolution is reused. | Met for the loader response and its inspected members. | `LoadResultPresentation` passes the actual response to `presentResult()`. Space Navigator calls `selectVisualizer()` for kind Node and realizes the selected Node; member inspection uses ordinary selection. |
| No special Dance-result panel is introduced. | Met for normal result rendering; an error/evidence fallback remains. | The normal path replaces the temporary summary with the selected Node/Path Inspector. It does not introduce a separate result renderer. Failed Node selection retains a retry and evidence fallback; that fallback is not the normal result architecture. |

The slice's explicit goal and scope require **a rightward Node occurrence from the
invoking path and Dance-result provenance**. The delivered loader instead creates
a new `PathNavigator` whose root is the response in its workflow presentation.
`TraversalProvenance` currently has `collection-member` and `singular-relationship`
variants, with no dedicated generic Dance-result edge. A rooted response inspector
is useful delivered work, but it is not the complete rightward-production contract.

Production anchors:

- [Dance response descriptor](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/shared_crates/holons_core/src/descriptors/dance_descriptor.rs#L55)
- [Ordinary response presentation](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/app/components/load-holons-dialog/load-result-presentation.ts#L28)
- [Node selection for the response](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/space-navigator-experience.ts#L118)
- [Separate rooted result path](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/space-navigator-experience.ts#L213)
- [Current traversal provenance types](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/contracts/path-navigation.ts#L15)

## PR 42 — Collection Dance Results

| Acceptance criterion | Finding | Evidence |
| --- | --- | --- |
| No separate Dance-result table implementation exists. | Met for the audited result paths. | `ActionResultCollections` calls shared `realizeCollection()` or `realizeProjectedCollection()`. The real Table Collection artifact renders the data; there is no alternate table implementation in that path. |
| Sorting/filtering apply where appropriate. | Partial. | The shared Table artifact sorts typed values and projected rows. Tests verify retained sort state and explicit sorting after producer order. No column-filtering feature is exposed in the audited Table implementation; plan slice 20 remains outstanding. Array `.filter()` calls used internally are not a column-filtering capability. |
| Collection Visualizer selection is reused. | Met. | Shared realization calls `selectCollectionVisualizer()` or `selectProjectedCollectionVisualizer()`, materializes that selected identity and configures typed Value children. Selection/ownership failures remain explicit. |
| Provenance identifies Dance result source. | Partial. | `ActionResultInspection` retains `origin: ActionBinding`, the result binding, role and source element, and tests verify this context reaches inspection. However generic Path provenance remains collection-member or singular-relationship; the normal loader response path follows its described relationships. No general dispatcher attaches the invoked Dance/result contract as traversal provenance for arbitrary collection-returning Dances. |

The helper supports described collections and typed projected rows, including
empty collections. This is implemented reusable collection infrastructure. It
does not establish complete activation of arbitrary holon-collection and
homogeneous-value Dance results based on response descriptors. Filtering is an
explicit remaining acceptance dependency, not a reason to discount working sorting.

Production anchors:

- [Result binding and origin](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/action-result-collections.ts#L23)
- [Shared realization and inspection callback](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/action-result-collections.ts#L115)
- [Shared selected Collection realization](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/realize-collection.ts#L26)
- [Table sorting implementation](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/conductora/resources/dahn-visualizers/table-collection.js#L86)
- [Ordinary collection-member navigation](https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/path-navigator.ts#L559)

## Focused verification

**11 test files passed; 117 tests passed.** Vitest 5.1.0, 3.62 seconds,
using the bundled arm64 Node runtime and jsdom. The active default Node reported
x64; the installed esbuild package is darwin-arm64. No dependency installation,
lockfile edit, application-code change or new test was needed.

Executed files:

- `src/dahn/map-adapter/classify-node-affordances.test.ts`
- `src/dahn/runtime/title-composition.test.ts`
- `src/dahn/runtime/subject-actions.test.ts`
- `src/dahn/runtime/action-activation.test.ts`
- `src/dahn/runtime/action-result-collections.test.ts`
- `src/dahn/runtime/space-navigator-experience.test.ts`
- `src/app/components/load-holons-dialog/load-result-presentation.test.ts`
- `src/app/components/load-holons-dialog/load-diagnostic-presentation.test.ts`
- `src/app/components/load-holons-dialog/load-holons-dialog.test.ts`
- `src/dahn/runtime/collection-activation.test.ts`
- `src/dahn/visualizers/table-collection-visualizer.element.test.ts`

From `host/`, run the bundled arm64 Node with
`node_modules/vitest/vitest.mjs run --root ui` followed by these file paths.
The suite uses source-level fixtures/mocks and real packaged Visualizer artifacts;
it is not a fresh Holochain conductor or desktop browser end-to-end test.
Passing tests establish the exercised behavior, not the absent generic capabilities.
