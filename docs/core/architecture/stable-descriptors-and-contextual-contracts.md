# Stable Descriptors and Contextual Contracts

Status: architectural pattern and modeling guidance. Component specifications
own their concrete contracts. This document introduces no Core types and does
not define component implementation status.

## Intent

When a family of structures shares a stable contract but varies by context,
represent the variation as governed holonic data rather than generating a new
descriptor for every contextual shape.

This moves the variable part up one meta-level: descriptors define how a
configuration or contextual schema is represented, and instances of those types
describe the particular configuration. Ordinary instances then refer to, or are
interpreted within, that context. The type system remains responsible for the
stable structural contracts.

The distinction is between changing a contract and supplying parameters to an
existing contract. It is not a rule against specialized domain types.

## Structure and responsibilities

| Layer | Responsibility | Correlated-binding illustration |
| --- | --- | --- |
| Stable descriptors | Define the available properties, relationships and structural constraints. | BindingRecord, BindingEntry, BindingSchema and BindingVariable. |
| Contextual contract data | Identify the contextual names, declared types and applicable configuration. | A schema describing `book: Book`, `author: Person` and `city: City`. |
| Instances | Supply values or references governed by that context. | One record assigning particular book, author and city references. |
| Context-aware operations | Interpret and validate the instances using both their descriptors and the governing context. | Validate record shape and resolve a variable-qualified selector. |

Contextual contract data remains ordinary holonic data with its own descriptors,
references, ownership and lifecycle. This pattern does not introduce another
descriptor system or permit arbitrary data to act as a type definition.

The owning component specifies how an instance obtains its context, when that
context is valid, and which operations enforce it. Missing, incompatible or
unavailable required context must have an explicit outcome; it cannot silently
weaken validation. A schema or configuration reference does not grant access to
the holons it describes.

## Example: correlated query bindings

The accepted [correlated query composition design](../map-queries/correlated-query-composition-design-spec.md)
uses a fixed family of binding types. A BindingRecord contains ordered
BindingEntry instances, each carrying a variable name and an original holon
reference. An execution-local BindingSchema describes the variables and their
declared types.

The alternative is a generated descriptor for each distinct binding shape,
such as a BookAuthorCityBinding type declaring three named relationships. Many
records could share such a descriptor; descriptor proliferation is per shape,
not inherently per record. The fixed model instead represents each shape as
schema data governed by the same descriptors.

Descriptors establish the structural surface of an entry. The execution context
establishes which variables exist, their declared types, and their order.
Context-aware validation checks the record against that schema. This does not
require rescanning each bound domain holon's conformance: the query design
defines which existing collection and traversal guarantees may be relied upon.
The schema is available even for an empty result.

This example illustrates the architectural choice; exact query semantics remain with the owning query specification.

## Boundary: generated projection contracts

Fixed binding descriptors represent contextual assignments without giving every binding shape
its own descriptor. This does not prohibit descriptor generation when an operation creates a
new output contract. The accepted [Project contract](../map-queries/query-engine-design-spec.md#project)
may reuse suitable descriptors or construct descriptors for a newly materialized output shape.
Generated descriptors are ordinary transient Schema components governed by the query and schema
contracts; they do not change the fixed representation of intermediate bindings. Contextual
parameters and a new output contract are different kinds of variation, and their owning
specifications determine which representation applies.

## Relationship to the Participation Pattern

The [Participation Pattern concept](https://github.com/memetic-activation-platform/map-dev-docs/blob/c37e43ceac0b0ae05406314bf00955a29e98a0da/docs/core/type-system/participation-pattern-concept.md)
separates a shared context, a participant's contextual involvement, and the
participant itself. Facts about involvement belong to a role holon rather than
being confused with intrinsic properties of the participant.

The linked document is an exploratory concept, not an active schema specification
or a prerequisite for this pattern. Its template proposal and the fixed binding
model are not identical. The Participation template produces
concrete domain-owned descriptors with explicit endpoint contracts; it does not
require generic Core Participation or ParticipantRole types. Reusing a template
reuses a schema-authoring structure. Parameterizing fixed descriptors reuses a
runtime representation through contextual data.

Both distinguish reusable structure from a particular application. Choosing
between them depends on whether variation needs a distinct descriptor contract
or can be expressed and validated within an existing one. This architectural
pattern does not convert Participation into a generic runtime schema, introduce
inherited endpoint narrowing, or change the chosen SmartLink representation of
core ordered collections.

## Benefits and costs

Fixed descriptors avoid making every contextual shape a new type-system
definition with separate schema ownership, dependencies, inverse declarations
and admission obligations. Contextual schemas can describe empty populations
and remain inspectable through ordinary holonic operations.

The cost moves into representation and interpretation: additional context or
entry holons, reference traversal, context-aware selector resolution, and
validation that descriptors alone cannot provide. Fewer descriptors do not
necessarily mean fewer holons or lower runtime cost.

Use this pattern when the structural contract is stable, variation is naturally
data, and a clear owner can enforce the contextual contract. Prefer specialized
descriptors when a domain concept needs an independently discoverable type,
specific endpoint restrictions, affordances, inheritance or governance that the
contextual model would obscure.

The [schema specification](../type-system/schema-design-spec.md),
[descriptor semantic rules](../type-system/descriptor-semantics-rules.md), and
[runtime shared types](../core-runtime/runtime-shared-types.md) retain authority
over schema ownership, descriptor meaning and runtime representation. This
pattern provides no automatic facility for generating, admitting, caching or
persisting descriptors or contextual schemas.
