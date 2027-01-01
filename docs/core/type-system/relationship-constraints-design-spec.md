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
before cardinality; None is absence and errors propagate. These explicit Version choices remain
valid; they are not a restriction on binding for all relationships targeting a Space.
Mutable inverse membership must retain exact participation evidence; Lineage binding alone is
not proof that the selected source still participates.

Both Version and Lineage binding are permitted for non-versionable target types, including
HolonSpace. Version binding denotes exact identity; Lineage binding denotes continuing identity.
For a non-versionable target, the two identities coincide: its Space-qualified saved identity is
also its normalized root, and either binding identifies the same sole Holon, subject to applicable
access, visibility and lifecycle rules. The authored binding remains explicit in descriptors and
occurrence metadata; coincident identities do not authorize rewriting Lineage as Version.

A polymorphic target declaration such as Holon may admit both versionable and non-versionable
instances. A Lineage-bound relationship is valid across that declaration: each actual target uses
its authoritative versionability and identity contract. For example, a Lineage-bound
Classifies → Holon can classify a continuing versionable subject or a stable non-versionable
HolonSpace. A versionable Holon with only one currently published version still uses ordinary
lineage selection because it can acquire successors. Missing version metadata does not establish
non-versionability. Resolution and normalization follow the
[Holon Evolution contract](../architecture/holon-evolution-design-spec.md#non-versionable-target-resolution).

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
- its completed target binding is one supported value, Version or Lineage; both are permitted
  for non-versionable targets and polymorphic endpoint declarations, with actual targets following
  the shared binding-aware resolution and normalized inverse-addressing contract; and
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
  an `OccurrenceId` within its exact source/relationship/target scope,
  preserved while that occurrence survives. Repeated discriminator values in
  different scopes are valid; complete occurrence identities remain distinct. Ordered duplicate-free relationships still enforce
  semantic target uniqueness independently of these IDs. Paired inverse
  realizations preserve occurrence identity under the persistence contract.
- An ordered relationship requires valid authoritative ordering metadata for
  each occurrence; incidental storage or insertion order is not semantic
  order.

### Core occurrence representation

Core ordered and duplicate-allowing relationships use direct SmartLinks between
their source and target holons. OccurrenceId supplies scoped occurrence identity
when IsOrdered or AllowsDuplicates is true; SequencePosition supplies authoritative
order metadata when IsOrdered is true. An unordered duplicate-allowing collection
needs identity but no position. Paired inverse realizations retain identity under
the persistence contract without becoming ordered.

This is a bounded architectural exception permitting system-defined occurrence
identity and ordering metadata on relationships. It does not establish a general
application-authored relationship property or relationship-on-relationship model.
Richer associative domain facts belong on ordinary holons. The future
[Participation Pattern](participation-pattern-concept.md) can provide reusable
domain modeling around those holons, but it is not the representation required
for core ordering or duplicate support.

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
disallowed. The runtime resolves the opaque handle using the exact source,
relationship, binding-governed target anchor and discriminator associated with
the aligned vectors and validates
membership under the
[shared-object occurrence-handle contract](../architecture/holons-shared-objects-layer-design-spec.md#relationship-occurrence-handles).

The source-bound mutation path uses a
[scoped OrderedCollection adapter](../architecture/holons-shared-objects-layer-design-spec.md#scoped-orderedcollection-adapter)
over the existing `HolonCollection`. It resolves complete scoped occurrence
identities and applies ordered edits without changing the common relationship/query collection type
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
