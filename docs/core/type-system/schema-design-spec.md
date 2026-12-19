# MAP Schema Design Spec (v2.0.3)

## 1. Purpose

This specification defines the structural model of the MAP Type System. It
establishes the kinds of schema entities, the relationships among them, the
declaration surfaces carried by each descriptor category, and the structural
invariants every MAP schema must satisfy.

This is a current-state design specification distilled from
[`schema-2.0.md`](schema-2.0.md). The earlier document preserves the reasoning
and comparisons that led to this design; this document states the resulting
design without the proposal history.

## 2. Authority and Boundaries

Authority is divided by concern:

- this specification owns the structural schema model and its invariants;
- the
  [descriptor-kernel semantic rules](descriptor-semantics-rules.md)
  own representation-neutral definitions, rule IDs, and algorithms for descriptor classification,
  effective specifications, instance contracts, semantic inheritance, key-rule resolution,
  cardinality evaluation, and conformance;
- the [TDL specification](tdl/tdl-spec.md) owns source syntax, binding,
  omission, and lowering behavior;
- the TDL corpus in `map-holons/schema-src` owns exact schema identities,
  descriptor declarations, member inventories, and values; and
- runtime descriptor construction and invocation belong to the runtime
  descriptor documentation.

This specification does not define:

- Rust wrapper or trait APIs;
- loader DTOs or persistence formats;
- TDL or JSON grammar;
- effective-value computation algorithms;
- transaction or storage behavior; or
- component-specific type inventories.

Exact qualified keys shown here are illustrative. The current TDL corpus is
authoritative when an inventory or declaration identity changes.

## 3. Ontology as Data

MAP schemas are represented as MAP data. Types, properties, relationships,
constraints, key rules, and schemas are expressed as holons and relationships
rather than as a separate host-language class model.

A **type descriptor** is a holon that defines semantics for instances. It has
two distinct structural roles:

1. As a holon, it must conform to the effective specification of its own describing type.
2. As a type, its own lineage determines the effective specification imposed on the instances it
   describes.

These roles are connected but never flattened into one surface.

For example:

```text
Book.HolonType
  DescribedBy MetaHolonType.MetaTypeDescriptor
  Extends HolonType.TypeDescriptor
```

`L(D(Book.HolonType))` determines the effective specification that the descriptor holon must
conform to. `L(Book.HolonType)` classifies it as a holon type and determines the effective
specification it imposes on books.

## 4. Three Independent Relationships

Schema 2.0 separates conformance, specialization, and instance discovery.

### 4.1 `DescribedBy`

```text
H --DescribedBy--> T
```

`DescribedBy` identifies the type whose effective specification governs `H`.
Every semantically valid holon has exactly one `DescribedBy` target.

The target must be:

- concrete; and
- compatible with the role of `H` under the graph-defined describing-category rules.

Ordinary holons and descriptor holons use the same relationship. Descriptor
holons are described by compatible meta-types; ordinary holons are described by compatible holon
types. Exact compatibility is defined by the descriptor-kernel semantic rules.

### 4.2 `Extends`

```text
T --Extends--> P
```

`Extends` establishes optional single-parent type specialization. It serves two structural
purposes:

- subtype classification and substitutability;
- the lineage over which effective descriptor semantics are resolved.

`Extends` does not itself prescribe additive contract inheritance or copy
populated descriptor state. The descriptor kernel's canonical
`InheritanceRules` table selects each member's policy: `InstanceProperties`,
`InstanceRelationships`, the affordances, `ValidationBindings`, and `Constraints` are
`Additive`; `InstanceKeyRule` is `Override`; every other member is `Local`.
Contract declarations and behavioral affordances therefore accumulate without
requiring authored inheritance-policy state.

Every `Extends` source and target is a type descriptor. A type has at most one
direct parent, and the complete graph is acyclic.

### 4.3 `Instances`

`Instances` is the inverse of `DescribedBy`:

```text
T --Instances--> H
```

It supports inverse traversal and discovery. Conformance is defined by the
authored `DescribedBy` direction and does not depend on an `Instances`
relationship being physically materialized. Committed inverse traversal does:
commit must materialize the paired `Instances` occurrence or report the
non-complete outcome required by the relationship persistence specification.

