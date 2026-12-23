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

- BindingId identifies a logical component, independently of names, positions,
  expression identities and the domain holon assigned to it.
- Every record has exactly one entry per declared binding, in schema order;
  every entry has exactly one BoundHolon reference.
- Domain holons are not copied or mutated by binding, traversal or projection
  of existing bindings. Materialization explicitly creates new output holons.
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

The image is explanatory. Its namespace/local-id notation illustrates one
candidate BindingId representation; it does not settle value versus
binding-declaration-holon identity. Its Input name and new relationship labels
are conceptual pending the decisions below. The written contracts govern.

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
| BindingEntry | BindingId | Required logical identity, with representation still to be selected. |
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
| BindingId | Required identity of the logical component represented by this schema entry. |
| VariableType | Required declared HolonType, resolved through normal descriptor services. |
| DefaultName | Useful contextual name derived during construction when available. |
| Alias | Optional explicit authored name. |

These are conceptual fields until the schema representation is selected.
Runtime BindingVariable holon identity is not BindingId. A new schema can
represent an existing logical binding without changing its identity.

During evaluation the executor carries a collection and its resolved schema
together. The schema is not attached to HolonCollection and is not reconstructed
from records or their optional names. Sources establish it; transformations
derive or preserve it; QueryResult exposes the final pair.

## Binding identity and lifecycle

### Public output contract

Exposed output BindingIds are a versioned public contract. They are stable
within a published query revision, and compatible successor revisions preserve
identities for unchanged logical components. An alias change alone does not
change BindingId. Replacing the represented component requires a fresh identity
and an explicit compatibility decision.

Callers can address exposed bindings by identity. Dynamic consumers discover
the available identities, declared types and names through the returned
BindingSchema; they do not assume a particular output position.

### Persistence, copying and plan rewrites

The logical identity is persisted with reusable binding declarations or their
introducing definitions. Runtime invocations use it unchanged; they do not mint
new logical identities per execution.

| Action | Identity invariant |
| --- | --- |
| Repeat execution | Preserve logical BindingIds; allocate isolated runtime state. |
| Execution-plan copy | Preserve the represented logical BindingIds. |
| Independent editable fork | Allocate independent identities and consistently remap every declaration/reference and exposed output contract. |
| Compatible successor revision | Preserve unchanged components; allocate identities for introduced/replaced components. Never recycle retired identities for unrelated components. |
| Repeated fragment insertion | Use distinct mappings unless sharing a binding is explicit. |
| Plan rewrite | Preserve surviving logical identities despite different production order; update positions and resolved indexes. |
| Internal planning temporary | Remain distinct from public logical bindings and never silently enter the output contract. |

Types, aliases, equal assigned references, runtime temporary ids, abbreviated
diagnostic strings and position are not substitutes for identity.

A book-first plan can introduce b1/b2/b3, while an equivalent author-first plan
introduces b2/b3/b1. If b1 means book, b2 author and b3 city in the logical query,
those meanings survive either production order. Equivalence still requires the
same candidate scope, order/multiplicity requirements and observable semantics;
an identity mapping does not itself prove a rewrite correct.

The value representation and exact/lineage policy for persistent binding
declarations remain unresolved. A version-specific address must not
accidentally invalidate the promised public stability across compatible
revisions. Contract preservation does not imply that automatic graph-copy,
fragment-remapping or plan-management tools already exist.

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

A name-based selector must resolve to exactly one effective-name match:

- Zero matches is an unknown-name error.
- Multiple matches is ambiguity.
- A direct BindingId selector is not ambiguous merely because names collide.

Both errors are detected during definition resolution before reading records,
including empty input. Tooling may flag collisions earlier, but a collision of
derived names or an explicit name with another default need not invalidate a
plan using only unambiguous identity selectors. Never choose the first match or
silently add suffixes.

For example, b1 with alias manager and b2 with default manager makes manager.Name
ambiguous; (b1, Name) and (b2, Name) remain valid. Giving both bindings the explicit
alias manager is invalid regardless of use. Existing case-sensitive/nonempty
name rules apply when a name is present; absence is not an empty alias.

### Entry consistency

VariableName may be omitted even when the schema has a name; omission does not
erase the schema's name or disable selection through it. When populated, it must
exactly match that BindingId's effective schema name. A present malformed or
mismatched value is a record error, not an alternative alias.

Constructed entries may copy the effective name for inspection. Name resolution
always uses BindingSchema, not per-record scanning. Alias changes cannot mutate
upstream records or definitions during execution; reuse/reconstruction must keep
any populated names coherent. Names do not participate in assignment equality.

## Property selection and predicates

