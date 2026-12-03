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

Every persisted relationship occurrence is Version-bound. It names exact source and target
versions; a target successor never retargets that occurrence. Lineage binding is retired.
`TargetBinding`, where represented in completed schema metadata, permits only `Version`; it is
not a runtime version-selection policy. Invalid/retired declarations fail conformance rather
than silently being interpreted as exact relationships.

Lineage identity is derived from existing version metadata and encapsulated by standalone
LineageReference. It is not a HolonReference variant and supports no ordinary content access or
mutation. Explicit resolution returns an optional exact HolonReference under the utilization
context. Neither resolution nor grouping rewrites persisted endpoints.

`OwnedBy` targets the sole saved HolonSpace identity. Every owned version has its own exact
`Owns` inverse occurrence. Ordinary effective Owns selects each owned lineage before filtering
exact membership; historical key-to-root index entries remain separate discovery metadata.

`Variants` and `VariantOf` are both Version-bound. Enum versions may reuse an unchanged exact
variant version; each authored occurrence has its own exact inverse evidence. The invariant
that a variant belongs to one enum lineage compares derived lineage identity across that
historical evidence. It does not count reused enum versions as different logical owners.
Ordinary inverse cardinality follows applicable selection and membership filtering. Stored keys
remain fixed when an enum successor reuses a variant; a new variant version is optional.

