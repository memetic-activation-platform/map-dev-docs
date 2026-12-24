# MAP Queries — Refactor Implementation Plan

Status: refactor plan, December 23, 2026. QRF01 establishes this documentation
area; no refactor runtime delivery is claimed. The
[refactor design specification](map-queries-design-spec.md) owns semantics.
This plan owns implementation sequencing, gates, estimates and evidence.

Tracking: [parent #133](https://github.com/memetic-activation-platform/map-dev-docs/issues/133)
and [QRF01 #140](https://github.com/memetic-activation-platform/map-dev-docs/issues/140).
The [pre-refactor plan](../queries-impl-plan.md) and
[Q4 record](../queries-q4-2026-closeout.md) retain their existing responsibilities.

## Authority and baseline

The separate refactor directory prevents intended new semantics from being
mistaken for implemented behavior. Existing engine/correlated/schema specs
continue to govern the pre-refactor model. Do not amend their semantics merely
because this target exists.

Grounding baseline:

| Repository | Inspected baseline | Meaning |
| --- | --- | --- |
| Runtime | [d7bc24d](https://github.com/evomimic/map-holons/commit/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7) | Query TDL, binding/selector/projection/executor/adapter source and existing test expectations; no new runtime audit. |
| Runtime follow-up | [87fa2ef / PR #919](https://github.com/evomimic/map-holons/pull/919) | Exact-definition cycle guard delivered after the original grounding; do not count #909 again as QRF03 work. |
| DevDocs | [c284e26](https://github.com/memetic-activation-platform/map-dev-docs/commit/c284e2656512967b7e16ae1f468ee6ab3f440356) | Includes accepted PropertySelector design; its runtime refactor is still queued. |
| Decision input | [Issue #133](https://github.com/memetic-activation-platform/map-dev-docs/issues/133) and comments | Provenance for semantic direction and estimate revisions; this specification/plan supersede it as refactor authority when merged. |

Re-ground against the then-current source when authoring each implementation
issue. A source file matching the baseline does not prove every combination is
tested; implementation claims require their own evidence.

The [overall roadmap](https://github.com/memetic-activation-platform/map-dev-docs/blob/main/docs/roadmap/desc-driven-impl-plan.md) warns of stale
historical Query wave/type names. QRF01–QRF08 are this refactor's sequence, not
renumberings of QRY/F/C capability identifiers.

## First-release scope

Included:

- QueryBinding declaration holons and BindingId relationships under the normal
  transient/staged lifecycle, with descriptor TargetBinding = Version. No separate
  token registry, persisted-plan requirement or query-specific version service.
- Fixed BindingRecord/BindingEntry/BindingSchema model, optional names, useful
  defaults, unique explicit aliases and ambiguity-on-use.
- Shared PropertySelector evolution; Input, binding-producing SeedHolons,
  association-preserving Expand; selecting/ordering Project and binding-introducing
  Construct; match Distinct.
- Executor-memory intermediate state, whole-query diagnostics, generated-schema
  artifact ownership, dedicated QueryResult and direct/QueryDance result parity.
- Coordinated source/schema/caller and authored-definition/fixture migration,
  plus representative allocation/retention and result-boundary measurements.

Not included:

- Legacy support, including version-based execution dispatch/rejection machinery,
  automatic saved-definition conversion, installation-wide data migration or
  continued execution of old query contracts.
- Automatic query-fork/revision/fragment-remapping tools.
- General persistent plan catalogs, optimizer/compiler, replay/parameter binding,
  distribution, optional matches, joins, aggregation or value-based Distinct.
- A new generic identity/evolution service, row stream, transport envelope,
  observability framework or per-step trace feature.
- Zero-binding/repeated-binding Project outputs, multiple output holons per
  Construct or arbitrary computed expressions.

Identity within the definition in use and safe declaration reuse are included.
Persisted plans, cross-committed-revision compatibility services and general
copy/remapping tools are deferred. Unsupported copy/import operations must not
silently reuse independently editable declarations.

This is a coordinated source/schema/caller refactor. Update current callers,
authored definitions and fixtures with the operation contracts. Legacy support
can be ignored for this refactor: no compatibility inventory or legacy policy
is a prerequisite to implementation. Ordinary validation of the new contract
still applies. Add compatibility work only for a demonstrated requirement,
with separately grounded scope and estimates.

## Design closure and readiness gates

The design document records the agreed semantic direction without inventing
canonical declarations for unsettled choices. Landing QRF01 does not mark every
dependent unit ready. Close gates through design review in these docs; do not
delegate them as undisclosed implementation choices.

| Gate | State at this checkpoint | Required decision/evidence | Blocks |
| --- | --- | --- | --- |
| D1 Binding identity | Resolved December 23 | QueryBinding holons owned by the logical query; BindingId references use normal transient/staged mutation and descriptor TargetBinding = Version. No forced persistence or new version machinery; see the design identity contract. | No longer a design blocker; QRF02 must implement the declared relationship model. |
| D2 Selector contract | Resolved December 24 | Required PropertyName plus optional SourceBinding -> QueryBinding (0..1, Version-bound); remove SourceBindingName from selectors. No qualifier preserves member-local ElementType selection, including BindingRecord properties, with no singleton inference. Binding-introducing operations create declarations automatically and return authoring handles; optional keyed name lookup obtains the same declaration at authoring time only. | No longer a design blocker; QRF02 implements the selector/authoring migration, reused by QRF04/QRF05. |
| D3 Source contract | Resolved December 23 | Input and SeedHolons are root-only: Input requires one supplied ordinary collection; SeedHolons accepts none. Defer importing match collections and their schemas; reject supplied BindingRecord collections without inferring scope. | No longer a design blocker; QRF04 implements the source contract. |
| D4 Project/Construct declarations | Operation split resolved December 23; declaration details open | Project selects/orders existing bindings; Construct creates one holon per record and appends one binding. Finalize ordered declaration relationships and property-field representation. Wrapper allocation/reuse is internal, preserving upstream state. | QRF05 until declaration details close. |
| D5 Generated artifacts | Resolved December 23 | ExecutionInstance references completed generated Schemas; each Schema references its generating Construct expression. Attach on descriptor completion, including empty input; preserve through member/later failures. Normal transient transaction lifetime; no partial QueryResult or per-step execution holon. | No longer a design blocker; QRF03/QRF05 implement tracking/provenance. |
| D6 Migration scope | Resolved December 23 | Coordinated source/schema/caller and fixture refactor. Legacy support is out of scope for now; no mandatory compatibility inventory, converter, version dispatch or old error-order guarantee. Add support only for demonstrated requirements. | No longer a design blocker. |
| D7 Result declarations | Direct API and Dance failure policy resolved December 24; canonical declarations open | create_execution/run with direct retained-instance access. DanceV2 failures remain HolonError; existing failure envelopes normally have no body. Defer QueryDance failure-time ExecutionInstance access. Finalize canonical result/invocation relationship declarations and inverses. | QRF03 only for remaining declaration details, not deferred failure access. |

Do not block unrelated documentation clarification on all gates, but no runtime
issue is ready while a gate affecting its behavior is open. If a decision
requires new scope, append a dated estimate adjustment and split oversized PRs.
QRF01's carried-forward estimate is not permission to implement runtime code.

## Consolidated PR sequence

All point values are **Planned**, not Defined estimates or delivered actuals.
The repository rubric is 1/2/3/5/8; every proposed unit is below the user's
13-point maximum. A unit exceeding its bounded scope must be split/re-estimated,
not forced into its original score.

| Unit | Deliverable | Points | Dependencies | Status |
| --- | --- | ---: | --- | --- |
| QRF01 | Refactor spec/plan and design/compatibility closure | 3 | — | Documentation established here; gates remain visible for review. |
| QRF02 | Binding identity, names and shared PropertySelector | 8 | QRF01 | Planned; D1/D2/D6 resolved; ground concrete delta before implementation. |
| QRF03 | Execution state and QueryResult on both routes | 8 | QRF02 | Planned; D7 open; D5/D6 resolved. |
| QRF04 | Input, SeedHolons and association-preserving Expand | 5 | QRF02–QRF03 | Planned; D2/D3/D6 resolved. |
| QRF05 | Project selection and Construct materialization | 8 | QRF02–QRF04 | Planned; D4 open; D2/D5/D6 resolved. |
| QRF06 | Complete-assignment Distinct | 3 | QRF02, QRF04–QRF05 | Planned. |
| QRF07 | Known-consumer cutover and obsolete-path removal | 3 | QRF04–QRF06 | Planned; coordinated caller/schema cutover; D6 resolved. |
| QRF08 | Allocation, retention and boundary-cost evidence | 2 | QRF07; capture baseline earlier | Planned. |
| **Total** | | **40 provisional** | | |

### QRF01 — authoritative documentation and closure (3)

Derive a coherent semantic specification and this plan from the discussion;
reconcile current authority, navigation and overlap. Keep accepted behavior
separate from unresolved decisions. No Rust/TypeScript, executable TDL, generated
imports or test-code changes.

Evidence: Core site build, rendered local links/images/anchors, arithmetic,
unchanged existing specs/Q4 artifacts and preservation of unrelated staged HTML.

After the documentation PR merges, reduce #133 to an authoritative-links/tracking
index, preserving decision/impact comments and historical estimate provenance.
Do not prematurely replace its body with links to files absent from main.
The parent update is a post-merge completion action for #140.

Re-estimate if closure needs new subsystem research or cannot remain a coherent
documentation PR. Unresolved gates remain blocking; no behavior is invented to
make the issue appear complete.

### QRF02 — binding identity, names and PropertySelector (8)

One TDL/canonical-name/constructor/resolver migration introduces QueryBinding
holons and required Version-bound BindingId relationships and adapts fixed
record/schema helpers. These are normal transient/staged declarations, not a
new persistence/versioning subsystem. Optional VariableName must agree with the schema; resolve useful
defaults, explicit alias uniqueness and ambiguity on use.

Implement the shared PropertySelector with required PropertyName and optional
SourceBinding -> QueryBinding (0..1, descriptor Version binding); remove stored
SourceBindingName qualification. Reuse ordinary references and resolve the
referenced declaration in the input schema. Preserve unqualified member-local
selection and declared-type validation, including empty input and BindingRecord's
own inherited properties. Do not infer the sole binding or retain a second
runtime name-resolution branch.

Input/SeedHolons/Expand/Construct authoring operations automatically create and
attach their QueryBinding declarations and return convenient output handles.
Normal callers do not manually create declaration holons. Migrate string-taking
qualified helpers and fixture builders to those handles/references/tokens. The
caller audit below does not claim these references already exist. Optional name
convenience uses existing keyed collections and ambiguity checks to obtain the
same declaration, storing its reference rather than a selector name. Its predicate,
order and construction owners change once. Construct field selector shape is
established here before Construct execution; Project selects bindings directly.

Evidence: transient/staged declaration mutation, authored reference identity,
Version target-binding metadata without requiring Commit, repeat invocation and
definition-local public identity invariants; schema/entry shape, malformed and optional names, duplicate aliases,
authoring-name ambiguity, alias-change stability, unnamed declaration selection,
unknown/out-of-scope/wrong-kind source references and empty input; automatic
one-declaration-per-introduction, handle reuse/name lookup without new identity,
normal authoring without explicit declaration creation; existing scalar selector behavior
through declared types.

Re-estimate if generic identity/evolution services are needed, PropertySelector
has already landed, or cross-variable/computed selectors enter scope.

### QRF03 — execution state and QueryResult (8)

Reuse QueryCore's lifecycle, Next walk and errors while moving step state into
memory. Retain whole-query diagnostics. ExecutionInstance references completed
generated Schemas, each with a reference to its generating Construct expression,
using ordinary holonic relationships and transaction lifetime. Keep these links
on failure without publishing a partial QueryResult. Runtime PR #919 has independently delivered the
#909 exact-definition cycle guard; reuse it rather than count that correction
as QRF work.

Rename begin_execution to create_execution (including the single-holon helper
and affected callers): invocation creation/validation produces Pending state,
then run evaluates it. Preserve the ability to retain instance() as an ordinary
holon reference before a consuming run. Introduce required QueryResult
collection/schema links and direct result handle,
then adapt QueryDance success response validation/body in the same PR. Preserve
direct retained-instance access, distinguishing allocated invocations from
pre-allocation validation errors. QueryDance failures use existing HolonError/
transport behavior; failure envelopes normally have no body. Failure-time access
to ExecutionInstance through QueryDance is deferred. Do not require a new
invocation relationship, error payload or transport-state transfer for it.

Establish final result/frame assertions early, using bounded constructed match
inputs before every graph source/operator is migrated. Incomplete new-algebra
paths reject explicitly while under development. Coordinate contract changes
with current callers and fixtures rather than expose a second public engine or
build legacy version routing.

Evidence: empty/nonempty success, same result object on both routes, required
schema, no successful partial result, direct failure-expression context, existing
Dance failure/error behavior without an ExecutionInstance access guarantee, no mandatory
step holons, transaction-bound lifetime; completed schema links/provenance on
empty input, member failures and later-expression failures; no completed-artifact
claim for incomplete descriptor generation or reuse of an existing output type.

Re-estimate if generic Dance/transport or debugger/audit facilities are needed.

### QRF04 — sources and association-preserving expansion (5)

Adapt Bind enumeration into root-only Input, wrap root-only SeedHolons
candidates and evolve ExtendBindings into Expand. Input requires one supplied
ordinary collection; SeedHolons rejects supplied input. Reject either source
as a successor and defer importing BindingRecord collections/their schemas. Reuse acquisition, declared/
inverse relationship resolution, target predicates and original references.
Do not create an interim result carrier.

Evidence: root-only placement and supplied-input validation, rejected imported
match collections (including typed empty collections), duplicates/order, typed empty candidates,
declared/inverse navigation, target-local predicates, no-match drops versus
operational failures, and actual source-to-QueryResult parity on both routes.

Re-estimate if storage access paths, ownership discovery or Holon Evolution
implementation are necessary. Coordinate through their owning plan instead.

### QRF05 — Project and Construct (8)

Implement Project as an ordered selection of existing bindings and Construct as
holon creation plus one appended binding, preserving all input assignments.
Reuse projection.rs's descriptor contract builder and requiredness/absence/
materialization machinery for Construct; add bound-source reads through shared
PropertySelectors. Project and Construct both assemble coherent match records
and schemas. Output-only and combined original/constructed results are sequences
of these operations, not modes of Project.

Evidence: Project subsets/reordering, Construct's preserved input assignments
and appended binding, Construct followed by Project for summary-only or combined
outputs; empty input with resolved schemas/types; exact original references
versus fresh constructed identities; descriptor resolution/generation once per
expression invocation; completed generated-schema registration on ExecutionInstance
and generating-Construct provenance before member construction; failure retention; optional
names and malformed declarations; no implicit deduplication or unwrapping.
Wrapper reuse must not mutate visible upstream state and is not caller-selectable.

The 8-point estimate remains provisional: two dispatch/schema declarations
replace the former combined operator's output modes, while existing materializer
reuse remains. Re-ground the concrete delta before implementation; split or
re-estimate if the additional operator plumbing exceeds this increment.
Re-estimate for arbitrary computation, zero/repeated binding outputs, multiple
holons per Construct or a new descriptor lifecycle service.

### QRF06 — complete-assignment Distinct (3)

Reuse reference Eq/Hash and first-survivor mechanics with complete ordered
assignment keys and schema validation. No separate DistinctBindings surface is
introduced; do not treat the undelivered old C4 as reusable executable behavior.

Evidence: separate equal-assignment wrappers collapse, different book assignments
survive until projection removes book context, repeated wrapper references,
first reference/order, malformed schema/records and equal-valued fresh outputs.

Re-estimate for value equality, subset-key keep-full-record behavior or aggregation.

### QRF07 — known-consumer cutover (3)

Migrate remaining known callers, final response/ElementType assertions and
authored definitions and schema constructors. Retire target-only Expand and
rename/evolve ExtendBindings as Expand; remove obsolete operations and temporary
paths as their callers migrate. Legacy support is not part of this increment.
Each originating code PR already owns its affected fixtures; this is integrated
cutover evidence, not another blanket fixture rewrite.

Evidence: main example counts 2 -> 4 -> 4 -> 3 -> 3 -> 3 -> 3
(Input, Expand, Expand, Filter, Construct, Project, Distinct); author/city
Project/Distinct branch 3 -> 3 -> 2; cross-operation error/empty/identity cases;
updated call signatures, schema declarations and result consumers; no old
operation implementations accidentally retained as a compatibility engine.

Re-estimate for an installation-wide inventory, automatic saved-definition
conversion or required continued legacy execution.

### QRF08 — measurements and release gate (2)

Capture the old pinned baseline before removing the old paths. Compare ordinary
one-hop, fan-out, repeated-source, wide-binding, empty and Project/Distinct
workloads using existing fixtures where possible.

Measure constructed/retained wrapper and schema holons, peak transaction state,
record decoding and descriptor access, boundary bytes where applicable, and
cold/warm elapsed time. Count matches separately from DHT reads. No speedup is
assumed from fewer operation names.

QRF07 code activation does not waive this final release gate. A budget failure
requires a scoped corrective issue/estimate rather than hidden unbounded
optimization in this measurement PR.

## Reuse and overlap

| Current substrate/work | Refactor responsibility |
| --- | --- |
| bindings.rs Bind/ExtendBindings and fixed records | Adapt identity/record helpers in QRF02; reuse enumeration/traversal in QRF04. |
| selector.rs and accepted PropertySelector design | One shared QRF02 migration; scalar predicate/order behavior is not rewritten. |
| projection.rs output contracts/materializer | Reuse in QRF05; reuse materialization in Construct; bound-source reads, appended bindings and selection-only Project are genuine additions. |
| distinct.rs first-survivor Eq/Hash | Reuse mechanics in QRF06; assignment-key semantics are new. |
| QueryCore and QueryDance | Adapt together in QRF03; do not construct another permanent executor. |
| Existing query test executor/fixtures | Evolve expected shape with the originating PR, then verify composed cutover in QRF07. |
| Old C2 selector/C3 projection/C4 distinctness queue | Retain identifiers. If QRF is selected for implementation, ground the corresponding delta here without charging the same behavior twice or silently cancelling old issues. |
| Holon Evolution integration | [Owning plan](../../architecture/holon-evolution-impl-plan.md#delivery-increments) still owns IE2/IE3/IE4 boundaries, saved-key selection and shared freshness; QRF does not introduce another resolver. |

Ordinary unqualified selectors currently target domain members or BindingRecord's
own inherited surface; update affected callers and assertions explicitly when
introducing binding-aware selection. QueryDance today returns a collection and
the runner consumes its execution object; these are real migration boundaries,
not just type-name changes.

## Estimates, exclusions and adjustments

The estimate history is preserved in discussion rather than rewritten:

| Estimate checkpoint | Meaning |
| --- | --- |
| 93 points | Original 20-PR draft; overestimated reuse/transition passes and included extra tools. |
| 60 points | Comparable-scope recalibration against existing implementation. |
| 44 points | Bounded first release after deferring two 8-point toolkits. |
| 40 points | Consolidated sequence; two provisional 2-point savings from shared binding/selector and execution/result migrations. |

Retain 44 if consolidation savings fail concrete diff/test grounding; do not
force delivery into 40. Adding both deferred tools gives 56 provisionally at
the consolidated baseline, or re-ground if overlap/scope changes.

| Deferred tool | Planned points | Boundary |
| --- | ---: | --- |
| Automatic query-fork/revision/fragment remapping | 8 | Public lifecycle semantics remain required, but the general tooling is not first-release functionality. |
| Automatic supported-legacy-definition converter | 8 (historical option only) | Legacy support is out of scope. Re-ground only if a demonstrated requirement arises; this is not an outstanding refactor gate. |

These are relative PR-effort estimates, not days, schedules or delivered actuals.
If selected reference semantics require a new identity system, callers require
new transport, legacy failure-order guarantees need another evaluator, or
performance budgets fail, re-ground and append dated adjustments.

No standalone C3/C4 or PropertySelector estimate is added to QRF; those deltas
are included once. The old Q4 40-point track baseline is historical context,
not a target used to force this estimate.

## Verification strategy

Use existing semantic query units for combinations and existing fixture-authoring/
direct/Dance Sweettest seams for selected real boundaries. Shared runtime is
guest/WASM-reachable; native-only checks are insufficient. Follow the current
repository instructions for schema generation/reference verification, relevant
host/guest checks and fresh conductor artifacts.

Keep tests attached to each bounded implementation change. Do not build another
harness, scan entire stores as reassurance, or claim a green aggregate exercised
an otherwise skipped semantic matrix. Substrate/integrity evidence belongs at
the appropriate conductor boundary.

Verify:

- Required binding/result schemas even when no member exists.
- Declared types, reference identity/context, duplicates/order, optional-name
  consistency, ambiguity and public declaration identity in the definition used.
- Successful-result publication versus retained generated artifacts on failure.
- Former target-only expansion and container Distinct behavior changes; source
  scope and error precedence are not proved by matching successful sample output.
- No invocation state on definitions, no mandatory per-step holons and no
  serialization of bound runtime references.
- Explicit output conversion and query-local retention budgets.

Documentation validation for QRF01 does not constitute runtime/conductor or
performance evidence.

## Provenance and parent issue handoff

The following are historical inputs. The refactor specification and this plan
become the authoritative documents when merged; comments preserve discussion,
not competing live contracts.

- [Image provenance](images/README.md).
- [Design discussion and decisions](https://github.com/memetic-activation-platform/map-dev-docs/issues/133).
- [Repository-grounded impact analysis](https://github.com/memetic-activation-platform/map-dev-docs/issues/133#issuecomment-7932781826).
- [Dedicated QueryResult and deferred step-holon decision](https://github.com/memetic-activation-platform/map-dev-docs/issues/133#issuecomment-7955808000).
- [Consolidated estimate and workplan](https://github.com/memetic-activation-platform/map-dev-docs/issues/133#issuecomment-7998478616).
- [QRF01 enhancement](https://github.com/memetic-activation-platform/map-dev-docs/issues/140).

Older discussion uses SlotId and per-step result-schema relationships. The target
uses BindingId to avoid DAHN Visualizer Slot ambiguity and carries intermediate
schemas in executor memory. Preserve that history without copying contradictory
proposals into normative text.

After merge, the parent issue should retain a concise purpose, these document
links, QRF tracking, gate status and provenance links. Do not delete decision or
impact comments. Implementation status remains in the plan, not in the design
specification or the immutable Q4 closeout.


The dated adjustments below record decisions at each checkpoint. Later entries
supersede earlier gate status and migration assumptions; the current gate table
and PR sequence above govern readiness.

### December 23 adjustment — QueryBinding lifecycle

D1 is resolved: use QueryBinding holons and normal reference/lifecycle rules;
specify Version target binding for declaration references in descriptors. Earlier
language about a chosen persistent identity surface did not authorize persisted
plans, a new namespace/token registry, or committed-revision machinery. Those
are not first-release requirements. The public identity contract applies to the
definition being used; cross-committed-revision compatibility is conditional on
future persistence work. QRF02 remains gated by D2/D6. The provisional total stays
40; re-ground its delta against existing holonic infrastructure rather than add
identity/persistence work back implicitly. #919 is delivered overlap, not new
QRF03 work.

### December 23 adjustment — reuse binding lookup

Binding selection reuses HolonReferences and keyed HolonCollection lookup.
D2 now tracks only the remaining qualifier declarations and effective-name/key
mapping; no new lookup subsystem is authorized. Alias uniqueness and ambiguity
on use remain required, including on empty input. QRF02 remains gated by those
D2 declaration details and D6. The provisional total remains 40 points.

### December 23 adjustment — root-only sources

D3 is resolved: Input enumerates a supplied ordinary collection; SeedHolons
acquires candidates from the focal HolonSpace. Both are root-only and introduce
an initial binding with a schema even on empty results. Importing match
collections and their BindingSchemas is deferred, with explicit rejection
rather than scope inference. QRF04 remains gated by D2/D6. The provisional
total remains 40 points.

### December 23 adjustment — separate Project and Construct

Project selects/orders existing bindings. Construct creates one fresh described
holon per input occurrence, preserves input assignments and appends its binding.
A following Project chooses summary-only or combined outputs. This supersedes
the earlier one-Project/two-form decision without changing closed match carriers.
D4 now tracks concrete holonic declarations, not an author-selectable wrapper
policy. The model image predates this split; its caption and asset notes flag
the superseded panel. QRF05 stays provisionally 8 and the total 40, subject to
re-grounding the two operators' plumbing and shared materializer reuse.

### December 23 adjustment — completed generated schemas

D5 is resolved: ExecutionInstance tracks completed generated Schemas, each
referencing the Construct expression that generated it. Tracking begins after
descriptor completion, including on empty input, and survives member-construction
or later execution failure. Normal Schema component ownership and transient
transaction lifetime apply; no new execution-record type, persistence machinery
or partial QueryResult is introduced. QRF03 remains gated by D6/D7 and QRF05 by
D2/D4/D6. The provisional total remains 40 points.

### December 23 adjustment — coordinated refactor, no legacy support

D6 is resolved. Retire target-only Expand, rename/evolve ExtendBindings as
Expand, and coordinate source, schema, caller, authored-definition and fixture
changes. Check output shape, associations, duplicate handling and downstream
Distinct; migrate plain-reference consumers explicitly where still required.
For now ignore legacy support: no compatibility inventory, legacy rejection/
version-dispatch subsystem, automatic converter, dual execution or old failure-
order guarantee is required. Such work needs a demonstrated requirement and a
separate scope decision. This supersedes earlier rejection-based migration
assumptions and D6 blockers. QRF02/QRF04 remain gated by D2, QRF03 by D7 and
QRF05 by D2/D4. The provisional total remains 40 points; removing speculative
legacy requirements does not constitute a new grounded estimate.

### December 23 adjustment — creation API and Dance failure grounding

Use create_execution followed by run; creation does not evaluate expressions or
optimize a reusable plan. Retain the ExecutionInstance reference before run so
consuming the Rust execution handle need not lose direct diagnostic access.
This evolves the existing begin_execution/instance/run seam rather than adds
another execution API.

Grounding: the Dances design spec sections on request/response, ABI output and
transaction state define Result<DanceResponseReference, HolonError>, successful
ResponseBody and non-fatal DanceDiagnostic. Runtime
`shared_crates/holons_core/src/dances/query_dance_adapter.rs` calls
begin_execution(...).run() internally; `dance_v2_executor.rs` propagates errors
before building a successful response. QueryExecution already exposes instance()
and its run currently consumes the execution handle. These provide the direct
retained-reference pattern, but no Dance failure-time reference channel.

D7 remains open for the QueryDance access mechanism and canonical relationship
contracts. Do not add an error envelope, downgrade failure to success, embed
runtime handles in HolonError, or assume state transfer across host/guest simply
because a local artifact exists. No runtime/TDL changes or transport redesign
are implemented by this documentation update. The provisional total remains 40;
re-estimate if closing D7 requires generic Dance or boundary changes.

### December 24 adjustment — defer QueryDance failure-time instance access

Keep QueryDance consistent with Dance failure behavior: DanceV2 returns
HolonError; existing DanceResponse failure envelopes carry mapped status,
description and original error, normally with body None and no descriptor.
Grounding includes `dances/dance_response.rs::from_error`, guest
`dances_guest/dancer.rs::process_dispatch_result` and the guest adapter's
`create_error_response_envelope`; the wrapper does not imply a successful body.

Defer QueryDance failure-time access to ExecutionInstance. Do not add a
query-specific error envelope, failure response body, DanceInvocation link,
generic transport changes or a diagnostic-access parity requirement. Direct
callers retain their existing instance reference before run; generated-schema
tracking still exists on the instance independently of access through Dance.
D7 now tracks only canonical result/invocation relationship declarations and
inverses. This supersedes the previous failure-access gate. The provisional
estimate remains 40 points; no runtime implementation is part of this update.

### December 24 adjustment — reference-only SourceBinding selectors

D2 is resolved: replace SourceBindingName qualification with an optional
SourceBinding reference to QueryBinding, preserving required PropertyName and
unqualified member-local selection. Names may help authoring lookup, but the
stored selector and executor use only declaration references. There is no
single-binding shorthand, name/reference precedence, or duplicate runtime
selection representation.

Authoring audit against map-holons checkout 87fa2efff386f28f9005e4e377ab06dc51279356:

| Inspected authoring surface | Current evidence | Refactor consequence |
| --- | --- | --- |
| `shared_crates/holons_core/src/query_layer/authoring.rs` | Qualified predicate helper takes a name and expected type; Bind/ExtendBindings constructors take names and return expression references. QueryBinding declarations do not exist yet. | Automatically create/attach declarations in introducing constructors and return convenient handles; qualified selectors use their references. Do not claim these handles already exist. |
| `tests/sweetests/tests/fixture_cases/query_f1_filter_fixture.rs` | PredicateAuthoring qualified_compare/selector_comparison take names; helpers already link predicates/operators/operands using TestReferences. | Add declaration tokens and link selector SourceBinding with the same ordinary relationship-building machinery. |
| `tests/sweetests/tests/fixture_cases/query_c2_qualified_selectors_fixture.rs` and `query_c1_bindings_fixture.rs` | Fixtures assemble whole binding chains and retain expression TestReferences; qualified order/filter definitions carry name properties. | Introducing fixture helpers create declaration holons automatically and retain their tokens/handles for expressions/selectors; update saved test content as current fixtures, with no legacy converter. |
| `tests/sweetests/tests/fixture_cases/query_qry4a_order_paginate_fixture.rs` | qualified_spec/spec_with_qualifier store SourceBindingName. | Accept declaration references; preserve unqualified record-Key ordering coverage. |
| `tests/sweetests/tests/fixture_cases/query_qry4c_projection_fixture.rs` | ProjectionTypes.project accepts an optional source name for property fields. | Move construction semantics to Construct; field selectors reference declarations. Unqualified local property behavior remains explicit. |

The checked-out implementation still carries inline selector properties in
predicate/order/field owners; the authoritative existing DevDocs contract has
already extracted PropertySelector holons. Ground the runtime delta once against
the then-current code, combining that owner migration with SourceBinding rather
than charging it twice. Existing helpers already manipulate definition/reference
graphs; no inspected surface requires retaining runtime name-based selection.
This audit covers the inspected repository surfaces, not unknown external clients.

QRF02 retains its provisional 8 points and the total 40; constructor/declaration
threading is explicit included work, not assumed existing behavior. Re-estimate
if concrete authoring migration exceeds that bound. Remaining design gates are
D4 and canonical D7 declaration details.

### December 24 adjustment — operation-owned declaration creation

The authoring API owns QueryBinding creation: Input, SeedHolons, Expand and
Construct automatically create/attach one declaration when their expression is
authored, and return convenient handles exposing the declaration for later
operations/selectors. Developers do not manually manage binding holons. Handles
wrap ordinary definition references; they are not runtime values, new holon types
or a new builder/registry framework. Reusing a handle does not introduce a binding.

Optional name lookup uses existing keyed HolonCollections and collision checks
to obtain the same declaration; stored selectors remain reference-only.
Preserve optional aliases/default names and unqualified member-local selection.
The spec's end-to-end authoring sketch makes this distinct from runtime schema
and assignment creation. Implement the shared declaration/handle pattern in
QRF02 and use it in QRF04/QRF05 operation constructors as they migrate. QRF02's
8 points and the 40-point total remain provisional; re-ground actual constructor
and fixture changes without silently adding a general fluent authoring system.

### December 24 adjustment — end-to-end developer walkthrough

Add the [query developer-experience guide](query-developer-experience.md), linked
from the spec, query index and Core navigation. It connects automatic declaration
creation/authoring handles to invocation creation/run, schema-aware result
inspection, Project/Distinct/Construct output choices, empty/failure semantics,
repeat execution and the existing QueryDance boundary. Examples are explicitly
illustrative target notation, not executable Rust or another framework/API scope.
No new design gate or runtime implementation is introduced; provisional total 40.

### December 24 adjustment — concrete Rust calls in DX examples

Add the [target Rust API catalog](query-rust-api.md) and replace invented fluent
calls and conceptual result-access functions in the DX guide with those exact
names, argument/ownership forms and return types. Reuse the existing authoring
module, context-bearing constructors, typed query references, literal helpers,
normal relationship reads and consuming run. New binding/result wrappers remain
thin references. The catalog is a concrete contract proposal for implementation,
not a claim the current runtime compiles these target snippets today.

QRF02 owns declaration handles, selector/predicate helpers and shared append
composition; QRF03 owns QueryResult accessors/inspection and create_execution;
QRF04/QRF05 implement their operation-specific append helpers. Concrete Rust
signatures do not resolve all D4/D7 schema relationship declarations. Re-ground
these explicit deltas before code implementation; 40 remains provisional and
is not validated by writing signatures. No general fluent framework, new runtime
record carrier, or Dance failure payload is added. Earlier illustrative-DX
notes are superseded by the exact API catalog for walkthrough calls.