Evolve the shared [PropertySelector design](../command-dance-query-schema-tdl.md#property-selector-schema)
rather than define a separate selector vocabulary for each operation.
ComparisonPredicate, OrderBySpec and property-materializing Project fields
reference selectors. A bound selector identifies a logical binding by BindingId
or a resolvable name and a PropertyName.

Resolve binding to declared type, then property through the existing effective
descriptor contract. Runtime subtypes do not widen the selectable surface.
Resolved positions/descriptors remain execution state, not mutations of the
reusable selector.

The exact authored selector representation, handling of simultaneous id/name
qualifiers and single-binding shorthand are unresolved. No implicit current
binding is assumed. In particular, unqualified access must not silently switch
between BindingRecord's inherited properties and bound domain properties.

SeedPredicate and ExpansionPredicate retain target-local candidate context.
Shared scalar operators, LiteralOperand validation and AllOf/AnyOf/Not semantics
retain their existing descriptor-backed behavior. A local candidate predicate
does not gain access to unrelated match bindings by changing the carrier.

## Logical operations

### Input

Input is the provisional name for explicitly enumerating a supplied ordinary
HolonCollectionReference. It introduces one logical binding typed by the input
ElementType and creates one record per occurrence, preserving order, duplicates
and original references. Empty input still has a resolved schema.

This is distinct from graph candidate acquisition and from assigning an alias.
Imported match records do not import a scope implicitly. The canonical name,
root/successor restrictions and explicit imported-scope policy remain decisions;
no general list/scalar unnest operation is implied.

### SeedHolons

SeedHolons acquires candidates using the existing focal HolonSpace and descriptor/
storage contracts, and introduces its own initial logical binding. A separate
Bind is unnecessary. Its output is a match collection with a schema known even
when no candidates qualify.

Retain source/root restrictions and candidate-local seed predicate behavior.
Candidate-type resolution precedes member reads. Owning-space discovery,
lineage selection and freshness remain governed by their existing shared
authorities, not by a new query-local resolver.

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

One Project specifies an ordered output structure whose items either retain
existing bindings or introduce one materialized output binding. Only explicitly
retained or introduced bindings survive.

**Retain:** preserve BindingId, declared type, names and original BoundHolon.
Construct coherent output wrappers in the requested schema order. Removing or
reordering bindings must not leave records shaped for their old schema.
Projecting a single binding still yields BindingRecords, not a plain domain
collection.

**Materialize:** resolve selected property contracts, create one fresh described
output holon per input occurrence and bind its reference under a newly
introduced BindingId. Preserve existing requiredness/absence, no implicit
defaults, descriptor reuse/generation, transaction lifetime and access rules.
The outer collection declares BindingRecord; the output BindingSchema declares
the materialized holon's type; the holon itself is described by that output type.

**Mixed:** retain selected original bindings alongside the new materialized
binding. The output holon does not inherit source navigation relationships or
source identity. Later expansion can navigate a retained original reference or
the materialized holon's own declared relationships.

All forms preserve one output occurrence per input occurrence and never
deduplicate implicitly. The output schema and any required materialized type
contract resolve even on empty input. First-release shape excludes zero-binding
outputs, repeated selection of a BindingId, multiple materialized output groups
and dependencies between same-step computed outputs unless separately
specified. Arbitrary computed expressions are not implied.

Safe no-op wrapper reuse remains a representation decision. Logical projection
preserves assignments; it does not promise a new or retained wrapper identity
except where an explicit operation contract requires one.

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

Ordinary reference collections at explicit legacy/interoperability boundaries
retain reference-identity distinctness. They are not an implicit alternative
carrier for new-algebra transformations.

## Execution and QueryResult

### Whole-query runtime state

ExecutionInstance records one invocation's reusable Query, focal HolonSpace,
whole-query status and diagnostics. It is separate from QueryResult and from the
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
contract; any old accessor is explicitly versioned compatibility.

Empty success has zero collection members, ElementType BindingRecord and a
complete final BindingSchema. A missing schema on a successful new-algebra
result is a contract error, not an empty schema.

Publish the pair only after successful query completion. Failure exposes no
QueryResult or successful partial output. Constructed intermediate artifacts
may still exist under transaction ownership; artifact existence does not imply
successful result publication.

### Direct Query and QueryDance

Direct execution returns a bound typed QueryResult reference on success or an
error. Invocation-handle access remains available for status/diagnostics when
allocation occurred. Direct callers do not import Dance types.

QueryDance remains an adapter to the same engine. QueryDanceResponse.ResponseBody
references the engine-produced QueryResult holon. It does not infer a schema,
copy the result or execute a different query. This changes the old
collection-shaped response; it is not wire-compatible merely because the
underlying collection still exists.

BindingSchema is reached through QueryResult, including for empty results.
It is not attached to HolonCollection or inferred from VariableName entries.
Explicit caller/output conversion can expose selected original references;
single-binding Project never unwraps automatically. Selection, order,
multiplicity, identity and access rules must remain explicit at that boundary.

Runtime QueryResult, match records, binding schemas and bound references remain
transaction-bound. Their holonic representation does not itself provide replay,
cross-transaction reuse or serialization of bound runtime handles.

### Materialized schema artifacts

Output descriptor construction still uses ordinary Schema ownership,
ComponentOf and dependency rules. A completed generated contract may exist
after later materialization fails; no successful partial QueryResult follows.
Definition rejection or failed construction must not claim a completed artifact.

Removing step-execution holons leaves the location, provenance, discoverability
and retention of generated-schema diagnostic references unresolved. The result
can reach its successful output type through BindingSchema and ordinary
DescribedBy; that does not settle how failed-generation diagnostics are exposed.
Do not silently reintroduce step traces to supply that attachment.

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

Notation b1/b2/b3/b4 denotes logical BindingIds, not their final physical
representation. Rows below are assignments represented by BindingEntry holons;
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

### Materializing Project and Distinct

Project introduces b4 AS result, retaining no earlier bindings, with fields
BookTitle <- (b1, Title), AuthorName <- (b2, Name), CityName <- (b3, Name).

Output schema:

| BindingId | Declared type | DefaultName | Alias |
| --- | --- | --- | --- |
| b4 | BookAuthorCityResult | Useful output type name if available | result |

BookAuthorCityResult is an illustrative described output type, not a required
new canonical type. Output records and their fresh bound holons are:

| Record | Assignment | Bound holon properties |
| --- | --- | --- |
| R11 | b4 -> O1 | BookTitle: A's title; AuthorName: Alice; CityName: Paris |
| R12 | b4 -> O2 | BookTitle: A's title; AuthorName: Bob; CityName: Rome |
| R13 | b4 -> O3 | BookTitle: B's title; AuthorName: Bob; CityName: Rome |

Distinct retains R11, R12 and R13 with the same b4 schema: O1/O2/O3 are distinct
references. Even equal output property values would not make fresh references
equal.

The main path counts are 2 -> 4 -> 4 -> 3 -> 3 -> 3. Final QueryResult
references this three-record collection and the one-binding b4 schema.

### Author/city branch

A separate branch immediately after population Filter applies
Project(retain: [b2, b3]). It deliberately discards book context.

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
QueryResult with zero records and the appropriate output schema. Materializing
Project still resolves its output type. A valid no-match traversal drops a record;
retrieval, access, descriptor and malformed-record errors fail execution.

## Transition semantics

| Pre-refactor contract | Refactor contract and compatibility boundary |
| --- | --- |
| Bind introduces required variable name | Explicit supplied-input source introduces identity independently of optional naming. |
| Expand returns plain targets | Retired; use association-preserving expansion plus retained-target Project, with explicit boundary conversion if old plain-reference output is required. |
| ExtendBindings | Renamed/evolved Expand; preserve traversal/association semantics while translating names to binding identities. |
| SeedHolons returns domain references | Introduce the initial binding and match schema; remove redundant following Bind. |
| DistinctBindings compares assignments | One match Distinct expresses complete-assignment equality. |
| Distinct compares BindingRecord identities | Not equivalent to match Distinct; version/reject/lower explicitly. |
| Project ends match scope with fresh domain outputs | New materialized bindings retain the match carrier and output schema, optionally alongside retained originals. |
| Step execution holons hold intermediate schemas/results | Executor memory carries intermediate state; QueryResult exposes final data/schema. |
| QueryDance body is a collection | Body becomes QueryResult; migrate response schemas and callers. |

Do not reinterpret old definitions based only on an unchanged operation name.
The schema/descriptor version discriminator and handling of old persisted
definitions must be selected explicitly.

Successful output equivalence alone is insufficient for a legacy adapter.
The old target-only Expand gathers sources' targets before evaluating its
attachment, whereas association-preserving traversal evaluates candidates within
each input record. A later traversal error versus an earlier predicate error can
change error precedence. Compatibility policy must address this observation.

The new algebra does not need an Extract operation merely to return one binding.
Plain-reference conversion is an explicit interoperability boundary. Conversion
does not automatically provide general saved-query migration or replay.

## Unresolved representation decisions

These are genuine open decisions, not defaults for an implementer to choose
silently. The semantic invariants above constrain either outcome.

| Decision | Alternatives and required outcome |
| --- | --- |
| Binding identity representation | Opaque persisted values versus references to logical binding-declaration holons. Define ownership, exact/lineage/version policy, copying and public compatibility without a new ad-hoc identity system. |
| Selector encoding | Extend the existing PropertySelector abstraction with identity/name qualification; decide exactly-one choice, conflicting qualifiers and any single-binding shorthand. |
| Source declaration | Set the supplied-input canonical name/root restrictions and explicitly disallow or define imported match schemas. |
| Project representation | Define ordered retain/materialize item declarations and wrapper reuse; preserve the stated first-release exclusions. |
| Generated artifacts | Decide attachment/provenance/lifetime for completed generated schema artifacts on success and failure without per-step holons. |
| Legacy boundary | Choose version recognition, supported conversions/rejection and observable error compatibility; do not assume installation-wide migration. |
| Result declarations | Finalize QueryResult/invocation/Dance relationship ownership, inverses, typed handles and failed-invocation access. |

The target excludes optional matches, arbitrary joins, aggregation, value-based
Distinct, general expression computations, persistent plan catalogs, declarative
compilation, distributed execution and invocation-parameter replay. These
capabilities require their own contracts rather than being consequences of
fewer operator names.

