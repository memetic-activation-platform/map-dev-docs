# MAP Correlated Query Composition Design Specification

Status: normative extension of the descriptor-aware query engine; describes target
design, not implemented functionality.

This specification extends the
[query engine design specification](query-engine-design-spec.md) with correlated
composition: carrying named associations between holons across successive query
steps. Delivery stages, implementation status, and prerequisites belong to the
[implementation plan](queries-impl-plan.md), under QRY-C. The
[query schema design companion](command-dance-query-schema-tdl.md) and the Query
package in `map-holons/schema-src/query/schema.tdl` own exact declarations; the
logical shapes below state what those declarations must express. Everything the
query engine specification defines applies unchanged unless this document
explicitly extends it.

## Purpose

A query can follow relationships from one holon to another, but a flat
collection of destinations does not record which starting holon led to which
destination. If two books share an author who lives in Rome,
`Expand(AuthoredBy) -> Expand(LivesIn)` returns Rome without saying which book
and author each occurrence came from. A result that pairs each book title with
its author's name and city name cannot be built from that collection.

Correlated composition keeps those associations. Each surviving match records
the holon assigned to every named variable, such as `book`, `author`, and
`city`. Later steps can navigate from any variable, filter on any variable's
properties, and project values drawn from several variables. Two matches with
the same assignments remain separate occurrences unless an explicit expression
removes one.

## Invariants

Correlated composition adds expression types and data; it does not change the
execution model:

- The operand algebra remains
  `HolonCollectionReference -> QueryExpression -> HolonCollectionReference`.
  Every intermediate and final result is a collection of holon references.
- There is no row-stream executor, generalized `QueryResult` carrier, or
  parallel execution-owned bindings collection. The binding records are the
  members of the one authoritative result collection.
- `Next`, `QuerySubTree.Subtree`, `ExecutionInstance`, and
  `QueryExpressionExecution` keep their current contracts. Direct Query
  execution and `QueryDance` share the same engine.