`Variants` is Local under DS-SCHEMA-003; exact authored occurrences supply
[declaring-owner evidence](schema-design-spec.md#declaring-owner-evidence).

The [persistence specification](../transactions/relationship-persistence-design-spec.md)
owns exact pairing and separate ownership index maintenance. Storage stays descriptor-agnostic.
Endpoint type declaration denotes SourceType/TargetType structural members, not a Constraint
holon. CardinalityConstraint remains the first-class collection constraint.

<a id="write-once-membership-and-fixed-home-space"></a>

## Fixed membership and versioning policies

`MembershipFixedAtFirstCommit.PropertyType` is licensed through
`MetaDeclaredRelationshipType.MetaRelationshipType.InstanceProperties`, defaults to false,
and fixes the declared membership at first publication, including empty membership where
cardinality permits it. An empty committed membership cannot receive a later one-time
assignment. Construction before publication remains editable; binding-equivalent changes
remain no-ops. This policy is descriptor-driven and applies across source versions.

Initial uses are `OwnedBy` with Version binding, `DescribedBy` with Version binding,
and the proposed `SpaceProfile.ProfileOfSpace` with Version binding. Every new holon
establishes its required Home Space, including bootstrap self-ownership. Independent clones
start new lineages and receive their destination Space through normal creation. Updates
preserve the established owner even if another Space is current; current context must not
replace saved ownership.

Every version of one holon lineage retains the same exact governing TypeDescriptor version.
Commit compares against the authoritative saved predecessor; a proposed replacement descriptor
cannot license its own adoption. Ordinary adoption of a newer version in the same descriptor
lineage is also refused. Initial descriptor attachment and valid initial-creation retries remain
supported. Governing-schema migration requires a separate design.

`InstanceVersioningAllowed.PropertyType` is licensed through
`MetaHolonType.MetaTypeDescriptor.InstanceProperties` and defaults to true. Its effective
permission is the logical AND across the describing type's Extends lineage, following
InstanceDeletionAllowed. A denial cannot be widened by a descendant. HolonSpace declares false.
Initial creation, no-op Commit, permitted graph-only edits and incoming inverse maintenance
remain valid. A property or definitional change requiring a successor is refused for a
non-versionable type. Other non-versionable types may have immutable creation-time properties
or keys; HolonSpace's keyless/property-free model is its own effective descriptor contract.

Shared mutation and defensive Commit assessment enforce these policies before writes,
including reconstructed inputs. They cannot be bypassed by retyping or successor publication.
Endpoint retraction/deletion remains governed by its separate contract. Historical initial
occurrence-free and later keyed Owns entries for contained holons remain retained. No ownership
transfer, legacy grandfathering or migration path is introduced.

## Directionality

A declared relationship and its inverse are separate descriptor holons. Each
direction owns its source and target endpoint type declarations, cardinality constraint,
duplicate and ordering policy, definitional status, and deletion semantic.

For declared descriptor `R` and its paired inverse descriptor `I`, effective
endpoint type declarations must correspond exactly:

    SourceType(I) = TargetType(R)
    TargetType(I) = SourceType(R)

The two descriptors govern opposite traversals of one occurrence graph. Each forward occurrence
has its exact reversed inverse occurrence, retaining paired occurrence identity where required.
Distinct versions retain distinct evidence. Version multiplicity is reduced during effective
inverse navigation, not by collapsing stored inverse targets to a root.

Physical realization follows the local-commit and cross-Space deferral boundary defined by the
relationship persistence specification. Deferral of a remote inverse does not make an otherwise
complete local forward commitment incomplete.

Directional cardinalities are not required to match. The declared minimum and
maximum apply to the number of targets per declared source; the inverse
minimum and maximum apply to the number of declared sources per declared
target. Ordinary effective inverse counts follow whole-lineage version selection and exact
membership filtering. Cardinality counts resolved holons, not their historical versions; actual
duplicate occurrences and ordering retain their independent policies.
Several historical-key index entries for one lineage do not multiply logical membership. A graph
conforms only when both directional cardinality policies hold.

Other directional values are not inferred by copying the paired descriptor.
In particular, each direction authors and resolves its own `DeletionSemantic`.

## Descriptor validity

A relationship descriptor is valid only when:

- its source and target each resolve to an admissible endpoint type declaration;
- it has at least one effective applicable `CardinalityConstraint`;
- every cardinality constraint has a non-negative inclusive `Minimum`;
- an absent inclusive `Maximum` means unbounded; and
- every present `Maximum` is non-negative and not less than that constraint's `Minimum`;
- its inverse linkage is bijective and its effective endpoint type declarations
  mirror the paired direction as defined above; and
- its completed target binding, where represented, is Version; and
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
- When duplicates are allowed, distinct occurrences must retain occurrence
  identity as required by the runtime persistence contract.
- An ordered relationship requires valid authoritative ordering metadata for
  each occurrence; incidental storage or insertion order is not semantic
  order.

### Collection editing boundary

The general occurrence conformance rules above retain their target meaning for ordered and
duplicate-allowing collections. They do not establish that every editing operation is available.
The currently supported ordinary removal/replacement profile is local set-style membership:
unordered, duplicate-disallowing authored collections and supported set-style local inverse effects.
Physical occurrence identity, exact endpoints, retained evidence and paired inverse effects must
still establish the exact effect. An unordered declaration alone does not make ambiguous stored
occurrences safe to remove.

Until the shared manually ordered/occurrence collection semantics are implemented, operations
requiring order changes, duplicate-specific selection, occurrence-property editing or other
undelivered occurrence semantics must be refused before persistence. Do not infer support from
storage-level occurrence IDs or incidental collection order. An explicit remove-all-occurrences
contract is not inferred from a target-only request.

The future contract must distinguish occurrence identity from position and define ordering metadata,
remove/move/replace effects, duplicate policy, inverse contributions, transport and retry behavior.
This capability precedes enabling full occurrence-aware removal. It is separate from DeletionSemantic
(endpoint deletion), type versionability and relationship-level write-once policy. Supported set-style
removal correctness and idempotent/no-op behavior do not depend on delivering that entire future
capability; unsupported forms remain unavailable rather than acquiring guessed semantics.

### Effective navigation and cardinality

For saved navigation within [Holon Evolution's supported
scope](../architecture/holon-evolution-design-spec.md), cardinality consumes successfully
resolved membership. LatestSettled contributes the selected exact version or omits a successful
absence; branching alone does not introduce an unresolved member. Effective Version-bound
inverse cardinality is evaluated after source-lineage selection and exact membership filtering.
Apply all effective Minimum/Maximum and duplicate/occurrence policies to that result.

Version binding still names a specific physical version; filtering historical inverse
memberships does not retarget those links. Historical and raw topology collections remain
available for their distinct purposes. Semantic inheritance of inverse occurrences remains
governed by EffectiveValues below. A lineage selection is not proof of participation: retain
only actual materialized occurrences for the selected exact version.

Commit preserves its prospective nursery, authored staged/transient targets and derived affected
inverse buckets. Committed resolution cannot replace those candidate inputs. Validation accepts
permitted cache observations and does not independently force RequireFresh, invent an
availability validator, or count omitted historical membership again. Errors are not zero
targets. Retraction can affect later ordinary reads without retroactively invalidating earlier
Commit results or supplying a future availability guarantee.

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
`SequencePosition` is authoritative occurrence metadata there; this document
defines only the semantic requirement that ordered occurrences carry valid
order information.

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
