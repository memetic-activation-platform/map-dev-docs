# Appendix: Declarative Planner Compatibility for OpenCypher and GQL (v1.3)

## Purpose

This document is future-facing appendix material for declarative query compatibility.

It explains how OpenCypher, and later GQL, can be planned and compiled into MAP
`Query` definitions and `QueryExpression` trees without making Cypher's
row-stream execution model the foundational MAP runtime substrate.

The normative MAP runtime model lives in:

- `../storage-grounded-query-architecture.md`
- `../query-engine-design-spec.md`
- `../command-dance-query-schema-tdl.md`

The current MAP implementation target is the interactive route:

    HumanAgent gestures
      -> Query definition and QueryExpression tree
      -> HolonCollection-centered execution

The future declarative route is:

    OpenCypher/GQL
      -> logical declarative plan
      -> descriptor-aware MAP planning
      -> Query definition and QueryExpression tree
      -> HolonCollection-centered execution plus derived views where required

---

## 1. Compatibility Principle

Declarative compatibility means MAP can produce the correct observable semantics for supported OpenCypher/GQL queries.
It does not mean MAP must adopt Cypher's internal row-stream model as its core runtime carrier.

MAP's core execution model remains:

    HolonCollection -> Operation -> HolonCollection

where possible.

Multi-variable correlation does not need a derived view.
The [correlated query composition specification](../correlated-query-composition-design-spec.md) realizes it inside the core model: `Bind` and `ExtendBindings` produce ordinary collections of transient `BindingRecord` holons, one per match, with each variable bound to the original holon.
A planner compiles pattern variables to those expressions, not to a binding overlay beside the result.

When declarative query semantics require null extension, grouping, path values, or other structures beyond reference-valued correlation, the planner may require derived views such as:

- pair projections
- partitioned collections
- traversal traces
- path collections
- row-oriented projections
- aggregation views

These derived views are compatibility and output structures.
They are not the default MAP runtime substrate.

---

## 2. Descriptor-Aware Planning Rule

The planner is not the semantic owner of property, relationship, or value/operator meaning.

Declarative planning must consume descriptor-backed semantics:

- structural lookup through the applicable `HolonDescriptor` helpers
- relationship-channel legality from relationship descriptors
- property-to-value semantics from property descriptors
- operator compatibility from value descriptors

This prevents a separate query-only semantic system from forming.

For example:

- `MATCH (b:Book)-[:AUTHORED_BY]->(a:Author)` resolves `Book`, `AUTHORED_BY`, and `Author` through descriptor-backed structure.
- `WHERE b.published_year > 2000` validates the property and comparison operator through descriptor-backed value semantics.
- an inverse traversal must preserve declared and inverse relationship meaning.

---

## 3. Declarative Logical Vocabulary

OpenCypher engines commonly reason with a row-stream logical vocabulary.
MAP may use that vocabulary as a planner analysis layer without adopting it as the physical runtime substrate.

Reference logical concepts include:

- record stream
- record or binding row
- scan / seek
- expand
- filter
- project
- aggregate
- distinct
- sort
- skip / limit
- join
- apply
- optional
- semi-apply / anti-semi-apply
- union
- path construction
- eager barrier
- produce results

These concepts help describe declarative semantics and optimization opportunities.
They should compile into MAP `QueryExpression` trees and derived views.

---

## 4. Mapping To MAP QueryExpression Trees

The planner should translate declarative logical operators into MAP-native execution where possible.

| Declarative concept | MAP target |
| --- | --- |
| label/type scan | `SeedHolons` with descriptor-backed type filtering |
| node seek | `SeedHolons` or specialized seed scope |
| fixed relationship expand | `Expand` over a named relationship channel |
| pattern with several returned or filtered variables | `Bind` then `ExtendBindings` over binding-record collections |
| property filter | `Filter` with descriptor-backed predicate semantics; variable-qualified leaves on binding collections |
| projection | `Project` into a derived view; binding-source `Project` for several variables |
| sort | `OrderBy` over `HolonCollection` or derived view |
| skip / limit | `Skip` / `Limit` over the current ordered value |
| distinct | `Distinct` over identity, `DistinctBindings` over assignments, or derived distinctness where needed |
| path variable | derived traversal trace or path collection |
| `RETURN` | derived output view |

When a declarative operator cannot be represented by the initial interactive algebra, it belongs to future planner work rather than the initial navigation algebra.

Examples:

- `Apply` may require a correlated execution branch.
- `Optional` may require null-extension semantics.
- `Aggregate` may require grouping views.
- `Union` may require compatibility checks between result shapes.
- `Join` of independently produced bindings is deferred by the correlated composition specification and may require a planner-specific derived view.

