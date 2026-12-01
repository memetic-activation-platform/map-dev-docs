# Correlated Query Composition Implementation Plan

Status: planned delivery slices; no implementation completion or estimates asserted.

Planning baseline: 2026-12-01. This plan follows the
[correlated composition design specification on branch 97](https://github.com/memetic-activation-platform/map-dev-docs/blob/97-resolve-correlated-query-composition-design/docs/core/map-queries/correlated-query-composition-design-spec.md)
and expands the QRY-C1–C4 boundaries already recorded in that branch's
[query implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/97-resolve-correlated-query-composition-design/docs/core/map-queries/queries-impl-plan.md#qry-c--correlated-composition).
The inspected specification blob is `0d9d4b88858f66cf978fefd8ef7ae08a49125903`;
the parent plan blob is `58d1919b6caa6f6bfca857253c9b4a5279db66da`.
Reconcile this plan if either authority changes before issue grounding.

The specification owns semantics. The
[query engine specification](query-engine-design-spec.md),
[schema companion](command-dance-query-schema-tdl.md), and
[runtime architecture](query-arch.md) retain their existing responsibilities.
This document owns implementation sequencing, prerequisites, review gates, and
delivery evidence. It does not approve the specification's open maintainer
decisions or authorize implementation by itself.

## Delivery outcome and boundaries

Deliver a collection-based chain:

```text
Book-typed operand collection
  -> Bind(book)
  -> ExtendBindings(book, AuthoredBy, author)
  -> ExtendBindings(author, LivesIn, city; Population > 1,000,000)
  -> binding-source Project
  -> collection of projection-holon references
```

Every expression continues to consume and return `HolonCollectionReference`.
The authoritative result collection contains BindingRecord references during
correlation. There is no parallel `Bindings` result collection, nested result
wrapper model, generated binding descriptor, row-stream executor, or generalized
result carrier.

The selected specification replaces the exploration's variable-named
relationships with fixed `BindingRecord` and `BindingEntry` types. A variable's
declared type lives in an execution-local BindingSchema, not in a generated
per-step descriptor or on the collection.

Keep source and bound values as references throughout evaluation. Read properties
normally for predicates and ordering; materialize selected property maps at the
explicit Project boundary, normally the final query step. Output holons remain
accessed through references. The existing `project_property_values` helper can
support that boundary and DAHN form population; it is not a reason to copy full
source property maps into intermediate query state.

## Grounding checkpoint

Read-only inspection of sibling `map-holons` at
`104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3` found:

| Existing substrate | Correlated-query delta |
| --- | --- |
| `query_layer/query_core.rs` classifies concrete expressions, executes a linear chain, creates per-step transient results, and attributes failures | Dispatch correlated expressions and carry the predecessor's result binding schema through the same lifecycle |
| `query_layer/element_type.rs` resolves declared collection types and traversal target contracts | Derive variable types from these contracts, including for empty input |
| `query_layer/predicate.rs` validates and evaluates shared predicates | Add explicit optional binding-schema context and qualified leaf resolution |
| `query_layer/order_by.rs` resolves sort keys before sorting | Resolve qualified keys on declared variable types while retaining existing comparison/default/null contracts |
| `query_layer/distinct.rs` preserves first reference occurrences using existing equality | Reuse the reference-identity contract for assignment tuples; retain ordinary Distinct behavior |
| `query_layer/authoring.rs` constructs transient predicates and filters | Add bounded correlated authoring helpers alongside each delivered expression |
| Query TDL and canonical type names lack the correlated types and members | Add fixed schema declarations, names, inverses, and compiler-generated import artifacts |
| `ReadableHolon::project_property_values` and focused tests exist locally | Reuse the helper where appropriate; do not schedule its implementation again |
| Sweettest query fixtures already exercise direct and QueryDance routes | Extend that harness rather than introducing another query entry point |

This is a source-inspection checkpoint, not a test run or a claim that local
changes have merged. Recheck the implementation and relevant issue status when
grounding each slice.

The existing Book/Person test schema has AuthoredBy/AuthorOf but lacks City and
LivesIn. Add those fixture declarations, with their inverses and integer
Population property, within C1 when establishing the three-variable example.

## Decisions and dependencies before implementation

The specification ends with maintainer questions. Resolve them explicitly:

| Gate | Decision required | Blocks |
| --- | --- | --- |
| Fixed binding model | Confirm fixed records/entries, execution-local schema, and the proposed names rather than generated descriptors | C1 |
| Query-owned inverse surface | Confirm BoundInEntry on the general holon surface, despite binding entries never being committed | C1 schema |
| Shared predicate qualifier | Confirm optional SourceBindingName on ComparisonPredicate, including rejection outside binding context | C2 |
| General Project contract | Settle output specification, output ElementType/descriptor, names, and missing-value behavior in QRY4c | C3 |
| Qualified projection fields | Confirm SourceBindingName as the explicit binding-source field member | C3 |

Do not resolve these by introducing alternative semantics in implementation.
Record accepted decisions in the owning design documents before the affected
implementation issue is ready.

Dependencies:

```text
QRY2 + shared predicate infrastructure
  -> C1: fixed binding schema, Bind, ExtendBindings, lifecycle propagation
       -> C2: qualified predicates and ordering
       -> C4: assignment distinctness                 [also QRY4b]
       -> C3: binding-source Project                 [also C2 + QRY4c]

QRY4a + QRY-F1–F4 -> C2
QRY4c general single-source Project -----------------> C3
```

C4 can proceed independently of C2 and QRY4c after C1. C1's target-local
expansion predicates reuse the shared predicate path; the population example
also needs delivered numeric ordering support. QRY5 composite execution, QRY6
invocation parameter binding/replay, QRY7 distribution, and QRY8 declarative
compilation are not prerequisites.

No Dev Points are assigned here. Ground and estimate each retained slice before
creating implementation commitments; preserve existing QRY and QRY-F identifiers.

## QRY-C1 — Binding records, Bind, and ExtendBindings

**Depends on:** the C1 decisions above, QRY2, and the existing shared predicate
facilities. This is the first independently useful correlated-query delivery.

### Schema and runtime foundation

Add the fixed types and exact relationships prescribed by the specification to
the Query schema companion and loadable Query package:

- BindingRecord with ordered Bindings entries.
- BindingEntry with VariableName and exactly one BoundHolon.
- BindingSchema with ordered BindingVariables.
- BindingVariable with VariableName and exactly one VariableType descriptor.
- QueryExpressionExecution.ResultBindingSchema, optional and runtime-only.
- Bind and ExtendBindings, their authored members, and all required inverses.

Use Query-owned descriptors, including the broad BoundHolon target precedent
specified for CollectionMembers. Update canonical names and regenerate loader
JSON through map-schema. Do not hand-edit generated imports or add Core-to-Query
dependencies. Do not stage or commit runtime binding artifacts.

Implement shared internal facilities for schema construction, variable-name
validation, record construction, structural record checks, and entry lookup.
Keep variable names case-sensitive; reject empty names, whitespace, dots,
duplicate names, and rebinding. Do not apply relationship-name normalization to
variable names, since variables are property values on entries.

Resolve schema types before reading members. Records must have exactly the
schema's entries, names, order, and singleton targets. Do not add domain-holon
conformance scans: rely on the input ElementType and traversal target contract,
as specified for ordinary collection execution.

### Executor integration

Make the preceding execution's ResultBindingSchema available at the current
step. This is distinct from QueryParameterBinding and RuntimeParameters.
Preserve existing Input/Result collection identity between steps and existing
failure attribution. No new external operand/result envelope is required.

| Result-producing expression | ResultBindingSchema handling |
| --- | --- |
| Bind | Construct a one-variable schema from the declared input ElementType |
| ExtendBindings | Construct a new schema retaining input order and appending the target variable |
| Filter, OrderBy, Skip, Limit, Distinct | Propagate the input binding schema unchanged when operating on a binding collection |
| Expand, Project, other scope-ending expressions | Do not publish a result binding schema |

Keep schemas in the invoking transaction's transient pool. Do not attach them
to collections, cache them on definitions, reuse them across invocations, or
introduce another lifetime manager. A root operand cannot import a binding scope.

### Expression behavior

Bind admits an ordinary root operand or predecessor result, rejects a
BindingRecord-typed input or subtype, and constructs one new record and entry
per input occurrence. Duplicate inputs remain separate records. Empty input
still produces a valid schema and BindingRecord-typed collection.

ExtendBindings is successor-only. Validate the source and new target names,
declared-or-inverse channel, derived target type, and target-local predicate
before reading members. For every qualifying target occurrence, construct a new
record with new entries for all variables; retain the original bound references.
No qualifying targets means no successor record. Errors remain errors.

Preserve input-binding order followed by target traversal order. Shared reads
may reuse a traversal only under the same context/freshness conditions and with
unchanged records, ordering, and errors. Read reuse must not merge assignments.
Do not require a new batching service to deliver this slice.

### Delivery evidence

- Direct and QueryDance chains produce the three expected book/author/city
  records before Project exists; inspect entries through normal references.
- Duplicate input and target occurrences yield distinct record identities.
- Empty and all-filtered inputs retain a complete result binding schema.
- Missing/multiple/reordered entries and mismatched variable names fail when
  consumed, rather than disappearing as no-match cases.
- Root ExtendBindings, Bind over binding input, unknown source names, rebinding,
  and malformed variable names are rejected.
- Qualified leaves in target-local predicates are explicitly rejected; a
  partially delivered runtime must not silently ignore their schema presence.
- Skip/Limit count record occurrences; ordinary Distinct uses record identity.
  These operators preserve schema even when the result becomes empty.
- Expand over Bindings produces ordinary BindingEntry references and ends scope;
  unchanged flat Expand still operates normally on domain collections.
- Repeated-source reuse, when enabled, preserves both Bob/Rome assignments.
- Failed steps publish no successful Result, the whole execution fails, earlier
  completed steps remain inspectable, and definitions/source holons are unchanged.

## QRY-C2 — Variable-qualified selectors

**Depends on:** C1, QRY4a, QRY-F1–F4, and the shared-predicate decision.

Add optional SourceBindingName to ComparisonPredicate and OrderBySpec in the
schema companion, TDL, canonical names, and authoring APIs. Preserve the existing
unqualified APIs and their semantics; do not require ordinary consumers to
invent binding context.

Introduce a shared qualified-selector resolution path:

1. Resolve the variable in the input execution's binding schema.
2. Resolve PropertyName against that variable's declared type's effective surface.
3. Prepare ordinary property/value/operator semantics through existing facilities.
4. Read the selected entry's BoundHolon through the Reference Layer per record.

The selector is structured data, not a dotted string. Bound member subtypes do
not enlarge its declared surface. Do not materialize source PropertyMaps to
evaluate or sort records.

Thread optional binding-schema context through predicate validation and ordering.
Recursive predicates may select different variables in different leaves, with
existing eager evaluation and error behavior unchanged. Preserve sort defaults,
null placement, supported ValueTypes, and stable ties.

Audit every shared predicate consumer: Filter may supply the binding schema;
SeedPredicate, ordinary ExpansionPredicate, ExtendBindings' target predicate,
collection Search, and ordinary authoring consumers must reject qualification
without such context. Metadata presence alone must not enable a new capability.

### Delivery evidence

- Filter `(author, Name) Equals "Bob"` retains both Bob/Rome assignments.
- OrderBy `(city, Name)` puts Paris before Rome and preserves Rome tie order.
- Different-variable leaves compose under AllOf, AnyOf, and Not without changing
  the shared Boolean semantics; cross-variable value comparisons remain deferred.
- Unknown variables, undeclared properties, and qualified selectors without a
  schema fail even on empty input; unqualified properties on the fixed
  BindingRecord surface fail as undeclared.
- Optional absence, required absence, invalid representation, operator affordance,
  and read errors follow the existing ordinary selector contract.
- Existing unqualified predicates, ordering, Search, and expansion attachments
  retain their authored forms and behavior on both query routes.

## QRY-C3 — Binding-source Project

**Depends on:** C1, C2, and the general QRY4c Project contract and implementation.
Do not treat the existing property helper as completion of QRY4c.

Before grounding this slice, QRY4c must settle the holonic field specification,
output naming, output descriptor/ElementType, and required/optional missing-value
behavior. This plan does not fill those gaps with generated descriptors,
descriptorless output assumptions, or invented null values.

Extend the QRY4c field specification with SourceBindingName. All fields must be
qualified for the binding-source form; reject mixed fields and reject qualified
fields without a binding collection and predecessor schema. Determine the form
from the definition, never from the first input member.

Resolve every field through C2's declared-type path before reading members,
including empty input. For each binding occurrence, read the named source
references, materialize only selected values, and construct one output holon
under the QRY4c contract. Preserve order and equal-valued output occurrences.
Project ends binding scope and publishes no ResultBindingSchema.

Reuse the existing Reference Layer materialization helper where useful at this
boundary. Missing-property omission by the helper does not override required
output validation. No changes to DAHN forms, transport contracts, or a general
projection API are required by this correlated slice.

### Delivery evidence

- The exact three projection holons in the design example appear in order:
  Book A/Alice/Paris, Book A/Bob/Rome, Book B/Bob/Rome.
- Equal projected values still yield separate output holons per binding occurrence.
- Empty input validates fields and has the correct output ElementType.
- Required/optional properties and incompatible values follow QRY4c consistently
  in single-source and binding-source forms.
- Mixed fields, missing source names, malformed bindings, and access failures fail
  without publishing partial successful output.
- Projection results remain readable by HolonReference until transaction disposal;
  source records and domain holons remain unchanged.

## QRY-C4 — DistinctBindings

**Depends on:** C1 and QRY4b. It can be delivered before C2 or C3.

Add the parameter-free concrete expression, schema declarations, canonical name,
dispatch, and transient authoring support. Require an upstream binding schema;
reject root invocation. Build equality keys from each record's ordered bound
references in schema order, using the existing Distinct identity contract.

Retain each first record reference and original order in a new collection;
preserve ElementType and ResultBindingSchema. Do not compare record identity,
property values, display keys, diagnostic strings, or resolved remote contents
when deciding assignment equality. Do not add subset-variable keys.

### Delivery evidence

- Separate records with equal assignments collapse here but not under Distinct.
- A repeated reference to the same record collapses under ordinary Distinct.
- First surviving references, order, empty schemas/results, and tuple positions
  obey the contract; malformed records produce errors.
- Identity boundary cases use reference-layer rules for phases, ownership, and
  spaces. Cover difficult identity combinations at the existing unit seam rather
  than manufacturing invalid runtime collections.

## Verification and integration strategy

Each slice includes its own schema, authoring, runtime, and regression evidence;
do not defer all direct/QueryDance parity to the final projection delivery.

| Layer | Evidence |
| --- | --- |
| Schema | Compile Query and affected test TDL; check cardinalities, ordering, inverse ownership, and regenerated imports using existing map-schema checks |
| Unit | Empty-input definition validation, schema propagation, structural errors, variable rules, reference identity, selector context, failure attribution |
| Query fixtures | Use existing Sweettest harness and fixture registration patterns for authored chains through direct Query and QueryDance |
| Regression | Ordinary SeedHolons/Expand/Filter/OrderBy/Skip/Limit/Distinct and unqualified shared predicate consumers remain unchanged |
| Lifecycle | Inspect completed and failed step records, transaction-local artifacts, unchanged definitions and sources, and no staging/Commit calls |
| Read reuse | Use an observable source-read seam where available; compare records/order/errors with reuse disabled, not just elapsed time |

Use focused holons_core tests while iterating, relevant schema verification,
formatting, and the repository's hApp/WASM check. Run applicable Sweettests in
the required Holochain/Nix environment before declaring a slice complete.
Do not build the root Cargo workspace or claim a native-only check proves guest
compatibility. No runtime tests were executed to write this plan.

After C3, execute the full acceptance chain and variations with qualified
Filter/OrderBy, Skip/Limit, and both distinctness forms. Verify that Project
terminates binding scope and an attempted later qualified lookup is rejected.

## Issue grounding and handoff

Use QRY-C1–C4 as the stable tracking units already reserved on branch 97. The
subsections in C1 are implementation order within that unit, not new numbered
workplan items. If current-code grounding shows C1 cannot remain one coherent
delivery, propose a bounded split before assigning issue scope or estimates.

For each issue, inspect current code and the map-holons enhancement template,
record the design decisions and upstream deliveries it depends on, and include
the relevant delivery evidence above. Reconcile exact Query-owned declarations
in the schema companion and package together. Keep issue-specific instructions
and temporary delivery limitations out of the normative specification.

## Deferred work

Preserve the specification's exclusions: optional/scalar/list/map bindings,
rebinding and aliases, cross-variable comparisons and joins, aggregation,
subset-variable distinctness, root-imported binding collections, generated
descriptors, cross-invocation schema reuse, factorization, persistence/replay,
and OpenCypher/GQL parsing or planning.

Correlated composition supplies MAP-native executable building blocks. Future
QRY8 compilation can target them; these slices do not introduce an optimizer or
require declarative-language support.