- Every collection declares exactly one `ElementType`, and selectors resolve
  against the declared surface, as the
  [name-selection contract](query-engine-design-spec.md#name-selection-and-execution-time-descriptor-resolution)
  prescribes.
- Runtime state is never written onto `Query` or `QueryExpression` definitions.
- Correlated expressions do not mutate source holons, commit, or change DHT
  state. All reads and traversals go through the Reference Layer and its
  authorization boundaries; binding records grant no access.

## Terminology

| Term | Meaning |
| --- | --- |
| Variable | A name, such as `book`, that a correlated query assigns to one holon per match. |
| Binding | The assignment of one holon reference to one variable within one match. |
| Binding record | One transient `BindingRecord` holon: the complete set of bindings for one match. |
| Binding collection | A collection whose `ElementType` is `BindingRecord`. |
| Binding schema | The ordered list of variables in scope at a step, each with its declared `HolonType`. It is resolved execution state, not definition state. |
| Occurrence | One member position in a collection. Equal contents at two positions are two occurrences. |
| Property selector | One `PropertySelector` holon: a `PropertyName`, optionally qualified by a variable's `SourceBindingName`. |

The names `Bind`, `ExtendBindings`, `DistinctBindings`, `BindingRecord`,
`BindingEntry`, `BindingSchema`, `BindingVariable`, `BindingName`,
`SourceBindingName` and `TargetBindingName` are retained. In explanatory prose,
"variable binding" means correlation and "invocation parameter binding" means
supplying request arguments.

"Binding" in this document never means invocation parameter binding.
`QueryParameterBinding`, `RuntimeParameters`, and the engine specification's
"resolved bindings" belong to the separate
[parameter contract](query-engine-design-spec.md#parameters) and are unaffected.

The binding collection is how MAP realizes what the
[planner algebra](declarative-query/query-planner-algebra.md) calls correlation
or a binding-relation view: as ordinary holons in an ordinary collection, not as
an overlay beside the result.

## Data model

### BindingRecord and BindingEntry

The Query package declares two concrete holon types. They are fixed schema
types: no descriptor is generated per query or per step. This fixed binding
model, including an execution-local BindingSchema, is the accepted architectural
decision. Contextual variable names and declared types are represented as schema
instances rather than new descriptors. The proposed binding vocabulary is retained.

```text
BindingRecord
  Bindings -> BindingEntry           ordered, 1..*

BindingEntry
  VariableName : string              required
  BoundHolon   -> HolonType          1..1
```

| Member | Contract |
| --- | --- |
| `BindingRecord.Bindings` | Ordered declared relationship to the record's entries. Entry order is the binding schema's variable order. Inverse `BindingEntryOf`, cardinality 1..1. |
| `BindingEntry.VariableName` | Required string property naming the variable. |
| `BindingEntry.BoundHolon` | Declared relationship with target `HolonType.TypeDescriptor`, cardinality 1..1. It may reference a holon of any type and phase. Inverse `BoundInEntry`, cardinality 0..*. |

`BoundHolon` follows the precedent of Core's `CollectionMembers`, whose
`HolonType.TypeDescriptor` target admits any holon. Both relationships and their
inverses belong to the Query package, which appends `BoundInEntry` to the
general holon surface through its own inverse descriptor. Binding records are
never staged or committed, so `BoundInEntry` occurrences are never materialized
on bound holons. Retaining this Query-owned inverse declaration is accepted for
schema pairing; it does not introduce transient inverse population, reverse
indexing or mutation of the bound holon. The Core package does not depend on Query.

Execution navigates the transient binding graph through explicitly populated
declared relationships: `CollectionMembers`, `Bindings`, `BoundHolon`,
`ResultBindingSchema` and `BindingVariables`. It does not depend on automatically
populated inverses such as `BindingEntryOf` or `BoundInEntry`. The executor carries
preceding-step context without reconstructing it through those inverses.

Each `BindingEntry` references the **original** holon. No book, author, or city
is cloned, and binding never mutates the bound holon. Each `BindingRecord` is a
distinct transient holon with its own reference identity, even when another
record holds the same assignments.

Ordinary intermediate evaluation preserves the original `HolonReference` values,
including saved `SmartReference`s and their transaction-bound resolution context.
A binding entry contains that original reference; a transient copy or view must
not substitute for the referenced domain holon. `ExtendBindings` navigates from
the bound reference, retaining access to saved inverse relationships. A transient
binding wrapper does not make its saved target transient, and a transient domain
target does not acquire automatically populated inverses merely by being bound.

Projection is an explicit materialization boundary. Its newly created output
holons have their own identity and relationship surface; they do not inherit a
source holon's incoming relationships or become substitutes for its reference.

A binding collection declares `BindingRecord` as its single `ElementType`.
Unqualified selectors on a binding collection therefore resolve against the
effective `BindingRecord` surface, including inherited members such as `Key`.
The type adds no query-specific properties and adds the declared `Bindings`
relationship; it does not erase inherited members or applicable inverse
contracts. An unqualified `Key` selects the record's own key, when present,
not the key of any bound domain holon.

### Binding schema

The binding schema fixes which variables are in scope at a step and the
declared `HolonType` of each one. It is resolved during execution from the
correlated expressions' definitions and the declared `ElementType` of the
collection that `Bind` consumed. It never depends on runtime members, so it is
available, and validation is complete, even for an empty collection.

```text
BindingSchema
  BindingVariables -> BindingVariable     ordered, 1..*

BindingVariable
  VariableName : string                   required
  VariableType -> HolonType.TypeDescriptor  1..1

QueryExpressionExecution
  ResultBindingSchema -> BindingSchema    0..1
```

`ResultBindingSchema` is a runtime relationship on `QueryExpressionExecution`,
alongside `Input` and `Result`. A step whose `Result` is a binding collection
records the binding schema of that result. A step's input binding schema is its
predecessor's `ResultBindingSchema`. The schema is not attached to the
collection: [runtime shared types](../core-runtime/runtime-shared-types.md)
keep variables out of `HolonCollection` and on execution or result holons.

| Step | Result binding schema |
| --- | --- |
| `Bind` | A new schema with one variable, typed by the input `ElementType`. |
| `ExtendBindings` | A new schema: the input schema's variables in order, plus the target variable last. |
| `Filter`, `OrderBy`, `Skip`, `Limit`, `Distinct`, `DistinctBindings` | The input schema, unchanged. |
| `Expand`, `Project`, and any other expression | None. The result is not a binding collection, and binding scope ends. |

Variable names are case-sensitive, nonempty, and contain neither dots nor
whitespace. They are unique within a binding schema. Rebinding or shadowing an
in-scope name is a validation error.

Binding schemas and records belong to one execution. They are not cached on
definitions or reused by later invocations.

### Record shape at runtime

A binding record in a collection with binding schema `S` has exactly one entry
per variable of `S`, in the same order, with matching `VariableName` values, and
each entry has exactly one `BoundHolon`. A record that does not meet this shape
is an execution error, never an empty match.

This is a structural check on the record, not a conformance check on the bound
holon. The engine does not re-check that a bound holon conforms to its
variable's declared type. That guarantee comes from how the record was built:
`Bind` binds members of a collection already declared at that type, and
`ExtendBindings` binds traversal targets governed by the resolved relationship's
target contract. This is the same reliance on collection invariants that the
engine specification prescribes for ordinary collections.

## Variable resolution and qualified selectors

A variable's declared type comes from the binding schema, resolved once per
expression execution before any member is read.

`SourceBindingName` names a variable, not a particular holon. For example,
`author` means "use the author assigned in the record being evaluated." In one
record that may be Alice; in another it may be Bob. Execution finds that record's
entry for `author` and follows its original `BoundHolon` reference.

A reference to Alice would select Alice for every record. A reference to a
BindingEntry would select one record's assignment. A reference to a
BindingVariable would point into one execution's schema, which does not yet exist
when a reusable predicate is authored. The name allows the same predicate
definition to resolve the variable separately in each execution. The actual
assigned holons continue to be accessed through their original references.

A **property selector** is a `PropertySelector` holon with a required
`PropertyName` and an optional `SourceBindingName`. A **variable-qualified
selector** carries both; an unqualified selector carries only `PropertyName`.
It is not a dotted path string. `ComparisonPredicate`, `OrderBySpec`, and
`ProjectionField` each reference exactly one selector through their `Selector`
relationship, so qualification changes how the owner's property is identified
without adding another independent argument to the owner. The
[Property Selector Schema](command-dance-query-schema-tdl.md#property-selector-schema)
owns the declarations. Resolve
`SourceBindingName` in the input binding schema, then resolve `PropertyName` on
that variable's declared type's effective property surface, using the shared
descriptor facilities and inheritance rules of the
[name-selection contract](query-engine-design-spec.md#name-selection-and-execution-time-descriptor-resolution).
Subtypes of bound holons do not enlarge that surface.

For each record, execution reads the variable's entry, follows `BoundHolon`
through ordinary reference access, and reads the property there. Missing and
present optional values, required absence, and representation checks behave
exactly as they do for an unqualified selector on an ordinary collection.

One shared resolution serves every owner: an unqualified selector resolves
against the supplied subject type, and a qualified selector resolves its variable
in the supplied binding schema and then the property on that variable's declared
type. The execution context decides whether qualification is valid. Resolved
descriptors and binding state remain execution-local; they are never stored on
the selector.

An unknown variable, a property absent from the selected declared type's
effective surface, and a qualified selector without an input binding schema are
validation errors. An unqualified property is resolved on BindingRecord itself;
it does not implicitly select a bound variable. For example, unqualified `Name`
is invalid when absent from that surface, whereas inherited `Key` is a valid
selector with ordinary optional-value semantics.

## Bind

`Bind` is a concrete `QueryExpression` that turns an ordinary collection into a
binding collection.

| Parameter | Contract |
| --- | --- |
| `BindingName` | Required string property. The variable name; must satisfy the variable-name rules. |

As a root, `Bind` is operand-consuming and requires the caller-supplied
collection. As a successor, it consumes its predecessor's result. Its input must
not be a binding collection: when the input `ElementType` is `BindingRecord` or
extends it, `Bind` fails validation. Use `ExtendBindings` to add a variable.

The result binding schema has one variable, `BindingName`, whose declared type
is the input collection's declared `ElementType`. For each input occurrence, in
order, `Bind` constructs one new `BindingRecord` with one `BindingEntry` that
binds that occurrence's reference. Duplicate input occurrences produce separate
records. Empty input produces an empty binding collection, after validating the
definition and recording the result binding schema.

## ExtendBindings

`ExtendBindings` is a concrete `QueryExpression` that navigates from one bound
variable and adds the traversal target as a new variable.

| Parameter | Contract |
| --- | --- |
| `SourceBindingName` | Required string property. Must name a variable in the input binding schema. |
| `ExpansionRelationshipName` | Required string property; the same property `Expand` declares. Resolved against the source variable's declared type. |
| `TargetBindingName` | Required string property. A new variable name, not already in the input binding schema. |
| `ExpansionPredicate` | Optional relationship to `QueryPredicate`, with the same contract as `Expand.ExpansionPredicate`. |

`ExtendBindings` requires a binding collection input. As a root it has none, so
a root `ExtendBindings` is an `InvalidParameter` error.

Validation precedes any member read and runs on empty input. It resolves the
source variable, then resolves `ExpansionRelationshipName` on the source
variable's declared type using the shared declared-or-inverse relationship
resolution that
[`Expand`](query-engine-design-spec.md#expand) uses. The target variable's
declared type is that relationship's target contract. When present,
`ExpansionPredicate` is validated against that target type. The result binding
schema is the input schema with the target variable appended.

For each input record, in order, `ExtendBindings` reads the source variable's
bound holon and traverses the relationship through ordinary reference
operations. For each target occurrence, in traversal order, that satisfies
`ExpansionPredicate` (or for each target when there is none), it constructs one
new `BindingRecord`. The record's entries are new `BindingEntry` holons binding
every input variable to the same holon as the input record, in order, followed
by one entry binding the target variable to the target. The input record is not
modified.

An input record whose traversal yields no qualifying target produces no output
record; it is dropped. Duplicate target occurrences produce separate records,
and nothing is deduplicated. Descriptor, structural, authorization, and
retrieval errors fail the expression; they are never treated as an empty
traversal.

`ExpansionPredicate` is target-local. It evaluates against each candidate
target holon with the ordinary shared predicate semantics, exactly as
`Expand.ExpansionPredicate` does. It may not carry variable-qualified leaves,
and it cannot compare the target with other variables.

The result is defined as if each input record were traversed independently.
When several records bind the same source holon, the Reference Layer, or one
`ExtendBindings` execution that reuses a single traversal for equal source
references, may avoid repeated reads. This is allowed only if it produces the
same records, order, and errors. Sharing a read never merges records: two
records that bind Bob each produce their own extended records.

`Expand` is unchanged. It does not switch to `ExtendBindings` behavior when it
sees a binding collection.

## Project: binding-source form

`Project` is the explicit materialization boundary of the
[engine's Project contract](query-engine-design-spec.md#project). Output
descriptors may be generated as transient Schema components, reusing existing
descriptors where their contracts fit. The generating QueryExpressionExecution
retains the Schema reference through GeneratedSchema (inverse GeneratedSchemaOf,
both 0..1). Record a completed schema after construction/preparation and retain it
on a later failure without publishing Result. The transaction supplies lifetime;
ElementType/DescribedBy expose output contracts through ordinary references.

Output requiredness defaults to source-property requiredness with an explicit
projection override, while ordinary source-read errors are preserved. The adopted
field graph, naming, absence-preserving defaults policy and construction-validation
boundaries are specified by the engine. Projection supplies no missing data from
defaults: an absent optional source is omitted only for an optional output, and
missing required source/output values fail. Generated descriptors and output
shapes are correct by construction, verified by constructor tests. Caller-authored
definitions and source/output presence are checked at execution; unchanged copied
values retain their source ValueTypes and trusted conformance without another
configured-constraint or value-conformance pass.

Descriptor construction and execution follow the engine's accepted contract.
The [Q4 delivery ledger](queries-q4-2026-closeout.md#delivery-ledger)
records delivery of QRY4c. The binding-source form uses the same general output
contract; it requires predecessor binding scope, and outputs retain no automatic
source reference.

Qualified selectors on projection fields are accepted. Each field's selector
identifies the variable supplying its property, using the same
execution-resolved qualification as predicates and ordering. This decision defines value sources;
it does not settle or replace the general Project output contract owned above.

A projection field in binding-source form selects a value from a named
variable:

| Field member | Contract |
| --- | --- |
| `OutputName` | Optional output property name; absence uses the resolved source member name. Resolved output names are unique. |
| `Selector` | Exactly one variable-qualified `PropertySelector`. Its `SourceBindingName` names the variable whose bound holon supplies the value, which must be in the input binding schema; its `PropertyName` resolves on that variable's declared type. |
| `OutputIsRequired` | Optional Boolean override; absence inherits source-property requiredness. Source-read errors are unchanged. |

The form is determined by the definition, never inferred from runtime members.
A projection with a qualified field selector requires a binding collection
input, and every field selector must then be qualified; mixed qualified and
unqualified fields remain unsupported in that form. A projection without any
qualified fields uses the general Project contract on the record's own effective
surface, including inherited members. It cannot implicitly select properties
from a bound variable. Validation of every field runs before any member read,
including for empty input. The general Project output contract remains
unchanged by this source-selection distinction.

Execution produces one output holon per input record occurrence, in input
order, and never deduplicates equal-valued outputs. Each field value is read
from its variable's bound holon through ordinary reference access. Projection
does not mutate binding records or bound holons. The result is not a binding
collection, so binding scope ends at `Project`.

## Existing expressions on binding collections

Existing expressions keep their contracts. They operate on the actual members
of their input collection; for a binding collection, those members are
`BindingRecord` holons. No implicit "current" variable is introduced, and no
second collection of domain references exists.

| Expression | Behavior on a binding collection |
| --- | --- |
| `Filter` | Retains or drops whole record occurrences. Unqualified leaves select properties on the record's effective surface; qualified leaves select bound variables. Both may compose under `Not`, `AllOf`, and `AnyOf` using ordinary Boolean semantics. |
| `OrderBy` | Each specification's selector selects either the record's own effective property or, when qualified, a bound variable's property. Ties keep input occurrence order. |
| `Skip`, `Limit` | Count record occurrences, not distinct bound holons. |
| `Distinct` | Compares `BindingRecord` reference identity. Records from `Bind` and `ExtendBindings` are always distinct, so it removes only a repeated reference to the same record. It does not compare assignments; use `DistinctBindings` for that. |
| `Expand` | Resolves any valid declared or inverse channel on BindingRecord's effective surface through ordinary descriptor/reference rules. Bindings yields BindingEntry references. It never implicitly navigates from a bound variable, and a declared inverse alone does not populate transient occurrences. |
| `Project` | Qualified fields use the binding-source form above; wholly unqualified fields use the ordinary record surface under the general Project contract. |

`Filter`, `OrderBy`, `Skip`, `Limit`, and `Distinct` preserve the
`BindingRecord` `ElementType` and the input binding schema.

### Qualified predicate leaves and ordering specifications

`ComparisonPredicate` and `OrderBySpec` each identify their property through
exactly one `Selector` relationship to a `PropertySelector`:

| Selector member | Contract |
| --- | --- |
| `PropertyName` | Required string property naming the selected property. No path syntax or computed expression. |
| `SourceBindingName` | Optional string property. When absent, the selector resolves against the collection's declared `ElementType`, as on an ordinary collection. When present, `PropertyName` resolves as a variable-qualified selector. |

`Operator`, `Operands`, `SortDirection`, and `NullPlacement` keep their
contracts. Operators remain those afforded by the resolved property's
`ValueType`; there is no binding-specific operator registry. `Not`, `AllOf`, and
`AnyOf` compose qualified and unqualified leaves without any change to their
Boolean semantics.

Predicate validation takes the declared `ElementType` and, when the input is a
binding collection, the input binding schema. A qualified leaf validated without
a binding schema is an error. This applies to `SeedHolons.SeedPredicate`,
`Expand.ExpansionPredicate`, `ExtendBindings.ExpansionPredicate`, and any
predicate validated against an ordinary collection, including the collection
Search Dance and other consumers of the shared predicate model. Those consumers
author unqualified selectors, which select exactly as before; qualification adds
no capability to them.

## DistinctBindings

`DistinctBindings` is a concrete, parameter-free `QueryExpression` that removes
record occurrences with repeated assignments.

It requires a binding collection input, so a root `DistinctBindings` is an
`InvalidParameter` error. Two record occurrences are duplicates exactly when, for
every variable of the input binding schema, their bound references are equal
under the
[`Distinct` duplicate-identity contract](query-engine-design-spec.md#duplicate-identity).
The key is the ordered tuple of bound references in binding-schema order; the
identity of the `BindingRecord` itself never participates.

The first occurrence of each key survives, as its original record reference;
survivors keep input order. The result is a new collection with the input
`ElementType` and binding schema. Deduplicating on a subset of variables is not
part of this contract.

## Validation, lifecycle, and execution outcomes

1. **Definition validation first.** Each correlated expression validates its
   parameters, variable names, binding-schema derivation, relationship and
   property resolution, predicates, and qualified selectors before reading any
   member, including for empty input.
2. **Errors are not empty matches.** Under `ExtendBindings`, a valid traversal
   with no qualifying target drops a record. Invalid selectors, unknown or
   duplicate variables, malformed records, unauthorized reads, and retrieval
   errors fail the expression.
3. **Occurrence and order.** `Bind` and `Project` produce one output per
   input occurrence. `ExtendBindings` emits matches in input-record order, then
   traversal order, and drops records without a qualifying match. `Filter`
   retains qualifying occurrences in order. Only explicit ordering or
   distinctness expressions reorder or deduplicate; Skip and Limit take an
   occurrence subsequence. No implicit deduplication occurs.
4. **Failure.** A reached correlated expression that fails validation or
   evaluation is `Failed` with no `Result`; its execution instance is `Failed`
   with no `ExecutionResult`. Earlier completed steps retain their results. No
   partial result is published as success.
5. **Execution isolation.** Binding schemas, binding records, entries, and
   projection outputs are runtime state of the invoking execution. They are
   never written onto definitions.
6. **Lifetime.** All of them are transient holons in the invoking transaction's
   transient pool, like existing result collections. They remain readable until
   the transaction context is disposed, as the
   [transaction lifecycle](../transactions/transactions-design-spec.md#7-lifecycle-and-operation-policy)
   prescribes. No additional reference counting or release mechanism is
   introduced.
7. **No persistence.** Constructing, filtering, or projecting binding
   collections never stages or commits holons.
8. **Unsupported forms.** A runtime that lacks a correlated expression or the
   qualified-selector member fails explicitly with `HolonError::NotImplemented`,
   never with unfiltered or uncorrelated output.

## End-to-end example

**Intent:** for each book, each of its authors, and each author's city with a
population above one million, return the book title, author name and city name.
This illustrates the target design, not implemented functionality. Record and
entry labels below are explanatory labels, not keys or additional schema types.

### 1. Saved domain data and original references

The example uses Book with Title, Person with Name, and City with Name and
Population. AuthoredBy and LivesIn are the declared directions. Assume these
relationships have been committed and their paired inverses are available under
ordinary reference-access rules:

```text
Book A --AuthoredBy--> Alice, Bob
Book B --AuthoredBy--> Bob
Alice  --LivesIn-----> Paris, Lyon
Bob    --LivesIn-----> Rome
```

| City | Population |
| --- | ---: |
| Paris | 2,000,000 |
| Lyon | 500,000 |
| Rome | 2,800,000 |

The caller supplies a Book-typed collection containing the original saved
references `[Book A, Book B]`. For this walkthrough, assume traversal returns
the displayed order. Correlation preserves the order it receives; this example
does not promise a persistent order for an unordered relationship.

The expression chain is:

```text
Bind                      (root, operand-consuming)
  BindingName: book
Next -> ExtendBindings
  SourceBindingName: book
  ExpansionRelationshipName: AuthoredBy
  TargetBindingName: author
Next -> ExtendBindings
  SourceBindingName: author
  ExpansionRelationshipName: LivesIn
  TargetBindingName: city
  ExpansionPredicate: Population GreaterThan 1000000
Next -> Project           (binding-source form)
  BookTitle  <- (book, Title)
  AuthorName <- (author, Name)
  CityName   <- (city, Name)
```

This is shorthand for the existing Next chain, not a new containment grammar.

### 2. Bind introduces the first variable

`Bind(book)` creates one transient BindingRecord and one BindingEntry per input
occurrence. Each entry retains the original saved reference:

```text
R1 --Bindings--> E1
                   VariableName: book
                   BoundHolon: original saved reference to Book A
R2 --Bindings--> E2
                   VariableName: book
                   BoundHolon: original saved reference to Book B
```

| Record | book |
| --- | --- |
| R1 | Book A reference |
| R2 | Book B reference |

The result is an ordinary collection with ElementType BindingRecord. The step's
ResultBindingSchema describes `book: Book`. No BookBinding descriptor is
generated, and no domain holon is copied or modified.

### 3. ExtendBindings adds authors

Before reading records, `ExtendBindings(book, AuthoredBy, author)` finds `book`
in the input schema, resolves AuthoredBy on the declared Book type, derives
Person as the target type, and validates the new variable name. It then follows
each record's original Book reference and traverses AuthoredBy.

| New record | book | author |
| --- | --- | --- |
| R3 | Book A reference | Alice reference |
| R4 | Book A reference | Bob reference |
| R5 | Book B reference | Bob reference |

Each output is a new transient record with new entries; R1 and R2 remain
unchanged. The new schema is `book: Book, author: Person`. Bob appears twice
because these are two different book/author associations.

### 4. ExtendBindings adds qualifying cities

The next expression selects `author` as its source, traverses LivesIn, and adds
`city`. Its Population predicate evaluates the candidate City directly, so that
predicate's selector is unqualified.

| New record | book | author | city |
| --- | --- | --- | --- |
| R6 | Book A reference | Alice reference | Paris reference |
| R7 | Book A reference | Bob reference | Rome reference |
| R8 | Book B reference | Bob reference | Rome reference |

Lyon is excluded by its population. The schema is now
`book: Book, author: Person, city: City`, derived before member reads and
available even if no records survive.

Bob's LivesIn traversal and Rome's Population may be read once, but R7 and R8
remain distinct. A successful traversal with no qualifying city produces no
record. Retrieval, authorization and validation failures remain errors.

### 5. An optional qualified Filter

Inserting this Filter after the city step illustrates variable qualification:

```text
Selector:
  SourceBindingName: author
  PropertyName: Name
Operator: Equals
Operand: "Bob"
```

For R6, `author` resolves to Alice's reference; for R7 and R8, it resolves to
Bob's reference. The Filter retains R7 and R8 and the same binding schema. It
stores a variable name, not a reference to Bob or to one execution's entry.

This Filter is an optional variation, not part of the three-output chain above.

### 6. Project explicitly creates new output holons

Projecting the unfiltered three-record result uses these field sources:

| Output property | Selector SourceBindingName | Selector PropertyName |
| --- | --- | --- |
| BookTitle | book | Title |
| AuthorName | author | Name |
| CityName | city | Name |

The intended values are:

| BookTitle | AuthorName | CityName |
| --- | --- | --- |
| Book A | Alice | Paris |
| Book A | Bob | Rome |
| Book B | Bob | Rome |

These are three distinct, newly materialized output holons. With the optional
Filter, only the two Bob outputs remain. The output descriptor, property
declarations and missing-value behavior remain governed by the general Project
contract; these illustrative names and values do not settle that contract.
Project ends binding scope.

### 7. Inverse navigation and reference preservation

Throughout binding, expansion and filtering, the entries hold original domain
references. Following an entry's Bob reference and navigating AuthorOf therefore
uses the ordinary saved inverse population, subject to normal access and
navigation semantics. A transient binding wrapper does not turn Bob into a
transient domain holon.

Navigating Bob's BoundInEntry does not discover these transient query entries.
That inverse is declared for schema pairing and is not populated by query
execution. The transient binding graph is traversed through its explicitly
populated declared relationships. Newly projected outputs likewise do not
inherit the domain sources' inverse relationships.

## Acceptance examples

An implementation satisfies this specification when these behaviors hold on
both the direct Query route and the `QueryDance` route, with equivalent results:

1. The end-to-end example yields exactly the three projected outputs above, in
   that order.
2. The two `Bob`/`Rome` records remain separate even when Bob's `LivesIn`
   relationship is read once.
3. An author whose cities all fail the expansion predicate produces no record. A
   book with no surviving author produces no output.
4. Over an empty input, each expression validates its definition and rejects
   an unknown variable or undeclared qualified property when applicable. Steps
   producing binding collections record their binding schema; Project and other
   scope-ending expressions do not.
5. `Limit 1` after the `author` step retains one record, `{A, Alice}`, not every
   record that shares its book.
6. A `Filter` with leaf `(author, Name) Equals "Bob"` after the `city` step
   retains `{A, Bob, Rome}` and `{B, Bob, Rome}` while preserving `book` and
   `city`.
7. `OrderBy (city, Name) Ascending` after the `city` step orders Paris before
   both Rome records and keeps the Rome records in input order.
8. `DistinctBindings` collapses two records with identical assignments, and
   `Distinct` does not.
9. A `Bind` over a binding collection, a root `ExtendBindings`, a rebinding of
   `author`, and a qualified leaf in an `ExpansionPredicate` each fail
   validation.
10. Existing chains without correlated expressions, such as
    `SeedHolons -> Expand -> Filter -> OrderBy -> Limit`, produce unchanged
    results.
11. An unqualified `Key` selector on a binding collection resolves against
    BindingRecord's inherited contract; missing optional values follow ordinary
    rules. It does not select a bound book's key. An unqualified property not in
    the record's effective surface remains invalid.
12. Ordinary Expand can navigate a valid inherited channel such as DescribedBy
    on a record, derives its output type normally and ends binding scope. It
    neither assumes that Bindings is the only valid channel nor fabricates
    inverse occurrences for transient sources.

## Deferred extensions

These are outside this specification:

- optional bindings or a non-dropping expansion policy;
- scalar, list, or map-valued variables;
- rebinding, shadowing, aliasing, or removing variables;
- cross-variable comparisons and equality joins, including in
  `ExpansionPredicate`;
- joins of independent branches, including through `QuerySubTree`;
- aggregation and grouping;
- distinctness on a subset of variables;
- caller-supplied binding collections as a root operand;
- generated per-query or per-step binding descriptors;
- reuse of binding schemas or records across invocations or transactions;
- factorized or compact internal representations;
- persistence of binding artifacts, and saved-query replay guarantees for them.

Each can be added later without changing the collection-of-references
invariant.

## Non-goals

This specification does not define a query engine implementation, an
OpenCypher/GQL parser or planner, a generalized result carrier, the general
`Project` output contract, or physical binding optimizations beyond the
read-sharing rule above.

## Appendix A — Rationale and alternatives

### A.1 Binding records as holons

A binding record is an inspectable holon whose bindings use ordinary
relationships and references. It keeps complete associations across steps,
distinguishes duplicate occurrences, and lets projection and filtering resolve
sources by name, all while every result stays a collection of holon references.

### A.2 Generated per-step descriptors

An alternative gives each step a generated concrete descriptor, such as
`BookAuthorBinding extends BindingRecord`, declaring one required, single-valued
relationship per variable. A variable would then be a relationship selector on
the collection's `ElementType`, and the descriptor alone would carry variable
types.

The fixed binding model remains the selected representation. It uses one stable
BindingRecord/BindingEntry vocabulary with variable names and declared types in
execution-local BindingSchema instances. Variable types can be checked on empty
input without generating a different relationship surface for every step.

Generated per-variable relationships would also require paired inverse
declarations and valid package ownership for those declarations. Generating a
projection's property contract does not remove those relationship-model obligations
or make variable names ordinary relationship selectors in the fixed binding model.

The engine's [generated-schema ownership model](query-engine-design-spec.md#result-descriptions-and-generated-schemas)
allows transient descriptors through ordinary Schema components and transaction
lifetime; it does not require persistence or admission to the saved Session
registry. That capability supports Project without changing this specification's
fixed binding representation. Generated binding descriptors and cross-invocation
reuse remain separate, deferred choices.

### A.3 Undeclared variable relationships

A record could carry relationships named after its variables without declaring
them, which transient holons technically permit. That is an untyped variable
map: selectors would have no descriptor-backed contract and empty collections
could not be validated. It is rejected.

### A.4 Nested result graphs

Nested wrappers represent grouped navigation and can avoid enumerating every
combination. Their semantics depend on traversal scopes, wrapper construction,
upward pruning, and where results are emitted. Independent branches and joins
need further combination rules. They remain candidates for future physical
optimization or grouped output, not the logical correlation contract.

### A.5 A result plus a parallel bindings overlay

A separate binding collection beside the result invites mismatched cardinality,
ambiguous correspondence between occurrences, and unclear `Limit` and `Distinct`
semantics. Keeping the records inside the one result collection removes that
synchronization problem.

### A.6 A generalized result carrier or row stream

A generalized carrier could represent scalar rows and aggregates directly, but
it changes the execution boundary and duplicates the collection and reference
abstractions. Reference-valued correlation does not need it.

### A.7 A filter-level variable qualifier

A `Filter` could name one variable and evaluate an unmodified predicate against
that variable's holons, leaving the shared predicate grammar untouched. It is
not adopted because one filter could not combine conditions on different
variables under `AnyOf` or `Not`. Leaf-level qualification through the leaf's
selector is optional, is rejected wherever no binding schema exists, and leaves
unqualified selection unchanged.

### A.8 Eager per-match records

One transient holon per match, plus one entry per variable, is the clearest
first representation, but it can be costly for high-cardinality queries. It is
not an irreversible physical requirement. A future executor may batch, share, or
factorize internal state, provided every expression boundary exposes the same
records, occurrences, and order.

### A.9 Flat qualifier members on each owner

An earlier accepted form put an optional `SourceBindingName` beside
`PropertyName` on `ComparisonPredicate`, `OrderBySpec`, and `ProjectionField`.
It was revised in December 2026 in favor of `PropertySelector`. Qualification
changes how the subject property is identified; it is not another independent
argument of a comparison, sort key, or projected field. As a holon type, the
selector is an explicit concept in the query graph that schema-driven tools and
other clients can see. Each schema position then accepts either a selector or a
plain `PropertyName` on purpose, so a plain name means local selection rather
than leaving open whether qualification was overlooked. One selector abstraction
owns validation and resolution of both forms for every owner, instead of each
owner repeating the branching.

## Appendix B — Accepted design decisions

1. **Descriptor strategy — accepted.** Use the fixed
   `BindingRecord`/`BindingEntry` model with an execution-local `BindingSchema`,
   rather than generated per-query or per-step descriptors. The stable
   descriptors govern contextual schema instances and record instances, as
   explained in A.2.
2. **Shared predicate qualifier — accepted.** Each shared `ComparisonPredicate`
   leaf identifies its subject through one `PropertySelector` (decision 6),
   whose optional `SourceBindingName` names a variable resolved against
   execution-supplied binding context, rather than a
   particular holon or an execution-local schema instance. Unqualified ordinary
   predicates retain their behavior. Qualified leaves require a binding context
   and are rejected in target-local expansion predicates and other consumers
   without that context, including nested leaves and empty input. Boolean and
   comparison semantics remain shared, as explained in A.7.
3. **Projection qualifier — accepted.** Each binding-source projection field
   selects its variable through a qualified `PropertySelector` (decision 6). Share the engine's
   transient output-descriptor/reuse model and source-derived output requiredness
   with explicit override. The field model, absence-preserving defaults policy and
   construction-validation boundaries are shared. Descriptor construction and
   execution follow the accepted engine contract. Binding-source Project requires
   the QRY4c implementation and adds no automatic source-reference relationship.
4. **Naming — accepted.** Retain the proposed binding names. Distinguish
   variable binding from invocation parameter binding in explanatory prose;
   `QueryParameterBinding` and `RuntimeParameters` retain their separate meaning.
   The common word does not imply shared execution state or lifecycle.
5. **Inverse surface and reference preservation — accepted.** Retain the
   Query-owned `BoundHolon` / `BoundInEntry` descriptor pair without transient
   inverse population or reverse indexing. Intermediate evaluation retains the
   original references; binding wrappers do not substitute transient domain
   copies. Execution of the transient binding graph uses its declared forward
   relationships and does not rely on automatically populated inverses.
6. **Property selector — accepted December 2026.** `ComparisonPredicate`,
   `OrderBySpec`, and `ProjectionField` reference exactly one `PropertySelector`
   holon through `Selector`, in place of their own `PropertyName` and
   `SourceBindingName` members. The selector holds a required `PropertyName` and
   an optional `SourceBindingName`. Resolution rules, the contexts that admit
   qualification, and execution-local resolved state are unchanged. This
   revises the flat form of decisions 2 and 3, as explained in A.9.