---

## 5. Where Richer Correlation Becomes Necessary

The initial `Expand` operation can produce a flat target `HolonCollection`.
That is sufficient for many interactive gestures.

Declarative queries often require observable correlation.

Example:

    MATCH (b:Book)-[:AUTHORED_BY]->(a:Author)
    RETURN b, a

The result must preserve each `(Book, Author)` association.
MAP represents that association with binding records, as the
[correlated query composition specification](../correlated-query-composition-design-spec.md)
defines:

    Bind(b) -> ExtendBindings(b, AuthoredBy, a) -> Project(binding-source form)

Each match is one `BindingRecord` in an ordinary collection of holon references;
duplicate matches remain separate occurrences.

The planner should introduce binding records only when semantics require correlation.
A flat `Expand` remains the default.

Triggers that binding records cover:

- returning multiple variables from the same pattern
- filtering on properties of different variables, each against literals
- preserving duplicate match occurrences

Triggers that need capabilities the correlated composition specification defers:

- comparing one variable's values with another's
- grouping targets by source
- optional matches with missing targets
- variable-length paths
- joins between separately produced bindings
- aggregations over correlated variables

---

## 6. Apply And Optional

OpenCypher relies heavily on correlated execution.

Reference concepts:

- `Apply`: for each left binding, run a right plan with left variables available
- `Optional`: left outer apply with null extension when the right side has no match
- `SemiApply`: keep left binding when the right side exists
- `AntiSemiApply`: keep left binding when the right side does not exist

MAP should not introduce these into the initial navigation algebra.

`ExtendBindings` is the one restricted correlated apply that MAP defines: for each left binding record, it expands one named relationship and keeps only bindings with a match.

Future planner support may compile the general forms into:

- `QuerySubTree` implementation branches
- binding-record collections, extended with optional bindings or existence tests
- partitioned collection views
- optional/null result projections

The important rule is that the resulting observable semantics match the declarative query while preserving MAP's holon-centered execution model where possible.

---

## 7. Aggregation And Distinct

Aggregation is a derived-view concern in MAP.

Simple interactive navigation may use `Distinct` over holon identity.
Declarative aggregation needs richer grouping semantics.

Examples:

    MATCH (b:Book)-[:AUTHORED_BY]->(a:Author)
    RETURN b, count(a)

This requires grouping authors by book.
MAP can derive that view from correlation structures rather than making grouped row streams foundational.

Future planner work should define:

- grouping-key semantics
- aggregate function semantics
- null handling
- ordering of aggregate output
- descriptor-backed value/operator compatibility

---

## 8. Path Semantics

Path values are derived traversal traces.
They are not primitive runtime carriers in the initial MAP algebra.

Declarative path queries may require materialized path-observable results.

Examples:

- returning a path variable
- filtering by path length
- evaluating path predicates
- explaining traversal provenance

Future planner work may introduce derived path views using:

- `QueryExpressionExecution` traversal records
- relationship-channel names
- operation identities
- source and target variables
- transaction or snapshot state

---

## 9. Barriers, Updates, And Mutation

OpenCypher engines include barriers and update operators such as:

- eager materialization barriers
- create
- merge
- set / remove
- delete
- foreach

These are out of scope for the initial MAP navigation algebra.

If MAP later supports declarative mutations, they must be reconciled with MAP command, transaction, validation, and undo/redo semantics.
They should not be imported directly from Cypher execution catalogs as host behavior.

---

## 10. Optimization Surface

Future declarative optimization may include:

- predicate pushdown
- operation reordering
- expand/filter fusion
- branch sharing
- common subplan reuse
- derived-view elimination
- cost-based planning
- distributed planning

Optimization must preserve descriptor semantics and relationship-channel meaning.

An optimized plan is a derived equivalent artifact.
The original interactive or declarative source should remain distinguishable for provenance and explanation.

---

## 11. Non-Normative Operator Inventory

The following OpenCypher-style operator families remain useful as reference vocabulary:

- scans and seeks
- expand
- filter
- projection
- unwind
- aggregate
- distinct
- sort
- top-N
- skip / limit
- hash join
- node hash join
- cartesian product
- apply
- optional
- semi-apply
- anti-semi-apply
- union
- path construction
- procedure calls
- eager barriers
- produce results

This list is an implementation-analysis aid.
It is not the normative MAP operation set.

---

## Summary

OpenCypher and GQL compatibility should compile declarative semantics into MAP
`Query` definitions and `QueryExpression` trees.

MAP should preserve its simple runtime center:

    HolonCollection -> Operation -> HolonCollection

and introduce richer correlation, binding, path, aggregate, or row-oriented views only when the declarative semantics or output contract requires them.
