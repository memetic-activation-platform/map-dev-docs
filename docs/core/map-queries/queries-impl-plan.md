# Storage-Grounded Query Engine — Forward Implementation Plan

Status: current remaining-work plan, reset December 19, 2026 under
[DevDocs #128](https://github.com/memetic-activation-platform/map-dev-docs/issues/128);
delivery and implementation tracking updated December 29, 2026.
The [Q4 closeout](queries-q4-2026-closeout.md) owns the dated delivery ledger,
infographics and evidence. The [pre-reset plan](queries-impl-plan-history-2026-12-19.md)
preserves completed instructions, estimates and adjustment history. This plan
owns the go-forward queue; it does not replace normative design.

Authority: [engine semantics](query-engine-design-spec.md),
[correlated composition](correlated-query-composition-design-spec.md),
[Query schema](command-dance-query-schema-tdl.md),
[QueryDance adapter](query-dance-adapter-schema-tdl.md), and
[storage boundary](storage-grounded-query-architecture.md).
Loadable sources remain in `map-holons/schema-src/`.

## Delivered baseline

**Core query runtime — foundation delivered: 6 of 6 foundational slices complete.**
QRY0, QRY1, QRY2 and QRY4a–c supply the schema/adapter boundary, execution
records, descriptor-backed navigation, linear chains, transient authoring,
ordering/pagination, identity Distinct and single-source Project. The
[closeout ledger](queries-q4-2026-closeout.md#delivery-ledger) records merge evidence.

Additional delivered capabilities are F1–F4/F6 shared predicates and C1/C2
correlation with qualified Filter/OrderBy. Direct Query and QueryDance share
one engine. Named bindings are original holon references in BindingRecord
collections; BindingSchema is execution-local state, not a new result carrier
or invocation parameter list.

The PropertySelector refactor is delivered by
[PR #924](https://github.com/evomimic/map-holons/pull/924), resolving
[#918](https://github.com/evomimic/map-holons/issues/918). The exact-definition-identity
correction [#909](https://github.com/evomimic/map-holons/issues/909) is also delivered:
distinct keyless transient expressions no longer collide in the Next-cycle guard,
and query identity assertions use exact references.

Composite execution and invocation binding/replay remain unfinished extensions;
they do not reduce the delivered foundation milestone or establish full engine
completion. QuerySubTree schema is not its executor. Single-source Project is
not binding-source Project. Some saved concrete definitions are executable;
this is not general QRY6 binding/replay.

<a id="qry4c--projection-specification-and-materialization"></a>

QRY4c is delivered by [PR #908](https://github.com/evomimic/map-holons/pull/908).
C3 must reuse that implementation and its output contract; the general projection
design and qualifier decisions are accepted, not open grounding gates.

## Work queue and recommended sequence

**Recommended next feature to implement: C3 — binding-source Project**, tracked by
[map-holons #928](https://github.com/evomimic/map-holons/issues/928). Its C1, C2,
QRY4c and PropertySelector-refactor prerequisites are delivered. It completes the
illustrated book/author/city output path. C4 and Search can proceed independently.
F7/F8 need bounded operator-design decisions before implementation. QRY5/QRY6 are
separate extensions; QRY7/QRY8 follow a supported local execution surface.
This is dependency guidance, not a single mandatory serial schedule.

| Unit | Status / gate | Dependencies already delivered | Tracking (updated December 29) |
| --- | --- | --- | --- |
| C2 selector refactor | Delivered | C2, QRY4c | [#918](https://github.com/evomimic/map-holons/issues/918) / [PR #924](https://github.com/evomimic/map-holons/pull/924) |
| C3 | Repository-grounded implementation issue ready; accepted projection design | C1, C2, QRY4c, C2 selector refactor | [#928](https://github.com/evomimic/map-holons/issues/928) |
| C4 | Ready for grounding independently of C3 | C1, QRY4b | This plan; no dedicated open issue found |
| F7 / F8 | Settle pattern contracts before code | F1 and shared operators; neither requires the other | This plan; no dedicated open issue found |
| QRY5 | QuerySubTree schema delivered; runtime planned | Definition/execution scaffold and linear chains | This plan; ground a bounded composite delivery |
| QRY6 | Partial saved-definition substrate; full workflow planned | Query definitions and execution lifecycle | This plan; no dedicated open issue found |
| QRY7 | Planned host coordination | Local engine; reconcile continuation contract with needed QRY5/QRY6 behavior | This plan; define supported distributed slice |
| QRY8 | Planned declarative compiler and later optimization | Executable target expressions; C3 for illustrated multi-binding RETURN | This plan and planner appendix; define supported language subset |
| Holon Evolution integration | Retained cross-track handoff; sequencing and acceptance owned by the Holon Evolution plan | Shared IE2/IE3 navigation boundaries; coordinate IE4 bulk/query and host/guest integration | [Holon Evolution delivery increments](../architecture/holon-evolution-impl-plan.md#delivery-increments) |
| Search | Open consumer integration | Shared Contains/predicates and described collections | [#792](https://github.com/evomimic/map-holons/issues/792) |
| Identity correction | Delivered | Existing reference-layer definition identity | [#909](https://github.com/evomimic/map-holons/issues/909) |

C3 now has implementation issue #928. Rows without a dedicated issue retain the
December 19 tracking snapshot; recheck before creating a follow-on issue. This
update records delivery and tracking without adding scope or estimates.

### QRY-C2 selector refactor — PropertySelector

**Delivered:** [PR #924](https://github.com/evomimic/map-holons/pull/924), resolving
[#918](https://github.com/evomimic/map-holons/issues/918), builds on
[C2 #911](https://github.com/evomimic/map-holons/pull/911) and
[QRY4c #908](https://github.com/evomimic/map-holons/pull/908), implementing the
[Property Selector Schema](command-dance-query-schema-tdl.md#property-selector-schema)
with unchanged [qualified-selector resolution](correlated-query-composition-design-spec.md#variable-resolution-and-qualified-selectors).

- PropertySelector carries required PropertyName and optional SourceBindingName.
  ComparisonPredicate, OrderBySpec and ProjectionField each declare exactly one
  Selector with zero-or-more inverses; their former name properties are removed,
  and imports/bootstrap copies are regenerated from TDL.
- One shared reader follows each owner's Selector and rejects a missing or
  repeated Selector before member reads. Resolution rules, qualification contexts
  and execution-local resolved state are unchanged.
- Authoring constructors and fixtures use the selector graph for Filter, OrderBy
  and single-source Project. Binding-source Project still refuses qualified field
  selectors until C3.

**Delivery evidence:** the existing F1–F4/F6, QRY4a, QRY4c, C1 and C2 behavior
holds with selector-shaped definitions on the direct and QueryDance routes;
missing and repeated selectors fail before member reads, including for empty
input; qualified selectors are still refused outside Filter and OrderBy.

### QRY-C3 — Binding-source Project

**Next action:** implement the repository-grounded
[#928](https://github.com/evomimic/map-holons/issues/928) against delivered
[QRY4c #908](https://github.com/evomimic/map-holons/pull/908),
[C2 #911](https://github.com/evomimic/map-holons/pull/911) and the
[PropertySelector refactor #924](https://github.com/evomimic/map-holons/pull/924), using the
[binding-source design](correlated-query-composition-design-spec.md#project-binding-source-form)
and [general Project contract](query-engine-design-spec.md#project).
The QRY4c and selector-refactor implementation prerequisites are satisfied.

- Accept qualified field selectors, which ProjectionField can already author
  after the delivered C2 selector refactor. All fields in binding-source form are
  qualified; reject mixed forms and qualification without predecessor-provided
  binding scope. Wholly unqualified
  Project remains ordinary projection on BindingRecord's own effective surface.
- Resolve fields against declared variable types before member reads, even for
  empty input. Reuse the structural record reader and QRY4c output construction,
  descriptor preparation/reuse, requiredness, absence and GeneratedSchema rules.
- Materialize only selected values, one output per binding occurrence; preserve
  equal-valued occurrences and order. Project ends scope, publishing no
  ResultBindingSchema. Do not add automatic source references, defaults for absent
  projected values, descriptorless output, or a separate projection subsystem.

**Delivery evidence:** direct/QueryDance three-output book/author/city example;
empty-input contracts; equal-output multiplicity; optional/required presence;
mixed/unknown qualifiers, malformed records and access failures; no partial
successful output; generated-schema failure retention; ordinary Project and
continuation regressions; unchanged definitions/sources and transaction lifetime.
After C3, also exercise qualified Filter/OrderBy, Skip/Limit, and the two
Distinct forms when C4 is available. Verify post-Project qualification fails.

### QRY-C4 — DistinctBindings

**Depends on:** delivered C1 and QRY4b. C2, C3, composite execution and persistence
are not prerequisites. Use the
[assignment identity contract](correlated-query-composition-design-spec.md#distinctbindings).

Add parameter-free expression/schema/authoring/dispatch support. Require a
predecessor binding schema; reject root invocation. Compare each record's
ordered tuple of original bound references using established reference equality.
Retain the first record reference and input order, ElementType and schema.
Do not compare record identity, property values or abbreviated diagnostic IDs;
subset-variable keys remain outside this slice.

**Delivery evidence:** equal assignments in separate records collapse here but
not under ordinary Distinct; repeated record references still collapse under
ordinary Distinct; tuple positions, difficult reference identity cases,
empty scoped collections, malformed records, scope propagation and lifecycle
are covered on the existing unit and direct/QueryDance seams.

### QRY-F7 and QRY-F8 — Pattern operators

**Shared prerequisite:** delivered F1 predicate/operator machinery. F7 and F8
can be grounded independently. The
[string matching design](query-engine-design-spec.md#string-matching-operators)
retains the intended operators but leaves their pattern contracts to settle.

| Unit | Decide before implementation | Delivery evidence |
| --- | --- | --- |
| F7 — Like | Wildcard alphabet, escaping, whole-value/partial scope, empty/invalid patterns and interaction with shared case/Unicode policy | Wildcards and escaped literals, invalid definitions including empty input, case/Unicode behavior, explicit separation from literal Contains and regex |
| F8 — MatchesRegex | Dialect, flags, match scope, empty patterns, Unicode and resource-limit/error contract; suitable host/guest-safe engine | Syntax/flag failures, ordinary/metacharacter patterns, bounded-execution errors and distinction from Like/Contains |

Implement affordances, authored-pattern metadata, validation and execution in
the shared value/operator path. Do not introduce consumer-specific branches or
interpret literal Contains text as a pattern. Reuse existing declarations where
present. New typed value-producing operators are separately tracked by
[type-system #867](https://github.com/evomimic/map-holons/issues/867), not a reason
to reopen delivered Boolean comparison infrastructure.

### QRY5 — Composite execution

**Boundary:** QuerySubTree and ordered Subtree containment are declared; the
local engine still executes linear Next chains. Ground the executor against
[expression semantics](query-engine-design-spec.md#expression-semantics).

Choose a bounded concrete parent behavior, implement subtree entry/exits and
its merge/selection rule, then continue at the parent's Next. Validate topology
and descriptor contracts without confusing containment with sequencing or
allowing child continuation into the parent's chain. Keep runtime state off
reusable definitions.

**Delivery evidence:** direct/QueryDance parity, nested execution and exit
behavior, empty results, invalid topology/descriptors, failure attribution and
stable diagnostics. Original linear-chain execution remains unchanged.

### QRY6 — Saving, invocation binding and replay

**Boundary:** concrete saved query definitions execute in fixtures. Nonempty
invocation parameter bindings are not a delivered facility. QRY3's deferred
scope belongs here; it is not a separate missing implementation unit.

Reconcile [parameter declarations/bindings](query-engine-design-spec.md#parameters)
with bound and unbound saved definitions and execution-ready cardinalities.
Define declaration-to-binding resolution, then deliver saving, runtime binding,
replay and execution-record inspection without changing reusable definitions.
Correlated BindingSchema is not QueryParameterBinding or RuntimeParameters.

**Delivery evidence:** bound/unbound save-and-replay, missing/invalid bindings,
repeated invocation isolation, lifecycle/status and record inspection, direct
and Dance routing, and unchanged concrete transient/linear-chain behavior.
Ground any unresolved declaration/argument contract before implementing it.

### QRY7 — Distributed coordination

Use the [distributed retrieval concept](dist-query-concept.md),
[architecture](query-arch.md), and
[engine distribution boundary](query-engine-design-spec.md#distributed-boundary)
to define a supported host-coordinated slice: delegation, cross-HolonSpace
continuation, fanout tracking and result merge. Reconcile needed continuation
and parameter contracts explicitly; do not presume all future local extensions
must be completed first or put cross-space orchestration in the shared engine.

**Delivery evidence:** scoped/authorized delegation, continuation and fanout
lifecycle, merge/multiplicity rules, partial failures and local-only regression.
Specific protocol/merge decisions remain grounding gates, not delivered behavior.

### QRY8 — Declarative compilation and optimization

The [planner appendix](declarative-query/query-planner-algebra.md) is future-facing
compatibility material. Define a supported OpenCypher/GQL subset and its
MAP label/type/relationship mapping; do not promise a full standard implementation.

1. Parse and validate through descriptor-backed semantics, producing a logical
   query with an explicit graph/input scope and output contract.
2. Lower to supported Query/QueryExpression plans and existing collection-based
   execution. C3 supplies the illustrated multi-binding RETURN materialization;
   do not treat the property-read helper as its implementation.
3. Add optimization only with valid executable alternatives: starting candidates,
   traversal order and predicate placement informed by available access paths,
   cardinalities and costs. No correctness-preserving physical implementation
   means no optimization claim.

**Delivery evidence:** compile supported patterns/predicates/output; reject
unsupported syntax/semantics explicitly; prove alternative-plan equivalence for
scope, multiplicity and observable semantics, including required ordering and
failures. Book-first and author-first sample agreement alone is insufficient;
record counts do not measure DHT calls or cost. Both compiled and authored plans
use the same runtime, not a new row-stream executor.

### Holon Evolution query integration

Retain the SeedHolons/Expand adoption and IE4 transport/bulk/query handoff from
the pre-reset plan. The [Holon Evolution implementation plan](../architecture/holon-evolution-impl-plan.md#delivery-increments)
owns sequencing, current integration boundaries and acceptance; this remains
cross-track work rather than an additional completed foundation slice.

As the shared IE2/IE3 boundaries become available, adopt their resolved exact
collections through the existing navigation/reference services. Coordinate IE4
host/guest and bulk/query integration, selected-version saved-key matching and
shared freshness behavior. Preserve typed inputs, authored staged references,
order/multiplicity and permitted cache reuse; RequireFresh must refresh both
collection and resolution evidence. Do not add a Query-local resolver or a new
schema freshness parameter.

**Delivery evidence:** the owning plan’s branching settlement, retraction,
inverse nonparticipation, root-versus-selected properties, repeated occurrences,
explicit history, operational failures and cold/warm transport checks. Preserve
exact relationship and lineage-selection rules under that plan’s authority.

### Consumer integration and hardening

- **Search [#792](https://github.com/evomimic/map-holons/issues/792):** collection-
  afforded Search Dance, eligible-property discovery, synthetic ordinary queries
  and UI/freshness/stale-response behavior. Delivered QueryDance is a different
  adapter. Do not invent a Search expression or reimplement predicates.
- **Identity [#909](https://github.com/evomimic/map-holons/issues/909) — delivered:**
  exact definition identity in cycle detection and exact-reference test assertions.
  Retain regressions proving distinct keyless expressions run while real cycles
  still fail; this is no longer an open correctness task.
- **Predicate resource policy:** F3 introduced no depth/resource limit or shared-
  subgraph memoization. Capture a bounded policy/evidence requirement before
  claiming protection from repeated branching work. Root versus child
  classification error distinctions remain as recorded in the historical plan.
  This is an explicit unscheduled hardening concern, not a new numbered slice.

## Verification and grounding rules

Each issue should name its current code baseline, authority sections, delivered
prerequisites, remaining decisions, scoped changes and evidence. Use existing
schema generation, query authoring, units and direct/QueryDance Sweettest seams;
do not defer route parity or failure-lifecycle evidence to a later slice.

Verify empty-input definition validation, declared-type selectors, original
references, order/multiplicity, schema propagation/termination, invocation
isolation, unchanged definitions and source data, and no successful partial
results on failure. Shared runtime changes need guest/WASM reachability checks;
ordinary native-only units do not establish guest compatibility.

Follow map-holons repository instructions for focused schema/unit/host/WASM and
conductor runs. The latest reviewed CI run skipped dance; record focused runtime
results or a specific limitation instead of claiming a green aggregate ran the
semantic matrix. This documentation reset ran no runtime tests.

## Tracking and history

Keep QRY0–QRY8, F-series and C-series identifiers stable. No new estimates are
assigned here. The original append-only Planned Dev Points and dated adjustments
remain in the [historical plan](queries-impl-plan-history-2026-12-19.md#tracking-convention).
Append dated adjustments when scope is re-estimated at grounding; do not rewrite
old estimates or treat historical roll-ups as remaining work. F5 Between is
retired: express ranges with AllOf and ordered comparisons. General projection,
C1/C2 and F1–F4/F6 must not reappear as undelivered prerequisites.
