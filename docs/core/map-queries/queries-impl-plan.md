# Storage-Grounded Query Engine Implementation Plan

Status: current implementation plan.

This plan delivers the descriptor-aware `QueryExpression` engine on top of the
completed storage-layer algebra. It implements the normative design in
[query-engine-design-spec.md](query-engine-design-spec.md), the schema in
[command-dance-query-schema-tdl.md](command-dance-query-schema-tdl.md), and the
storage boundary in
[storage-grounded-query-architecture.md](storage-grounded-query-architecture.md).

The loadable schema sources are not in this documentation repository. They are
owned by the corresponding package directories under
`map-holons/schema-src/`.

The previous query-plan model has been superseded. Its completed work remains
delivery history, but no new implementation should target its retired types.

## Current Delivery Checkpoint — 2026-11-04

The seven retained query-design commits have been reconciled against merged
`map-holons` behavior, including recursive predicates in PR 849. The F1/F2/F3
sections below retain their original slice boundaries and design decisions;
statements about flat-only composition describe the F1 delivery, not the current
engine. Historical Planned Dev Points remain estimates, not current status.

| Slice | Delivered capability | Merged implementation |
| --- | --- | --- |
| QRY-F1 | Typed `LiteralOperand`, operator operand metadata, Unicode 17.0.0 Contains, Filter and both expansion attachments, declared-ElementType resolution, flat AnyOf and transient construction helpers | [PR 827](https://github.com/evomimic/map-holons/pull/827), completing the stack from PRs 819 and 821 |
| QRY-F2 | Equals through the shared predicate path; enum invocation compares represented tokens while authored literals retain membership validation | [PR 840](https://github.com/evomimic/map-holons/pull/840) |
| QRY-F3 | Recursive Not, AllOf and AnyOf; shared constructors, whole-tree validation, ancestor-path cycle detection and eager evaluation | [PR 849](https://github.com/evomimic/map-holons/pull/849) |

### Current execution contract

- `Filter`, `SeedHolons.SeedPredicate`, and `Expand.ExpansionPredicate` use the
  same validator and evaluator on the direct and QueryDance routes. Attachments
  filter the expansion result once; the earlier QRY2 blanket refusal is retired.
  Misplaced attachments and multiple singleton targets remain errors.
- Selectors resolve on the collection's declared ElementType, including inherited
  declarations. Definition validation precedes candidate reads even on empty
  input. Filtering preserves order, duplicate occurrences and ElementType without
  modifying definitions or revalidating stored conformance.
- Contains and Equals are the executable comparison operators. Contains uses
  pinned Unicode 17.0.0 full default case-fold tables, with CaseSensitive available
  through operator metadata; Equals retains case-sensitive string equality.
  Equals executes for string, integer, Boolean, enum and bytes where the actual
  ValueType affords it. Canonical bytes does not acquire an Equals affordance merely
  because bytes execution exists.
- Recursive validation visits children depth-first in authored order. Missing or
  multiple Not children use the ordinary singleton errors; empty groups and cycles
  produce `InvalidParameter`. A non-predicate composite child produces
  `WrongDescriptorKind`; a genuine unsupported predicate subtype or comparison
  operator produces `NotImplemented`. Repeated/shared children are legal unless
  they repeat a definition on their own ancestor path.
- Evaluation is eager in authored order. A decisive sibling cannot conceal a
  required-value absence, access failure or representation error. An absent
  optional property is false at the leaf; its negation is true.
- Authored literal type D must equal or extend the operand's required type R by
  identity. Representation and value-semantics checks apply to both types, once if
  identical; configured constraints are evaluated once through D, which inherits R's.
  Enum membership is checked here, while resolved and binary enum Equals compare
  represented tokens without implicitly rechecking membership. An undeclared
  stored token therefore compares unequal to a valid literal; a non-enum stored
  representation still fails.

### Remaining boundaries and evidence

Predicate validation calls the shared `ValueDescriptor::validate_literal`, delivered by
Validation Track C3 ([issue 811](https://github.com/evomimic/map-holons/issues/811)).
String-length, byte-length, and signed numeric-range constraints are evaluated, inherited
contributions included. `Length16k` is attached to the canonical string type, and ordinary
Contains and Equals literals conform to it. A well-formed applicable constraint without an
evaluator still fails with `UnsupportedValueConstraint`; pattern, item-count, and
unique-items constraints remain in that category. Evidence: the F1 filter fixture and the
query contract cases cover Filter, SeedPredicate, and ExpansionPredicate on the direct and
QueryDance routes, including empty input.

The collection-afforded Search Dance and its consumer integration remain owned by
[issue 792](https://github.com/evomimic/map-holons/issues/792). No Search-specific
expression, command or constructor was added. QRY-F4 onward remains future work;
in particular, metadata or a declared affordance does not make LessThan executable
through the predicate path.

PR 849 adds no recursion-depth limit, shared-subgraph memoization or execution
resource policy. A shared child is resolved and evaluated per occurrence/path, so
repeated branching can produce exponential work. Root predicate classification
also retains the earlier behavior: a non-predicate root fails with
`NotImplemented`, whereas non-predicate composite children receive
`WrongDescriptorKind`. These are implementation boundaries to consider in future
hardening, not new capabilities claimed by this reconciliation.

Review baseline: the query implementation delivered by merge
[`0c7372f3`](https://github.com/evomimic/map-holons/commit/0c7372f300f2aa16a686918096238135f1b869fe),
also present in the current PR 846 branch. Source review anchors (in `map-holons`):

- `schema-src/query/schema.tdl`: canonical child relationships, cardinalities,
  ordering and inverses.
- `shared_crates/holons_core/src/query_layer/{predicate,authoring,query_core}.rs`:
  validation/evaluation, transient constructors and execution lifecycle, including
  unit cases for shared children, cycles, errors on decisive branches and empty
  input.
- `shared_crates/holons_core/src/descriptors/value_descriptor.rs` and its value
  implementations: shared operator resolution and enum invocation/validation.
- `tests/sweetests/tests/fixture_cases/query_f1_filter_fixture.rs`,
  `query_f2_equality_fixture.rs`, and `query_f3_boolean_fixture.rs`: direct and
  QueryDance coverage, attachments, definition immutability and failure lifecycle.
  Required-absence and invalid stored-representation cases under composites are
  unit coverage; Commit rejects such data before sweettest query execution.

The enum invocation regression withdraws variant declarations after resolution and
proves that execution does not consult them. It does not establish a general
zero-descriptor-read count for every operator or binary convenience call.

This checkpoint records source and merged-PR review, not a new runtime test or
performance run. Descriptor acquisition changes on PR 846's branch do not change
these predicate contracts and are not prerequisites for the delivered F1–F3 status.

## Delivery Rule

Each slice preserves this end-to-end model:

```text
Direct: Query + focal HolonSpace + optional collection reference/bindings -> QueryExpression
  -> QueryExpressionExecution -> HolonCollection

Dance adapter: DanceInvocation -> QueryDanceRequest -> Query
  -> the same direct execution path
```

Collection holons are the default operand and result carrier, passed as
`HolonCollectionReference` at execution boundaries and viewed as a runtime
`HolonCollection` only when members must be inspected. Query definitions are
reusable; all focal-space context, input, result, status, and resolved-binding
state is runtime state. Storage is accessed only through the published storage
algebra.

## Tracking Convention

Estimated Points are append-only; scope changes are dated adjustment rows.
When a planned slice is retired, superseded, or re-estimated, retain its
original tracker estimate and append a dated positive or negative adjustment
row. This preserves historical weekly estimates while making the current scope
change explicit.

## Delivery Sequence

### QRY0 — Delivered query schema extraction

QRY0 established `query/schema.tdl` and `query-dance/schema.tdl` in the
ownership-based `map-holons/schema-src/` layout. They replace the retired
Core-owned query schema source.

The new schema must use the current TDL 2.0 declaration style and depend on the
current Core schema: `MAP Query Schema-v0.0.2` depends only on
`MAP Core Schema-v0.0.7`, while Core has no dependency on Query.
It defines `Query`, `QueryExpression`, `QuerySubTree`, query parameter
declarations and bindings, `ExecutionInstance`, and
`QueryExpressionExecution`. The separate `MAP Query Dance Adapter Schema-v0.1.0`
depends on Dance, Query, and Core, and defines `QueryDance`,
`QueryDanceRequest`, and `QueryDanceResponse` using Dance's generic
`AffordsDance` / `DanceAffordedBy` affordance pair. QueryCore remains an
internal direct-execution module of `map-query-schema`; it is not a QRY0 schema
package or a public direct-caller API.

Package verification loads Core and Query in separate committed transactions;
QueryDance is then loaded after Core, Dance, and Query have each committed.
This slice did not implement query execution behavior.

### QRY1 — Query definition and runtime-state scaffold

Introduce the direct query-execution seam over the TDL-backed `Query`,
`QueryExpression`, `QuerySubTree`, `ExecutionInstance`, and
`QueryExpressionExecution` types and relationships. The Query–Dance adapter
then maps `QueryDanceRequest` into that seam and returns a `HolonCollection`
response without making the engine depend on Dance types.

This establishes the reusable-definition/runtime-execution boundary before
operator behavior is added. It must preserve `InitialInput` collection-holon
identity through QueryCore rather than unpacking members into a replacement
carrier, and record the Dance `AffordingHolon` as the execution focal space.

### QRY2 — Descriptor-validated seed and expand

Status: delivered, including linear `Next` chaining. The predicate-attachment
refusal below records the original QRY2 boundary; F1 subsequently replaced it with
shared evaluation. See the current delivery checkpoint above.

Implement `SeedHolons` and `Expand` as concrete `QueryExpression` types.
`SeedHolons` is a root-only, parameterless source expression: it derives the
execution focal `HolonSpace` and performs `Expand(FocalSpace, Owns)`, preserving
traversal order and duplicates. A root `Expand` instead requires an explicit
`HolonCollectionReference`; non-root `Expand` receives its predecessor result.
QRY2 declares abstract `QueryPredicate` plus optional
`SeedHolons.SeedPredicate` and `Expand.ExpansionPredicate` as forward-compatible
payload hooks, but provides no concrete predicate form or predicate evaluation.
They are definition payloads, not collection inputs. Until predicate evaluation
is supported, each expression reached through the root or `Next` must reject
attached `SeedPredicate` or `ExpansionPredicate` payloads with
`HolonError::NotImplemented`, rather than silently return unfiltered members.
Check both attachment names by presence regardless of operator kind or attachment
count, after enforcing the root-only `SeedHolons` contract. The refused step and
instance fail without a step result or execution result; previously completed
steps retain their status and results. See the
[unsupported predicate contract](query-engine-design-spec.md#unsupported-predicates-and-execution-outcomes).
For each source member,
`Expand` calls the existing
`HolonDescriptor::allows_relationship(requested_name)` helper, then calls the
storage-layer expansion operation using the relationship it returns. It
propagates the helper's ordinary errors rather than adding a query-specific
descriptor-validation phase, and converts decoded SmartLinks into
`SmartReference` collection members. It preserves duplicate occurrences and
traversal order.

### QRY3 — Parameter binding deferred to QRY6

Retain this identifier for tracking history. Separate parameter declarations,
invocation binding resolution, and bound/unbound saved-query behavior are now
QRY6 scope, not prerequisites for transient query authoring.

Until separate runtime binding is supported, `QueryReference::begin_execution`
rejects any nonempty invocation binding list with `HolonError::NotImplemented`
as its first operation, before root/input validation or creation of an
`ExecutionInstance` or `QueryExpressionExecution`. No execution records are
created for this rejection. Empty binding lists proceed through ordinary
execution. QueryDance forwards `RequestParameters` to this same entry point;
it does not implement an alternative binding check. Its Dance ingress validation
still precedes entry into QueryCore. The direct single-holon helper also delegates
binding rejection to this entry point. QRY6 replaces this transitional refusal
with the target binding contract.

### QRY4a — Transient query authoring, ordering, and pagination

Author `Query` and concrete `QueryExpression` holons as transient definitions,
attach concrete holonic arguments, and execute through direct QueryCore and
QueryDance without staging or committing the query graph. Keep execution
status, input, and results on separate runtime execution records.

- `Expand` retains its existing concrete relationship-name argument.
- `OrderBy` relates directly to one through five `OrderBySpec` holons through
  an ordered relationship. Each spec carries a required string-valued
  `PropertyName` with no default and required enum properties with
  descriptor-defined defaults. Resolve the selected name against each input
  holon's effective property surface at execution time.
- `Skip` and `Limit` carry concrete nonnegative count properties on their
  expression holons, applied to the current collection's occurrence sequence.

Implement the [OrderBy contract](query-engine-design-spec.md#orderby) and
[holonic schema](command-dance-query-schema-tdl.md#orderby-spec-schema).
Use existing descriptor-backed integer/string comparison support and loaded
schema affordances; reject unsupported domains. Preserve stable ordering,
duplicate occurrences, authored chain order, collection-reference identity
between steps, and the existing failure contract.

Provide the narrowly scoped construction support needed to assemble these
transient graphs. Implement the [concrete count schema](command-dance-query-schema-tdl.md#skip-and-limit-schema)
and [pagination boundary semantics](query-engine-design-spec.md#skip-and-limit). No concrete-syntax parser or custom non-holonic
argument carrier is required.

The delivery proof is an authored transient `Expand -> OrderBy -> Skip -> Limit`
query producing expected collections through both execution routes. Cover
multiple authored argument configurations without requiring query persistence
or separate invocation parameter binding. Selector-name resolution is part of
expression execution and is not the deferred parameter binder. Keep unsupported
predicate attachments rejected. `Distinct` and `Project` remain separate follow-ons.

### Selector-resolution adjustment — 2026-10-01

OrderBySpec selects a property by required string-valued PropertyName rather
than a Property relationship to a particular descriptor. Align the executable
TDL and regenerate loader artifacts; update authoring helpers and both Direct
and QueryDance fixtures. This follows the authoritative
[name-selection policy](query-engine-design-spec.md#name-selection-and-execution-time-descriptor-resolution)
and does not introduce invocation parameter binding or decide saved-query forms.

Cover independently valid types declaring distinct same-named PropertyTypes:
accept them when they resolve to the same effective ValueType identity, and
reject incompatible value descriptors even when values are absent. Retain
undeclared-name rejection, per-member requiredness and value validation,
including singleton and non-decisive keys, and unchanged-definition assertions.
Cover missing/non-string PropertyName arguments on empty input, valid five-spec
and invalid zero/six-spec boundaries, and read-only enum-default failure paths.
A former same-name/different-PropertyType-identity rejection test is superseded
by these name-resolution and value-compatibility tests.

### QRY4b — Identity-based distinctness

Implement the [Distinct contract](query-engine-design-spec.md#distinct) and its
[parameter-free schema](command-dance-query-schema-tdl.md#distinct-schema).
Duplicate detection uses the existing `HolonReference` equality contract; no
query-specific equality or identity normalization is introduced. The first
occurrence of each identity survives as its original reference value, retained
occurrences preserve input order, and the result is a new collection holon.
Any optimized duplicate detection must agree with reference equality. Do not
substitute content equality or a diagnostic-string identity key.
Property/value-based distinctness is outside this delivery.

Add `Distinct` to the executable Query TDL and regenerate canonical loader
artifacts through map-schema. Recognize and dispatch it through the existing
QueryCore transformation lifecycle on both direct and QueryDance routes,
preserving caller-owned definitions and reference bindings.

Cover empty, singleton, all-unique, adjacent and separated repetitions,
all-identical input, equal-value/different-identity members, and composition
with Expand, OrderBy, Skip, and Limit. Verify first-occurrence reference
retention, stable order, new result-collection identity, required root input,
and ordinary execution failure attribution. Cover the reference equality
boundaries for phases, transactions, and owning spaces; use unit tests for
identity combinations that runtime collections cannot legitimately contain.
Use the existing reference-layer equality described in the
[Distinct identity contract](query-engine-design-spec.md#duplicate-identity),
including Space Manager instance identity for local IDs. Cover equal and
unequal external references according to existing reference equality without
resolving remote targets. ExternalId routing and resolution are outside QRY4b;
do not introduce query-specific equality or tests that depend on remote-target
equivalence.

QRY4b also carries two regression tests deferred from the QRY4a OrderBy
delivery in [map-holons PR #767](https://github.com/evomimic/map-holons/pull/767).
They are coverage gaps, not demonstrated runtime defects:

- The read-only effective-value accessor propagates an authored-value read
  error even when a usable descriptor default exists. Where the fixture permits,
  verify that default resolution is not attempted after the read error.
- An OrderBySpec type declares a valid required string-valued `PropertyName`
  and supplies its value, but omits the `SortDirection` declaration. Other
  fixture prerequisites are valid. Assert `DescriptorDeclarationNotFound`
  identifies `SortDirection`, rather than accepting a failure on `PropertyName`
  or silently using an ascending default.

### QRY4c — Projection specification and materialization

Define the projection specification and materialized output structure, then
implement `Project` with a concrete holonic projection specification attached
to the transient expression. Settle
selected property naming, materialized property values and their type
information, missing-value behavior, retained source identity if any, and how
the output fits the collection-based execution contract before implementation.

Resolve property-name selections at execution time through shared descriptor
facilities, following the query-wide name-selection policy. Treat `Project` as explicit
materialization, not as a replacement for `HolonCollection` navigation.
The projection field contract must also admit the optional `SourceBindingName`
qualifier that QRY-C3 (below) uses to read values from correlated binding records.

### Delivery-boundary adjustment — 2026-09-27

The initial proposal to combine QRY3 binding with QRY4a is superseded:
**QRY4a** now delivers transient authoring, ordering, and pagination;
**QRY3's runtime binding work moves to QRY6**, alongside saving and replay.
QRY4b retains identity-based distinctness and QRY4c retains projection.
QRY5–QRY8 retain their identifiers. These are intended PR boundaries; only
QRY4a's issue is currently requested. Retain original tracker estimates and
use dated adjustment rows for any later re-estimation.

### Filtering delivery adjustment — 2026-10-06

Restore the full Predicate design while delivering executable support in small
increments. This replaces the earlier requirement to finish every operator
arity and Boolean composition form before delivering useful filtering.
The [shared Predicate model](query-engine-design-spec.md#shared-predicate-model-and-schema-contract)
is the semantic foundation for every increment; implementation deferral does
not remove a form from that model or permit a competing representation.

Use `QRY-F1` onward for the filtering sequence below without renumbering
QRY0–QRY8. These are planned delivery boundaries, not claims of completed work
or assigned GitHub issues. Ground each issue against current code before
implementation. Planned estimates are recorded below; no tracking-sheet values
are changed by this plan.

The first slice establishes generic construction, validation, evaluation, and
query integration with Contains. Subsequent slices mostly add operators through
that machinery; recursive Boolean evaluation is one separate extension.
Neither a generic Predicate Editor nor Space Navigator UI is a backend
prerequisite. Guest/storage pushdown is also a later optimization, not a gate
on correct local evaluation over a materialized collection.

#### Planned Dev Points — 2026-10-06

Estimated with the repository's `estimate-dev-points` rubric against this plan
and the query-engine design specification. These are Planned PR-chunk estimates,
not issue-grounded Defined estimates or delivered actuals. Re-estimate when each
issue is grounded; retain this dated baseline when recording adjustments.

| Unit | Lifecycle phase | Estimate | Rationale | Re-estimation trigger |
| --- | --- | ---: | --- | --- |
| QRY-F1 — Shared scalar filtering with Contains | Planned | 8 | Cross-cutting foundation: operand schema/metadata, generalized invocation, leaf evaluation, three query entry forms, and index-preserving collection execution. Operand representation, Unicode policy, and occurrence coverage remain uncertain. | Grounding reveals an independent collection/index redesign, broad compatibility migration, or SDK/UI scope; decompose before implementation if these cannot remain one coherent PR. |
| QRY-F2 — Equality through the Predicate path | Planned | 3 | Reuses existing equality execution, but adapts metadata and validates typed operands across several scalar domains through the new predicate path. | F1 does not provide reusable typed operand dispatch, or equality expands beyond currently supported scalar domains. |
| QRY-F3 — Recursive Boolean composition | Planned | 3 | One cohesive schema/evaluator extension with recursive construction, structural validation, and nontrivial error/short-circuit tests. | Composition requires a broader graph-validation framework, depth/resource policies, or changes to the specified validation semantics. |
| QRY-F4 — Ordered scalar comparisons | Planned | 3 | Reuses ordering primitives while adding three related comparison operators, affordances, metadata, and boundary/type tests. | New ordering domains, coercion, locale collation, or incompatible descriptor behavior enter scope. |
| QRY-F5 — Multiple authored operands with Between | Dropped (2026-11-18) | — | Dropped: bounded ranges compose ordered comparisons under AllOf. See QRY-F5 below. | — |
| QRY-F6 — Additional string operators | Planned | 2 | StartsWith and EndsWith follow the Contains pattern and reuse its settled text policy; focused metadata and semantic tests. | Prefix/suffix matching cannot reuse the text policy or requires new normalization/index behavior. |
| QRY-F7 — Wildcard matching with Like | Planned | 3 | A bounded new pattern contract and matcher with escaping, match-scope, Unicode, and error tests; predicate integration is reused. | Wildcard syntax grows into a richer pattern language, or execution requires a new shared pattern runtime. |
| QRY-F8 — Regular-expression matching with MatchesRegex | Planned | 5 | Requires regex dependency/runtime compatibility decisions, dialect and flag contracts, execution bounds, and error mapping in addition to operator integration. | No suitable engine supports the required host/guest targets, or requested dialect features require custom execution/isolation. |

**Roll-up: 30 Dev Points**, the sum of the eight proposed PR chunks. This is not
a separate track-level estimate or a calendar forecast. Dropping QRY-F5 on
2026-11-18 removes its 3 points from the remaining work; the baseline is
retained as recorded.

Assumptions: QRY-F1 supplies genuinely reusable schema, operand invocation,
validation, and query integration; later chunks do not repay that foundation.
Existing descriptor/equality/ordering facilities are reused. Each operator
increment includes its necessary schema artifacts, focused documentation, and
unit/integration validation. SDK/DAHN integration, Predicate Editor UI, saving,
parameter binding, and storage/distributed optimization remain excluded.
MatchesRegex assumes reuse of a suitable regex engine rather than implementing
one. The unresolved matching policies are included as bounded design work.

The 2026-10-06 baseline of 8 Planned Dev Points is retained. Its index-path
assumptions are superseded by the 2026-10-12 revision below. The revised work
adds typed-collection propagation, selector alignment, and public flat AnyOf,
while removing index evidence infrastructure. Re-estimate the revised issue using
the tracking rubric; no new Defined estimate or tracking-sheet update is asserted.

#### QRY-F1 — Shared scalar filtering with Contains

**Status:** delivered in [PR 827](https://github.com/evomimic/map-holons/pull/827).
The scope below records this slice; the current delivery checkpoint above describes
the cumulative capability and remaining gaps.

**Design revision — 2026-10-12:** Collection Search operates across the declared
ElementType's effective scalar string properties, rather than fixing Search to
Key. Property access remains the Reference Layer's responsibility. Remove the
complete-index/no-key-read prerequisite and occurrence-index redesign. Bring
public flat AnyOf evaluation forward. Search is constructed above the raw engine
as Filter + AnyOf + Contains by a HolonCollection-afforded Search Dance. That
Dance and its query construction are owned by Space Navigator issue #792, not F1.
No Search/SearchText expression schema is introduced. Nested composition, AllOf,
and Not stay in F3.

**Depends on:** existing Query execution/Next scaffold, SeedHolons/Expand,
descriptor resolution, ValueType operator affordances, and transient construction.
Delivered Distinct is adjacent composition substrate, not a filtering prerequisite.

**Deliver:** ComparisonPredicate with Contains through Filter, SeedPredicate, and
ExpansionPredicate, including public flat AnyOf of supported comparison leaves.
All selectors resolve against the collection's exactly-one ElementType, including
inherited declarations; member subtypes do not expand or rebind that surface.

1. Implement the settled 2026-10-13 operand and matching contracts in the schema
   companion: Query-owned LiteralOperand with OperandValue using BaseValueValueType
   and exactly-one ValueType; Core-owned ordered OperandSpecifications with
   SameAsSubject or FixedValueType. Equals/LessThan use SameAsSubject; Contains
   uses fixed MapStringValueType. Validate declared type equal-or-extending required
   type and supported authored-literal checks. Unconstrained Contains does not
   depend on configured value-constraint evaluators. Contains has execution arity two, exactly one
   authored scalar string; reject zero/multiple/array operands. Preserve binary
   callers by adding their metadata before specification validation is mandatory.
   Contains defaults to operator metadata UnicodeDefaultCaseFold: Unicode 17.0.0
   full C/F mappings, no normalization or locale tailoring. Also support
   CaseSensitive through eligible operator metadata. No std-lowercase substitution.
2. Declare ComparisonPredicate, Filter, and AnyOf/Predicates
   using the existing QueryPredicate anchor. Supply narrow transient construction
   support. AnyOf has ordered one-or-more children; no empty groups. Keep operand
   and metadata ownership in the appropriate Query/Core packages without creating
   a Core-to-Query dependency.
3. Declare Contains and Matching category; update category parsing with the schema.
   Add inherited string affordances and shared literal substring evaluation.
   Like and MatchesRegex remain documented intentions only; their executable
   descriptors/affordances do not ship in F1. Reject unsupported capabilities.
4. Populate and preserve collection ElementType. Resolve Filter and AnyOf
   contracts even for empty input. Source/expansion results derive ElementType
   from the resolved traversal target; retained-member transformations preserve it.
   Align OrderBy's selector contract and empty-input tests with declared-type
   resolution, rather than retaining contradictory per-member binding behavior.
   Do not add require_conformance(members, element_type) or scan member lineage.
   Membership and stored-value conformance belong to the data lifecycle.
5. Implement explicit predicate validate(ElementType) and execution-local resolved
   predicates. Validate shape/capability, available selector, subject requirements,
   effective affordance, arity/specifications, declared/required type compatibility,
   runtime literal representation, and existing supported value checks (such as
   enum membership). Perform no candidate reads during validation.
   Configured value-constraint evaluators and the full shared conformance facility
   are owned by Validation Track C3, not F1. Reuse that facility when available;
   do not implement NumericRange, BytesLength, StringLength, ItemCount, or UniqueItems
   evaluators under this slice, or change the commit registry here.
   Schemas used by F1 must not attach constraints whose evaluators are unavailable:
   those contracts cause validation failures. Runtime detection still fails
   explicitly on unsupported effective constraints, including inherited ones.
   Declaring constraint types for future delivery is distinct from attaching them.
   Contains uses unconstrained MapStringValueType for its substring, so ordinary
   Contains does not wait for C3 or grapheme-segmentation support. Constrained
   literal types require their evaluators before use. Keep StringValueDescriptor's
   representation-only is_valid behavior distinct from full constraint validation.
   Select a WASM-compatible folding implementation with
   exact Unicode 17.0.0 tables and verify Holochain MSRV plus both lockfile changes;
   a dependency has not been selected by this design decision.
   Integrate resolved evaluation with Filter and both correctly placed singleton
   expansion attachments. Preserve root/input rules, Next order, execution records,
   unchanged definitions, and failure behavior. Optional absence is false;
   required absence, unusable runtime representations, and read failures remain
   execution errors. Do not revalidate configured constraints on stored subjects.
6. Support public caller-authored flat AnyOf with one-or-more ComparisonPredicate
   children through Filter and both expansion attachments, including empty typed
   inputs. Validate all branches and required value access even when one matches.
   Nested AnyOf, AllOf, and Not remain NotImplemented in F1. Ordinary reference
   operations own caching/fetching; the engine ignores the key index for filtering.

**Delivery proof:** direct and QueryDance routes execute transient Filter and both
expansion attachments with leaves and caller-authored flat AnyOf. Exercise root
Filter and SeedHolons/Expand → Filter chains. Author flat AnyOf fixtures directly
to demonstrate the engine contract required by downstream Search, without building
a Search Dance or Search constructor in F1. Cover non-Key-only matches, inherited
string properties, all-absent optional values, literal/case/Unicode behavior, empty
literals/input, failure records, subtype-only selector rejection, malformed
ElementType, duplicate occurrences, multiple matching properties without occurrence
amplification, and Filter → Distinct / Distinct → Filter. Validate predicates on
empty input and demonstrate subtype expression/spec admission. Include incompatible literal declared types and representations, plus explicit
rejection of unavailable effective constraints. Add supported constraint tests
when C3 supplies the shared facility; do not implement evaluators to enable them. Unsupported nested
composition fails even when a sibling matches. Constructor validation does not
replace engine validation. No-fetch instrumentation is not a completion gate.

**Unblocking decisions — 2026-10-13:** The typed envelope, positional type rules,
full authored-literal validation boundary, and matching-policy semantics are now
specified. F1-2/F1-3 are no longer waiting for those semantic decisions. The exact-version folding implementation remains F1 delivery work. The full
configured-value conformance facility belongs to Validation Track C3; do not
mistake a specified contract for an already delivered facility. Include folded
expansions, sigma equivalence, no-normalization distinctions, constrained subject
with unconstrained substring, incompatible literal declared type, and inherited
constraint capability checks in tests. Retain historical Planned estimates and
re-estimate the reduced scope separately; no revised point value or tracking-sheet
change is asserted here.

**Scope correction — 2026-10-14:** Configured value-constraint evaluation belongs
to [Validation Track C3](../validation/commit-validation-impl-plan.md), currently a
separate delivery stream. F1 does not implement NumericRange/BytesLength evaluators
as an interim subset. The scope reduction removes delivery of the full configured-value validate_literal
facility, all configured constraint evaluators, and commit-registry integration
from F1. Typed operand declarations, arity/type compatibility, existing supported
literal checks, explicit unsupported-constraint detection, and Unicode 17.0.0
Contains matching remain in F1. Its schema must use only evaluator-supported effective
constraints. Preserve the full normative value contract while reporting unsupported
contracts explicitly; unconstrained Contains is independently deliverable.

**Reuse requirements:** Extend type_system/type_names with missing canonical names;
do not add query-local naming tables. Extend existing descriptors/accessor_helpers
with ergonomic ToRelationshipName inputs (enums, RelationshipName, strings) and
shared cardinality/member-access helpers. Use shared inheritance-aware has_type
semantics for wrapper admission and supported expression/predicate classification;
accept extension types through the appropriate supported ancestor contract. Do not
replace descriptor identity with unrelated same-name matching. No new accessor
layer is needed. QueryCore owns execution/lifecycle, not parallel generic helpers.

**Consumer handoff:** [Space Navigator issue #792](https://github.com/evomimic/map-holons/issues/792)
owns the HolonCollection-afforded Search Dance, its descriptor affordance and
request/response contract, eligible-string property selection, construction of
Filter + AnyOf + Contains, and CollectionVisualizer/SDK integration. It depends on
F1's public execution contract. Per-property Filter and collection Search share
engine semantics but have different authoring scope. F1 supplies narrow generic
predicate/query construction helpers, not a Search-specific constructor or Dance.
The Search Dance can reuse those helpers and the ordinary direct execution seam.
Search adds no query-engine expression or new Commands-layer Search endpoint.
A generic ElementType may expose only Key; richer declared types yield richer
Search surfaces. Saved synthetic-query semantics remain separately deferred.

#### QRY-F2 — Equality through the Predicate path

**Status:** delivered in [PR 840](https://github.com/evomimic/map-holons/pull/840).
The scope below records this slice; the current delivery checkpoint above describes
the cumulative capability and remaining gaps.

**Depends on:** QRY-F1.

Expose existing Equals execution through the shared predicate invocation and
authored-operand metadata. Start with scalar domains already supported by
ValueDescriptor and their declared affordances; do not expand to arrays or
silently coerce incompatible values. This is primarily integration of an
existing operator, not another equality implementation.

Align enum Equals with the shared validation lifecycle: predicate validation checks
authored-literal membership, while resolved invocation checks enum representation
and compares variant tokens without reading variant declarations or revalidating
stored membership. Apply this contract consistently to the binary convenience API.
Removing the existing enum implementation's membership checks on both arguments
is an intentional behavior correction in this slice; those implicit checks are
not a compatibility requirement to preserve. Keep explicit value validation available to callers requiring conformance.
Configured-value evaluators and their shared QueryCore integration remain C3-owned;
reuse that capability when available and fail explicitly on unavailable semantics.

**Delivery proof:** equality predicates execute through the same construction,
validation, Filter, and attachment paths across supported scalar ValueTypes.
Cover semantic type compatibility, enum constraints where supported, missing
values, and rejection of unafforded operators. Preserve existing string
equality semantics independently of Contains's matching policy. Prove an invalid
authored enum token fails definition validation even on empty input, an undeclared
stored enum token compares unequal to a valid literal without a membership error,
and a non-enum stored representation still fails. Direct binary and resolved enum
Equals must share the execution contract, with no descriptor reads during successful
invocation; explicit enum validation must continue rejecting undeclared tokens.

#### QRY-F3 — Recursive Boolean composition

**Status:** delivered in [PR 849](https://github.com/evomimic/map-holons/pull/849).
The scope below records this slice; the current delivery checkpoint above describes
the cumulative capability and remaining gaps.

**Depends on:** QRY-F1; use QRY-F2 when equality leaves are needed by fixtures.

Extend F1's public flat AnyOf foundation with Not, AllOf, nested AnyOf, and shared
recursive construction/validation/evaluation. F1 delivers flat disjunction only;
full recursive Boolean composition remains this slice's responsibility. Preserve explicit child scope and distinguish
predicate children from expression Next links. Apply the normative rules for
cardinality, cycles, unsupported branches, missing values, and short-circuiting.
No Predicate Editor or logical-grouping UI belongs in this slice.

**Delivery proof:** nested mixed-operator predicates work identically through
Filter and expansion attachments. Negation of an absent optional value follows
the specified Boolean semantics. Malformed or unsupported branches fail even
when another branch would determine the Boolean result.

#### QRY-F4 — Ordered scalar comparisons

**Depends on:** QRY-F1. QRY-F3 is useful for combinations, not required to execute
an individual comparison.

Expose existing LessThan semantics through Predicate metadata/evaluation, then
add GreaterThan, LessThanOrEqual, and GreaterThanOrEqual as separately afforded
operators where their ValueTypes define the required ordering. Reuse the
value/operator comparison machinery rather than copying OrderBy comparisons
into predicates. Specify each new operator's contract before implementing it.
These additions may become separate issues when grounded scope warrants it.

**Delivery proof:** strict and inclusive boundary cases, supported integer/string
domains, incompatible types, and inherited affordances. A new operator requires
metadata and value/operator execution changes, not Filter dispatch branches or
consumer changes. Do not infer ordering for enums or other domains merely from
their primitive representation.

#### QRY-F5 — Multiple authored operands with Between (dropped)

**Dropped 2026-11-18** ([issue 865](https://github.com/evomimic/map-holons/issues/865)).
Between is not a primitive operator. A bounded range is AllOf over ordered
comparisons delivered by QRY-F3 and QRY-F4, for example GreaterThanOrEqual with
LessThan; each end chooses its own inclusivity, and a reversed range is a valid
predicate that no value satisfies. Neither OpenCypher nor GQL defines Between as a
standard operator. There is therefore no Between OperatorType, inclusivity
configuration, cross-operand validation, or bound-specific error. A Between-style
authoring experience may later build that AllOf composition in a Predicate Editor;
it is human-experience work and does not add an operator.

The general subject-plus-operands invocation contract is unchanged; a future
operator with several authored operands can still use it.

#### QRY-F6 — Additional string operators

**Depends on:** QRY-F1.

Add StartsWith and EndsWith with their own affordances, metadata, and shared
value/operator evaluation. Reuse the generic text policy defined for Contains.
Each operator can ship
independently of Boolean composition and ordered-comparison work.

**Delivery proof:** literal prefix/suffix behavior, empty operands, case policy,
Unicode rules, and invalid operand types. The same ComparisonPredicate shape
and query integration work without frontend or Filter changes.

#### QRY-F7 — Wildcard matching with Like

**Depends on:** QRY-F1; QRY-F6 is not required.

Define Like's wildcard alphabet, literal escaping, match scope, empty-pattern
behavior, and interaction with the generic text policy in the operator contract.
Then add its string-family affordance, authored-pattern metadata, validation,
and value/operator execution. Reuse any earlier descriptor declaration rather
than creating a second operator. Like consumes a wildcard pattern, not literal
Contains text and not a regex.

**Delivery proof:** wildcard and escaped-literal cases, match scope, empty and
invalid patterns, case policy, and Unicode behavior through the unchanged
ComparisonPredicate/Filter path. Identical operand text can intentionally have
different meaning under Contains and Like; neither is silently reinterpreted.

#### QRY-F8 — Regular-expression matching with MatchesRegex

**Depends on:** QRY-F1; QRY-F7 is not required.

Define the regex dialect, flags, whole-value versus partial matching, empty
patterns, Unicode behavior, and invalid-pattern/resource-limit errors before
implementation. Add the string-family affordance, authored-pattern metadata,
validation, and value/operator execution using that explicit contract. Reuse
any earlier descriptor declaration. Pattern validation and execution belong to
the operator layer, with no regex-specific branches in Filter or DAHN.

**Delivery proof:** ordinary and metacharacter patterns, match scope, flags,
invalid syntax, bounded-execution failures, and separation from literal Contains
and wildcard Like semantics. Results and errors follow the existing shared
Predicate/query contracts.

#### Extension rule and deferred capabilities

For each subsequent operator: define semantics, declare affordances and ordered
operand metadata, implement ValueType-owned validation/evaluation, and prove it
through the existing Predicate/query path. Zero-authored-operand operators can
extend the same invocation contract when a concrete need justifies them; any
presence-testing operator first needs an explicit missing-subject contract.

The suggested progression is F1 → F2 → F3 → F4 → F6 → F7 → F8 (F5 dropped), but the dependencies
above allow independent operator additions after F1. It is not necessary to
finish the entire operator inventory before a consumer uses filtering.

Keep generic Predicate Editor visualizers, column-filter UI, saved predicates,
runtime parameter binding, arrays, security-aware operator availability, and
distributed/pushed-down execution in separate work. Future access-path
optimizations must preserve the same semantics and expose fallback/failure
behavior; they must not change the Predicate authored by a consumer.

### QRY-C — Correlated composition

**Added 2026-11-30**
([map-dev-docs issue 97](https://github.com/memetic-activation-platform/map-dev-docs/issues/97)).
The [correlated query composition specification](correlated-query-composition-design-spec.md)
defines binding records, `Bind`, `ExtendBindings`, variable-qualified selectors,
the binding-source form of `Project`, and `DistinctBindings`. Use `QRY-C1`
onward without renumbering QRY0–QRY8 or the F-series. These are planned
delivery boundaries, not claims of completed work or assigned GitHub issues;
ground each issue against current code before implementation. They are not
estimated; estimate each one when it is grounded.

These are MAP-native expression types over holon-reference collections. They
introduce no OpenCypher/GQL semantics and do not depend on QRY8.

Dependency map:

```text
QRY2 (SeedHolons, Expand) ──────► C1  Bind, ExtendBindings
QRY-F1–F4 (shared predicates) ──► C2  qualified selectors      (also needs C1, QRY4a)
QRY4c (Project contract) ───────► C3  binding-source Project   (also needs C1, C2)
QRY4b (Distinct) ───────────────► C4  DistinctBindings         (also needs C1)
```

**Test prerequisite.** The map-holons test schema
`schema-src/test/book-person-inverse.tdl` declares `Book`, `Person`, and
`AuthoredBy`/`AuthorOf`, but no city type or person-to-place relationship. The
specification's end-to-end example needs one, such as `City` with `Name` and
`Population` and `Person.LivesIn -> City`. Add it in C1 or the first slice that
needs a third variable.

#### QRY-C1 — Binding records, Bind, and ExtendBindings

**Depends on:** QRY2.

Declare `BindingRecord`, `BindingEntry`, `BindingSchema`, `BindingVariable`,
and `QueryExpressionExecution.ResultBindingSchema` in the Query package, with
their inverses. Implement `Bind` and `ExtendBindings` as concrete
`QueryExpression` types through the existing execution lifecycle, including
binding-schema propagation through `Filter`, `OrderBy`, `Skip`, `Limit`, and
`Distinct`, whose own behavior is unchanged.

**Delivery proof:** occurrence multiplicity and order through both expressions;
dropped records for empty or nonqualifying traversals; target-local
`ExpansionPredicate`; empty-input validation and recorded binding schemas;
rejection of `Bind` over a binding collection, a root `ExtendBindings`, and
rebinding; runtime record-shape errors; separate records when a source holon is
shared; unchanged `Expand` and existing chains; direct and QueryDance parity.

#### QRY-C2 — Variable-qualified selectors

**Depends on:** QRY-C1, QRY-F1–F4, QRY4a.

Add optional `SourceBindingName` to `ComparisonPredicate` and `OrderBySpec`.
Extend shared predicate validation to take the input binding schema, and resolve
qualified selectors on the variable's declared type through the existing shared
descriptor facilities. Qualified leaves are rejected wherever no binding schema
exists, including seed and expansion predicates and collection Search.

**Delivery proof:** qualified `Filter` and `OrderBy` on binding collections,
including leaves on different variables under `AllOf`, `AnyOf`, and `Not`;
validation against declared variable types on empty collections; rejection of
unqualified property selectors on binding collections and of qualified leaves
elsewhere; unchanged unqualified behavior and operator affordance resolution.

#### QRY-C3 — Binding-source Project

**Depends on:** QRY-C1, QRY-C2, and the general `Project` output contract from
QRY4c.

Implement the binding-source form of `Project`: fields that read
`(SourceBindingName, PropertyName)` from bound holons, one output per record
occurrence. This slice cannot start until QRY4c settles output naming, the
output `ElementType` or descriptor, and missing-value behavior.

**Delivery proof:** the specification's end-to-end example yields exactly its
three outputs in order; shared reads do not merge outputs; required and optional
source properties follow the QRY4c contract; mixed qualified and unqualified
fields fail validation.

#### QRY-C4 — DistinctBindings

**Depends on:** QRY-C1, QRY4b.

Implement `DistinctBindings` with the ordered tuple of bound references as its
key, without changing `Distinct`.

**Delivery proof:** two records with identical assignments collapse under
`DistinctBindings` and not under `Distinct`; first occurrence and order survive;
a root `DistinctBindings` fails validation.

### QRY5 — Composite expressions and diagnostics

Implement `QuerySubTree` execution, exit merge/selection behavior owned by the
concrete parent expression, failure propagation, and stable dance diagnostics.
Ensure invalid descriptors and invalid topology produce failures rather than
empty successful results.

### QRY6 — Query saving, runtime parameter binding, and replay

Deliver saving of query definitions, including bound and unbound forms, and
separate runtime parameter binding formerly assigned to QRY3. Define and
implement declaration-to-binding resolution for unbound arguments without
mutating saved definitions. Reconcile concrete argument cardinalities with
valid unbound definitions and execution-ready arguments in the design/schema
contracts. Complete saved-query replay, execution-status behavior, and runtime
record inspection; preserve already delivered linear chain execution.

A saved bound query retains concrete arguments; an unbound query requires
execution-time bindings. Saving and binding are independent of authoring a
transient query with concrete arguments. Repeated execution must not add
invocation state to a saved definition.

### QRY7 — Distributed coordination

Add host-coordinated continuation across `HolonSpace` boundaries while retaining
the local engine unchanged. This includes delegation, fanout tracking, and
result merge rules.

### QRY8 — Declarative compilation

Compile supported OpenCypher/GQL subsets into `Query` definitions and
`QueryExpression` trees. Add optimizer work only when it has a
correctness-preserving physical implementation.

## Guardrails

- Do not reintroduce the retired query-plan model.
- Do not place runtime state on `Query` or `QueryExpression` definitions.
- Do not bypass descriptor validation for relationship, property, value, or
  operator meaning.
- Do not bypass the storage algebra or infer unsupported access paths.
- Do not make `RowSet`, path values, or materialized projections the default
  execution carrier.
- Do not implement cross-space coordination in the shared local engine.
- Do not introduce OpenCypher/GQL semantics before the executable expression
  route is stable.

## Next Implementation Issue

QRY-F1, QRY-F2, QRY-F3 and QRY-F4 are delivered; QRY-F4 merged as
[PR 859](https://github.com/evomimic/map-holons/pull/859). QRY-F6 (StartsWith and
EndsWith) is implemented in [PR 873](https://github.com/evomimic/map-holons/pull/873)
under [issue 865](https://github.com/evomimic/map-holons/issues/865), and QRY-F5 is
dropped in favor of AllOf range composition. The next filtering slice in this
sequence is **QRY-F7 — Wildcard matching with Like**, whose pattern contract must
be defined before implementation. Do not re-open flat AnyOf, recursive composition
or a range operator as missing infrastructure. Configured-value conformance
and its query integration remain Validation Track C3 work, with the coordination
boundary recorded above. Space Navigator issue #792 separately owns the
collection-afforded Search Dance and consumer integration. Projection, saved
queries and later operator slices retain their own delivery scopes.
