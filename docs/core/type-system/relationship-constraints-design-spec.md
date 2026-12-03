# Relationship Constraints Design Spec

## Purpose and authority

This specification defines the Schema 2.0 constraint surface and
representation-neutral conformance rules for relationship descriptors. Exact
descriptor declarations remain authoritative in the Core Schema TDL corpus
under `map-holons/schema-src`.

The [schema design specification](schema-design-spec.md) owns relationship
descriptor structure. The
[descriptor semantic rules](descriptor-semantics-rules.md) own effective
contracts and conformance orchestration. This document names the specialized
relationship rules and their ownership boundaries.

## Schema 2.0 posture

Schema 2.0 represents directional cardinality as a configured first-class
`CardinalityConstraint` holon attached to the relationship descriptor through
the generic additive `Constraints` relationship. It does not model every
relationship semantic as a constraint holon. A concrete relationship descriptor
carries its remaining structural and policy semantics through declared
properties and structural relationships. Consumers use the descriptor kernel's
effective products for that relationship, so inherited semantic fields and
constraints are resolved before policy is applied.

Each direction defines:

- one source-type declaration;
- one target-type declaration;
- `target_binding`;
- `AllowsDuplicates`;
- `IsOrdered`;
- `IsDefinitional`;
- directional `DeletionSemantic`.

These concepts do not all have the same ontological character. Cardinality is a
configured invariant over an occurrence collection; endpoint declarations are
structural typing requirements; orderedness and duplicate policy govern
occurrence shape; definitional and deletion semantics govern relationship
behavior. Their common definition site does not turn them into interchangeable
constraint objects.

## Target binding

`target_binding` is a required enum-valued property of every effective or
materialized relationship descriptor. Its values are `Version` and `Lineage`.
The Core schema TDL declaration supplies `Version` when an author omits the
property value; consumers must read the completed descriptor value and must not
independently apply a missing-value default.

For `Version`, the physical SmartLink target is the specific immutable holon
version named by the relationship occurrence. A later version in that lineage
does not change the occurrence's meaning or physical target.

For `Lineage`, the physical SmartLink target is the root version of the target
lineage. The occurrence applies to the lineage as a whole, so it must not be
represented by equivalent links to descendant versions.

Target binding is directional. The ownership pair is intentionally asymmetric:

- `OwnedBy` uses `Version` binding; it relates one holon version to one
  HolonSpace version.
- `Owns` uses `Lineage` binding; it relates a HolonSpace to an entire holon
  lineage and physically targets that lineage's root.

The enum ownership pair is also asymmetric: `Variants` is `Version`-bound;
`VariantOf` is `Lineage`-bound with `ExactlyOne` cardinality. A variant version
may be reused by any version of its owning enum lineage, but not by another
lineage. Reuse contributes one inverse link to the enum lineage root and retains
the variant's stored key, including after an enum rekey; creating a variant
successor to refresh its key is optional.

