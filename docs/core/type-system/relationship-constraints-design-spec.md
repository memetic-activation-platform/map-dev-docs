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
- declared-membership lifecycle policy `MembershipFixedAtFirstCommit`;
- directional `DeletionSemantic`.

These concepts do not all have the same ontological character. Cardinality is a
configured invariant over an occurrence collection; endpoint declarations are
structural typing requirements; orderedness and duplicate policy govern
occurrence shape; definitional and deletion semantics govern relationship
behavior. Their common definition site does not turn them into interchangeable
constraint objects.

## Fixed membership at first Commit

`MembershipFixedAtFirstCommit` is a Boolean policy licensed by the declared-relationship
meta-contract. Its PropertyType has DefaultValue false; ordinary completion establishes each
local value before validation. The effective policy is:

    EffectiveMembershipFixedAtFirstCommit(R)
        = OR of completed local MembershipFixedAtFirstCommit values
          on R and its declared-relationship descriptor specialization ancestors

A specialized relationship may tighten false to true, but an ancestor's true cannot be relaxed
by false or omission on a descendant. Extends here means descriptor specialization, not the
Predecessor/Successor evolution of domain holons. This is a named policy calculation over local
values; the kernel's general Local property rule is unchanged. Missing, malformed or unreadable
required evidence is an error, not permission to assume false. Default completion of an omitted
local value is distinct from an inability to establish the policy.

When effective true, the source lineage's first successful atomic publication fixes its admitted
declared membership, including an empty collection. Subsequent graph-only updates and successors on any
branch must preserve it. Initial construction may edit membership before successful publication;
subsequent attempts cannot replace membership established by an earlier successful call. Reject prohibited removal,
addition or reassignment before writes, using authoritative saved-source evidence and existing
target-binding/occurrence semantics. Reaffirming identical membership is a no-op. Descriptive
source-property changes remain possible when otherwise allowed.

The fixed association and its source node are published together by the atomic local Commit
contract. A guest-side provisional node ID does not establish a durable lock before the call
succeeds. If any persistence step fails, the call aborts and retry uses the host's original staged
work, validated again; there is no published-prefix slot to repair or independent admission proof
to retain. Existing saved associations remain fixed, and Committed candidates from successful
calls remain immutable. Unknown outcomes or incomplete external observations do not authorize
changing an established association.

Cardinality and fixed membership are independent. ExactlyOne requires an initial target; an
optional empty relationship becomes fixed empty. Effective false imposes no lock from this policy,
but does not waive cardinality, authority, definitional, deletion or other constraints. IsDefinitional
alone does not fix membership across successors, and publishing a successor does not bypass a lock.

OwnedBy, ProfileOfSpace, HasInterior and DescribedBy explicitly declare
MembershipFixedAtFirstCommit true under their owning schema contracts. The first three required
Version-bound associations retain the same exact stable Space; DescribedBy retains the exact
first-published governing descriptor version, not merely its lineage. Generic fixed-inverse
eligibility uses the effective required/fixed policies without a relationship-name exception.
Governing-descriptor continuity additionally checks authoritative saved evidence so a candidate
cannot choose a weaker governor to evade enforcement. The policy may be tightened but cannot be
relaxed through specialization. Initial construction may choose its governor before publication;
independent new lineages choose their own valid initial governor.
Lineage-bound Owns, HasSpaceProfile, IsInteriorOf and Instances share inverse root membership; their
incoming growth from other permitted source lineages is not an independently authored fixed
collection. Profile retraction may produce effective absence without changing its fixed association;
a replacement profile is a new lineage subject to prospective cardinality. Historical sovereignty
separately prevents a new Agent lineage from acquiring a previously acquired Space.

Descriptor-level validation enforces this generic rule at staging/Commit boundaries, including
reconstructed inputs; enforcement must not be relationship-name-specific. The transaction contract's
[governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity)
prevents selecting a weaker contract to evade it. Fixed membership does not introduce lineage
retirement, transfer, custom profile lifecycle or descriptor-aware peer validation.

## Target binding

TargetBinding distinguishes Version (exact target version) from Lineage (root identifying
continuing lineage). Source actions remain exact. Compact SmartLink metadata records direction,
binding, inverse paired-forward binding and target root after the prefix; descriptor-level validation checks actual link agreement.
For a Lineage-bound declared target, the paired inverse is anchored at the normalized root.
An explicit LineageReference inverse discovery operation uses that anchor and validates Inverse /
paired-forward Lineage metadata before projection; Version-bound inverse targets retain exact
participation evidence. This does not authorize arbitrary root-only mutable-inverse projection.
PVL validates intrinsic root/encoding facts without descriptor graph interpretation.

OwnedBy, HasInterior and ProfileOfSpace are Version-bound to the stable non-versionable Space.
Their inverses Owns, IsInteriorOf and HasSpaceProfile are Lineage-bound. DescribedBy likewise
remains Version-bound to its exact first-published governor, with Lineage-bound Instances. Each declared association
is required and fixed across all valid source versions; generic cardinality/fixed-membership
validation establishes selected-version participation. Resolve distinct inverse root memberships
before cardinality; None is absence and errors propagate. Non-versionable targets use Version
binding. Mutable inverse membership must retain exact participation evidence; Lineage binding
alone is not proof that the selected source still participates.

Standalone LineageReference encapsulates root identity and context without becoming a
HolonReference variant. Resolution returns optional pinned exact references, not modified links.
Owns additional historical key rows are discovery metadata, not duplicate logical memberships;
the initial membership may also supply its initial key discovery.

