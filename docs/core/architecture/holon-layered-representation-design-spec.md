# Holon Layered Representation Design Spec (v0.1)

## Purpose

This spec defines a cross-cutting MAP architectural pattern:

> Everything in MAP is represented as a self-describing, active holon or holon relationship.

From an implementation perspective, this means MAP should be understood as a
layered holon representation architecture rather than as a single storage model,
single runtime struct family, or single API surface.

This document is the canonical home for the layered representation pattern that
connects:

- integrity-layer persistence representations
- in-memory shared runtime objects
- reference-layer access contracts
- typed Rust wrapper structs for MAP Core holon kinds

It is intentionally cross-cutting. It does not replace the more detailed specs
that govern each layer.

## Architectural Posture

MAP does not treat holons as passive records.

A holon in MAP is:

- self-describing through descriptor relationships and schema meaning
- active in the sense that it participates in commands, dances, queries,
  transactions, validation, and runtime affordances
- representable through multiple coordinated layers without losing identity or
  semantic continuity

The same underlying holonic entity may therefore appear through different
implementation shapes depending on whether the concern is:

- persistence and integrity
- runtime mutation and staging
- read/write access and resolution
- strongly typed ergonomic APIs for core holon kinds

## Layer Model

### 1. Integrity Layer

The Integrity Layer is the persistence-oriented representation of holons and
their relationships.

Canonical examples:

- `HolonNode`
- `SmartLink`

This layer owns:

- persisted node and link representation
- integrity-facing storage identity
- durable graph persistence shape
- the storage-facing substrate consumed by higher layers

This layer does not own:

- transaction-scoped in-memory mutation posture
- uniform reference ergonomics
- type-specific developer wrapper APIs

### 2. Shared Objects Layer

The Shared Objects Layer is the in-memory, shared-state representation reused
across MAP runtime surfaces.

Canonical examples:

- `Holon` enum with `Saved`, `Staged`, and `Transient` variants
- `HolonRelationship`
- `RelationshipMap`
- `HolonCollection` with inherent collection methods
- scoped `OrderedCollection` adapter for controlled ordered operations
- source-owned canonical relationship mutation intent

This layer owns:

- in-memory holon lifecycle posture
- staged vs saved vs transient runtime distinctions
- relationship mutation intent
- shared object contracts used across command, dance, query, loader, and host
  pathways

This layer does not own:

- persistence storage encoding
- reference-layer traits as the primary developer-facing access contract
- type-specific wrapper ergonomics for core holon kinds

### 3. Reference Layer

The Reference Layer provides the uniform access contract for holon-bound reads
and writes.

Canonical examples:

- `HolonReference` enum
- `SmartReference`
- `StagedReference`
- `TransientReference`
- `ReadableHolon`
- `WritableHolon`
- `HolonCollectionHandle` and its restricted collection read guard

This layer owns:

- singular holon access handles
- phase-aware read/write behavior
- the abstraction that hides backing representation differences from callers
- the narrow contract consumed by APIs, commands, dances, queries, and SDKs

This layer does not own:

- persistence encoding details
- the full in-memory object model
- type-specific core wrapper semantics beyond their reference dependency

#### Ordered relationship mutation on WritableHolon

