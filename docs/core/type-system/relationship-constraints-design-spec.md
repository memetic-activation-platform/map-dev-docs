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

The [relationship occurrence persistence specification](../transactions/relationship-persistence-design-spec.md)
owns preparation of the corresponding physical targets. The storage layer
remains descriptor-agnostic.

In this specification, **endpoint type declaration** is the sole term for the
`SourceType` / `TargetType` structural members. It is not a `Constraint` holon,
does not appear through `Constraints`, and must not be shortened to
"source-type constraint" or "target-type constraint." `CardinalityConstraint`
is the only first-class constraint holon in this relationship model.

## Write-once membership and fixed Home Space

Write-once membership is a general relationship policy enforced from the first persisted
assignment. Initial uncommitted construction remains editable; infrastructure-supplied creation
and binding-equivalent no-ops remain supported. Once committed, membership cannot be removed or
reassigned, whether by graph-only mutation or by publishing a successor in the source lineage.
The governing `DescribedBy` association is immutable across that lineage: retyping or substituting
a different governing contract cannot weaken the established policy. Shared mutation and Commit
assessment enforce this rule; defensive assessment rejects violations before any Commit writes.
The rule is descriptor-driven, not a check for a relationship or HolonType name.

Home Space assignment uses this policy from creation. The supported environment starts with that
policy enforced; there is no legacy ownership-data compatibility, grandfathering, backfill or
migration path. Ordinary ownership transfer is unavailable. Historical key-to-lineage entries can
still arise in fresh environments and remain retained discovery/uniqueness evidence. Preventing
ownership removal/reassignment prevents its inverse cleanup from deleting those entries; it does
not authorize other cleanup to delete them. Initial entries without occurrence IDs and later keyed
entries have the same retention obligation. Endpoint deletion retains its separate contract.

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
Physical occurrence identity, directional binding, retained evidence and inverse contributions must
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

### Active-target availability at Commit

> **Candidate design, not adopted.** LineageReference and deferred per-reference
> ambiguity in this section describe an alternative under evaluation. The comparison
> baseline uses existing reference variants and errors during ordinary fetch when
> a target lineage has multiple active heads. Shared cache, key-matching, lifecycle,
> and cardinality decisions remain in force. See the [design comparison](../core-runtime/runtime-shared-types.md#binding-aware-relationship-reads).
> Candidate-specific requirements and tests are conditional on design selection.

Commit applies the existing effective cardinality constraints after obtaining the
relationship result through the Reference Layer and its existing relationship cache
policy. There is no separate lineage-availability validator, additional minimum
check over persisted membership, or special ExactlyOne/OneOrMore handling.

For saved Lineage-bound reads, zero active heads produce no related holon and are
indistinguishable from never-established linkage for ordinary cardinality assessment.
A unique active head contributes its selected reference. Multiple active heads
contribute one unresolved LineageReference per logical occurrence; they do not fail
the fetch or inflate the target count. Standard cardinality can pass before a later
version-dependent reference access reports ambiguity.
Use the existing binding/duplicate-aware target-count rules on the retrieved
effective relationship result. Apply every effective applicable Minimum and Maximum
through normal cardinality validation. ExactlyOne, OneOrMore, configured larger
minima, and zero minima follow directly from those existing constraints.

Validation accepts observations permitted by the existing relationship cache policy;
it does not force RequireFresh or create another observation cache. Resolution
failures remain errors, not zero targets or missing-link findings. Access-time
ambiguity propagates only when assessment actually needs the target's selected
version/content; cardinality alone does not force singular version selection.
Version-bound targets retain exact historical readability after deletion. Authored
transient and staged references retain their existing trait-based read behavior and
Commit's established prospective assessment model.

Omission from the read result does not delete persisted occurrences or historical
provenance. Persistence, inverse maintenance, and explicit historical assessments
retain those facts for their own purposes; standard relationship cardinality does
not separately count omitted historical links. A later Delete may change subsequent
reads without retroactive validation or a future/global availability guarantee.
See the [runtime read contract](../core-runtime/runtime-shared-types.md#binding-aware-relationship-reads).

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
