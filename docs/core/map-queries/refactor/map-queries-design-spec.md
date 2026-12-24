# MAP Queries — Refactor Design Specification

Status: target design for the Query Refactor. This specification separates the
agreed semantic direction from the [unresolved representation decisions](#unresolved-representation-decisions).
It does not describe already delivered runtime behavior. The
[implementation plan](map-queries-impl-plan.md) owns status, sequencing and evidence.

## Authority and boundary

This document owns the refactor's query algebra, binding identity, match
structure and result contract. The [existing engine specification](../query-engine-design-spec.md),
[correlated-composition specification](../correlated-query-composition-design-spec.md)
and [schema companions](../command-dance-query-schema-tdl.md) remain authoritative
for the pre-refactor design. Their planned features are not necessarily
implemented. The [Q4 closeout](../queries-q4-2026-closeout.md) is a fixed delivery
record, not a specification of this target.

Unchanged reference identity, transaction lifetime, descriptors, storage access,
scalar predicate semantics and authorization retain their existing authorities.
In particular, this design does not introduce a row-stream executor, a parallel
storage API, automatic persistence of transient results, or another meaning of
invocation parameter binding.

The logical notation below specifies semantics rather than executable TDL,
canonical property names or already available authoring APIs.

## Concepts and invariants

A query transforms an ordered sequence of complete matches. Each match assigns
one original holon reference to every logical binding declared by the applicable
BindingSchema. Transformations preserve the HolonCollection carrier: its members
are references to BindingRecord holons, never raw tuples.

- BindingId is a required relationship to a QueryBinding declaration holon,
  identifying the logical component independently of names, positions, execution
  records and the domain holon assigned to it.
- Every record has exactly one entry per declared binding, in schema order;
  every entry has exactly one BoundHolon reference.
- Domain holons are not copied or mutated by binding, traversal or projection
  of existing bindings. Construct explicitly creates new output holons.
- Match occurrence and container identity are distinct from assignment equality.
  Duplicate occurrences survive unless an explicit operation removes them.
- Declared types and names resolve before member evaluation, including empty
  input. Runtime members do not infer or widen the schema.
- Malformed records, failed access, invalid descriptors and retrieval errors
  are failures, not empty matches.
- Definitions are reusable. Invocation state, result collections, runtime
  binding schemas and constructed artifacts do not get written onto definitions.

A match satisfies the expressions evaluated so far; it need not yet satisfy
every predicate in the query.

## Model overview

![Proposed query definitions, invocation routes, QueryResult and holonic binding model.](images/query-algebra-q1-2027-model.png)

The image is explanatory. QueryBinding declarations use the normal mutable
transient/staged lifecycle; Version target binding is a descriptor contract, not
a requirement to persist plans. Input is the supplied-collection source; new
relationship labels remain subject to the remaining declaration decisions.
The December 24 image reflects separate Project/Construct operations, root-only
sources, create_execution/run, and generated-schema tracking. Its open markers
identify declaration details as of image generation. D2 is now resolved with
reference-only SourceBinding qualification; named lookup is authoring-only. The image's D7
failure-access marker predates the decision to defer that capability; it is no
longer a refactor gate. Relationship labels are explanatory roles; the written
contracts govern.

### Reusable definition and continuation

Query identifies the reusable definition and its RootExpression.
QueryExpression identifies one logical operation; Next is sequential
continuation. QuerySubTree remains the composite form, with ordered Subtree
containment distinct from Next. This design does not add composite execution
semantics or make arbitrary graphs valid: existing topology and descriptor
constraints still apply.

A binding-introducing expression declares which logical binding it produces.
That declaration is not the identity of a particular execution step. Equivalent
physical plans may introduce the same logical bindings in a different order.

### BindingRecord and BindingEntry

| Type | Member | Contract |
| --- | --- | --- |
| HolonCollection | CollectionMembers | Ordered BindingRecord references; zero or more occurrences. |
| HolonCollection | ElementType | BindingRecord for match transformations. |
| BindingRecord | Bindings | Ordered BindingEntry references; one per schema binding. |
| BindingEntry | BindingId | Exactly one QueryBinding reference; TargetBinding = Version. |
| BindingEntry | VariableName | Optional readable effective name, consistent with the schema. |
| BindingEntry | BoundHolon | Exactly one original bound reference. |

BindingRecord and BindingEntry remain fixed described holon types. Introducing
a query binding does not create a relationship descriptor per binding or require
a generated BindingRecord subtype.

Each record and entry has its own holon identity. Two different record holons
can hold equal assignments. A record occurrence is also not a new domain holon:
BoundHolon retains the original reference and its bound resolution/access
context, including saved inverse navigation. An ID-valued property containing
only a domain identifier cannot replace that reference.

### BindingSchema and BindingVariable

BindingSchema is an execution-local holon describing an ordered set of logical
bindings. Its BindingVariables relationship references BindingVariable holons.

| BindingVariable member | Meaning |
| --- | --- |
| BindingId | Required relationship to the same QueryBinding represented by this schema entry; TargetBinding = Version. |
| VariableType | Required declared HolonType, resolved through normal descriptor services. |
| DefaultName | Useful contextual name derived during construction when available. |
| Alias | Optional explicit authored name. |

BindingId is a relationship, not a property-value token. Remaining authored
name/selector declaration details are specified with the selector representation.
Runtime BindingVariable holon identity is not BindingId. A new schema can
represent an existing logical binding without changing its identity.

During evaluation the executor carries a collection and its resolved schema
together. The schema is not attached to HolonCollection and is not reconstructed
from records or their optional names. Sources establish it; transformations
derive or preserve it; QueryResult exposes the final pair.

## Binding identity and lifecycle

### QueryBinding declarations

QueryBinding is an ordinary described holon declaring one logical query-result
component. The logical Query owns its binding declarations; execution plans and
introducing expressions reference them rather than minting plan-specific logical
identities. A plan is not required to be persisted or represented by new plan
holons in this refactor.

BindingId is a relationship to QueryBinding, not a separately allocated string,
UUID, namespace/local token or registry entry. BindingEntry and BindingVariable
refer to the same declaration for a component. An expression declaring an output
binding and a selector identifying it also use normal holon references. The
schema declaration names/inverses for introducing expressions remain to be
reconciled with their selector/output-item representation; that is not a choice
between identity systems.

QueryBinding declarations belong to the reusable definition graph and use the
normal transient/staged lifecycle. They are mutable before Commit, just like the
surrounding definitions; no committed version exists merely because they are
referenced. Runtime BindingSchema/BindingVariable/BindingRecord/BindingEntry
holons are separate invocation state. Do not clone or mutate the definition to
record execution, and do not promise snapshot isolation for concurrent definition
mutation. Definition changes must remain coherent before execution.

### Descriptor target binding

Relationships whose targets identify QueryBinding declarations use
**TargetBinding = Version** in their descriptor contract. This includes direct
BindingId relationships and definition/selector references to those declarations.
For transient/staged targets, this preserves the explicit authored references;
it does not freeze a mutable holon, force a Commit or create a version.

If a definition is eventually committed, ordinary MAP Commit/reference rules
supply the version and Version-bound forward reads retain that exact target.
This refactor does not implement persisted plans, automatic lineage selection,
a query-specific version service, or a cross-version declaration registry. It
does not change target-binding rules for BoundHolon domain assignments.

These rules use the existing [relationship target-binding contract](../../type-system/relationship-constraints-design-spec.md#target-binding)
and [authored transient/staged reference semantics](../../architecture/holon-evolution-design-spec.md#71-forward-navigation).
The latter document's navigation rules govern even if an anchor name changes;
no query-local substitute is introduced.

### Public identity contract

Exposed BindingIds identify the QueryBinding holons in the definition being used.
Repeat execution and equivalent plan arrangements preserve those references and
logical components under normal MAP reference-lifecycle rules. Aliases and result
positions do not determine identity. Dynamic callers discover identities, types
and names through QueryResult.BindingSchema.

The earlier versioned-public-contract direction is conditional on saving query
definitions: if committed revisions are introduced later, compatible revisions
must preserve unchanged logical components or provide an explicit compatibility
mapping. This is not a requirement for a new public revision mechanism, immutable
pre-Commit definitions, or automatic identity translation across reference phases
in the present refactor. Bound runtime references are not serializable public
identifier tokens.

### Reuse, editing and future copying

| Action | Required behavior |
| --- | --- |
| Repeat execution | Reference the same QueryBinding declarations; create separate invocation state. |
| Reorder an equivalent plan | Retain declarations for surviving logical components; update resolved schema positions. |
| Edit a transient/staged definition | Normal mutable holon behavior; revalidate coherent types/selectors before use. Do not treat a name or contract edit as automatic version creation. |
| Replace a logical component | Use a distinct declaration rather than silently reusing another component's identity. |
| Independent query fork or repeated fragment insertion | Do not accidentally share independently editable declarations; use explicit mapping if such authoring operations are supported. General copy/remapping tools remain deferred. |
| Commit a definition in later work | Apply normal MAP Commit and descriptor Version-binding rules; no plan-persistence capability is implied here. |

For example b1=book, b2=author and b3=city name QueryBinding declaration holons,
not encoded ids. Book-first introduction b1/b2/b3 and equivalent author-first
introduction b2/b3/b1 can reference the same declarations. Scope, multiplicity,
ordering and access/error equivalence still need proof; shared identity alone
does not establish an optimization.

Types, names, positions, assigned domain references and abbreviated diagnostic
strings do not replace QueryBinding identity. Normal holon/reference machinery
owns identity; there is no parallel query token registry.

## Naming and schema consistency

### Useful defaults and explicit aliases

Derive useful names from definitions and canonical descriptor metadata during
construction, never from matched data:

| Introduction | Candidate default |
| --- | --- |
| Supplied Book references or Book candidate acquisition | Book |
| AuthoredBy expansion | AuthoredBy |
| LivesIn expansion | LivesIn |
| Property field materialization | The selected property name, unless explicitly renamed. |

Names do not need to be total. Generic or computed components can remain unnamed;
do not synthesize slot_17 or numbered relationship names to satisfy a required
property. DefaultName here means constructor-derived metadata, not an implicit
MAP default on an optional property. Localized display labels do not determine
selector meaning.

The effective name is Alias when provided, otherwise DefaultName when available.
An alias replaces only its own binding's selectable default name. BindingId
remains available even when no readable name exists.

### Collision rules

Explicit aliases must be valid and unique among explicit aliases in scope,
whether or not they are used. Derived names may collide. An explicit alias has
no precedence that hides another binding with the same effective name.

An authoring helper accepting a binding name must resolve exactly one
effective-name match before storing the selector:

- Zero matches is an unknown-name error.
- Multiple matches is ambiguity.
- Direct QueryBinding references remain unambiguous when names collide.

Use existing keyed HolonCollection lookup where a unique key is available;
validate name ambiguity rather than accept an arbitrary duplicate-key winner.
No name-resolution service or runtime name-based selector is required. A
collision of derived names or an alias with another default does not invalidate
a definition whose selectors reference their declarations directly. Never
silently add suffixes.

For example, b1 with alias manager and b2 with default manager makes authoring
lookup of manager ambiguous; selectors referencing b1 or b2 remain valid.
Giving both the explicit alias manager is invalid regardless of use. Existing
case-sensitive/nonempty name rules apply when a name is present; absence is not
an empty alias. Changing an alias does not retarget an existing selector.

### Entry consistency

VariableName may be omitted even when the schema has a name; omission does not
erase the schema's name or disable selection through it. When populated, it must
exactly match that BindingId's effective schema name. A present malformed or
mismatched value is a record error, not an alternative alias.

Constructed entries may copy the effective name for inspection. Name resolution
uses the applicable declaration/schema metadata during authoring, not per-record
scanning. Execution resolves SourceBinding by declaration identity in the input
BindingSchema, not by VariableName. Alias changes cannot mutate
upstream records or definitions during execution; reuse/reconstruction must keep
any populated names coherent. Names do not participate in assignment equality.

## Property selection and predicates

Evolve the shared [PropertySelector design](../command-dance-query-schema-tdl.md#property-selector-schema)
without introducing a separate selector type per operation. ComparisonPredicate,
OrderBySpec and Construct property fields each reference exactly one selector.
The owner/Selector pattern remains; the stored binding qualifier changes from
SourceBindingName to a normal SourceBinding relationship.

| PropertySelector member | Contract |
| --- | --- |
| PropertyName | Required property-name string, no default; one property, not a path or computed expression. |
| SourceBinding | Optional relationship, 0..1, to a QueryBinding declaration; TargetBinding = Version under normal reference/lifecycle rules. |

SourceBindingName is not part of the refactored selector. There is no second
name-qualified representation, id/name precedence rule, or runtime binding-name
lookup path. PropertyName remains a name resolved against the selected declared
type; it does not become a relationship to a PropertyType descriptor.

With SourceBinding, resolve that exact QueryBinding against the input
BindingSchema, then resolve PropertyName on its declared VariableType before
reading records. The declaration must be in scope even on empty input. A
reference to a BindingEntry, BindingVariable, unrelated declaration, or a
binding removed by Project is invalid; do not substitute equal names or another
declaration of the same type. Runtime subtypes do not widen the surface.

Without SourceBinding, preserve member-local selection: resolve PropertyName on
the input collection's declared ElementType. In the match algebra this is the
BindingRecord's own effective surface, including inherited Key. An unqualified
Name does not select a bound author's Name, even with only one binding; reject
it if BindingRecord does not declare it. There is no singleton-binding inference.
Existing candidate-local predicates retain their candidate element context;
qualified selection requires an applicable input binding schema and supported
owner context. No record-carrier or candidate-context reinterpretation is implied.

The executor resolves declarations to positions/property descriptors in its own
state, without mutating reusable selectors. Record reads retain the existing
schema-shape checks and original BoundHolon references.

Binding-introducing authoring operations create their QueryBinding declarations
automatically and return convenient handles for subsequent authoring. Developers
express operations and refer to their outputs; they need not separately create,
own or wire declaration holons. SourceBinding selectors store the declaration
reference carried by the handle. No runtime BindingSchema or matched value is
needed to build the definition.

A convenience name lookup uses the existing keyed HolonCollection facilities
and collision rules to return a handle to the same declaration. It does not
create a declaration, new identity, parallel index or stored name-qualified
selector. Names remain optional; unnamed outputs are fully usable by handle.

SeedPredicate and ExpansionPredicate retain target-local candidate context.
Shared scalar operators, LiteralOperand validation and AllOf/AnyOf/Not semantics
retain their existing descriptor-backed behavior. A local candidate predicate
does not gain access to unrelated match bindings by changing the carrier.

## Query authoring handles

For the full author → execute → inspect-results flow, see the
[developer-experience walkthrough](query-developer-experience.md). The contracts
below govern its examples. The [target Rust API](query-rust-api.md) declares the
exact helper signatures used by the walkthrough; it remains proposed API until
implemented.

Input, SeedHolons, Expand and Construct each introduce one logical binding.
Constructing one of these operations automatically creates its QueryBinding,
registers it under the logical Query's ownership and connects the introducing
expression. The returned authoring handle exposes that output declaration and
access to the expression as needed for composition. Merely obtaining or copying
a handle, naming an output or looking it up again does not mint a declaration.
Project selects existing declarations; Filter, OrderBy, Skip, Limit and Distinct
do not introduce new bindings.

Handles are ergonomic wrappers around ordinary references to definition holons,
not another holon type, registry, execution object or collection of matched
values. Their implementation may use the existing typed-reference conventions;
the [target Rust helper API](query-rust-api.md) specifies the concrete example
contract without a fluent builder framework.
Low-level schema tooling may still construct holon graphs directly, but that is
not the normal query-authoring responsibility.

The following compact notation explains the operation flow; it is not Rust API
syntax. The [walkthrough](query-developer-experience.md#author-the-reusable-definition)
uses the exact declared Rust calls for this flow:

```text
Input [book]
  → Expand AuthoredBy [book, author]
  → Expand LivesIn [book, author, city]
  → Filter city Population > 1,000,000
  → Project [book, author, city]
```

The supplied book collection belongs to invocation input, not to these reusable
binding declarations. Aliases in this example are optional. Each introducing
call returns a handle before execution; new_property_selector with the city
handle and PropertyName Population stores
SourceBinding to the city declaration and PropertyName Population. It does not
need a constructed City, BindingRecord or runtime BindingVariable.

A developer revisiting a definition may obtain the same declaration through
authoring::find_binding(&query, "city"), using ordinary keyed collection lookup. Accept exactly
one effective-name match and reject unknown/ambiguous names; the resulting
selector still stores only SourceBinding. Alias edits do not retarget stored
selectors. Names and keys aid authoring/inspection, while references preserve
the association in the authored graph.

A declaration reference alone does not guarantee its eventual in-scope declared
type. Helpers may accept available type context for early property/operator
validation; execution still resolves against the actual BindingSchema, including
on empty input. Automatic declaration creation does not infer types from rows,
change operation semantics or introduce invocation-specific logical identities.

## Logical operations

### Input

Input is the root-only source for explicitly enumerating a caller-supplied
ordinary HolonCollectionReference. It requires exactly one supplied collection,
introduces one logical binding typed by the input ElementType and creates one
BindingRecord per occurrence, preserving order, duplicates and original
references. Empty input still has a resolved BindingSchema.

Input cannot appear as a Next successor or consume a predecessor's match
collection. It enumerates supplied references rather than acquiring candidates
from the graph or merely assigning an alias. No general list/scalar unnest
operation is implied.

Importing an existing match collection and its BindingSchema is deferred.
Caller-supplied BindingRecord collections are rejected, including empty ones
identified by their declared ElementType; do not infer or import their bindings,
wrap them as opaque domain members, or accept a separately supplied match schema.
Supporting scope import requires a separate explicit contract.

### SeedHolons

SeedHolons is the root-only source that acquires candidates using the existing
focal HolonSpace and descriptor/storage contracts. It accepts no caller-supplied
input collection and cannot appear as a Next successor. It introduces its own
initial logical binding, so a separate Bind is unnecessary. Its output is a
match collection with a schema known even when no candidates qualify.

Both source/input compatibility and candidate-type resolution are validated
before reading members. Retain candidate-local seed predicate behavior.
Owning-space discovery, lineage selection and freshness remain governed by
their existing shared authorities, not by a new query-local resolver.

### Expand

The refactor retires the existing target-only Expand and renames/evolves
ExtendBindings as the single association-preserving Expand.

Given a source binding, relationship and fresh target binding, resolve the
relationship against the source binding's declared type before reading members.
For each input record, in order, traverse from the original bound source.
Each qualifying target occurrence produces a new record retaining every
existing assignment and adding the target last. Preserve traversal order and
duplicate occurrences; an input with no qualifying target produces no output.
Access/descriptor/structural/retrieval failures remain failures.

The target type is the resolved relationship's endpoint contract. Optional
target-local predicates validate against that type. Reusing reads for equal
source references cannot merge matches or change observable errors.

### Filter, OrderBy, Skip and Limit

Filter preserves surviving record references, schema and relative occurrence
order. OrderBy reorders those references using resolved property selectors and
existing ordering/null/tie rules. Skip and Limit select an ordered occurrence
subsequence. None introduces logical bindings or deduplicates.

The operations consume the same match structure; an empty collection never
bypasses definition validation.

### Project

Project selects and orders existing bindings. Its ordered selection identifies
QueryBinding declarations; no separate Retain operation or output-item mode is
needed. Only selected bindings survive, preserving their BindingId, declared
type, names and original BoundHolon references.

Output BindingSchema order follows the selection, and every output record has
matching entries in that order. Project creates no new domain holons or binding
identities, reads no domain property values and never deduplicates implicitly.
Selecting a single binding still yields BindingRecords, not a plain domain
collection. Zero-binding outputs and repeated selection of a BindingId are
outside the first-release shape.

Record/entry wrapper allocation or safe reuse is internal to the executor, not
an authoring option or promised wrapper identity. Reuse must preserve schema
consistency and must not mutate upstream records or schemas visible elsewhere.

### Construct

Construct creates one fresh described holon per input occurrence and introduces
one new binding to it. Each output record preserves all input assignments and
appends the new binding. Its declaration identifies a new QueryBinding and an
ordered set of output property fields whose values come from PropertySelectors
on input bindings. Property selection supplies construction fields; it is not a
separate collection-transforming operation.

Resolve or generate the described output type once per expression invocation,
before evaluating records, including on empty input. Reuse existing descriptor
contract construction, requiredness/absence, no implicit defaults, transaction
lifetime and access rules. A generated output type is a transient described
holon type; this does not require a distinct generated type per result member.
Each constructed member holon is fresh, even when selected values are equal.
The outer collection still declares BindingRecord; the extended BindingSchema
declares the new binding's output type.

Construct neither mutates original domain holons nor copies their identity or
navigation relationships into the new holon. It preserves input occurrence
order and multiplicity and never deduplicates implicitly. Arbitrary computed
expressions, multiple output holons from one Construct, and dependencies on
fields being constructed in the same step are outside the first-release shape.
Field selectors resolve only against the input schema.

Use Project after Construct to choose the public output: Project(summary)
returns only the new binding; Project(author, summary) also exposes the original
author. Both still return match collections. Selection and construction are
separate author-visible semantics; callers never choose wrapper allocation.

### Distinct

Inside the match algebra, Distinct compares complete assignments of original
references in corresponding BindingIds of the input schema. Schema order
provides a deterministic tuple layout; it does not replace binding identity.

Retain the first record reference for each assignment tuple and preserve the
relative order of survivors, ElementType and schema. Ignore wrapper/entry
identities, names, display keys and property values. Validate schema and record
shape before comparison; never guess a missing schema from a member.

Projecting fewer bindings changes the complete comparison domain explicitly.
Distinct is not configurable keep-one-full-record-per-subset behavior.
Materialized outputs with equal property values but fresh references remain
different assignments. Scalar/value equality, aggregation and arbitrary
comparison keys are separate capabilities.

Ordinary reference collections at explicit interoperability boundaries
retain reference-identity distinctness. They are not an implicit alternative
carrier for new-algebra transformations.

## Execution and QueryResult

### Whole-query runtime state

ExecutionInstance records one invocation's reusable Query, focal HolonSpace,
whole-query status and diagnostics, including references to completed schemas
generated during that invocation. It is separate from QueryResult and from the
reusable definition.

Current expression, intermediate collection/schema pairs and step status live
in executor memory. The target does not require QueryExpressionExecution or
per-operator execution holons. A future trace facility requires its own justified
capture and retention contract, rather than making every invocation retain a
navigable history.

Failure diagnostics identify the failing expression and cause when an invocation
exists. Validation may fail before invocation allocation; this does not fabricate
a successful result or require a trace holon.

### Successful result contract

| Source | Relationship | Target | Cardinality/invariant |
| --- | --- | --- | --- |
| ExecutionInstance | ExecutesQuery | Query | Exactly one invoked definition. |
| ExecutionInstance | FocalSpace | HolonSpace | Exactly one local invocation context. |
| ExecutionInstance | QueryResult | QueryResult | 0..1 structurally; exactly one on Complete, absent on Pending/Running/Failed. |
| QueryResult | ResultCollection | HolonCollection | Exactly one final match collection. |
| QueryResult | BindingSchema | BindingSchema | Exactly one complete final schema. |

These are logical relationship roles pending canonical declarations/inverses.
QueryResult is a dedicated described holon, not a step-execution record. It
references the same final collection/schema objects without copying them.
Bare ExecutionResult-to-collection access is not an independent target result
contract; existing callers/accessors are updated to the QueryResult contract.

Empty success has zero collection members, ElementType BindingRecord and a
complete final BindingSchema. A missing schema on a successful new-algebra
result is a contract error, not an empty schema.

Publish the pair only after successful query completion. Failure exposes no
QueryResult or successful partial output. Constructed intermediate artifacts
may still exist under transaction ownership; artifact existence does not imply
successful result publication.

### Direct Query and QueryDance

Direct execution separates invocation creation from evaluation:

```text
let execution = query.create_execution(&context, focal_space, input, Vec::new())?;
let instance: HolonReference = execution.instance().clone().into();
let result = execution.run();
```

create_execution validates the supplied invocation contract and allocates a
Pending ExecutionInstance without evaluating query expressions. It creates one
invocation, not an optimized or compiled reusable plan. run starts evaluation,
moves the instance to Running and then Complete or Failed, and returns a bound
typed QueryResult reference on success or HolonError on failure. The separately
retained ExecutionInstance reference remains inspectable after either outcome,
within the normal transaction lifetime, even if run consumes its Rust execution
handle. Creation errors before allocation have no ExecutionInstance. Direct
callers do not import Dance types.

QueryDance remains an adapter to the same engine. QueryDanceResponse.ResponseBody
references the engine-produced QueryResult holon. It does not infer a schema,
copy the result or execute a different query. This changes the old
collection-shaped response; it is not wire-compatible merely because the
underlying collection still exists.

#### Dance failure boundary

QueryDance follows the existing [Dance response/error contract](../../dances/dances-design-spec.md#57-abi-and-wire-boundary).
At the DanceV2 execution seam a failure is Err(HolonError), with no successful
response holon. Existing transport paths that wrap failures in DanceResponse
preserve the mapped failure status, readable description and original
HolonError, normally with ResponseBody::None and no descriptor. A response
envelope can therefore exist without a successful response-body payload.
DanceDiagnostic remains non-fatal and belongs to successful responses.

QueryDance introduces no special failure body, error envelope or invocation
reference channel. It does not return QueryResult on failure or encode a bound
ExecutionInstance reference into an error message. Existing transport-level
error handling continues to apply; a local processing error annotating an
already received response is distinct from query evaluation failure.

Failure-time access to ExecutionInstance through QueryDance is deferred. The
adapter may create an instance containing diagnostics and completed generated
schemas before execution fails, but no caller-visible reference or cross-boundary
transfer of that state is promised. Do not add a DanceInvocation relationship,
change HolonError propagation or require generic Dance/transport changes to
supply that access in this refactor.

Direct callers can still retain the ExecutionInstance reference before run.
The underlying execution and successful QueryResult contract are shared across
both routes; identical failure-time diagnostic access is not required. A future
Dance access facility needs its own justified contract, transaction-lifetime
rules and boundary-state verification.

BindingSchema is reached through QueryResult, including for empty results.
It is not attached to HolonCollection or inferred from VariableName entries.
Explicit caller/output conversion can expose selected original references;
single-binding Project never unwraps automatically. Selection, order,
multiplicity, identity and access rules must remain explicit at that boundary.

Runtime QueryResult, match records, binding schemas and bound references remain
transaction-bound. Their holonic representation does not itself provide replay,
cross-transaction reuse or serialization of bound runtime handles.

### Generated schema artifacts

Construct output descriptor generation uses ordinary Schema ownership,
ComponentOf and dependency rules. ExecutionInstance tracks every completed
Schema generated during its invocation, independently of whether the invocation
ultimately succeeds. Each such Schema references the reusable Construct
expression that generated it. These are ordinary holon relationships, not
per-expression execution records.

| Source | Relationship role | Target | Cardinality/invariant |
| --- | --- | --- | --- |
| ExecutionInstance | GeneratedSchemas | Schema | 0..N completed schemas generated by this invocation. |
| Generated Schema | GeneratedByExpression | Construct QueryExpression | Exactly one generating expression for each tracked schema. |

The relationship roles state the contract; canonical descriptor declarations
and inverses follow the ordinary schema conventions. Schema continues to own
its descriptor components; ExecutionInstance supplies discoverability and
invocation attribution, not a replacement schema-ownership hierarchy.

Attach a generated Schema once its descriptor contract is complete and before
constructing member holons. Retain its invocation link and Construct provenance
if member construction or any later expression fails. A completed generated
schema is also tracked for empty input, even though no result member is created.
Definition rejection or failed descriptor generation does not publish an
incomplete Schema as a completed artifact. Reusing an existing output type does
not falsely record that type's schema as newly generated by this invocation.

On success, QueryResult exposes the final binding types through BindingSchema
and ordinary DescribedBy. ExecutionInstance can additionally expose generated
schemas for bindings subsequently removed by Project. On failure, no
QueryResult or successful partial output is published; the allocated invocation
still exposes its completed generated schemas, their generating expressions,
and failure diagnostics. No artifact is required for pre-allocation failure.

These remain normal transient, transaction-bound holons and references. Tracking
does not require Commit, persisted plans, cross-transaction retention, copied
result instances or a navigable step history. Do not mutate reusable Construct
definitions to record invocation artifacts or reintroduce QueryExpressionExecution
for provenance.

## End-to-end example

Intent: for authors living in cities with more than a million people, list
their books, showing author and city names alongside each title.

Domain references:

| Book | AuthoredBy |
| --- | --- |
| A | Alice, Bob, Clara |
| B | Bob |

| Person | LivesIn | City Population |
| --- | --- | ---: |
| Alice | Paris | 2,000,000 |
| Bob | Rome | 2,800,000 |
| Clara | Lyon | 500,000 |

Notation b1/b2/b3/b4 denotes references to QueryBinding declaration holons,
not synthetic identifier-property values. Rows below are assignments represented by BindingEntry holons;
record labels identify illustrative wrapper references.

### Input books

Input([A, B], b1 AS book) yields schema:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b1 | Book | Book | book |

| Record | Assignments |
| --- | --- |
| R1 | b1 -> A |
| R2 | b1 -> B |

For example R1.Bindings references an entry with BindingId b1, optional
VariableName book, and BoundHolon referencing the original A.

### Expand authors

Expand(b1, AuthoredBy, b2 AS author) yields schema:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b1 | Book | Book | book |
| b2 | Person | AuthoredBy | author |

| Record | Assignments |
| --- | --- |
| R3 | b1 -> A, b2 -> Alice |
| R4 | b1 -> A, b2 -> Bob |
| R5 | b1 -> A, b2 -> Clara |
| R6 | b1 -> B, b2 -> Bob |

### Expand cities

Expand(b2, LivesIn, b3 AS city) yields schema:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b1 | Book | Book | book |
| b2 | Person | AuthoredBy | author |
| b3 | City | LivesIn | city |

| Record | Assignments |
| --- | --- |
| R7 | b1 -> A, b2 -> Alice, b3 -> Paris |
| R8 | b1 -> A, b2 -> Bob, b3 -> Rome |
| R9 | b1 -> A, b2 -> Clara, b3 -> Lyon |
| R10 | b1 -> B, b2 -> Bob, b3 -> Rome |

### Filter city population

Filter((b3, Population) > 1000000) retains R7, R8 and R10, in order,
with exactly the same three-binding schema and naming metadata:

| Record | Assignments |
| --- | --- |
| R7 | b1 -> A, b2 -> Alice, b3 -> Paris |
| R8 | b1 -> A, b2 -> Bob, b3 -> Rome |
| R10 | b1 -> B, b2 -> Bob, b3 -> Rome |

city.Population resolves to (b3, Population); b1 remains Book/book, b2
Person/author and b3 City/city. The domain data is unchanged.

### Construct, Project and Distinct

Construct introduces b4 AS result with fields BookTitle <- (b1, Title),
AuthorName <- (b2, Name), CityName <- (b3, Name). It preserves the input bindings.

Output schema after Construct:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b1 | Book | Book | book |
| b2 | Person | AuthoredBy | author |
| b3 | City | LivesIn | city |
| b4 | BookAuthorCityResult | Useful output type name if available | result |

BookAuthorCityResult is an illustrative described output type, not a required
new canonical type. Its descriptor is resolved or generated once for the
expression; the fresh output holons O1/O2/O3 carry these values:

| Record | Assignments | Constructed holon properties |
| --- | --- | --- |
| R11 | b1 -> A, b2 -> Alice, b3 -> Paris, b4 -> O1 | BookTitle: A's title; AuthorName: Alice; CityName: Paris |
| R12 | b1 -> A, b2 -> Bob, b3 -> Rome, b4 -> O2 | BookTitle: A's title; AuthorName: Bob; CityName: Rome |
| R13 | b1 -> B, b2 -> Bob, b3 -> Rome, b4 -> O3 | BookTitle: B's title; AuthorName: Bob; CityName: Rome |

Project([b4]) selects only the constructed result binding. Its output schema is:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b4 | BookAuthorCityResult | Useful output type name if available | result |

| Projected record | Assignment |
| --- | --- |
| P4 | b4 -> O1 |
| P5 | b4 -> O2 |
| P6 | b4 -> O3 |

P4/P5/P6 label coherent output records, without promising fresh wrapper
identities. The original and constructed domain references are unchanged.
Project([b2, b4]) would instead select author and result, in that order, without
another construction or new binding identity.

Distinct retains P4, P5 and P6 with the same b4 schema: O1/O2/O3 are distinct
references. Even equal output property values would not make fresh references
equal. To deduplicate author/city assignments before construction, use the
separate branch below, then Construct from those surviving assignments.

The main path counts are 2 -> 4 -> 4 -> 3 -> 3 -> 3 -> 3 for Input, two
Expands, Filter, Construct, Project and Distinct. Final QueryResult references
this three-record collection and the one-binding b4 schema.

### Author/city branch

A separate branch immediately after population Filter applies
Project([b2, b3]). It deliberately discards book context.

Output schema:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b2 | Person | AuthoredBy | author |
| b3 | City | LivesIn | city |

| Projected record | Assignments |
| --- | --- |
| P1 | b2 -> Alice, b3 -> Paris |
| P2 | b2 -> Bob, b3 -> Rome |
| P3 | b2 -> Bob, b3 -> Rome |

Distinct retains P1 and P2, preserving their references and the same two-binding
schema. Different book associations were distinct before projection; removing
b1 makes P2/P3's complete assignments equal. Branch counts are 3 -> 3 -> 2.

Without explicit aliases, useful defaults Book/AuthoredBy/LivesIn can be used
where unambiguous, or the bindings can be selected directly by identity. Entry
VariableName may differ or be absent, but assignments and equality are unchanged.

An empty input traverses the same schema-resolution rules and yields a final
QueryResult with zero records and the appropriate output schema. Construct
still resolves its output type without creating member holons. A valid no-match traversal drops a record;
retrieval, access, descriptor and malformed-record errors fail execution.

## Transition semantics

| Pre-refactor contract | Coordinated refactor change |
| --- | --- |
| Bind introduces required variable name | Explicit supplied-input source introduces identity independently of optional naming. |
| Expand returns plain targets | Retired; use association-preserving expansion plus target-binding Project, with explicit boundary conversion if old plain-reference output is required. |
| ExtendBindings | Renamed/evolved Expand; preserve traversal/association semantics while translating names to binding identities. |
| SeedHolons returns domain references | Introduce the initial binding and match schema; remove redundant following Bind. |
| DistinctBindings compares assignments | One match Distinct expresses complete-assignment equality. |
| Distinct compares BindingRecord identities | Update call sites and assertions to complete-assignment equality; this is a deliberate semantic change, not an automatic equivalence. |
| Project ends match scope with fresh domain outputs | Move holon construction to Construct, which extends the match schema; follow with Project to select/order the desired existing bindings. Neither implicitly unwraps the carrier. |
| Step execution holons hold intermediate schemas/results | Executor memory carries intermediate state; QueryResult exposes final data/schema. |
| QueryDance body is a collection | Body becomes QueryResult; migrate response schemas and callers. |

The transition is a coordinated source/schema/caller refactor. Retire the
current target-only Expand implementation and rename/evolve ExtendBindings as
Expand. Update operation signatures, authored definitions, constructors, schema
declarations, fixtures and result consumers together. A retained operation name
does not make its old argument or output contract valid.

Where a former target-only Expand caller needs only its targets, select the
target binding with Project. If an external boundary still requires a plain
reference collection, explicitly adapt the selected binding at that boundary.
Verify association preservation, output schema, duplicates and downstream
Distinct behavior; signature changes alone do not establish equivalence.

Legacy support is outside the current refactor scope. There is no requirement
to execute old query contracts, add a version-dispatch/rejection subsystem,
convert saved definitions automatically, retain two engines, or preserve legacy
error ordering. Current code and authored definitions migrate together. Any
future compatibility support requires a demonstrated need and a separately
scoped contract; it is not an implied consequence of ordinary descriptor
versioning or of the identity lifecycle above.

The new algebra does not need an Extract operation merely to return one binding.
Plain-reference conversion is an explicit interoperability boundary. Conversion
does not automatically provide general saved-query migration or replay.

## Unresolved representation decisions

QueryBinding holons, normal transient/staged mutation and descriptor Version
binding, reference-only SourceBinding selectors and root-only Input/SeedHolons
sources and generated-schema tracking on ExecutionInstance are resolved above.
Imported match collections/schemas are deferred; legacy support is out of scope.
The following remain genuine open decisions, not
defaults for an implementer to choose silently.

| Decision | Alternatives and required outcome |
| --- | --- |
| Project/Construct declarations | Project selects/orders existing bindings; Construct creates one holon and appends its binding. Finalize their ordered holonic declaration relationships and Construct field declarations; wrapper allocation stays internal. |
| Result declarations | Direct create_execution/run and existing Dance failure behavior are settled; QueryDance failure-time ExecutionInstance access is deferred. Finalize canonical QueryResult/invocation relationship declarations and inverses without expanding the failure contract. |

The target excludes optional matches, arbitrary joins, aggregation, value-based
Distinct, general expression computations, persistent plan catalogs, declarative
compilation, distributed execution and invocation-parameter replay. These
capabilities require their own contracts rather than being consequences of
fewer operator names.