Named relationship reads and public `RelationshipMap` lookup/iteration expose
the [restricted collection read contract](holons-shared-objects-layer-design-spec.md#restricted-reference-layer-collection-reads).
They do not grant write-lock access to shared collection storage. Accepted
source changes use the [canonical mutation-intent contract](holons-shared-objects-layer-design-spec.md#canonical-relationship-mutation-intent),
with touched names and net deltas derived from that single source of intent.

The
[concrete collection and scoped adapter contract](holons-shared-objects-layer-design-spec.md#concrete-collection-api)
keeps the common runtime representation as `HolonCollection`. `WritableHolon`
delegates sequence mechanics to a borrowed `OrderedCollection` after source
access and descriptor checks. Neither the removed `HolonCollectionApi` trait
nor the removed standalone `TransientCollection` struct is a mutation surface.

`WritableHolon` provides two single-occurrence positional operations. Their
semantic signatures are shown below; concrete Rust signatures retain the
Reference Layer's established relationship-name conversion and error conventions.

```text
insert_related_holon(relationship, target, placement) -> opaque occurrence handle
move_related_occurrence(relationship, occurrence, placement) -> success
```

Both use the same placement alternatives:

```text
First
Last
Before(occurrence handle)
After(occurrence handle)
```

These operations require a writable source and an effective ordered declared
relationship descriptor. They follow the source's normal transient/staged
lifecycle and access rules; they do not provide direct writes through saved
references or independently authored inverse relationships. Callers express
relative placement, not numeric `SequencePosition` values.

Stored and ordinary navigation preserve their separate contracts: staged ordinary reads resolve
saved Lineage-bound targets without replacing authored anchors, while stored reads and unsaved
targets retain authored references. Target equality in insertion, duplicate checks and bulk add is
Space-qualified lineage identity for Lineage binding and exact identity for Version binding.
It does not require selected-version resolution or infer equality from keys. A selected reference
can identify a stored Lineage membership for removal; duplicate-enabled occurrence-specific edits
still require the scoped occurrence discriminator. This does not weaken strict insertion's
already-present-target rejection or change idempotent bulk-add semantics.

Insertion accepts one target reference and, on successful addition, creates one
new occurrence with a fresh `OccurrenceId`. It inserts the target and ID at the
same index in the collection's parallel vectors and returns an opaque handle
bound to that occurrence. A target reference does not carry or supply the
occurrence identity. Duplicate-free collections continue to enforce target
uniqueness independently of IDs.

When `AllowsDuplicates = false`, insertion rejects a target already present
in the source relationship collection, using descriptor-governed target
equality and binding semantics. This includes a target already at the requested
placement. Rejection leaves membership, order, occurrence IDs, key indices,
and staged mutation intent unchanged; it neither returns the existing
occurrence as a successful insertion nor moves it. Callers reposition an
existing occurrence through `move_related_occurrence`.

When `AllowsDuplicates = true`, insertion creates a new occurrence with a
fresh ID even if an occurrence with the same target is already present.
Explicit insertion creates membership; unlike bulk membership addition, it
does not have idempotent ensure-membership semantics.

Movement accepts an existing occurrence handle and relocates its target/ID pair
together. It preserves occurrence identity and does not create a replacement
membership. Destination neighbors are determined with the moving occurrence
excluded. An occurrence's current vector index is not its handle identity.

`Before` and `After` anchors, and a move's subject, must resolve within the
specified source relationship collection. Invalid, missing, ambiguous, or
foreign handles fail explicitly; they must not silently select a matching
target or fall back to appending. Detailed self-anchor and no-op movement
behavior follows the no-op rule below.

After validating the source's writability, ordered declared relationship,
subject handle, and any anchor handle, movement succeeds without mutation
when the requested placement is already satisfied. This includes moving the
first member to `First`, the last member to `Last`, a member immediately before
or after its existing neighbor, and placement `Before` or `After` itself.
Self-anchor detection occurs before excluding the subject from destination
neighbor calculation. A no-op changes neither vector, occurrence IDs,
`SequencePosition` labels, nor key indices; it requests no renormalization,
introduces no staged mutation intent, and requires no SmartLink writes or new
source version of its own. It does not undo mutation intent already established
by other operations. Invalid or stale handles still fail, even when the
requested placement might otherwise appear to be a no-op.

The Reference Layer updates runtime semantic order and associated key indices;
persistence translates that sequence into positions under the
[relationship ordering contract](../type-system/relationship-constraints-design-spec.md#sequenceposition-values-and-assignment).
Any required renormalization is a runtime/persistence responsibility rather
than a caller-provided numeric edit. Relationship mutation classification uses
descriptor-backed `IsDefinitional`, as defined by the
[shared objects lifecycle](holons-shared-objects-layer-design-spec.md#relationship-mutation).

#### Ordered bulk membership addition on WritableHolon

For an ordered declared relationship, `add_related_holons(relationship, targets)`
appends new occurrences in input order and retains its existing fluent return
type. Callers needing the handle returned by one positional insertion use
`insert_related_holon`.

When `AllowsDuplicates = false`, this operation is an idempotent membership
addition. Targets already present retain their positions and occurrence IDs.
Repeated targets within the input contribute only their first occurrence;
previously absent targets append in that first-occurrence input order. Target
comparison uses the relationship's descriptor-governed equality and binding
semantics, not display names, mutable keys, or occurrence IDs.

For example, adding `[B, D, C, D]` to `[A, B]` produces `[A, B, D, C]`.
Adding the same input again changes nothing. This operation does not move
existing members to match their position in the input.

When `AllowsDuplicates = true`, each input entry creates a distinct new
occurrence, including repeated references to the same target. Repeating the
explicit API call adds another batch. Commit resubmission instead preserves
the IDs assigned to the existing pending occurrences under the persistence
retry contract.

Every genuinely new ordered occurrence receives a fresh `OccurrenceId`; the
target and ID append together in the parallel vectors. Existing members retain
their relative order and identity. An empty input, or a duplicate-free input
containing no absent targets, is a no-op: it creates no occurrences, changes no
positions, and introduces no lifecycle or persistence mutation intent.

Actual additions follow normal descriptor-aware mutation classification and
the existing lifecycle rules. The
[shared objects contract](holons-shared-objects-layer-design-spec.md#relationship-mutation)
retains the separate rules for ungoverned graph assembly.

### 4. Core Struct Layer

The Core Struct Layer provides strongly typed Rust wrappers for MAP Core holon
types.

Canonical shape:

- type-specific Rust structs that wrap `HolonReference` values for core MAP
  holon kinds

This layer owns:

- ergonomic typed APIs for core holon kinds
- core-type-specific helper methods and affordances
- stronger semantic legibility than raw generic reference access alone

This layer does not own:

- the canonical reference contract
- lifecycle-state machinery
- persistence representation

### HolonSpace domain wrapper

**Design discussion; not a settled wrapper contract.** The legacy discovery DTO
has been renamed `DeprecatedHolonSpace` to distinguish it from possible
reference-backed domain wrappers. No HolonSpace, I-Space or We-Space wrapper is
implemented by that rename.

The schema models AgentSpace, I-Space and We-Space as relational roles or aspects
of a HolonSpace, not adopted HolonSpace subtypes. Rust wrapper boundaries need
not mirror schema inheritance. Separate I-Space and We-Space wrappers may expose
substantially different behavior over the same underlying Space holon without
introducing new HolonTypes, identities or persisted copies of its state.

The wrapper design remains open, including whether a common HolonSpace wrapper
is accompanied by aspect-specific views, how callers obtain those views, which
relationship evidence establishes each view, and which behavior belongs on each.
An `i_space_agent()` accessor is a candidate API, not an approved signature or
allocation of responsibilities. I-Space and We-Space must not be presumed to be
mutually exclusive aspects.

Any eventual wrappers follow the Core Struct Layer invariants: private bound
references, descriptor-backed semantic state, ordinary Reference Layer access,
and no duplicate persistent state or implicit execution authority. Runtime
services and caches remain distinct from domain views. Wrapper design must
preserve lineage-aware sovereign association semantics, required read freshness,
and existing Commit remediation/resubmission behavior.

`DeprecatedHolonSpace` remains a host discovery/routing DTO with unchanged wire
fields and behavior. Its cell/DNA metadata is not authoritative Space holon
identity or sovereign state. Retiring that legacy API is separate work.

## Dependency Direction

The intended dependency direction is:

```text
Core Struct Layer
    depends on Reference Layer
Reference Layer
    depends on Shared Objects Layer and/or integrity-backed resolution services
Shared Objects Layer
    depends on integrity-backed persistence and descriptor semantics where needed
Integrity Layer
    persists the durable representation
```

Higher layers may expose narrower, more ergonomic views, but they should not
erase the core holonic invariants established below them.

## Cross-Layer Invariants

The following invariants should hold across all four layers:

1. The represented thing is still a holon.
2. Holon identity must remain semantically continuous across layers.
3. Descriptor-backed self-description remains authoritative even when hidden
   behind typed wrappers.
4. Runtime activity is expressed through holon-bound commands, dances, queries,
   validation, and transaction semantics rather than by treating holons as
   passive DTOs.
5. Layer transitions may change representation shape, but they must not invent a
   second conceptual object that competes with the holon as the primary runtime
   subject.

## Why This Layering Matters

This layering keeps several MAP goals aligned at once:

- persistence can remain durable and integrity-oriented
- runtime objects can remain mutation-aware and transaction-aware
- public APIs can stay uniform across transient, staged, and saved phases
- core MAP types can still feel strongly typed and semantically explicit to
  developers

Without this pattern, MAP documentation tends to collapse into one of two
mistakes:

- treating storage representations as if they were the whole runtime model
- treating typed wrapper structs or API handles as if they were the underlying
  semantic object

The layered representation architecture avoids both mistakes.

## Relationship To Other Specs

This spec is the architectural parent for several narrower documents:

- [MAP Type System](../type-system/map-type-system.md) defines how holons are
  self-describing in the descriptor/type-system sense.
- [MAP Runtime Shared Types](../core-runtime/runtime-shared-types.md) defines
  cross-surface runtime-carried shared types such as `HolonReference` and
  `HolonCollection`.
- [Holons Shared Objects Layer](holons-shared-objects-layer-design-spec.md)
  defines the in-memory shared object model and lifecycle semantics.
- [Rust API](../rust-api.md) explains the developer-facing reference-layer and
  typed API experience.

This spec does not supersede those documents. It provides the cross-cutting
frame that tells readers how they fit together.