DescribedBy explicitly declares MembershipFixedAtFirstCommit true and is Version-bound to
the exact governing descriptor fixed at the instance lineage's first publication. Instances is Lineage-bound and stores the instance root once: every valid
successor must retain that governor. Ordinary discovery resolves roots to selected instances;
stored discovery retains roots rather than enumerating historical versions. A successor of the
descriptor does not acquire its predecessor's instances. Native instance-version deletion retains
this shared membership and historical declared facts; resolution determines current visibility.
This fixed-participation invariant makes root membership sufficient here, unlike mutable inverses
whose selected version may have dropped the association. See the
[hybrid binding contract](../architecture/holon-evolution-design-spec.md#hybrid-binding-for-fixed-associations).


## 5. Instance Contracts

The **instance contract** is the property-and-relationship portion of a type's effective
specification. A type declares it through:

- `InstanceProperties`, targeting property descriptors; and
- `InstanceRelationships`, targeting declared relationship descriptors.

These are ordinary populated descriptor relationships interpreted as contract declarations. They
do not represent property values or relationship occurrences populated on every described
instance.

The local declarations of a type form its local instance contract. The
effective declarations reached through `InstanceProperties` and
`InstanceRelationships` are resolved under the kernel's `Additive` rule. A
subtype's effective instance contract therefore contains inherited and local
declarations. A subtype may add members but may not remove or redeclare an
inherited member. The term **shadow** is reserved for contributions excluded by
the kernel's `Override` rule.

Contract-member identity is the identity of the referenced descriptor:

- the referenced `PropertyType` for a property member; or
- the referenced declared relationship descriptor for a relationship member.

A subtype must not redeclare an inherited contract member to alter its value
type, endpoint type declarations, cardinality, requiredness, or validation rules.
Schema 2.0 deliberately defers subtype refinement of inherited members; adding such support would
require explicit variance and compatibility rules.
Distinct property descriptors must not have the same local `TypeName` in one
effective property contract. Distinct relationship descriptors must not have
the same local `TypeName` in one effective relationship contract. Property and
relationship names occupy separate namespaces.

These names are exact, case-sensitive `MapString` values derived from each
descriptor's required local `TypeName`; the semantic layer performs no Unicode
normalization. The construction and validation boundary binds names to
descriptor identity before conformance and occurrence grouping proceed.

The descriptor-kernel semantic rules define the exact resolution and error
behavior for inherited contracts.

## 6. Unified Descriptor Hierarchy

All descriptor categories participate in one acyclic `Extends` graph rooted at
abstract `TypeDescriptor`.

```text
TypeDescriptor
  HolonType
    MetaTypeDescriptor
      MetaHolonType
      MetaPropertyType
      MetaValueType
        value-family meta-types
      MetaRelationshipType
        MetaDeclaredRelationshipType
        MetaInverseRelationshipType
  PropertyType
  ValueType
    scalar value categories
    enum and enum-variant categories
    value-array categories
  RelationshipType
    DeclaredRelationshipType
    InverseRelationshipType
```

`TypeDescriptor` provides:

- the common classification root for descriptor types;
- a polymorphic relationship target;
- a query root for descriptor types; and
- the common category of schema components.

`MetaTypeDescriptor` extends `HolonType`. Meta-types are therefore holon types
and remain transitively classified as `TypeDescriptor`. The meta-type branch is
a branch of the unified hierarchy, not a separate inheritance graph.

`RelationshipType` is the common classification parent of declared and inverse
relationship descriptors.

Subtype recognition follows transitive `Extends`. It does not follow type
names, TDL declaration forms, key suffixes, or `TypeKind` values.

Value-array native representation, serialization, non-empty property presence, equality,
authored literals, and loader completion are defined by the
[Value Array Design Specification](value-array-design-spec.md). Arrays are BaseValue
representations; scalar-specific descriptors remain scalar-specific. Enum and bytes source
literals carry explicit representation markers before descriptor resolution; descriptors
validate their native values and never retype strings or integer arrays.

## 7. Meta-Types and Descriptor Categories

Every type descriptor sits at the nexus of two axes:

- **type as holon: `L(D(T))`** determines the effective specification to which descriptor holon
  `T` must conform; and
- **type as classifier: `L(T)`** determines the effective specification that `T` imposes on the
  instances it describes.

The axes meet through `DescribedBy`, but they are never flattened. Extending `PropertyType` does
not make a descriptor conform to `MetaPropertyType`; selecting `MetaPropertyType` through
`DescribedBy` does not place meta-type declarations in the instance contract of ordinary property
occurrences.

### 7.1 Meta-types

Meta-types answer: **what must this type definition look like?** They are concrete holon-type
descriptors whose effective specifications govern descriptor holons.

For example:

- `MetaPropertyType.MetaTypeDescriptor` describes property descriptor holons;
- `MetaDeclaredRelationshipType.MetaRelationshipType` describes declared relationship descriptor
  holons; and
- `MetaDanceType.MetaHolonType` describes dance-type descriptor holons.

Meta-types are themselves descriptor holons. Their nearest Instance TypeKind anchor is normally
`HolonType.TypeDescriptor`, because every type descriptor is structurally a holon. Being a
meta-type does not create a separate runtime representation kind.

### 7.2 Instance TypeKind anchors

An Instance TypeKind anchor answers: **what kind of instances does this type define?** The common
descriptor contract declares the required Boolean property
`DefinesInstanceTypeKind`, with default `false` and the kernel's `Local` rule.

A local completed value of `true` designates that descriptor as an anchor. The Instance TypeKind
of descriptor `T` is the nearest designated anchor in the self-first lineage `L(T)`. The anchor is
a descriptor identity, not an enum value or name-derived category.

Anchors must be abstract: they classify representation families and may be extended, but do not
directly describe runtime instances. A more specific anchor may extend another anchor. Thus
`DanceType.HolonType` defines Dance as a specialized kind while remaining a subtype of
`HolonType.TypeDescriptor`; Dance instances are specialized holons rather than a different
fundamental storage representation.

`TypeDescriptor` is the sole descriptor root without an Instance TypeKind. Every other descriptor
must resolve one nearest anchor. The current Core Schema corpus designates the anchors shown in the
root diagram, including Holon, Value, Property, Relationship, DeclaredRelationship,
InverseRelationship, Dance, DanceResponse, Command, and Operator. The corpus owns the exact list.

### 7.3 Meta-type pairing

The two axes cannot vary independently. A descriptor's nearest Instance TypeKind anchor determines
the meta-type category that may describe it by following the anchor's own `DescribedBy`
relationship. A property descriptor therefore requires a describing type equal to or extending
the meta-type that describes `PropertyType.TypeDescriptor`; a Dance descriptor similarly requires
the meta-type paired with `DanceType.HolonType`.

This graph-defined pairing lets extension schemas introduce a new Instance TypeKind and its
meta-type without adding a category to kernel code. `TypeDescriptor` is the one root exception: it
has no Instance TypeKind and is described by `MetaHolonType.MetaTypeDescriptor`. Ordinary holons
are required to be described by `HolonType.TypeDescriptor` or one of its subtypes.

The descriptor-kernel semantic rules define `InstanceTypeKind`,
`RequiredDescribingCategory`, and the exact compatibility predicates and validation rules.

### 7.4 Self-description

A descriptor may be self-describing when it satisfies the same describing-type compatibility and
conformance rules as every other descriptor. Core Schema 2.0 authors
`MetaHolonType.MetaTypeDescriptor` as self-describing:

```text
MetaHolonType.MetaTypeDescriptor
  DescribedBy MetaHolonType.MetaTypeDescriptor
```

No semantic rule follows `DescribedBy` transitively, requires all describing chains to converge on
that descriptor, or reserves self-description to one identity. Evaluation remains finite because
effective products are computed before conformance selects them. A self-describing descriptor
must still conform to its own effective specification.

### 7.5 Runtime projections

Legacy `TypeKind` and `InstanceTypeKind` values are not authored descriptor state. A runtime API may
expose a derived projection of the resolved Instance TypeKind anchor, but that projection is not an
independent classification fact and does not participate in conformance. Typed wrapper
admissibility continues to use descriptor identity and transitive `Extends` against the wrapper's
category anchor.

## 8. Descriptor Declaration Surfaces

The meta-type contracts define which structural members each descriptor
category carries. The TDL corpus owns the exact member inventory; this section
defines the role of each surface.

The entries below describe semantic fields, not a requirement that consumers
read locally populated state directly. Relationship-member values resolve
across a descriptor's own `Extends` lineage under the kernel-selected
`InheritanceRule`. The resulting `EffectiveMemberDefinition` is the
authoritative view consumed by conformance, default materialization,
cardinality, endpoint validation, collection policy, and key-rule selection.

Property-member inheritance requires a corresponding kernel rule table and is
not yet specified. Implementations must not infer that property members are
local, additive, or override-only merely because their relationship-member
counterparts have a rule.

### 8.1 Common type-descriptor surface

Every type descriptor carries common identity and descriptive metadata and is
a component of one schema. The common structural surface includes:

- type identity and display metadata;
- `IsAbstractType`;
- `DefinesInstanceTypeKind`;
- `ComponentOf`;
- optional `Extends`; and
- other cross-cutting descriptor relationships defined by the Core Schema.

A local `TypeName` is nonempty and contains neither dots nor whitespace. Reject
invalid values as authored, without trimming or normalization. Use `DisplayName`
for human-readable labels.

### 8.2 Holon-type descriptors

A holon-type descriptor may define:

- an `InstanceKeyRule` for its described instances;
- InstanceDeletionAllowed and InstanceVersioningAllowed policies for its instances;
- `InstanceProperties`;
- `InstanceRelationships`.

`InstanceProperties` and `InstanceRelationships` accumulate additively through `Extends`. A subtype
may add declared members to the contract it inherits. Every populated instance property and
independently authored relationship must bind to the resulting effective descriptor contract.

Schema 2.0 defines no parent-controlled mechanism for closing either contract against subtype
additions. Any future restriction on what a subtype may add is a separate design concern.

Transient loader assembly may temporarily contain incomplete or unresolved state; that construction
state does not change saved-state conformance requirements.

The [explicit keylessness contract](#92-explicit-keylessness) applies to holon types.
The [descriptor semantic lifecycle rules](descriptor-semantics-rules.md#29-instance-deletion-policy)
own deletion and versioning permission: both default true locally and use restrictive AND
across type ancestry. This is policy aggregation, not a change to Local member inheritance.
HolonSpace denies versioning; creating its descriptor or editing permitted graph-only instance
relationships is not successor publication of a Space instance.

### 8.3 Property descriptors

The property-descriptor contract defines:

- exactly one governing `ValueType`;
- whether the property value is required;
- an optional `DefaultValue`.

`DefaultValue` uses a broad `BaseValue` representation, but a populated default
must also conform to the `ValueType` selected by its containing property
descriptor.

### 8.4 Value-type descriptors

Value-type descriptors classify values and identify their representation and
validation family. Specialized value categories provide additional structural
members, including:

- operators afforded by the value type;
- variants owned by enum value types;
- the element value type of value arrays; and
- constraints applicable to the value descriptor family.

An enum variant's required local `TypeName` is its canonical stored enum token. Variant keys resolve
descriptor identity and display names support presentation; neither substitutes for the token.
Tokens are exact, case-sensitive `MapString` values and must be unique within an effective enum
definition. Renaming a variant's local `TypeName` is therefore a value-affecting schema change and
does not rewrite persisted values.

Every `Variants` target must be a concrete variant descriptor. An abstract variant
never supplies a token, regardless of its describer; this enum-definition requirement
is independent of relationship endpoint compatibility. `Variants` is local, not inherited
through `Extends`. Enum ownership, variant reuse across enum versions, and variant key-prefix
evidence follow the [target-binding contract](relationship-constraints-design-spec.md#target-binding).

Value-constraint declarations and their evaluation are delegated to the
[value constraints design](value-constraints-design-spec.md)
and the descriptor-kernel semantic rules.

#### Safe integer value type

Core provides the concrete `SafeInteger.IntegerValueType`, described by
`MetaIntegerValueType.MetaValueType` and specializing
`MapIntegerValueType.IntegerValueType`. It represents integers in the inclusive
range `-9007199254740991..9007199254740991` (`-(2^53 - 1)..(2^53 - 1)`).
Every integer in this range is exactly representable by a JavaScript `number`.

The type attaches the Core-owned `SafeIntegerRange.NumericRangeConstraint`
instance through `Constraints`, configured with:

- `Minimum = -9007199254740991`;
- `MinimumIsInclusive = true`;
- `Maximum = 9007199254740991`; and
- `MaximumIsInclusive = true`.

This is a reusable constrained integer ValueType, using the existing
`IntegerValue` representation and numeric-range validation family. It introduces
no new scalar kind and does not restrict the general MAP integer type.
`SequencePosition` occurrence metadata uses this ValueType under the
[relationship ordering contract](relationship-constraints-design-spec.md#sequenceposition-values-and-assignment).
Its use does not license arbitrary properties on relationship occurrences.

### 8.5 Relationship descriptors

Every concrete relationship descriptor defines a direction with:

- exactly one source-type declaration;
- exactly one target-type declaration;
- target-binding policy;
- ordering policy;
- duplicate policy;
- definitional status;
- MembershipFixedAtFirstCommit on declared relationships;
- directional deletion semantics.

The [fixed-membership policy](relationship-constraints-design-spec.md#fixed-membership-at-first-commit)
defaults false locally and uses restrictive OR across relationship-descriptor specialization.
An ancestor's lock cannot be relaxed by a child. It governs membership across source versions,
independently of cardinality and whether an edit would otherwise create a successor.

For a declared relationship, `IsDefinitional` means that changing its authored
occurrences requires a new immutable version of the source holon. Target versions
follow their own lifecycle. When a constituent's key strategy requires a
declaring owner, the [publication rule](#declaring-owner-evidence) requires that
owner version to select the new constituent in the same Commit.

Directional cardinality is a configured `CardinalityConstraint` attached through the generic
`Constraints` relationship. Its minimum is required and its maximum is optional; an absent maximum
means unbounded, and no finite integer is reserved as an unbounded sentinel.
An inherited relationship descriptor inherits the effective cardinality constraints of its
ancestor. It need not restate one locally; a local cardinality-constraint attachment is valid only
when all effective constraints together admit a subset of the inherited relationship states.

Declared relationships and inverse relationships are separate descriptor holons. Every declared
relationship has one authoritative inverse, and every inverse identifies its declared relationship.
Source and target endpoint type declarations and deletion semantics are directional descriptor
members; cardinality is a directional constraint contribution. Inverse-direction behavior is explicit rather than
inferred by swapping or copying the declared direction.

For every pair, the inverse's effective source endpoint type declaration must equal the
declared descriptor's effective target endpoint type declaration, and its effective target
endpoint type declaration must equal the declared descriptor's effective source endpoint type declaration.
The two directions describe one occurrence graph with shared semantic
occurrence identity. Their cardinalities remain independent and are evaluated
per source in their respective directions.

Inverse occurrences are derived from authoritative declared occurrences and
materialized by commit. They do not represent virtual edges contributed by the
declared relationship's semantic inheritance. Pairwise deletion execution is
still proposed and is delegated to the relationship constraints and
relationship persistence specifications.

Relationship semantics beyond this structural surface, including target-binding
meaning and conformance, are delegated to the
[relationship constraints design](relationship-constraints-design-spec.md)
and the descriptor-kernel semantic rules. Persistence of relationship
occurrences is outside the type-system schema model.

### 8.5a Effective descriptor result schema

The runtime
[EffectiveHolonDescriptor contract](../core-runtime/descriptors/descriptors-design-spec.md#141-effectiveholondescriptor-canonical-definition)
requires a dedicated Descriptor Runtime Schema depending directly on Core, Dance,
and Commands. Existing
authoritative
`InstanceProperties`, `InstanceRelationships`, `AffordsDance`, `AffordsCommand`,
`ValidationBindings`, `Constraints`, and `InstanceKeyRule` RelationshipTypes
cannot be reused on a derived result: their source constraints and declaration
meaning concern authoritative types. Do not widen those endpoints to
accommodate derived state.

`EffectiveHolonDescriptor.HolonType`, `DerivedDescriptor.HolonType`, and
`EffectiveSchemaContribution.HolonType` are concrete Descriptor Runtime-owned
HolonTypes described by `MetaHolonType.MetaTypeDescriptor`.
EffectiveHolonDescriptor extends DerivedDescriptor; DerivedDescriptor and
EffectiveSchemaContribution extend `HolonType.TypeDescriptor`. Their instances are
ordinary sealed transient results, not type descriptors; they carry no `Extends`.
All three types select the existing explicit keyless rule. The EHD and contribution
types directly license their specialized relationships below, including all nine
effective collections; EHD also inherits the shared carrier contract in §8.5b.
They inherit ordinary Holon
structure and conform through normal schema validation despite being transient.
The persistent type definitions are Descriptor Runtime Schema Components; the derived
instances are not independently persisted schema Components.

For the following table, `E` means `EffectiveHolonDescriptor.HolonType`, `C` means
`EffectiveSchemaContribution.HolonType`. Cardinality is per source; every
listed declared relationship has a paired inverse with swapped endpoints and
`0..*` cardinality.

| Declared relationship | Source | Target | Cardinality | Inverse |
|---|---|---|---|---|
| `DescribedHolonType` | E | HolonType | `1..1` | `EffectiveHolonDescriptorFor` |
| `EffectiveInstanceProperties` | E | PropertyType | `0..*` | `PropertyInEffectiveHolonDescriptor` |
| `EffectiveInstanceRelationships` | E | DeclaredRelationshipType | `0..*` | `DeclarationInEffectiveHolonDescriptor` |
| `SingularNavigableRelationships` | E | RelationshipType | `0..*` | `SingularNavigableInEffectiveHolonDescriptor` |
| `PluralNavigableRelationships` | E | RelationshipType | `0..*` | `PluralNavigableInEffectiveHolonDescriptor` |
| `EffectiveAffordsDance` | E | DanceType | `0..*` | `DanceInEffectiveHolonDescriptor` |
| `EffectiveAffordsCommand` | E | CommandType | `0..*` | `CommandInEffectiveHolonDescriptor` |
| `EffectiveValidationBindings` | E | ValidationRule | `0..*` | `ValidationRuleInEffectiveHolonDescriptor` |
| `EffectiveConstraints` | E | Constraint | `0..*` | `ConstraintInEffectiveHolonDescriptor` |
| `EffectiveInstanceKeyRule` | E | KeyRuleType.HolonType | `1..1` | `KeyRuleInEffectiveHolonDescriptor` |
| `EffectiveContributions` | E | C | `0..*` | `ContributionOfEffectiveHolonDescriptor` |
| `ContributionCollection` | C | RelationshipType | `1..1` | `CollectionOfEffectiveContribution` |
| `ContributionMember` | C | HolonType | `1..1` | `MemberOfEffectiveContribution` |
| `ContributionDeclaredOn` | C | HolonType | `1..1` | `DeclarerOfEffectiveContribution` |

Descriptor-valued rows identify the logical target categories. Endpoint
declarations constrain those categories through their describing meta-types. The projected
`EffectiveInstanceKeyRule` preserves the selected rule instance and follows the
same target contract as `InstanceKeyRule`. A contribution's member must satisfy
the target contract of its identified source collection. `ContributionDeclaredOn`
identifies a member of the described HolonType's lineage.

`ContributionCollection` identifies the actual authoritative collection
RelationshipType (for example `ValidationBindings`), not its
`EffectiveValidationBindings` result counterpart. The authoritative vocabulary is
exactly `InstanceProperties`, `InstanceRelationships`, `AffordsDance`,
`AffordsCommand`, `ValidationBindings`, `Constraints`, and `InstanceKeyRule`.
Collection authority is independent of relationship direction: `AffordsDance`
and `AffordsCommand` are inverse relationship descriptors but authoritative
effective collections. Preserve those identities; do not translate them to
`DanceAffordedBy` or `CommandAffordedBy`. The composed
`navigable_relationships()` result does not
invent contribution provenance. The retained contribution schema vocabulary
does not prescribe allocation: EffectiveHolonDescriptor construction must not create
contribution Holons. Lightweight
computed occurrence records carry member, declaring descriptor, authoritative
collection identity, and local source position. Repeated candidate declarations remain present in the accumulated inherited
products and lightweight evidence until validation rejects them. Validated
schema is trusted to contain unique selected targets. They are not transported as contribution Holons; the constructed
result's `EffectiveContributions` collection is empty.

All endpoints follow the [describing-type compatibility rule](#10-endpoint-classification).

All result and contribution definitions, their relationship pairs, and the
`ContributionPosition` PropertyType belong to Descriptor Runtime Schema.
`EffectiveHolonDescriptor.HolonType.InstanceRelationships` directly includes both
`EffectiveAffordsDance` and `EffectiveAffordsCommand`, together with the other six
effective collections, the described-type link, and contribution link. No
externally authored `InstanceRelationshipFor` occurrences license this contract.
Descriptor Runtime depends directly on Core, Dance, and Commands; none of those
upstream schemas depends on Descriptor Runtime. The construction Dance, its
request/response definitions, implementation declaration, and request relationship
pair also belong to Descriptor Runtime, keeping the dependency graph acyclic.
An empty authoritative affordance collection produces an empty effective product;
the runtime package's schema dependencies are required when loading its contract.

All new declared pairs are definitional, Version-bound references to the
selected target definitions; none retargets to a newer lineage member or a
staged successor. Their inverse directions use the same Version binding.
`DescribedHolonType`, the singular key-rule result, and the contribution links
are unordered and disallow duplicate targets. `EffectiveContributions` is also
an unordered, duplicate-free set containing distinct contribution identities.
`SingularNavigableRelationships` and `PluralNavigableRelationships` are unordered
and allow duplicate targets, retaining contributed occurrences.

Each other effective collection relationship carries the same `IsOrdered` and
`AllowsDuplicates` policy as its authoritative source collection. These are
normal, explicit descriptor declarations in the owning package, not policies
dynamically inferred from a particular request. Its populated values accumulate selected declarations without read-time
duplicate checking or normalization. Validation enforces no local duplicate
targets or ancestor redeclarations for additive schema members; candidate
repetitions remain visible to that validation. Definitional status applies to the paired inverse
metadata as under existing pair rules; inverse directions are unordered and,
except for the duplicate-preserving navigation partition pairs, disallow duplicate
targets. All new pairs declare ordinary directional
`Block` deletion semantics and cardinality constraints. Defining their schema
pairs does not materialize inverse occurrences on persistent targets when a
transient result is built.

These result relationships describe derived output. They do not add entries
to the kernel inheritance table or declare new commitments on the result's
behalf. Direct inherited products preserve selected contributions without
deduplication; lightweight provenance identifies each declaring origin. The
collection's duplicate-free schema commitment is validated, not established by
read-time normalization.
Construction must allocate no contribution Holons and must expose no
provenance-allocation option at any public boundary. `EffectiveContributions`
remains empty; the contribution vocabulary does not imply instance allocation.
The wrapper contains only the self-resolving result reference, with no
`described_instance` field or corresponding schema relationship. Construction is a
projection and does not establish schema validity. In particular it can expose
zero or multiple distinct effective key-rule targets for diagnostic consumers;
the `1..1` schema contract remains enforceable by explicit validation and the
singular typed accessor still fails on a nonsingular result. Structural traversal
and target-eligibility failures remain construction errors.
The guest construction Dance and its request/response contracts belong to
Descriptor Runtime Schema and use the existing Dance infrastructure. Core, Dance,
and Commands acquire no dependency on the downstream runtime schema.

The prepared result also conveys compact final relationship-cache policy data:
exact source HolonType identity, relationship identity, name association, final
Reuse/Fresh/bounded-age policy, and any age parameter. The final schema encoding
must use ordinary holonic value/relationship and owner-aware transport machinery
without requiring one auxiliary holon per entry or host-side source graph reads.
Its identities and policy meaning are normative; concrete encoding is selected
during implementation. RelationshipType derived state owns policy computation;
HolonType metadata may project its resolved values without becoming a second policy
authority. Cache entries retain final policy for direct hit checks; an auxiliary
source-type/name table is not required. See the
[descriptor acquisition contract](../core-runtime/descriptors/descriptors-design-spec.md#146-guest-preparation-and-local-cache-policy).

Declared/inverse classification is not a public navigation direction field.
The two navigation partitions retain outbound descriptor references without
materializing their targets or allocating per-relationship projection holons.
Construction resolves direct directional CardinalityConstraints: an effective
maximum of one selects `SingularNavigableRelationships`; a finite maximum greater
than one or an omitted/unbounded maximum selects `PluralNavigableRelationships`.
An explicit maximum of zero selects neither partition. Its declaration remains
in the effective instance contract, permitting a relationship to be defined before
occurrences are allowed. Missing or malformed cardinality fails construction;
partitioning must not guess a default. Minimum values do not determine the partition.

The `navigable_relationships()` accessor composes singular then plural membership
without deduplication. These partitions are presentation conveniences, not an
additional schema authority. Instance availability still applies existing
committed/uncommitted lifecycle filtering to declared and inverse relationships.
Consumers may request either partition without traversing constraint targets on
the host. Internal structural preparation preserves the complete source navigation
identities and contribution origins, including maximum-zero declarations and the
original occurrence order, independently of presentation partition order.
Any classification needed for local cache or lifecycle decisions is prepared
internally. Unioning
one navigation identity discovered through several indexes does not normalize
repeated authored declarations out of an inherited product.

### 8.5b Shared derived descriptor carrier schema

`DerivedDescriptor.HolonType` supplies the common reference-backed carrier for
supported descriptor categories. Its runtime meaning and complete per-kind payload
inventory belong to [descriptor runtime §14.10](../core-runtime/descriptors/descriptors-design-spec.md#1410-derived-payload-inventory-by-descriptor-kind).
Carrier fields do not imply that every category supports every product.

| Declared collection | Target | Contents |
| --- | --- | --- |
| `DerivedLineage` | TypeDescriptor | Self-first resolved Extends lineage |
| `DerivedConstraints` | Constraint.HolonType | Ancestor-first inherited constraints |
| `DerivedValidationBindings` | ValidationRule.HolonType | Ancestor-first inherited validation bindings |
| `DerivedOperators` | OperatorType.HolonType | Ancestor-first operator affordances for ValueType |

All four collections are Version-bound, ordered, allow duplicates, and have
zero-or-more cardinality with paired inverses. Preserve occurrence order and
provenance; the runtime does not normalize inherited declarations.

Four required MapString properties encode runtime products: `DerivedOrigins`
(collection-aligned declaring-lineage indexes), `DerivedValueKind` (native-kind
projection), `DerivedInstanceTypeKind` (optional defining-anchor index or semantic
error), and `DerivedRelationshipPolicy` (direction and final membership policy or
semantic error). Required carrier encodings can represent an absent or unused
category product; they do not turn optional schema declarations into required ones.
Operational acquisition failures prevent successful publication.

EffectiveHolonDescriptor inherits the lineage and Instance TypeKind carrier fields.
Its specialized effective collections and `PreparedSchema` retain HolonType
semantics; unused generic category collections remain empty. This inheritance does
not add operator, native-value, or relationship-policy semantics to HolonType.

The registry retains HolonType products through `PreparedDescriptors` and other
supported category products through `PreparedDerivedDescriptors`. Exact source
identity comes from `DescribedHolonType` for HolonType and the first `DerivedLineage`
entry for other categories. Registry indexes are runtime lookup structures rebuilt
from these transported identities, not additional authoritative schema state.
Session and frozen-validation retirement metadata are private runtime state and
are not serialized carrier properties. Their ownership is prescribed by the
[space Session contract](../core-runtime/space-session-design-spec.md).

## 9. Instance Key Rules

A semantic key identifies a holon according to rules declared by its type. It
is distinct from the holon's immutable `HolonId` and from any storage-specific
identifier.

Key derivation strategies are described by concrete types under `KeyRuleType.HolonType`.
A selectable rule is an instance of a strategy type, such as a configured
`FormatRule` instance.

### 9.1 `InstanceKeyRule`

Holon types select the rule for their described instances through:

```text
(HolonType.TypeDescriptor)
  --InstanceKeyRule-->
(KeyRuleType.HolonType)
```

The relationship has cardinality `1..1`; the kernel assigns it the `Override`
inheritance rule.
Consequently, every type descriptor whose resolved Instance TypeKind is
`HolonType.TypeDescriptor` or one of its specializations has exactly one effective instance key
rule, supplied locally or by its nearest contributing ancestor. This includes abstract holon-type
anchors; `HolonType.TypeDescriptor` supplies the explicit keyless baseline.

`KeyRuleForInstancesOf` traverses materialized inverse occurrences to holon
types that explicitly populate `InstanceKeyRule`. It does not enumerate
descendant types that merely inherit the same effective selection through
`Override`. Selection semantics remain authoritative in the `InstanceKeyRule`
direction; finding every effective user requires effective-key-rule evaluation
over candidate types.

The selected rule governs holons described by the source type. It does not
govern the key of the source descriptor holon itself.

For example:

```text
Book.HolonType
  DescribedBy MetaHolonType.MetaTypeDescriptor
  InstanceKeyRule -> TitleAuthor.FormatRule
```

`TitleAuthor.FormatRule` governs books described by `Book.HolonType`. The key
of the `Book.HolonType` descriptor holon is governed by the effective instance
key rule of its describing type, `MetaHolonType.MetaTypeDescriptor`.

Ordinary holons and descriptor holons therefore use the same key-selection
model: find the holon's `DescribedBy` target, then use that type's effective
`InstanceKeyRule`.

Only holon types select instance key rules. Property values, value instances,
and relationship occurrences are not independent holons and do not have
independent semantic keys.

### 9.2 Explicit keylessness

`HolonType.TypeDescriptor` explicitly selects `Canonical.NoneRule`. Descendants inherit it through `Override` until they or
a nearer ancestor select a different instance. Keyless holons carry no semantic
`Key`. An empty string is an invalid key.

### 9.3 Descriptor keys

`MetaTypeDescriptor.HolonType` selects `Canonical.ExtendedTypeRule` as the
inherited baseline for descriptor holons. This makes a descriptor's semantic key a
consequence of the key rule selected by the descriptor's meta-type rather than
of a TDL declaration form or key suffix.

Under the current `ExtendedTypeRule`, changing the immediate `Extends` parent
changes the derived key for subsequently created descriptor versions. Because
`Extends` is definitional, this is a breaking schema change rather than a
key-stable internal refactor. An ordinary type with local name `Employee` whose
immediate parent has local name `Person` composes `Employee.Person`. More than one
immediate parent is a composition failure.

When an `ExtendedTypeRule` subject has no `Extends` parent, compose its local `TypeName` alone.
The canonical root `TypeDescriptor` therefore composes `TypeDescriptor`. This does not waive
structural conformance for another descriptor that requires an Extends parent.

Specialized meta-types may override that baseline. For example,
`MetaRelationshipType.MetaTypeDescriptor` selects the relationship key rule,
and `MetaEnumVariantValueType.MetaValueType` selects the enum-variant key rule.

The abstract anchors `EnumVariantValueType.ValueType` and
`MapEnumVariantValueType.EnumVariantValueType` are both described by
`MetaEnumVariantValueType.MetaValueType`. Concrete variants use that describing
type or a specialization. `EnumVariantRule` chooses the extended-type form only
when the subject's local `IsAbstractType` is true. It joins the anchor's local
`TypeName` and the immediate `Extends` parent's local `TypeName` with a dot.

A new concrete variant version requires an enum candidate in the same Commit
whose authored `Variants` occurrence selects that exact variant candidate.
The rule joins the declaring enum's final stored key and the variant's local
`TypeName` as `{EnumKey}.{VariantTypeName}`. Apply the
[declaring-owner evidence contract](#declaring-owner-evidence). Inherited enum
membership supplies no declaring-owner evidence. Enum successors may reuse
saved variant versions, preserving their stored keys.

### 9.4 Core key-rule families

The current Key Rule Schema defines reusable strategies for:

- type-name keys;
- schema-name keys;
- enum-variant keys;
- relationship descriptor keys;
- extended-type descriptor keys;
- described-type-qualified keys;
- configured constraint-instance keys;
- configured format keys;
- configured relationship-pair keys; and
- explicit keylessness.

Every strategy type, including `RelationshipPairRule.KeyRuleType`, belongs to the Core Key Rule
Schema. Configured instances belong to the schema that uses them; for example, the Theme schema
declares `ThemeTokenAssignmentPairRule.RelationshipPairRule`.

`KeyRuleType.HolonType` licenses the required `TypeName` instance property and
selects `Canonical.DescribedTypeRule`. Unless a strategy type selects another
rule through `Override`, its instances inherit that selection and use the key
form `{TypeName}.{StrategyTypeName}`. `StrategyTypeName` is the local `TypeName`
of the instance's direct `DescribedBy` target. For example,
`HolonSpaceNameRule.FormatRule` is a configured instance of
`FormatRule.KeyRuleType`. Strategy recognition uses describing-type identity
under [DS-KEY-002](descriptor-semantics-rules.md#ds-key-002-key-rule-target-compatibility).

Each concrete strategy that requires no configuration has exactly one canonical
instance with local `TypeName` `Canonical`. Core declares `Canonical.NoneRule`,
`Canonical.TypeNameRule`, `Canonical.SchemaNameRule`, `Canonical.EnumVariantRule`,
`Canonical.RelationshipRule`, `Canonical.ExtendedTypeRule`,
`Canonical.DescribedTypeRule`, and `Canonical.ConstraintInstanceRule`. Additional
named instances may be described by the same strategy type. `FormatRule` and
`RelationshipPairRule` require configuration.

`Canonical.DescribedTypeRule` is itself governed by the inherited selection.
Its two inputs are its local name `Canonical` and its describing type's local
name `DescribedTypeRule`. Composition reads those properties directly, so the
selection cycle requires reference resolution only.

`TypeKindRule.KeyRuleType` and its authored `TypeKind` input are retired from the Schema 2.0
corpus. A future key rule may deliberately consume a graph-derived Instance TypeKind identity, but
it must define that input and its key-stability consequences independently.

Configured format rules are ordinary holons. Their effective specification includes a
template string and an ordered `TemplateParameters` relationship to the
property descriptors whose values supply the template parameters.

`RelationshipPairRule` uses `TemplateString` and two required singular
selectors, `FirstKeyRelationship` and `SecondKeyRelationship`. Each selector
targets `MetaRelationshipType.MetaTypeDescriptor` and identifies the input
relationship by exact descriptor identity. The participants supply stored keys
in positions 0 and 1. Apply the
[pair template configuration rules](positional-string-template-spec.md#configuration-validity).
A declared selector must meet the
[ordinary relationship input requirements](#key-producing-relationship-inputs).
An inverse selector must identify a declaring-owner input through its paired
definitional, Version-bound declared relationship. A selector that fails
these requirements is a configuration error. Both participants must supply
an unambiguous key.

### 9.5 Constraint-instance keys

`Constraint.HolonType` selects `Canonical.ConstraintInstanceRule` as the
inherited `InstanceKeyRule` for configured constraint holons. The rule derives
the key of a constraint instance `C` from exactly two inputs:

```text
ConstraintKey(C) = ConstraintName(C) + "." + LocalTypeName(D(C))
```

`D(C)` is the constraint instance's direct `DescribedBy` target. It must be a
concrete descendant of `ConstraintType.HolonType`; `LocalTypeName(D(C))` is
that descriptor's own `TypeName`, not an ancestor name or a transitive
`DescribedBy` result. `ConstraintName(C)` is the required local string property
on `C`. It must be nonempty and NUL-free. Preserve its exact contents, including
dots and whitespace, and check the completed key against the semantic-key contract.
A constraint named `ExactlyOne`, described by `CardinalityConstraint.ConstraintType`, has
the key `ExactlyOne.CardinalityConstraint`.

The rule rejects a missing, duplicate, or invalid `ConstraintName` or a missing
or incompatible direct describing type. Duplicate composed keys are subject to
`DS-KEY-006`.

`ConstraintInstanceRule` is a fixed structural key resolver. It does not
evaluate a constraint, dispatch a validator, create a constraint identity, or
traverse a type's `Constraints` relationship. TDL authors both the instance key
and `ConstraintName`; lowering supplies the ordinary direct `DescribedBy` fact
from the instance's `type` clause and the loader/runtime verifies the result.
The descriptor runtime must register this resolver before a strict Core
bootstrap can validate constraint instances.

The descriptor-kernel semantic rules own effective key-rule resolution,
required-input validation, and key derivation. The TDL specification owns
validation of authored declaration keys and the `instance_keyrule` shorthand.

### 9.6 Key composition and identity contract

- **Keys and lineage.** Keys may change across versions. Persisted lineage identity comes from
  record-derived lineage-root metadata, never from keys or definition identity. A new lineage
  has a distinct assessment-local identity until its record exists.
- **Key-policy execution boundary.** Apply `DS-KEY-004` and `DS-KEY-005` to new immutable
  versions: `ForCreate` and `ForUpdateNewVersion`. Do not recompose or retrospectively apply a
  changed key policy to existing versions reused by `ForUpdateGraphOnly` or `ForUpdate`.
  Descriptor declarations still receive their applicable readiness checks.
- **Producer boundary.** Composition is read-only. An explicit writable-reference helper
  composes and sets a staged key. Loader imports preserve authored keys because those keys are
  also reference handles. Commit validates keys and never rewrites them.
- **Key comparison and shape.** Compare exactly, without normalization or case folding. Keyed
  results must be nonempty, NUL-free, and within the existing `MAX_CANONICAL_KEY_BYTES` limit.
  Do not duplicate or change that limit.
- **Property requiredness and key inputs.** Referencing a property in a key rule MUST NOT require
  its descriptor to declare `IsValueRequired true`, and MUST NOT change that property's
  requiredness. Property conformance and composition-input requirements are separate contracts.
  The selected key rule's declared semantics determine whether an absent input prevents
  composition or has an explicitly defined representation. Merely referencing an optional
  property does not automatically permit omission. Rendering an absent optional input MUST NOT
  populate or default the subject property, and does not excuse a missing required property.
  For example, the approved [PersonAgent name/key contract](../agent-spaces/agent-spaces-design-spec.md#222-approved-personagent-name-and-key-contract)
  uses the `NoneRule` strategy and requires no name rendering.
- **Positional templates.** The [Positional String Template Specification](positional-string-template-spec.md)
  defines the grammar, parameter checks, and canonical rendering. Key rules supply prepared inputs
  and apply the semantic-key contract to the rendered String.
- **Source-scope binding.** Within a package and its dependency closure, binding an authored key
  selects exactly one version. Two versions of one lineage still violate this source-binding
  requirement. Ordinary saved-key lookup selecting one applicable version does not prove this
  package-source uniqueness; assess the authored package/dependency scope independently.
  A static `map-schema` check verifies this binding against each Schema's transitive `DependsOn`
  closure in schema verification and CI; it checks authored provenance and selects no versions.
  Cross-schema qualification and key aliases require explicit schema policy.
- **Repository source uniqueness.** The repository's schema source is analyzed as one compilation,
  so its keys must be unique across the whole corpus, not only within each closure. The
  [TDL source packages](tdl/tdl-spec.md#source-packages-and-reference-binding) section defines
  the source package, the checked references and this policy.

#### Key-producing relationship inputs

Composition reads explicit properties licensed by the subject's effective
contract and relationship inputs specified by the selected strategy. An ordinary
relationship input is applicable, declared, singular, definitional, and Version-bound.
When a strategy consumes a related holon's key, it reads the stored key of the
exact selected version, including an explicitly selected staged candidate.
Producers recompose affected staged subjects after changing inputs. Composition
evaluates the supplied state without recursively composing related keys. A
relationship cycle alone is valid.

`ExtendedTypeRule` reads the immediate parent's local `TypeName`.
`RelationshipRule` reads the exact endpoint versions' stored keys. The extended-type
fallback for missing endpoints applies only to `DeclaredRelationshipType.RelationshipType`
and `InverseRelationshipType.RelationshipType`.

#### Declaring-owner evidence

The selected strategy triggers the publication rule by requiring a
declaring-owner input. It identifies the authoritative definitional,
Version-bound relationship that the owner authors to the subject. Shared
preparation and validation use the strategy and relationship descriptor
identities. Binding is exact in both directions. The forward occurrence identifies the exact
declaring version; native lineage metadata establishes logical-owner continuity. An ordinary
selected inverse is not a substitute for authored publication-cohort evidence.

A create or new immutable subject version requires an owner candidate in the
same Commit whose final authored occurrence selects the exact subject candidate.
The input is the declaring candidate's final stored key. Multiple declarations
must agree on owner lineage and key. Examples include enum `Variants` and
Theme `HasThemeTokenAssignment`.

A complete view covers all live candidates in the applicable publication
scope and their authored occurrences for the authoritative relationship.

- Commit uses the complete live assessment candidate set and its final authored occurrences.
- Standalone composition in a transaction uses the complete live publication candidates
  at composition time and their current authored occurrences.
- A tool outside a transaction must supply an explicit publication cohort with
  equivalent candidate identities and complete authored occurrences to assess this rule.

A complete view with no qualifying occurrence establishes missing evidence.
Conflicting owner lineages or keys make the input ambiguous. An incomplete view
makes composition unevaluable.

## 10. Endpoint Classification

Every relationship endpoint is a holon. Endpoint type declarations name type
descriptors, including abstract holon types used as polymorphic anchors.

An endpoint is tested through the lineage of its direct `DescribedBy` target.
The required type is admissible when that describing type is substitutable for
it. A descriptor holon follows the same rule: a relationship that intends to
admit property-descriptor holons, for example, constrains the endpoint through
the appropriate describing meta-type rather than through
`PropertyType.TypeDescriptor`.

The descriptor-kernel semantic rules define `TypeSubstitutable` and the
uniform endpoint-compatibility algorithm.

## 11. Abstract Descriptors

An abstract descriptor may:

- participate in `Extends`;
- provide inherited instance-contract declarations;
- serve as a polymorphic endpoint type when they may directly describe an
  endpoint holon; and
- participate in type queries and subtype classification.

An abstract descriptor may not directly describe a concrete runtime holon.

Abstractness does not create a blanket conformance exemption. Minimum enforcement is
member-specific: universally required members remain required, while a member explicitly defined
as concrete-only may relax its minimum for an abstract descriptor. For example, abstract
`PropertyType` need not select a concrete `ValueType` when that minimum applies only to concrete
property descriptors.

Any member an abstract descriptor supplies remains subject to the same binding, value, endpoint,
collection, maximum-cardinality, and constraint rules as a concrete descriptor. The descriptor
kernel owns the completeness policy and exact `DS-CONFORM-002` rule.

Abstract descriptors remain subject to universal structural invariants,
including explicit `DescribedBy`, schema membership, and optional-single-parent
acyclic `Extends`.

## 12. Kernel Inheritance Rules

Schema 2.1 uses one kernel-defined inheritance mechanism for populated
relationship members. Every relationship's effective values are resolved
according to the kernel-selected `InheritanceRule`; inheritance is not authored
descriptor state. The semantic role of a relationship determines the canonical
table entry that applies, not an author-supplied propagation mode.

Property-member inheritance is intentionally deferred until its corresponding
kernel rule table is specified. It is not defined by the relationship table's
local fallback.

### 12.1 Contract-declaration members

`InstanceProperties` and `InstanceRelationships` participate in inheritance
through the same kernel-defined mechanism as other populated descriptor
relationships. The `InheritanceRules` table assigns `Additive` to both,
causing inherited and local contract declarations to accumulate.

A subtype may add contract members but does not alter inherited declarations.

### 12.2 Other populated descriptor relationship members

Every applicable relationship member descriptor resolves an effective
inheritance rule that controls whether values populated through that member
participate in effective descriptor semantics across `Extends`.

The kernel defines three rules:

- `Local`: populated values remain local;
- `Additive`: inherited and local contributions accumulate; and
- `Override`: inspect the descriptor and then each parent in self-first order.
  The first locally populated target set wins and terminates the lookup; an
  unpopulated local member continues the search toward the root. `Override`
  does not imply an implicit clear of inherited values.

The `InheritanceRules` table assigns `Additive` to `InstanceProperties`,
`InstanceRelationships`, `AffordsCommand`, `AffordsDance`, `AffordsOperator`,
`ValidationBindings`, and `Constraints`; it assigns `Override` to
`InstanceKeyRule`; all other relationship members are `Local`. Inheritance does
not copy effective values into local descriptor state. Property-member rules
are deferred and must be added explicitly rather than inferred from this
fallback.

In particular, `Variants` is `Local`: a sub-enum declares its own variants.
Enum ownership and version reuse follow the
[target-binding contract](relationship-constraints-design-spec.md#target-binding).

`ValidationBindings` is licensed once through `MetaTypeDescriptor`'s inherited
`InstanceRelationships` contract. Its Core relationship pair is
`TypeDescriptor -[ValidationBindings 0..*]-> ValidationRule` with
`ValidationRule -[ValidationBindingFor 0..*]-> TypeDescriptor` as inverse. Concrete governed
descriptors may author forward occurrences; generic `TypeDescriptor` does not author a universal
binding occurrence.

### 12.3 Definitional constraints and validation commitments

`Constraints` and `ValidationBindings` are distinct additive declarative relationships on a type
definition:

```text
TypeDescriptor -[Constraints 0..*]-> Constraint
TypeDescriptor -[ValidationBindings 0..*]-> ValidationRule
```

A **constraint** is a configured, persistent invariant that participates in the definition of the
type to which it is attached. Its concrete `ConstraintType` defines the invariant's parameter
shape and semantic interpretation; the constraint holon carries reusable configuration that one or
more type definitions may adopt explicitly. A constraint is an ordinary holon and is itself
governed by the effective
specification of its `DescribedBy` type.

`ValidationBindings` names Commit obligations that are not represented by a configured
definitional constraint. It does not store a second copy of a constraint's parameters. The
[Validation Extension Schema Design Specification](../validation/validation-schema-design-spec.md)
owns `ValidationRule` identity, metadata, and execution-facing vocabulary.

The initial classification boundary is:

| Validation concern | Representation |
| --- | --- |
| Length, numeric-bound, value-array count, uniqueness, and other configured accepted-value invariants | `Constraint` holons attached through `Constraints` |
| Directional relationship cardinality | Configured `CardinalityConstraint` holons; `DS-CARD-001` remains the evaluation and diagnostic identity |
| Required-property presence, endpoint declarations, duplicate policy, ordering policy, definitional status, and deletion semantics | Descriptor structure evaluated by fixed validation rules or kernel semantics; not constraint holons in this design |
| `DS-STRUCT-*`, `DS-SCHEMA-*`, `DS-KIND-*`, `DS-CONTRACT-*`, `DS-BIND-*`, `DS-DEFAULT-*`, and `DS-KEY-*` | Fixed descriptor-kernel rules; selected rules may retain stable `ValidationRule` identities for diagnostics and dispatch, except `DS-SCHEMA-003`, which is exclusively a kernel/test invariant |
| PVL native representation, resource, lifecycle, and Integrity checks | Fixed descriptor-independent PVL rules |
| Transaction, agreement, Runtime Recognition, TrustChannel, and social checks | Contextual validation outside the generic definitional-constraint model |

This classification does not require every fixed rule to become a persisted `ValidationRule`
holon. It prevents a configured invariant from being split between descriptor properties and a
separate rule parameter model.

### 12.3.1 Rule packaging and provenance

`Rule.HolonType` is an abstract semantic family, not an instance-type-kind anchor. Its concrete
instances include `Constraint`, `ValidationRule`, and key-rule instances.
These ordinary holons author a required, non-definitional `RuleOf` relationship
to exactly one origin Schema. Canonical key-rule instances are Core Rules.
Their strategy descriptors belong to the Schema through `ComponentOf`.

```text
Rule -[RuleOf 1..1]-> Schema
Schema -[Rules 0..*]-> Rule
```

`RuleOf` is the sole authored direction. `Rules` is its derived/materialized inverse, as
`Components` is for an authored `ComponentOf` occurrence. `RuleOf` records package provenance;
it neither configures a rule nor participates in its semantic identity, key derivation, or
constraint evaluation. A rule may be referenced or adopted by types in another schema, but that
schema does not thereby co-own or re-home the rule. Moving `RuleOf` changes package provenance
only and requires the ordinary dependency and reference updates. `RuleOf` is Version-bound;
`Rules`, `ComponentOf` and `Components` are also Version-bound. Inverses preserve exact historical
source-version participation. A current roster or execution contract requires its explicit
selection/composition context; raw evidence is not automatically advanced.

`Constraints` is licensed once through `MetaTypeDescriptor`'s inherited
`InstanceRelationships` contract. Its Core relationship pair is
`TypeDescriptor -[Constraints 0..*]-> Constraint` with
`Constraint -[Constrains 0..*]-> TypeDescriptor` as inverse. Concrete governed descriptors may
author forward occurrences; generic `TypeDescriptor` does not author a universal constraint
occurrence.

`ConstraintType` declares the descriptor families to which it may be attached:

```text
ConstraintType -[ApplicableToDescriptorTypes 1..*]-> TypeDescriptor
TypeDescriptor -[HasApplicableConstraintTypes 0..*]-> ConstraintType
```

An occurrence is well formed only when the constrained descriptor is, or extends, one of the
applicability targets declared by the constraint's concrete describing type. Applicability
establishes where a constraint can be declared; it does not claim that the invariant can execute
without the bounded context required by its semantics. `ApplicableToDescriptorTypes` is the sole
authored authority. `HasApplicableConstraintTypes` is its paired inverse descriptor and its
occurrences are materialized for navigation; they are never independently authored or used to
infer applicability.

Effective constraints resolve through the kernel's existing `Additive` rule. A subtype retains
inherited contributions and may add a compatible constraint only when the resulting **combined**
effective definition preserves the inherited obligations. For example, a child of a string type
constrained to `3..80` may add a `minimum=10` or `maximum=40` length constraint. It may even add
a broader `1..100` constraint, which is valid but redundant because every effective constraint
must pass. It cannot remove the inherited `3..80` constraint or replace the complete effective
set with `1..100`, because that would relax the inherited definition.

The Core schema owns the generic constraint vocabulary, the generic relationship pairs, and every
constraint type used to define Core types. An extension may define a constraint type and attach it
to an extension-owned type or subtype under the ordinary direct-dependency and acyclicity rules.
It does not alter a Core type's authored commitments. An extension may also attach a reusable
constraint instance whose `RuleOf` origin is a schema it directly depends on; that adoption does
not transfer ownership, alter the constraint configuration, or re-home the rule.

Constraint configuration and attachment conformance bottom out in ordinary typed-holon
conformance plus fixed descriptor-kernel semantics. The model introduces no dynamic recursive
validator resolution and no dependency from PVL on descriptors or constraints.

The descriptor-kernel semantic rules own effective-value resolution, duplicate
elimination, provenance, cardinality evaluation, and error behavior.

### 12.4 Core constraint meta-model and initial vocabulary

The preceding relationships are not merely an extension point. Core defines the following
first-class schema model, which is the required representation for every configured
definitional invariant:

```text
Constraint instance
  -[DescribedBy 1]-> concrete ConstraintType

Applicable type descriptor
  -[Constraints 0..*]-> Constraint instance

concrete ConstraintType
  -[ApplicableToDescriptorTypes 1..*]-> TypeDescriptor
  -[InstanceProperties 0..*]-> configuration PropertyType
```

`Constraint` is an ordinary holon family. `ConstraintType` is the abstract descriptor family
whose concrete descendants describe constraint instances. The effective `InstanceProperties` and
`InstanceRelationships` of a concrete `ConstraintType` are the complete configuration contract
of its instances; a constraint's configuration is never split onto the descriptor it constrains
or onto a `ValidationRule` binding. `MetaConstraintType` is the Core meta-type that governs the
declaration of those concrete constraint types, including their applicability declarations.

Concrete value constraints are direct descendants of `ConstraintType.HolonType`.
`StringLengthConstraint.ConstraintType`, for example, owns its property contract and
Unicode-grapheme semantics without extending a legacy constraint family.
It is the `DescribedBy` target of a separately authored constraint instance
such as `DisplayName.StringLengthConstraint`.

Concrete constraints declare their actual descriptor-family targets: length for
`StringValueType.ValueType` and separately for `BytesValueType.ValueType`, numeric range for `IntegerValueType.ValueType`,
and item-count/uniqueness for `ValueArrayValueType.ValueType`. A deliberately
broad constraint may target `ValueType.TypeDescriptor`. Applicability uses
ordinary `Extends` lineage, not a second value-representation compatibility
check or capability taxonomy.

Core's initial concrete configured constraint vocabulary is deliberately small:

| Concrete `ConstraintType` | Constrained descriptor family | Configuration contract | Evaluation identity |
| --- | --- | --- | --- |
| `StringLengthConstraint.ConstraintType` | String value type | `Minimum`, `Maximum`, `MinimumIsInclusive`, `MaximumIsInclusive` | Unicode grapheme-cluster length semantics |
| `BytesLengthConstraint.ConstraintType` | Bytes value type | `Minimum`, `Maximum`, `MinimumIsInclusive`, `MaximumIsInclusive` | byte-length semantics |
| `NumericRangeConstraint.ConstraintType` | Integer value type | `Minimum`, `Maximum`, `MinimumIsInclusive`, `MaximumIsInclusive` | numeric-range constraint semantics |
| `ItemCountConstraint.ConstraintType` | Value-array type | `Minimum`, `Maximum`, `MinimumIsInclusive`, `MaximumIsInclusive` | item-count constraint semantics |
| `UniqueItemsConstraint.ConstraintType` | Value-array type | no configuration member; its attached presence is affirmative | value-array uniqueness semantics |
| `CardinalityConstraint.ConstraintType` | Declared or inverse relationship descriptor | inclusive `Minimum` and optional inclusive `Maximum` | `DS-CARD-001` |

For every bounded type in the first four rows, the two bounds are optional independently, at
least one is required, and an inclusivity field is required exactly when its associated bound is
present. A shared `PropertyType` can express only its own unconditional requiredness; it cannot
make one occurrence conditionally required within a particular constraint family. The concrete
constraint type's contract admits and types the configuration members, while
`DS-CONSTRAINT-003` is the sole authority for family-specific and conditional presence invariants.
No per-binding requiredness model is introduced.

There are no Core `MinimumLength`, `MaximumLength`, `MinimumValue`, `MaximumValue`,
`MinimumItems`, or `MaximumItems` constraint types in the target model.

Core also provides four reusable `CardinalityConstraint` instances:

| Constraint instance | Inclusive bounds |
| --- | --- |
| `ZeroOrMore.CardinalityConstraint` | `0..*` |
| `ExactlyOne.CardinalityConstraint` | `1..1` |
| `ZeroOrOne.CardinalityConstraint` | `0..1` |
| `OneOrMore.CardinalityConstraint` | `1..*` |

These instances are ordinary Core Rules whose `RuleOf` origin is the Core Schema. Any schema with
a direct dependency on Core may attach them to unrelated relationship-descriptor lineages without
transferring ownership or changing their configuration. This specification makes the shared
instances available for reuse but does not require their use or otherwise constrain when a schema
authors another `CardinalityConstraint` instance.

The static validator selected for a concrete `ConstraintType` interprets the configuration carried
by that instance. This is an implementation association owned by Core's descriptor-aware runtime,
not an authored `ConstraintType -[ValidationBindings]-> ValidationRule` relation and not dynamic
code loading. `ValidationRule` remains available for fixed and contextual obligations that are not
configured definitional constraints.

The normal authoring unit is consequently a named, potentially reusable instance plus each
explicit attachment. For example:

```text
DisplayName.StringValueType
  -[Constraints]-> DisplayName.StringLengthConstraint

DisplayName.StringLengthConstraint
  -[DescribedBy]-> StringLengthConstraint.ConstraintType
  Minimum = 1
  MinimumIsInclusive = true
  Maximum = 120
  MaximumIsInclusive = true
```

The source-language spelling may vary only where the TDL specification explicitly provides
syntax. It must always lower into this same authored constraint holon and explicit `Constraints`
occurrence; it must not synthesize an identity, ownership fact, or attachment from properties on
the constrained descriptor.

## 13. Required Properties and Defaults

### Property requiredness

A property's requiredness is its own `IsValueRequired` value; when absent, it is
the `DefaultValue` of the `IsValueRequired` member declared by the property's governing meta-type
(`MetaPropertyType.MetaTypeDescriptor` declares `false`). This is the ordinary absent-value default
rule applied to `IsValueRequired`, not inheritance, and is consistent with requiredness as a fixed
concrete declaration.
Abstract property families contribute constraints and bindings, not requiredness. The concrete
property selects its own single `ValueType` target.

### Defaults

`DefaultValue` is part of the property-descriptor structure. A default is valid
only when `IsValueRequired` is true.

The valid structural combinations are:

| Required | Default | Meaning                                |
|----------|---------|----------------------------------------|
| No       | Absent  | Omission represents absence            |
| Yes      | Absent  | Creation must supply a value           |
| Yes      | Present | Construction may populate the default; validation requires an explicit value |

An optional property with a default is invalid because omission would be
ambiguous between absence and default application.

Defaults are construction assistance, not read-time fallback state. The shared writable operation
attempts population on a best-effort basis; an interactive path may require confirmation or an
explicit value. The kernel validates actual explicit state, including omissions, without supplying
defaults. See the [population contract](../descriptors/layered-desc-arch.md#6-best-effort-default-population).

Once materialized, a default is ordinary explicit state. Changing a descriptor
default does not implicitly change previously created holons.

A property map alone does not distinguish an explicitly supplied value from an
identical value materialized from a default. If a workflow needs that distinction,
it must retain separate provenance; it cannot infer origin from the stored value.

A default must satisfy its effective value type, enum membership where applicable, and all
effective constraints. Assess the declaring definition even when no instance populates the property.
The semantic default and conformance rules are defined by the descriptor-kernel semantic rules.
Loader orchestration and TDL omission behavior belong to their delegated documents.

## 14. Schemas and Dependencies

A `Schema` holon identifies a logical collection of descriptor components.
Every descriptor version belongs to exactly one Schema version through exact ComponentOf;
Components is its exact inverse. RuleOf/Rules use the same exact pairing. Reusing a member version
in its permitted owning-schema evolution context must satisfy the owning membership contract;
no binding mode silently turns an exact owner into a lineage association.

Publishing a member successor adds that version's actual inverse occurrence and preserves the
predecessor's history. A Schema successor does not automatically inherit inverse membership:
saved cloning copies declared relationships, so membership in the new exact Schema must be
explicitly established. A member successor assigned to Schema B does not move its predecessor
from Schema A. Exact Schema membership access retains the actual historical version references;
it is not a LatestSettled projection.

Schema evolution still owns composition, carrying members forward, membership removal/moves and
rule-version selection. Ordinary effective inverse navigation can select a member lineage and
filter exact participation, but does not define an adopted Schema roster. EU configuration,
package provenance and Home Space stewardship remain distinct contracts.

A Schema and every descriptor in its `Components` collection are stewarded in one MAP Space. This
is the **Schema locality invariant**: the owning Space is the authoritative location for changing
the Schema aggregate and its component descriptors. It does not make the Schema a closed semantic
island. A descriptor may hold ordinary semantic references to descriptors or other holons owned by
another Schema or Space when the dependency rules below are satisfied.

The intended containment hierarchy is `Space -> Schema -> Module -> Type`. Schema Modules are an
intended level of that hierarchy whose implementation is deferred; they are not absent from the
target architecture. Until they are implemented, a Schema's `Components` collection holds its type
descriptors directly, and this specification's locality and dependency rules are stated at the
Schema level. Introducing Modules refines where a descriptor sits within its owning Schema; it
does not change the Schema locality invariant above or the Space-level stewardship boundary.

Cross-Space semantic references do not imply that the remote Space participates in the local
Schema transaction, and they do not guarantee immediate materialization of a remote inverse.
Schema ownership and relationship occurrence persistence are separate concerns; the latter is
defined by the
[Relationship Occurrence Persistence Design Specification](../transactions/relationship-persistence-design-spec.md).

A schema may declare `DependsOn` relationships to other schemas whose
definitions are required for reference resolution and validation. Schema
dependencies are directed from the dependent schema version to the exact
schema version it consumes. The `DependsOn` graph is acyclic: a schema must not
depend on itself, and no dependency path may return to its starting schema.
This permits schema versions to be released and bound in dependency order
without requiring every member of a mutually dependent group to be versioned
as one unit.

For descriptor components `A` and `B` owned respectively by distinct schemas
`S` and `T`, every authored reference from `A` to `B` requires a direct
`S DependsOn T` declaration. Transitive reachability of `T` through another
dependency does not replace that declaration. The direct edge records the
versioned contract actually consumed by `S`; reference resolution operates
over the resulting transitive dependency closure. The same direct-dependency obligation applies
to authored references from Rule subjects. Check the staged subject's references using exact
ownership as supporting evidence; do not discover active heads or reassess all Schema members.
Schema dependency removal has a distinct impact-validation scope that must be specified explicitly.

Authored source and staged definitions are checked against one reference surface, defined in
[TDL source packages and reference binding](tdl/tdl-spec.md#source-packages-and-reference-binding).
Ownership references (`ComponentOf`, `RuleOf`) establish a definition's Schema rather than consume
another Schema's contract, so they require no `DependsOn`. `Predecessor` is version ancestry
recorded by infrastructure, not a semantic reference, and creates no dependency obligation. A
static `map-schema` check verifies repository source for closure binding, direct dependencies and
acyclicity. At runtime,
[DS-SCHEMA-002](descriptor-semantics-rules.md#ds-schema-002-declared-cross-schema-dependencies)
enforces direct dependencies for staged Components and Rules, and
[DS-SCHEMA-001](descriptor-semantics-rules.md#ds-schema-001-acyclic-schema-dependencies) enforces
acyclicity.

Multiple TDL files may contribute components to the same schema holon. Forward
and circular references among those components are within-schema references,
not schema-dependency cycles. The loader may resolve them together using
multiple passes without weakening the acyclic `DependsOn` invariant.

Logical ownership and physical source placement are separate:

- each component owns the meaning and behavioral documentation of its schema
  concepts; and
- all authoritative MAP schema TDL files remain physically centralized in
  `map-holons/schema-src` to support imports and corpus-wide loading.

The planned `schema-catalog.md` will map logical schema identities, owning
components, dependencies, and TDL source files without duplicating their
declarations.

## 15. Extension Schemas

The structural model applies equally to MAP Core schemas and Extension
Schemas. An Extension Schema may define new descriptors and may extend types
owned by MAP Core or by another extender, subject to schema dependency and
extension-compatibility rules.

Extension Schemas do not receive a different descriptor hierarchy, conformance
model, or runtime representation. Cross-schema ownership, compatibility,
versioning, and evolution rules belong in the planned
`extension-schema-design.md`.

## 16. Structural Invariants

A valid Schema 2.0 graph has the following structural shape. The descriptor-kernel rule index owns
the exact independently testable validations and error behavior.

1. Every holon has exactly one `DescribedBy` target.
2. Every direct describing type is concrete and compatible with the holon's graph-defined role.
3. Every holon has at most one direct `Extends` parent.
4. Every descriptor lineage is acyclic and terminates at the unique descriptor root,
   `TypeDescriptor`.
5. `MetaTypeDescriptor.HolonType` extends `HolonType.TypeDescriptor` and roots the meta-type branch.
6. `RelationshipType.TypeDescriptor` roots the declared and inverse relationship categories.
7. `IsDescriptor(H)` follows from `TypeDescriptor` membership in `L(H)`; no authored descriptor flag
   or declaration form determines it.
8. `DefinesInstanceTypeKind` is a local, required Boolean descriptor property with default `false`
   and the kernel's `Local` inheritance rule.
9. Every Instance TypeKind anchor is abstract. `TypeDescriptor` defines no Instance TypeKind; every
   other descriptor resolves one nearest anchor in its lineage.
10. A descriptor's describing meta-type is compatible with the category paired to its nearest
    Instance TypeKind anchor. Ordinary holons are described by compatible descendants of
    `HolonType.TypeDescriptor`.
11. Self-description is valid only when the ordinary describing-type compatibility and conformance
    rules hold. `DescribedBy` has no transitive-closure semantic.
12. `InstanceProperties` target property descriptors and `InstanceRelationships` target declared
    relationship descriptors.
13. The kernel inheritance table assigns `Additive` to `InstanceProperties`,
    `InstanceRelationships`, `AffordsCommand`, `AffordsDance`,
    `AffordsOperator`, `ValidationBindings`, and `Constraints`.
14. The Core `InstanceKeyRule` relationship descriptor declares cardinality `1..1`; the kernel
    inheritance table assigns it `Override`.
15. Every descriptor belongs to exactly one schema through `ComponentOf`.
16. Every holon type resolves exactly one effective `InstanceKeyRule`; keylessness uses the explicit canonical
    `NoneRule` instance.
17. Every concrete property descriptor selects exactly one compatible value type, and a default may
    be declared only for a required property.
18. Every concrete relationship descriptor defines one source, one target, collection policy, and
    directional deletion semantic; its effective constraints include applicable directional
    cardinality constraints.
19. Every declared relationship and inverse relationship are bijectively paired and have mirrored
    effective endpoints; directional cardinalities may differ.
20. Property and relationship member names derive from required local `TypeName` values, occupy
    separate namespaces, and bind to resolved descriptor identities before conformance.
21. A persisted key and a materialized default are explicit historical state; later schema changes
    do not retroactively recompute them.
22. The versioned schema `DependsOn` graph is a DAG, and every direct cross-schema descriptor
    reference is covered by a direct dependency edge.
23. Exact identities, member inventories, values, and anchor designations come from the authoritative
    TDL corpus rather than generated JSON, runtime DTOs, or local names repeated in this spec.

## 17. Related Documents

- [`map-type-system.md`](map-type-system.md) provides the conceptual overview.
- [`descriptor-semantics-rules.md`](descriptor-semantics-rules.md)
  defines representation-neutral computation and validation.
- [`tdl-spec.md`](tdl/tdl-spec.md) defines the schema authoring language.
- [`value-constraints-design-spec.md`](value-constraints-design-spec.md)
  defines the value-constraint model.
- [`relationship-constraints-design-spec.md`](relationship-constraints-design-spec.md)
  defines specialized relationship constraints.
- [`layered-desc-arch.md`](../descriptors/layered-desc-arch.md) defines the
  construction, completion, and descriptor-kernel integration layers.
- [`document-role-manifest.md`](../document-role-manifest.md) defines document
  ownership and scoped authority.
