# MAP Query Schema Design TDL

Status: normative schema design companion for the storage-grounded query model.

This document prescribes the reusable query-domain descriptor declarations:
holons, properties, values, relationships, inverse relationships, and
relationship attachments. Its authoritative loadable source is
`map-holons/schema-src/query/schema.tdl`, which depends on Core. Core does not
depend on Query.

`QueryDance`, its request and response types, and the `HolonSpace` affordance
belong to the [Query–Dance adapter schema](query-dance-adapter-schema-tdl.md),
which depends on both the Dance layer and this Query Schema.

The blocks below characterize the intended TDL 2.0 package design. Executable
capabilities and remaining delivery gaps are recorded in the
[implementation plan](queries-impl-plan.md#delivered-baseline);
the loadable source above defines the declarations delivered in code.

The current design separates reusable query definition from runtime execution.
`Query` is the reusable definition holon. `ExecutionInstance` is runtime state
for one direct or Dance-mediated invocation of that query.
`QueryExpressionExecution` is runtime state for one execution of one
`QueryExpression`.

Saved query definitions and runtime bindings are separate:

- `QueryExpression` holons define the reusable query tree.
- `QueryParameterDeclaration` holons define the parameters accepted by reusable
  expressions.
- `QueryParameterBinding` holons provide concrete values for one request or one
  expression execution.
- `QueryExpressionExecution` holons bind one expression invocation to its
  runtime input collection, result collection, and resolved parameter bindings.

`QueryTree` is a conceptual name for the definition shape rooted by
`Query.RootExpression`. It is not a separate holon type.

---

## Schema Declaration

```tdl
schema MAP Query Schema-v0.0.2 {
  depends_on MAP Core Schema-v0.0.7
}
```

---

## Core Query Types

```tdl
holon Query {
  properties {
    QueryName
    QueryDescription
  }

  relationships {
    RootExpression
  }
}

holon QueryExpression {
  relationships {
    ExpressionParameters
    Next
  }
}

holon QuerySubTree {
  extends QueryExpression

  relationships {
    Subtree
  }
}

holon QueryParameterDeclaration {
  properties {
    ParameterName
  }

  relationships {
    ParameterBindingType
  }
}

abstract holon QueryParameterBinding {
  properties {
    ParameterName
  }

  relationships {
    BindsParameter
  }
}

```

Concrete query operator types should extend `QueryExpression`. A runtime query
expression holon is classified through its ordinary type descriptor
(`DescribedBy`) relationship, with inverse instance discovery through the normal
descriptor instance relationship. Do not add a separate `ExpressionType`
relationship for that purpose.

---

## Execution State Types

```tdl
holon ExecutionInstance {
  properties {
    ExecutionStatus
  }

  relationships {
    ExecutesQuery
    FocalSpace
    ExpressionExecutions
    ExecutionResult
  }
}

holon QueryExpressionExecution {
  properties {
    ExecutionStatus
  }

  relationships {
    ExecutesExpression
    Input
    Result
    ResultBindingSchema
    RuntimeParameters
  }
}
```

`ExecutionInstance` is runtime state for one execution of one `Query`. It does
not replace the query definition. It records whole-query execution status, the
required focal `HolonSpace` for local seed scope, per-expression execution
state, and the final result collection. `FocalSpace` is transient invocation
context, not saved query-definition state and not `ExecutionDomain`.

`QueryExpressionExecution` records one runtime invocation of one
`QueryExpression`. This is where runtime `Input`, runtime `Result`, and resolved
runtime parameter bindings live.

`QueryExpressionExecution` also carries the runtime `ResultBindingSchema` of a
binding-collection result. The binding types it describes are declared under
[Correlated Composition Schema](#correlated-composition-schema), following the
[correlated query composition specification](correlated-query-composition-design-spec.md#data-model).

---

## Properties And Values

```tdl
property QueryName {
  value MapStringValueType
}

property QueryDescription {
  value MapStringValueType
}

property ParameterName {
  value MapStringValueType
}

property ExecutionStatus {
  value QueryExecutionStatus
}

enum QueryExecutionStatus {
  variants {
    QueryExecutionPending
    QueryExecutionRunning
    QueryExecutionComplete
    QueryExecutionFailed
  }
}
```

---

## Query Relationships

```tdl
def relationship RootExpression {
  source Query
  target QueryExpression
  cardinality 1..1
}

inverse relationship RootExpressionFor {
  source QueryExpression
  target Query
  inverse RootExpression
  cardinality 0..*
}
```

## QueryExpression Relationships

```tdl
def relationship ExpressionParameters {
  source QueryExpression
  target QueryParameterDeclaration
  cardinality 0..*
  ordered
}

inverse relationship ParametersForQueryExpression {
  source QueryParameterDeclaration
  target QueryExpression
  inverse ExpressionParameters
  cardinality 0..*
}

def relationship Next {
  source QueryExpression
  target QueryExpression
  cardinality 0..1
}

inverse relationship Previous {
  source QueryExpression
  target QueryExpression
  inverse Next
  cardinality 0..1
}
```

`Next` is the declared relationship for sequential execution. `Previous` is only
its inverse relationship.

`ExpressionParameters` belongs to the reusable query definition. It may point to
one or more `QueryParameterDeclaration` holons. Invocation bindings belong to a
direct peer-Rust call or, for Dance ingress, to the Query–Dance adapter request.
Resolved bindings belong to `QueryExpressionExecution`.

---

## Query Parameter Relationships

```tdl
def relationship ParameterBindingType {
  source QueryParameterDeclaration
  target HolonType
  cardinality 1..1
}

inverse relationship ParameterDeclaredBy {
  source HolonType
  target QueryParameterDeclaration
  inverse ParameterBindingType
  cardinality 0..*
}

def relationship BindsParameter {
  source QueryParameterBinding
  target QueryParameterDeclaration
  cardinality 1..1
}

inverse relationship ParameterBoundBy {
  source QueryParameterDeclaration
  target QueryParameterBinding
  inverse BindsParameter
  cardinality 0..*
}
```

`QueryParameterDeclaration` is definition state. It names a parameter and points
to the expected binding holon type descriptor.

`QueryParameterBinding` is runtime state. It links back to the declaration it
binds. Concrete binding holon types extend `QueryParameterBinding` and declare
their own value-bearing properties or relationships. This avoids making query
parameters stringly typed and avoids introducing a global generic `Parameter`
holon into MAP schema packages.

---

## Property Selector Schema

`PropertySelector` is an ordinary Query-owned holon type that identifies one
property for a ComparisonPredicate subject, an OrderBySpec sort key or a
ProjectionField source. Each of those owners references exactly one selector
through its declared `Selector` relationship. Its describing type is the ordinary
holon-type meta-descriptor.

| InstanceProperty | ValueType | IsValueRequired | DefaultValue |
| --- | --- | --- | --- |
| `PropertyName` | `MapStringValueType` | true | None |
| `SourceBindingName` | `MapStringValueType` | false | None |

| DeclaredRelationship | Source → target | MinCardinality | MaxCardinality | IsOrdered | Inverse |
| --- | --- | --- | --- | --- | --- |
| `Selector` | `ComparisonPredicate` → `PropertySelector` | 1 | 1 | false | `SelectorForComparisonPredicates`, zero or more predicates. |
| `Selector` | `OrderBySpec` → `PropertySelector` | 1 | 1 | false | `SelectorForOrderBySpecs`, zero or more specs. |
| `Selector` | `ProjectionField` → `PropertySelector` | 1 | 1 | false | `SelectorForProjectionFields`, zero or more fields. |

PropertyName is a concrete string naming one declared property. It is not a path
or computed expression, and there is no relationship from a selector to a
PropertyType descriptor. Without SourceBindingName the selector is unqualified:
PropertyName resolves on the input collection's declared ElementType. With
SourceBindingName it is qualified: the name selects a variable of the input
binding schema, and PropertyName resolves on that variable's declared type, as
described under [Correlated Composition Schema](#correlated-composition-schema).

The selector holds only names. The execution context decides whether a qualified
selector is valid, and resolved descriptors and binding state remain
execution-local; nothing is written back to the selector. The inverses are
unconstrained, so one selector may serve several owners. An owner without exactly
one Selector is a malformed definition, rejected before any member read, even
for empty input.

A schema position chooses its form deliberately: a position that may select
through a bound variable references a PropertySelector, and a position that
only ever selects locally declares a plain PropertyName.

---

## OrderBy Spec Schema

These are normative intended Query-owned schema contracts. The executable TDL
source is `map-holons/schema-src/query/schema.tdl`; these contracts do not claim
that the loadable package already contains the types.

| Holon type | Base type | Instance members |
| --- | --- | --- |
| `OrderBy` | `QueryExpression` | `OrderBySpecs` relationship. |
| `OrderBySpec` | Ordinary holon type | `Selector` relationship; `SortDirection` and `NullPlacement` properties. |

| InstanceProperty | ValueType | IsValueRequired | DefaultValue |
| --- | --- | --- | --- |
| `SortDirection` | `QuerySortDirection`, enum variants `Ascending`, `Descending` | true | `Ascending` |
| `NullPlacement` | `QueryNullPlacement`, enum variants `Missing-First`, `Missing-Last` | true | `Missing-Last` |

SortDirection and NullPlacement have descriptor-defined defaults. The sort key
is the spec's exactly-one Selector, described under
[Property Selector Schema](#property-selector-schema); its PropertyName is
required and has no default. During evaluation, an explicit shared
descriptor-backed accessor resolves an absent argument to its effective default
without writing that value to the supplied holon. Explicit values take
precedence and must validate; they are not replaced by defaults on error.
For each of SortDirection and NullPlacement, first call `property_value()`.
Only `None` permits default lookup; `Some(value)` bypasses default lookup,
and a read error propagates. This fallback never writes to the argument holon.
These are not concrete-syntax conventions or bespoke runtime values.

| DeclaredRelationship | Source → target | MinCardinality | MaxCardinality | IsOrdered | Inverse |
| --- | --- | --- | --- | --- | --- |
| `OrderBySpecs` | `OrderBy` → `OrderBySpec` | 1 | 5 | true | `OrderBySpecForExpressions`, zero or more expressions. |
| `Selector` | `OrderBySpec` → `PropertySelector` | 1 | 1 | false | `SelectorForOrderBySpecs`, zero or more specs. |

OrderBySpecs is attached as an InstanceRelationship of OrderBy. Selector is
attached as an InstanceRelationship of OrderBySpec, and SortDirection and
NullPlacement as its InstanceProperties. The selector's PropertyName is a
concrete string selecting one declared property, not a path or computed
expression. The schema has no relationship from a spec or selector to a
PropertyType descriptor.

At execution time, resolve the selector through shared descriptor facilities:
an unqualified selector against the input collection's declared ElementType
surface, a qualified one against the named variable's declared type. The
selected declaration fixes the ValueType and requiredness for every occurrence;
subtype declarations do not rebind the key. The selected ValueType must support
the OrderBy comparison contract. No descriptor reference is written back to the
spec or selector. This follows the
[name-selection policy](query-engine-design-spec.md#name-selection-and-execution-time-descriptor-resolution).

An author constructs transient expression/spec holons and attaches the specs
in sort-precedence order. SortDirection and NullPlacement may be explicitly
assigned or omitted in favor of read-only descriptor-default resolution during
evaluation. Construction may separately materialize defaults, but evaluation
must not mutate the caller's arguments. No `OrderingClause`, `OrderingKey`, or
`OrderingParameterBinding` wrapper is part of this concrete argument shape.
Execution does not mutate the expression or specs. Separate declaration/binding
relationships remain the model for parameterized execution; they are not
required to author and execute a concrete transient query graph.

Validate one through five specs, each with exactly one selector carrying a
required string-valued PropertyName, and valid effective required enum values
even when input is empty. Property-name
resolution and comparison-domain validation use the declared ElementType, even
when no input members exist.
Repeated property specifications are interpreted in sequence, not as overrides. Stable comparison,
descriptor compatibility, missing values, and failure behavior are defined by
the [OrderBy execution contract](query-engine-design-spec.md#orderby).

---

## Skip and Limit Schema

`Skip` and `Limit` are concrete HolonTypes extending `QueryExpression`.
Their count properties are declared on the corresponding expression type:

| HolonType | InstanceProperties target | Property ValueType | IsValueRequired | DefaultValue |
| --- | --- | --- | --- | --- |
| `Skip` | `SkipCount` PropertyType | `MapIntegerValueType` | true | None |
| `Limit` | `LimitCount` PropertyType | `MapIntegerValueType` | true | None |

`IsValueRequired` is metadata on each PropertyType. Its attachment through
`Skip.InstanceProperties` or `Limit.InstanceProperties` makes that property
required for instances of the respective HolonType. The base
`QueryExpression` does not declare either count property; other expression
types do not acquire these requirements.

Each instance supplies its count as a concrete integer property value, without
a separate parameter-binding holon. Counts must be nonnegative; missing,
negative, and non-integer values fail the expression contract. No default count
is supplied. See [Skip and Limit semantics](query-engine-design-spec.md#skip-and-limit)
for collection and boundary behavior.

---

## Distinct Schema

`Distinct` is a concrete HolonType extending `QueryExpression`. It declares no
additional instance members:

| HolonType | Base type | Additional InstanceProperties | Additional InstanceRelationships |
| --- | --- | --- | --- |
| `Distinct` | `QueryExpression` | None | None |

Its normative declaration is:

```tdl
holon Distinct {
  extends QueryExpression
}
```

Identity-based deduplication requires no authored argument. No count, selector,
key-specification holon, predicate attachment, or parameter-binding holon is
part of this concrete expression's schema. An author constructs a `Distinct`
expression as an ordinary transient or saved `QueryExpression` and relates it
through `Next` like any other transformation.

Inherited `QueryExpression` relationships, including `Next` and
`ExpressionParameters`, retain their base meaning. `Distinct` declares no
parameters. Inheritance does not introduce a Distinct-specific binding contract;
invocation bindings remain governed by the query-wide parameter contract.

Property/value-based distinctness requires a separately specified concrete type
or explicit extension with its own selector and comparison contract.

See [Distinct semantics](query-engine-design-spec.md#distinct) for reference
equality, survivor selection, order, composition, and execution outcomes.

---

## QuerySubTree Relationships

```tdl
def relationship Subtree {
  source QuerySubTree
  target QueryExpression
  cardinality 1..*
  ordered
}

inverse relationship Parent {
  source QueryExpression
  target QuerySubTree
  inverse Subtree
  cardinality 0..1
}
```

`Subtree` is implementation containment, not execution continuation. The first
ordered `Subtree` expression is the implementation entry expression. Terminal
subtree expressions with no `Next` relationship are exits. Multiple exits are
allowed; their merge or selection rule belongs to the parent expression's
concrete query expression type.

---

## QueryExpression Type Semantics

Operand-consuming expression types consume and produce `HolonCollection`.
Source-producing roots may produce a collection without an `Input` relationship.

Optional, singleton, and multi-valued results are represented by the contents of
the collection, not by separate result carrier types.

`Input` is optional in the base execution schema because root expression types
determine whether they are source-producing or operand-consuming. `SeedHolons`
is root-only, declares no parameters, and requires no input; supplied input is
an error. A root `Expand` requires exactly one `HolonCollectionReference`.
Non-root `Expand` receives its predecessor result. A direct-call helper may
normalize one holon reference into a transient singleton collection before
dispatch; the schema itself has no singular-or-collection input union.

A root `Bind` requires exactly one `HolonCollectionReference`, and its input
must not be a binding collection. `ExtendBindings` is successor-only: a root
has no input binding schema, so a root `ExtendBindings` is an error with or
without input. A caller-supplied collection of `BindingRecord`s cannot import
binding scope.

Concrete expression types should be introduced as holon types that extend
`QueryExpression`, such as future `Expand`, `Filter`, or storage-specific
expression types. Parameter typing belongs to those concrete expression type
definitions or to their parameter holon types, not to a separate
`ExpressionType` relationship.

### Shared filtering and collection Search contracts

QueryPredicate is the abstract shared anchor. ComparisonPredicate declares
exactly one Selector relationship to a
[PropertySelector](#property-selector-schema), exactly one Operator relationship
to an OperatorType descriptor, and ordered Operands to typed literal-value
holons. The schema realizes the canonical comparison model: the selector
identifies the subject property; Operator prescribes total arity; ordered Operands supplies
exactly arity minus one authored literals for a fixed-arity operator. Unary has
none, binary has one, ternary has two. Validate the definition against ElementType,
operator affordance/subject requirements, and each operand's specified ValueType.
Authored literals require full applicable conformance; stored member data is not
revalidated by the query engine.

### Literal and operator metadata declarations

| Owner | Declaration/member | Contract |
| --- | --- | --- |
| Query | LiteralOperand | HolonType extending the ordinary holon baseline; definition-state literal envelope. |
| Query | LiteralOperand.OperandValue | Required property, no default, ValueType BaseValueValueType.ValueType. |
| Query | LiteralOperand.ValueType | Exactly-one declared relationship to ValueType.TypeDescriptor; its inverse is ValueTypeForLiteralOperands, zero-or-more. |
| Query | ComparisonPredicate.Operands | Ordered zero-or-more relationship to LiteralOperand; inverse OperandsForPredicates, zero-or-more. Operator metadata constrains actual count. |
| Core | OperandSpecification | Ordinary descriptor-backed holon with OperandRole, DisplayName, optional Description, and OperandValueTypeRule. |
| Core | OperandRole | Required scalar MapString property, no default; durable role name. |
| Core | OperandValueTypeRule | Required enum property, no default; SameAsSubject or FixedValueType. |
| Core | OperandSpecification.OperandValueType | Zero-or-one declared relationship to ValueType.TypeDescriptor; inverse OperandValueTypeForSpecifications, zero-or-more. Exactly one is required for FixedValueType and forbidden for SameAsSubject. |
| Core | Operator descriptor.OperandSpecifications | Ordered zero-or-more relationship to OperandSpecification, declared through MetaOperatorType's InstanceRelationships; inverse OperandSpecificationsForOperators, zero-or-more. Count must be Arity minus one. |
| Core | CaseMatching | Operator metadata enum property with CaseSensitive and UnicodeDefaultCaseFold modes. Contains explicitly declares UnicodeDefaultCaseFold as its default; other operators do not inherit new equality/ordering behavior. |

The LiteralOperand.ValueType relationship names the literal's declared type; the
operator specification resolves the required type. Declared type must equal or
extend required type by descriptor identity, and the value must validate against
both. Arrays are outside this scalar envelope.

Equals/LessThan declare one SameAsSubject ComparisonValue specification. Contains
declares one FixedValueType Substring specification selecting
MapStringValueType.StringValueType. The rule concerns the operator's operand,
not a blanket requirement that every operand duplicate the subject's refinements.
Descriptions and labels remain schema metadata; execution validates structure and
type rules rather than inferring them from labels.

Query declares its own envelope and relationship descriptors and depends on Core.
Core owns operator metadata and enum descriptors and must not depend on Query.
Use existing meta-type, direct/inverse relationship, and descriptor ownership
conventions in executable TDL. Each relationship pair stays in its source package.
No generated import JSON is authored by hand.

CaseMatching is resolved from the selected operator descriptor, not from a new
Query member. Its exact Unicode 17.0.0 folding and no-normalization contract is
specified in [string matching operators](query-engine-design-spec.md#string-matching-operators).
ValueTypes used by executable predicates must not attach constraints whose
evaluators are unavailable. Such attachments cause validation failures; declaring
constraint types for later support is permitted. Shared authored-literal validation is specified in
[the value-constraints contract](../type-system/value-constraints-design-spec.md#authored-literal-validation).

Filter extends QueryExpression and declares exactly one Predicate relationship.
SeedHolons.SeedPredicate, Expand.ExpansionPredicate and
ExtendBindings.ExpansionPredicate remain optional singleton relationships to the
same QueryPredicate anchor. They are definition payloads,
not collection operands or Next links.

The HolonCollection-afforded Search Dance constructs an ordinary Filter with
AnyOf of Contains ComparisonPredicates above the query engine. There is no Search QueryExpression or
SearchText InstanceProperty. Search text becomes exactly one authored scalar string
operand per comparison leaf. Construction uses the existing collection's declared
ElementType and effective eligible properties; execution revalidates the graph.
The Dance affordance, request/response schema, and implementation are consumer
contracts outside the Query engine package; Query does not depend on them.

All three composite types extend `QueryPredicate`. Their child relationships
target `QueryPredicate`, permitting comparison leaves and nested composites:

| Source type | Child relationship | Cardinality | Ordering | Inverse relationship |
| --- | --- | --- | --- | --- |
| `Not` | `Predicate` | ExactlyOne | Single child | `PredicateForNot` |
| `AllOf` | `Predicates` | OneOrMore | Authored order | `PredicatesForAllOf` |
| `AnyOf` | `Predicates` | OneOrMore | Authored order | `PredicatesForAnyOf` |

Each inverse has ZeroOrMore cardinality. Relationship names are scoped by source
type: `Not.Predicate` and `Filter.Predicate` have distinct declarations and
inverses, as do `AllOf.Predicates` and `AnyOf.Predicates`. All three child
relationships use Block deletion semantics.

Empty groups, missing required children, non-predicate children, and cycles are
invalid. Recursive validation checks definition identity along the ancestor path;
a shared or repeated child without a cycle is valid. These graph checks belong
to predicate validation, rather than being inferred from relationship cardinality.
See [recursive logical composition](query-engine-design-spec.md#recursive-logical-composition)
for validation order and error-preserving execution semantics.

Contains is a Core-owned OperatorType descriptor afforded by the string family.
Its Matching category extends the existing category vocabulary. Its total Arity
is two: subject plus one authored string. Ordered authored-operand specifications
belong to operator metadata and must retain subject-relative ValueType semantics.
Core metadata must not introduce a dependency on the Query package. Like and
MatchesRegex remain distinct intended operators; their delivery is separate.

Every collection has exactly one ElementType relationship as declared by Core.
Filtering, searching, ordering, distinctness, and pagination preserve it; expansion
results derive it from the resolved relationship target contract. Member subtypes
do not enlarge the selectable property surface. See
[declared-type resolution](query-engine-design-spec.md#name-selection-and-execution-time-descriptor-resolution)
and [collection Search](query-engine-design-spec.md#collection-search).

---

## Execution Relationships

```tdl
def relationship ExecutesQuery {
  source ExecutionInstance
  target Query
  cardinality 1..1
}

inverse relationship ExecutedBy {
  source Query
  target ExecutionInstance
  inverse ExecutesQuery
  cardinality 0..*
}

def relationship FocalSpace {
  source ExecutionInstance
  target HolonSpace
  cardinality 1..1
}

inverse relationship FocalSpaceFor {
  source HolonSpace
  target ExecutionInstance
  inverse FocalSpace
  cardinality 0..*
}

def relationship ExpressionExecutions {
  source ExecutionInstance
  target QueryExpressionExecution
  cardinality 0..*
  ordered
}

inverse relationship ExecutionFor {
  source QueryExpressionExecution
  target ExecutionInstance
  inverse ExpressionExecutions
  cardinality 1..1
}

def relationship ExecutionResult {
  source ExecutionInstance
  target HolonCollection
  cardinality 0..1
}

inverse relationship ResultOfExecution {
  source HolonCollection
  target ExecutionInstance
  inverse ExecutionResult
  cardinality 0..*
}
```

---

## QueryExpressionExecution Relationships

```tdl
def relationship ExecutesExpression {
  source QueryExpressionExecution
  target QueryExpression
  cardinality 1..1
}

inverse relationship ExpressionExecutedBy {
  source QueryExpression
  target QueryExpressionExecution
  inverse ExecutesExpression
  cardinality 0..*
}

def relationship Input {
  source QueryExpressionExecution
  target HolonCollection
  cardinality 0..1
}

inverse relationship InputFor {
  source HolonCollection
  target QueryExpressionExecution
  inverse Input
  cardinality 0..*
}

def relationship Result {
  source QueryExpressionExecution
  target HolonCollection
  cardinality 0..1
}

inverse relationship ResultOf {
  source HolonCollection
  target QueryExpressionExecution
  inverse Result
  cardinality 0..*
}

def relationship RuntimeParameters {
  source QueryExpressionExecution
  target QueryParameterBinding
  cardinality 0..*
}

inverse relationship RuntimeParametersFor {
  source QueryParameterBinding
  target QueryExpressionExecution
  inverse RuntimeParameters
  cardinality 0..*
}
```

`Input` and `Result` are runtime relationships. They are declared on
`QueryExpressionExecution`, not on `QueryExpression`, because a saved
`QueryExpression` definition may be executed many times against different input
collections and may produce different result collections.

---

## Correlated Composition Schema

`Bind` and `ExtendBindings` are concrete `QueryExpression` types. The four binding
types are fixed, runtime-only holon types: no descriptor is generated per query or
per step, and their instances are transient, never staged or committed.

```tdl
holon Bind extends QueryExpression {
  properties {
    BindingName
  }
}

holon ExtendBindings extends QueryExpression {
  properties {
    SourceBindingName
    ExpansionRelationshipName
    TargetBindingName
  }

  relationships {
    ExpansionPredicate
  }
}

holon BindingRecord {
  relationships {
    Bindings
  }
}

holon BindingEntry {
  properties {
    VariableName
  }

  relationships {
    BoundHolon
  }
}

holon BindingSchema {
  relationships {
    BindingVariables
  }
}

holon BindingVariable {
  properties {
    VariableName
  }

  relationships {
    VariableType
  }
}
```

`BindingName`, `TargetBindingName`, and `VariableName` are required
`MapStringValueType` properties. `ExtendBindings` reuses
`ExpansionRelationshipName`, the property `Expand` declares.

`SourceBindingName` is one shared `MapStringValueType` declaration with
`IsValueRequired` false and no default. `ExtendBindings` and `PropertySelector`
attach it. On a [PropertySelector](#property-selector-schema) it qualifies
`PropertyName`, making the selector variable-qualified. `ComparisonPredicate`,
`OrderBySpec`, and `ProjectionField` reach it only through their `Selector`.
Only `Filter`, `OrderBy`, and binding-source `Project` receive the predecessor
binding schema that makes a qualified selector valid; every other context
refuses one. `ExtendBindings` still requires its source argument: that is an
expression-specific requirement enforced when the expression is validated, for
transient and saved definitions alike, not a per-owner override of the
declaration's requiredness. The declaration is optional so that unqualified
selectors remain valid.

```tdl
def relationship Bindings {
  source BindingRecord
  target BindingEntry
  cardinality 1..*
  ordered
}

inverse relationship BindingEntryOf {
  source BindingEntry
  target BindingRecord
  inverse Bindings
  cardinality 1..1
}

def relationship BoundHolon {
  source BindingEntry
  target HolonType
  cardinality 1..1
}

inverse relationship BoundInEntry {
  source HolonType
  target BindingEntry
  inverse BoundHolon
  cardinality 0..*
}

def relationship BindingVariables {
  source BindingSchema
  target BindingVariable
  cardinality 1..*
  ordered
}

inverse relationship BindingVariableOf {
  source BindingVariable
  target BindingSchema
  inverse BindingVariables
  cardinality 1..1
}

def relationship VariableType {
  source BindingVariable
  target HolonType
  cardinality 1..1
}

inverse relationship VariableTypeFor {
  source HolonType
  target BindingVariable
  inverse VariableType
  cardinality 0..*
}

def relationship ResultBindingSchema {
  source QueryExpressionExecution
  target BindingSchema
  cardinality 0..1
}

inverse relationship ResultBindingSchemaOf {
  source BindingSchema
  target QueryExpressionExecution
  inverse ResultBindingSchema
  cardinality 0..*
}

def relationship ExpansionPredicate {
  source ExtendBindings
  target QueryPredicate
  cardinality 0..1
}

inverse relationship ExpansionPredicateForExtendBindings {
  source QueryPredicate
  target ExtendBindings
  inverse ExpansionPredicate
  cardinality 0..*
}
```

`BoundHolon` follows Core's `CollectionMembers`: its `HolonType` target admits a
holon of any type and phase. Both `BoundHolon` and `BoundInEntry` use `Allow`
deletion semantics. All other relationships introduced in this section use `Block`.
`BoundInEntry` and `VariableTypeFor` are Query-owned inverses on the general holon
surface. Because binding entries and variables are never committed, their
occurrences are never materialized on bound holons or on type descriptors.

`ExtendBindings.ExpansionPredicate` is a separate declaration from
`Expand.ExpansionPredicate`, with its own inverse. This follows the precedent of
`Filter.Predicate` and `Not.Predicate`. Expand's lineage is unchanged, and the name
on each source resolves through that source's own declaration. Both attachments have
the same target-local contract.

`ResultBindingSchema` is runtime state, like `Input` and `Result`. Bind and
ExtendBindings record a new schema. Filter, OrderBy, Skip, Limit, and Distinct
record their input schema by identity. Every other expression records none.

---

## Projection Field Specification

Project, ProjectionSpecification, and ProjectionField are Query-owned holon
types. Project extends QueryExpression. ProjectionSpecification and ProjectionField
extend the ordinary HolonType base; these definition types do not require Dance's
Projection base. Their describing types are the ordinary holon-type meta-descriptors.

| Source | Declared member | Target | Cardinality | Inverse | Cardinality |
| --- | --- | --- | --- | --- | --- |
| Project | ProjectionSpecification | ProjectionSpecification | 1..1 | ProjectionSpecificationFor | 0..* |
| ProjectionSpecification | ProjectionFields | ProjectionField | ordered 1..* | ProjectionFieldOf | 1..1 |
| ProjectionField | Selector | PropertySelector | 1..1 | SelectorForProjectionFields | 0..* |

Each declared/inverse descriptor pair belongs to Query. A specification can be
referenced by multiple Projects. Each field belongs to one specification, and
the ordered membership determines field order. A field's source property is
its exactly-one [Selector](#property-selector-schema).

ProjectionField declares these instance properties:

| Property | ValueType | IsValueRequired | Descriptor default |
| --- | --- | --- | --- |
| OutputName | MapStringValueType | false | none |
| OutputIsRequired | MapBooleanValueType | false | none |

An absent OutputName resolves to the selected source property's member name.
An absent OutputIsRequired resolves to source-property requiredness; explicit
false overrides it. These are execution-derived fallbacks, not DefaultValue
declarations. Single-source projection uses unqualified selectors, resolved on
the input's declared ElementType. Qualified selectors follow the
context-specific rules of the correlated binding-source form.

Resolved output names must be valid property member names and unique, including
compatibility with inherited output declarations. Repeated source selections may
use distinct output names. The specification contains at least one explicit
property field. It does not define wildcard/computed or relationship-valued fields.

The [engine field contract](query-engine-design-spec.md#holonic-projection-specification)
owns resolution and error behavior. ProjectionSpecification and its fields are
definition state. Output HolonTypes, independently generated PropertyTypes and
their owning transient Schema are runtime artifacts, recorded on the generating
QueryExpressionExecution under the
[generated-schema ownership contract](query-engine-design-spec.md#result-descriptions-and-generated-schemas).
The runtime recording relationship is separate from these definition relationships:

| Source | Declared member | Target | Cardinality | Inverse | Cardinality |
| --- | --- | --- | --- | --- | --- |
| QueryExpressionExecution | GeneratedSchema | Schema | 0..1 | GeneratedSchemaOf | 0..1 |

Both descriptors belong to Query; Schema remains a Core type and does not acquire
a dependency on Query. A generating execution uses at most one Schema, which holds
all its generated components. Ordinary Schemas need no generator, and steps that
reuse an existing contract do not record generation.

Populate GeneratedSchema after construction and necessary preparation complete.
Retain it on a subsequent member-read/materialization failure, without publishing
Result. A failure before completion of schema construction/preparation leaves the
recording relationship absent. Empty successful results record a generated Schema
normally. The inverse declaration does not imply automatic transient inverse
population. Transaction ownership, ElementType and DescribedBy remain unchanged.

---

### Generated projection descriptors

The generated Schema is described by existing Schema.HolonType. A new output
HolonType is described by MetaHolonType.MetaTypeDescriptor and extends
HolonType.TypeDescriptor. A new output PropertyType is described by
MetaPropertyType.MetaTypeDescriptor and extends abstract PropertyType.TypeDescriptor.
These are ordinary transient components, not new meta-types. No source domain-type
inheritance or dependency on Dance's Projection base is required.

Output property TypeName is the resolved output name; the generated HolonType
uses a descriptive local name and the SchemaName identifies its generating
execution. Semantic keys follow existing key rules; temporary references supply
runtime identity. Generated output instances inherit the ordinary keyless policy.
Known compatible descriptors retain their identities and ownership when reused.

The [construction recipe](query-engine-design-spec.md#descriptor-construction-recipe)
defines assembly and reuse. It requires no global discovery/interning service or
new descriptor registry. Constructor tests establish correctness.

### Projection construction and defaults

OutputName and OutputIsRequired have execution-derived fallbacks, not descriptor
DefaultValue declarations. Projection introduces no fallback-value or output-default
field. Source property reads do not substitute descriptor defaults; absent optional
values are omitted only when the output permits absence. A missing required source
or output value fails, regardless of retained descriptor-default metadata.

The [engine construction contract](query-engine-design-spec.md#construction-validation)
validates caller-authored projection definitions before member reads. Generated
descriptor graphs and output shapes are correct by construction, with ordinary
schema/structural conformance established by constructor tests rather than a
validation pass on each query. Production execution propagates ordinary read
errors and checks source/output presence; unchanged copies under the same
ValueType do not receive another value-conformance or configured-constraint pass.
Ordinary descriptor preparation/resolution still applies. Type overrides,
conversions, computed values and additional projection constraints are deferred.
Construction does not stage/commit artifacts or publish a successful partial result.

---

### Project execution boundary

Single-source Project is an operand-consuming transform: a root requires an
explicit HolonCollectionReference, while a successor consumes its predecessor's
Result collection by identity. Empty input still resolves its definition and
output ElementType. Qualified field selectors belong to the binding-source
extension, which requires a predecessor schema and does not admit root-imported
scope.

Project is not terminal-only. Ordinary successor expressions resolve against the
output ElementType under existing reference-phase rules. Project clears binding
scope and records no ResultBindingSchema; a later Bind may start a new scope.
The output has fresh identity and no automatic source-reference relationship.
Explicitly projecting a source identifier is an ordinary property selection.

The [engine execution contract](query-engine-design-spec.md#input-continuation-and-source-identity)
defines these rules; no new input union or result envelope is introduced.

---

## Package Boundary

The Query Schema has no dependency on Dance descriptors and defines no Dance
entry point. A peer Rust caller may invoke a `Query` directly with its runtime
input and bindings. The Query–Dance adapter maps a `QueryDanceRequest` onto the
same direct query-execution contract.

`HasImplementation` is owned by Dance infrastructure as the inverse of
`DanceImplementation.ForDance`; it is not a Query-to-Core or Query-to-Dance
binding.