`Variants` is `Local` under `DS-SCHEMA-003`. Its authored occurrences supply the
[declaring-owner evidence for new concrete variant versions](schema-design-spec.md#93-descriptor-keys).

The [relationship occurrence persistence specification](../transactions/relationship-persistence-design-spec.md)
owns preparation of the corresponding physical targets. The storage layer
remains descriptor-agnostic.

In this specification, **endpoint type declaration** is the sole term for the
`SourceType` / `TargetType` structural members. It is not a `Constraint` holon,
does not appear through `Constraints`, and must not be shortened to
"source-type constraint" or "target-type constraint." `CardinalityConstraint`
is the only first-class constraint holon in this relationship model.

## Directionality

A declared relationship and its inverse are separate descriptor holons. Each
direction owns its source and target endpoint type declarations, cardinality constraint,
duplicate and ordering policy, definitional status, and deletion semantic.

For declared descriptor `R` and its paired inverse descriptor `I`, effective
endpoint type declarations must correspond exactly:

    SourceType(I) = TargetType(R)
    TargetType(I) = SourceType(R)

The two descriptors govern opposite traversals of one semantic occurrence graph. When both
directions bind exact versions, a forward occurrence and its paired inverse correspond one to one.
With asymmetric bindings, normalize each direction's target according to its own `target_binding`.
Several forward occurrences from versions of one lineage can then contribute to one logical
Lineage-bound inverse membership. This does not assert one physical inverse link per forward
version. Retain the provenance needed to interpret the contributing forward occurrences.

Physical realization follows the local-commit and cross-Space deferral boundary defined by the
relationship persistence specification. Deferral of a remote inverse does not make an otherwise
complete local forward commitment incomplete.

Directional cardinalities are not required to match. The declared minimum and
maximum apply to the number of targets per declared source; the inverse
minimum and maximum apply to the number of declared sources per declared
target. Each direction counts targets according to its own binding: distinct lineages for
`Lineage`, specific versions for `Version`, with duplicate/occurrence policy applied independently.
Several historical-key index entries for one lineage do not multiply logical membership. A graph
conforms only when both directional cardinality policies hold.

Other directional values are not inferred by copying the paired descriptor.
In particular, each direction authors and resolves its own `DeletionSemantic`.

### Inverse orderedness

Every effective inverse relationship descriptor must have `IsOrdered = false`.
An inverse descriptor with `IsOrdered = true` is descriptor-invalid. A declared
relationship descriptor may declare either value; its orderedness is not copied
to its inverse.

Inverse occurrences are derived from declared occurrences rather than authored
independently. Their materialization supplies no independent manual insertion
or reordering intent. A declared occurrence's `SequencePosition` therefore does
not establish a position in the inverse collection and must not be copied to
the inverse occurrence.

Queries and presentation may sort inverse traversal results explicitly. Such
sorting does not establish semantic manual order or change the inverse
descriptor's `IsOrdered` value.

## Descriptor validity

A relationship descriptor is valid only when:

- its source and target each resolve to an admissible endpoint type declaration;
- it has at least one effective applicable `CardinalityConstraint`;
- every cardinality constraint has a non-negative inclusive `Minimum`;
- an absent inclusive `Maximum` means unbounded; and
- every present `Maximum` is non-negative and not less than that constraint's `Minimum`;
- its inverse linkage is bijective and its effective endpoint type declarations
  mirror the paired direction as defined above; and
- its effective `target_binding` is present and valid; and
- if it is an inverse relationship descriptor, its effective `IsOrdered` is
  `false`; and
- every required semantic property is explicit after completion.

Inheritance follows the general effective-value rules. No relationship-specific
algorithm may bypass the kernel's `InheritanceRules` table or compute a
competing effective contract. The descriptor semantic rules define the
policy-aware effective collection shapes and the ancestor-before-local
contribution order used by `Additive` inheritance.

Source and target type declarations, duplicate and ordering policy, definitional
status, and deletion behavior are read from the relationship's effective member
definition rather than directly from local descriptor state. The cardinality
constraint is read from the relationship descriptor's effective `Constraints`
collection and is applicable only to `RelationshipType.TypeDescriptor` and its
`Extends` descendants.

`CardinalityConstraint.ConstraintType` has the Core configuration contract
`Minimum` (required) and `Maximum` (optional). Both ends are inclusive; unlike
the value-range constraint types, cardinality has no `MinimumIsInclusive` or
`MaximumIsInclusive` properties. The TDL `cardinality min..max` shorthand is
only a compact spelling for these properties on an explicitly authored
cardinality-constraint instance. `DS-CONSTRAINT-003` enforces this family-specific presence rule;
the shared `Minimum.PropertyType` does not become unconditionally required for other constraint
families. The Schema Design Specification names the reusable `ZeroOrMore`, `ExactlyOne`,
`ZeroOrOne`, and `OneOrMore` Core instances and makes no policy requiring their use.

## Occurrence conformance

After relationship-name binding, conformance groups declared occurrences by
resolved relationship descriptor identity and considers the complete
policy-aware effective target collection rather than validating serialized
fragments independently. Every independently authored relationship must bind to
one effective declared relationship descriptor under `DS-BIND-002` and
`DS-OCC-004` before occurrence grouping.

- The source and every target must satisfy the descriptor's endpoint type
  declarations.
- The total target count must satisfy the effective cardinality constraint.
- When duplicates are disallowed, the same semantic target may not appear more
  than once in authored local occurrences. Additive inheritance normalizes
  identity-equal inherited and local contributions to one effective occurrence
  while retaining their provenance.
- When `IsOrdered` or `AllowsDuplicates` is true, each occurrence must carry
  an `OccurrenceId`, distinct within the collection and preserved while that
  occurrence survives. Ordered duplicate-free relationships still enforce
  semantic target uniqueness independently of these IDs. Paired inverse
  realizations preserve occurrence identity under the persistence contract.
- An ordered relationship requires valid authoritative ordering metadata for
  each occurrence; incidental storage or insertion order is not semantic
  order.

### SequencePosition values and assignment

`SequencePosition` is authoritative metadata on an ordered relationship
occurrence, not a property of its target holon. Its value conforms to the Core
[`SafeInteger.IntegerValueType`](schema-design-spec.md#safe-integer-value-type):
an integer in the inclusive range `-9007199254740991..9007199254740991`
(`-(2^53 - 1)..(2^53 - 1)`). Zero and negative positions are valid. Positions
must be unique within one authored ordered relationship collection. Different
collections may reuse the same values, including collections contributing to
an inherited effective value.

Positions use a canonical stride of `1024`. Assignment follows these rules:

| Operation | Assigned position |
| --- | --- |
| First occurrence in an empty collection | `1024` |
| Append after the tail | `tail + 1024` |
| Prepend before the head | `head - 1024` |
| Insert between adjacent positions `a < b` | `a + floor((b - a) / 2)` when `b - a > 1` |

A move that changes semantic order assigns a position at its destination using
the same rules, with the moving occurrence excluded from the destination-neighbor
calculation. A move preserves the occurrence rather than creating a new semantic
occurrence. After normal source, relationship, and handle validation, an
already-satisfied placement, including `Before` or `After` itself, succeeds as
a no-op. It changes no position labels, triggers no renormalization, and adds
no lifecycle or persistence mutation intent.

Relative position is semantic; the size of a gap and the particular integer
label are not. For example, inserting between `1024` and `2048` assigns `1536`.
Prepending before `1024` assigns `0`, and prepending again assigns `-1024`.

Arithmetic must be exact, including midpoint subtraction and addition. Two
valid endpoints can have a difference outside the safe-integer range; using
ordinary floating-point arithmetic without an exactness guarantee is not
sufficient. The assigned result must remain within the SafeInteger bounds.

If no integer lies strictly between the neighbors, or a head/tail assignment
would exceed the bounds, spacing must be restored by renormalization before
retrying the operation. Positions must never wrap, be clamped to a bound, or
be rounded into another occurrence's position.

### Local renormalization

Renormalization preserves semantic sequence and occurrence identity while
changing numeric position labels. For graph-only updates, saved positions of
surviving occurrences are retained wherever the accepted mutation permits.
Deletion does not itself require closing gaps or renumbering neighbors.

When an insertion or move cannot obtain a valid position, position assignment
uses an expanding contiguous neighborhood containing the pending insertion or
moved occurrence in its destination order. Occurrences immediately outside the
neighborhood retain their positions and bound the available interval. The
neighborhood expands until stride-`1024` spacing can be restored, with
whole-collection renormalization as the fallback. Labels outside the selected
neighborhood remain unchanged.

Search by increasing count of existing occurrences included in the window:

1. Begin at the exhausted destination gap with the pending insertion or moved
   occurrence included in its final order. A move's former location does not
   participate in destination-neighbor calculations.
2. Consider windows containing that destination and one existing neighbor,
   testing both sides where available.
3. If none can restore spacing, consider every contiguous window containing
   the destination and two existing neighbors, then three, and so on. Stop at
   the first window size with a feasible candidate.
4. Among feasible candidates of that size, prefer fewer actual existing-link
   replacements under their prepared redistributions; then prefer greater
   available spacing; then choose the leftmost window in semantic sequence
   order.

A feasible redistribution provides gaps of at least `1024` between its
members and any unchanged outer neighbors. At a collection edge, the inclusive
SafeInteger bound limits member positions instead of supplying a fictional
outer occurrence. Candidate redistribution and spacing comparisons must use
deterministic exact integer arithmetic. The moved occurrence is counted once
as the pending destination member, not again as an included neighbor. The
initial one-neighbor search follows failure of ordinary zero-neighbor
assignment; whole-collection redistribution can include no existing neighbors
when the collection has none.

This search minimizes the number of existing neighbors included before
considering larger windows. Its replacement-count tie-break does not claim a
globally optimal rewrite count across all possible window sizes.

#### Numeric capacity failure

If no window, including the whole collection, can restore the required spacing
within the inclusive SafeInteger range, reject with an explicit ordering
capacity diagnostic, `SequencePositionCapacityExceeded`. Whole-collection
feasibility considers the entire permitted range, including negative positions;
overflow of a positive-only normalization starting at `1024` does not alone
establish exhaustion. For `n` members, spacing requires
`(n - 1) * 1024 <= maximum - minimum`, evaluated with exact arithmetic.

Capacity failure must not silently reduce the required spacing, extend the
numeric bounds, drop occurrences, or introduce duplicate labels. A failure
detected during a runtime mutation leaves that mutation unapplied. A failure
detected during Commit preparation rejects the affected candidate before its
relationship writes, retaining the existing Commit assessment and remediation
semantics. This diagnostic specifies the semantic failure, not a required Rust
error-enum representation.

The pending insertion or move participates in the redistribution; it must not
require a second unnecessary relabeling pass. Already-satisfied moves do not
trigger renormalization. The final prepared result is compared with saved
occurrence state so that only actual persistence differences are written, under
the [incremental ordered persistence contract](../transactions/relationship-persistence-design-spec.md#53-incremental-ordered-graph-persistence).

### Occurrence handles for positional operations

Callers identify an insertion anchor or move subject through an opaque
occurrence handle obtained from the relationship collection. The same public
handle model applies whether duplicates are allowed or disallowed; callers
must not choose between raw `OccurrenceId` and target-identity selectors.
Every ordered member has an `OccurrenceId`, including when duplicates are
disallowed. The runtime resolves the opaque handle through the collection's
parallel occurrence-ID vector and validates source collection membership under the
[shared-object occurrence-handle contract](../architecture/holons-shared-objects-layer-design-spec.md#relationship-occurrence-handles).

The source-bound mutation path uses a
[scoped OrderedCollection adapter](../architecture/holons-shared-objects-layer-design-spec.md#scoped-orderedcollection-adapter)
over the existing `HolonCollection`. It resolves occurrence IDs and applies
ordered edits without changing the common relationship/query collection type
or attaching membership metadata to target references.

An occurrence handle identifies a member, not its current index or
`SequencePosition`. Position assignment and renormalization are runtime
responsibilities. The caller expresses placement relative to an occurrence
without assigning or modifying the numeric position directly.

The Reference Layer's
[WritableHolon ordered mutation contract](../architecture/holon-layered-representation-design-spec.md#ordered-relationship-mutation-on-writableholon)
defines single-occurrence insertion and movement using `First`, `Last`,
`Before(handle)`, and `After(handle)` placement. Explicit insertion into a
duplicate-free collection rejects an already-present target without changing
the collection or its mutation intent. It does not move or return the existing
occurrence as a successful insertion. When duplicates are allowed, insertion
creates a distinct new occurrence even for an already-present target.
Movement preserves occurrence identity. A change of semantic order follows
the relationship's `IsDefinitional` lifecycle policy, whereas relabeling positions without
changing relative order does not independently create a new source version.

For ordered bulk addition, `add_related_holons` appends new occurrences in
input order. With duplicates disallowed, existing targets keep their positions
and IDs, and repeated targets in the input contribute only their first
occurrence. With duplicates allowed, every input entry creates a distinct new
occurrence. This is membership addition rather than positional movement;
the [Reference Layer bulk-add contract](../architecture/holon-layered-representation-design-spec.md#ordered-bulk-membership-addition-on-writableholon)
defines the no-op and identity-preservation semantics.

### Stored occurrences and effective values

The declared occurrence is the authoritative authored fact. Commit derives
and materializes the paired inverse occurrence for traversal. An inverse
descriptor therefore traverses inverse occurrences corresponding to stored
declared occurrences; it is not an automatic reverse index over virtual edges
introduced by semantic inheritance on the declared descriptor.

The local value collection for an inverse member consists of those materialized
inverse occurrences. Ordinary `EffectiveValues` resolution applies the
kernel-selected rule for that inverse relationship across the inverse source
holon's own `Extends` lineage. It does not reverse the declared direction's
independently resolved `EffectiveValues` collection.

Consequently:

- `Instances` supports discovery because every holon has an explicit
  `DescribedBy` occurrence and commit must materialize its inverse; and
- `KeyRuleForInstancesOf` returns holon types that explicitly populate
  `InstanceKeyRule`, not every descendant type that effectively inherits that
  selection through `Override`.

A query for all types effectively governed by a key rule must evaluate each
candidate type's effective `InstanceKeyRule`; it is not an ordinary inverse
occurrence traversal.

### Deletion semantics status

> **Status: Proposed.** Schema 2.0 requires an effective directional
> `DeletionSemantic` on both declared and inverse descriptors, but the
> operational interaction between the pair is not yet normative.

The final deletion design must specify:

- which directional descriptor is evaluated when either endpoint is deleted;
- whether and when a policy on a derived inverse occurrence blocks deletion;
- the `Allow`, `Block`, and `Cascade` outcome matrix for every declared/inverse
  policy combination and deletion direction;
- cascade-closure construction, occurrence removal, and cycle termination; and
- transaction behavior when a cascade crosses a non-local boundary whose inverse materialization
  is deferred.

Until that design is accepted, validators may require and type-check each
direction's authored value, but must not treat a particular pairwise deletion
algorithm as settled by this specification.

Validation accumulates independently detectable violations as specified by the
[descriptor semantic rules](descriptor-semantics-rules.md).

## Persistence and runtime boundaries

Relationship occurrence identity, Space-local semantic authority, Commit-local write-authoritative
buckets, forward/inverse prepared plans and outcomes, source-chain conflict retry, cross-Space
inverse deferral, and future coordination belong to the
[relationship persistence specification](../transactions/relationship-persistence-design-spec.md).
That specification also owns execution of any eventual deletion plan across
materialized occurrence pairs and transaction boundaries.

`SmartLink` encoding, relationship-property storage, target-property caching,
tag budgets, and raw retrieval belong to the
[storage-layer specification](../guest/storage-layer-services/storage-layer-design-spec.md).
`SequencePosition` is authoritative occurrence metadata there. This document
owns its semantic value bounds and assignment rules; the storage specification
owns its encoding and authoritative relationship-property treatment.

Query and navigation components consume the resulting semantic order but do
not redefine relationship validity. Commands and transactions own mutation
operations such as append, insert, move, and remove.

## Explicit non-model

Relationship endpoint declarations, duplicate policy, ordering policy,
definitional status, and deletion semantics remain descriptor members. This
specification does not introduce a generic `RelationshipConstraint` wrapper for
those heterogeneous concepts, specialized relationship pairs for each
constraint category, or a relationship between `CardinalityConstraint` and a
`ValidationRule`. `DS-CARD-001` remains the stable validation and diagnostic
identity for evaluating the effective cardinality constraint.

## Effective cardinality constraint consumption

Schema 2.0 TDL represents relationship cardinality through effective attached
`Constraints`, not `MinCardinality` / `MaxCardinality` properties on relationship descriptor
holons. Runtime descriptor and Commit-validation consumers must resolve the effective constraint
collection and interpret every applicable `CardinalityConstraint` according to `DS-CARD-001`.

More than one effective applicable cardinality constraint may govern a relationship; all must
pass. A runtime API must not silently retain a legacy single-property cardinality model. This
contract does not authorize restoring relationship-level cardinality properties or having the
TDL compiler synthesize constraints, identities, ownership facts, or `Constraints` occurrences.