`Variants` and `VariantOf` are both Version-bound. Enum versions may reuse an unchanged exact
variant version; each authored occurrence has its own exact inverse evidence. The invariant
that a variant belongs to one enum lineage compares derived lineage identity across that
historical evidence. It does not count reused enum versions as different logical owners.
Ordinary inverse cardinality follows applicable selection and membership filtering. Stored keys
remain fixed when an enum successor reuses a variant; a new variant version is optional.

`Variants` is Local under DS-SCHEMA-003; exact authored occurrences supply
[declaring-owner evidence](schema-design-spec.md#declaring-owner-evidence).

The [persistence specification](../transactions/relationship-persistence-design-spec.md)
owns binding-aware pairing and shared ownership/key-discovery maintenance. Storage stays descriptor-agnostic.
Endpoint type declaration denotes SourceType/TargetType structural members, not a Constraint
holon. CardinalityConstraint remains the first-class collection constraint.

## Directionality

A declared relationship and its inverse are separate descriptor holons. Each
direction owns its source and target endpoint type declarations, cardinality constraint,
duplicate and ordering policy, definitional status, and deletion semantic.

For declared descriptor `R` and its paired inverse descriptor `I`, effective
endpoint type declarations must correspond exactly:

    SourceType(I) = TargetType(R)
    TargetType(I) = SourceType(R)

The two descriptors govern opposite traversals of one occurrence graph. Paired materialization
uses each direction's target binding and preserves paired occurrence identity where required.
Version-bound inverse targets retain exact declared-source versions; approved Lineage-bound
fixed inverses retain the declared source's normalized root as shared membership across versions.
Historical declared occurrences remain available on their exact source versions. Version-bound
inverse multiplicity is reduced by selection/intersection at read time; shared Lineage inverse
membership is established by binding-aware persistence and its fixed-association invariant.

Physical realization follows the local-commit and cross-Space deferral boundary defined by the
relationship persistence specification. Deferral of a remote inverse does not make an otherwise
complete local forward commitment incomplete.

Directional cardinalities are not required to match. The declared minimum and
maximum apply to the number of targets per declared source; the inverse
minimum and maximum apply to the number of declared sources per declared
target. Version-bound effective inverse counts follow whole-lineage selection and exact
participation filtering; approved Lineage-bound fixed inverses resolve shared memberships under
their participation invariant. Cardinality counts resolved holons, not historical versions; actual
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
- its completed target binding is one supported value, Version or Lineage; non-versionable
  target types use Version, while supported Lineage targets use the shared resolution and
  normalized inverse-addressing contract; and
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

### Removal identity and ambiguous requests

An accepted removal identifies semantic occurrences under the effective target
binding, duplicate and ordering policies. Matching a displayed target or a currently
selected runtime version is not by itself proof of the physical occurrence to
delete. For Lineage binding, compare Space-qualified lineage identity: selected U3
can identify a membership stored against root U1 without replacing that anchor.
Version-bound matching remains exact. Target matching does not identify a unique
occurrence when duplicates are permitted; retain the accepted occurrence scope
and discriminator. Preserve existing bulk-removal semantics rather than infer a
new remove-all behavior. Required inverse effects follow the paired direction's
own binding and the existing fixed-association contract.

Set-style idempotence remains valid where identity and the resulting effect are
unambiguous. A target-only request does not imply removal of every duplicate,
selection of an arbitrary occurrence or permission to treat semantic order as
incidental. Repeated physical links or conservative multiplicity warnings must
remain visible until the permitted effect or an explicit refusal is established.
If identity, write authority or required inverse effects cannot be established,
reject before persistence rather than guess.

Occurrence removal is distinct from endpoint deletion and cannot bypass fixed
membership, governing-descriptor continuity or retained historical key claims.
Delivery limits of particular mutation operations belong in implementation plans;
storage support for occurrence IDs alone does not establish editing support.

The [Always On removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety)
own physical-effect preparation and persistence safety. Endpoint, collection and cardinality
conformance remain separate obligations evaluated under their own policy and activation. A
minimum violation does not make removal identity ambiguous, and disabling a minimum Constraint
does not authorize an ambiguous or forbidden physical effect.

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
governed by EffectiveValues below. For mutable Version-bound inverses, lineage selection alone
is not proof of participation: retain only actual materialized occurrences for the selected exact
version. For approved fixed Lineage-bound inverses, including Instances, mandatory unchanged
declared membership establishes participation across all valid source versions. Exact governor
continuity makes Instances eligible; this is not a general inverse-resolution shortcut.

Commit preserves its prospective nursery, authored staged/transient targets and derived affected
inverse buckets. Committed resolution cannot replace those candidate inputs. Validation accepts
permitted cache observations and does not independently force RequireFresh, invent an
availability validator, or count omitted historical membership again. Errors are not zero
targets. Retraction can affect later ordinary reads without retroactively invalidating earlier
Commit results or supplying a future availability guarantee.

### Stored occurrences and effective values

The runtime API names stored_related_holons / all_stored_related_holons for actual local
occurrences and related_holons / all_related_holons for ordinary navigation. Stored acquisition
does not calculate inheritance or select evolutionary versions. The kernel computes inheritance
explicitly from stored evidence where defined; ordinary saved navigation then follows the shared
binding/selection contract. Saved cloning uses stored declared occurrences so temporary target
absence or selection changes cannot erase or rewrite an authored association.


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
