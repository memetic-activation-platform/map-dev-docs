# Descriptor-Kernel Semantic Rules (v2.0.2)

This document defines the representation-neutral semantics of the Schema 2.0 descriptor kernel.
It is organized around the four jobs assigned to the kernel:

1. validate descriptor semantics;
2. compute effective semantic inheritance;
3. compute effective specifications and contracts; and
4. validate holon conformance.

The shared Holon Validator is the reusable validation entry point. It selects validation scope and
context, coordinates applicable rules, accumulates violations, and invokes the descriptor kernel
for the computations and predicates defined here. The validation framework must not independently
reimplement these semantics. The [Commit validation specification](../validation/commit-validation-design-spec.md)
owns that operation's triggers, traversal, activation and enforcement; this document owns the
semantic conditions it consumes.

Callers supply an explicit holonic representation. How that representation was authored,
transported, completed, or staged is outside the kernel's semantic authority.

```text
Explicit Holonic Representation
        |
        v
Holon Validator
    - select validation scope and context
    - coordinate applicable rules
    - accumulate validation results
        |
        v
Descriptor Kernel
    - validate descriptor semantics
    - compute effective semantic inheritance
    - compute effective specifications and contracts
    - validate holon conformance
```

Construction may attempt descriptor-defined defaults on a best-effort basis. Kernel validation
assesses the resulting explicit representation, including any omissions; it does not transform it
or supply fallback values. See the [materialization boundary](#62-default-materialization-boundary).

## 1. Shared Definitions

### 1.1 Notation

Each formal term declares a semantic signature using `Input -> Output`. A term returning `Boolean`
is a predicate and is defined with **iff**. A value-producing function is defined with `=`. These
are semantic result types, not Rust API signatures.

Named computations define products the kernel must derive. Stable rule IDs identify conditions the
kernel must explicitly validate. Explanatory text supplies motivation and consequences without
creating a second version of the computation or rule.

Rule IDs use `DS-<AREA>-<NUMBER>`. Moving a rule does not change its ID, and a retired ID is not
reused. The index in Section 7 catalogs independently testable semantic requirements; it does not
report implementation or activation status.

### 1.2 Describing Type

For every holon `H`:

    D : Holon -> Holon

    D(H) = the unique target of H.DescribedBy

Holons are self-describing in the MAP sense: each holon selects the holon type descriptor governing
its conformance through `DescribedBy`.

A descriptor may be self-describing when it satisfies the same compatibility and conformance rules
as every other descriptor. Core Schema 2.0 authors `MetaHolonType.MetaTypeDescriptor` as
self-describing.

No semantic rule follows `DescribedBy` transitively. If `D(H) = H`, contract computation still
terminates because effective products are computed before conformance is evaluated. Selecting the
already computed contract of `H` does not recursively validate `H`.

### 1.3 Extends Lineage and Descriptor Classification

For every holon `H`:

    parent : Holon -> Optional<Holon>

    parent(H) = the optional unique target of H.Extends

The `Extends` lineage `L` of holon `H`, written `L(H)`, is:

    L : Holon -> Sequence<Holon>

    L(H) = [H, parent(H), parent(parent(H)), ...]

The lineage is self-first and ends when a holon has no parent. Therefore:

    L(H) = [H], when parent(H) is absent

Descriptor classification is derived from that lineage:

    IsDescriptor : Holon -> Boolean

    IsDescriptor(H) iff L(H) contains a member with the TypeDescriptor role

This avoids a separate descriptor-kind flag. `TypeDescriptor` is a descriptor because its lineage
contains itself. An ordinary holon without `Extends` has lineage `[H]` and is not a descriptor.

Core roles are recognized by the record keys of definitions reached through bound references,
under the [Core role-recognition policy](../validation/commit-validation-design-spec.md#35-core-role-recognition).
The subject *is* `TypeDescriptor` only when its own key is `TypeDescriptor`; a lineage *contains*
that role when one of its members has that key. Role recognition does not resolve a separate root
or replace the exact definitions in the lineage. Ordinary substitutability and definition
comparisons below retain exact identity.

For type descriptor `T` and required type descriptor `R`:

    TypeSubstitutable : (TypeDescriptor, TypeDescriptor) -> Boolean

    TypeSubstitutable(T, R) iff R is a member of L(T)

`TypeSubstitutable(T, R)` expresses type substitutability. It does not mean that `T` conforms as
an instance of `R`; the contract governing `T` itself is selected through `D(T)`.

Runtime descriptor wrappers apply the same classification rule. Each wrapper
`W` declares one required descriptor category:

    CategoryAnchor : RuntimeWrapper -> TypeDescriptor

For example, `CategoryAnchor(PropertyDescriptor)` is
`PropertyType.TypeDescriptor`. A wrapper may narrow descriptor `T` only when:

    WrapperAdmissible : (Holon, RuntimeWrapper) -> Boolean

    WrapperAdmissible(T, W) iff TypeSubstitutable(T, CategoryAnchor(W))

This is a runtime-facing consequence of `TypeSubstitutable`, not a second graph-classification system.
Wrapper inventory, APIs, and encapsulation remain core-runtime concerns.

### 1.4 Abstract Descriptors

For every holon `H`:

    IsAbstract : Holon -> Boolean

    IsAbstract(H)
        iff
    IsDescriptor(H)
        and
    the unique effective IsAbstractType value of H is true

Construction attempts may materialize the required default of `false` for applicable descriptors.
An omission remains subject to required-property validation. Only descriptor holons can be abstract.

### 1.5 Instance TypeKind

Every type descriptor defines semantics for instances, but those instances do not all have the
same representation kind. A holon type describes holons, a property type describes property
occurrences, a declared relationship type describes declared relationship occurrences, and a
value type describes values. Dance, Command, and Operator are more specialized kinds of holon.

In simple terms, a meta-type says what a type definition must look like. An Instance TypeKind
anchor says what kind of instances that type defines. A descriptor holon needs both facts, and they
come from its two axes rather than from one flattened hierarchy.

The authored Boolean property `DefinesInstanceTypeKind` marks the descriptor anchors that
establish those kinds. It is declared by `MetaTypeDescriptor` because it is available on every
type descriptor. The kernel assigns that property the `Local` rule: an anchor designation is local
to the descriptor on which it is populated and is never inherited as a Boolean value.

For every descriptor holon `T`:

    IsInstanceTypeKindAnchor : Holon -> Boolean

    IsInstanceTypeKindAnchor(T)
        iff
    IsDescriptor(T)
        and
    T has the unique local explicit DefinesInstanceTypeKind value true

Construction attempts may materialize the required default `false` when no value is present.
The kernel does not infer an anchor from a default, abstractness, a local name, a TDL declaration
form, or a Rust enum.

For every descriptor holon `T`, define:

    InstanceTypeKind : Holon -> Optional<Holon>

    InstanceTypeKind(T)
        =
    the first IsInstanceTypeKindAnchor in the self-first lineage L(T), when one exists

The result is a descriptor identity, not a string label. A more specific anchor may extend another
anchor. For example, `DanceType.HolonType` can define a Dance kind while extending
`HolonType.TypeDescriptor`; Dance instances are therefore specialized holons.

`TypeDescriptor` intentionally has no `InstanceTypeKind`. It is the abstract root that unifies the
descriptor hierarchy, not a type that directly describes a representation kind. Every other
descriptor obtains a kind anchor from its lineage. Meta-types do not define another representation
kind merely because they are meta-types: their nearest anchor is normally
`HolonType.TypeDescriptor`, because type descriptors are themselves holons.

An anchor must be abstract. It classifies a representation family and may be extended, but it must
not directly describe runtime instances. Concrete descendants describe instances of the kind
selected by their nearest anchor.

When a runtime `InstanceTypeKind` or legacy `TypeKind` value is exposed, it is a derived projection
of the resolved anchor identity. It is not authored descriptor state or an independent source of
classification truth.

### 1.6 Describing-Category Pairing

Every descriptor has two classifications with different jobs:

- `L(H)` determines what kind of descriptor `H` is; and
- `L(D(H))` determines the contract that `H` itself must satisfy.

Those classifications cannot vary independently. Otherwise a property descriptor could select a
holon meta-type and avoid the property-descriptor contract, or a holon-type descriptor could select
an unrelated property meta-type.

The expected pairing is derived from the authored graph rather than from a kernel table of known
descriptor categories. `InstanceTypeKind(H)` supplies the explicit category designation; the
kernel does not use abstractness as a proxy for it. An extension schema can add an instance kind
and its meta-type pairing without adding that category to kernel code.

For every holon `H`:

    RequiredDescribingCategory : Holon -> ExactDefinition | CoreRole

    RequiredDescribingCategory(H)
        =
    CoreRole(MetaHolonType.MetaTypeDescriptor), when H's own key is TypeDescriptor
    ExactDefinition(D(InstanceTypeKind(H))),    when IsDescriptor(H)
                                                   and InstanceTypeKind(H) is present
    CoreRole(HolonType.TypeDescriptor),        otherwise

For a descriptor with an instance-kind anchor, following that anchor's `DescribedBy` relationship
identifies the paired meta-type category. Thus:

    RequiredDescribingCategory(Title.PropertyType)
        =
    ExactDefinition(D(PropertyType.TypeDescriptor))
        =
    ExactDefinition(MetaPropertyType.MetaTypeDescriptor)

`Title.PropertyType` must be described by that meta-type or a subtype so that the descriptor itself
receives the property-descriptor contract.

`TypeDescriptor` is the one root exception. It defines no instance kind and is required to be
described by `MetaHolonType.MetaTypeDescriptor`, the concrete meta-type for holon-type descriptor
holons. This is an independent role expectation: it is never inferred from whichever describer
the root already selects. That describer's lineage must contain the required role.

`HolonType.TypeDescriptor` is the fixed default category role. It answers what may
describe an ordinary holon. The set of concrete holon types remains extensible because any
descriptor whose lineage contains that role is admissible. For an exact category supplied by an
instance-kind anchor's actual describer, compatibility instead requires that exact definition in
the governing lineage; key equality alone is insufficient.

### 1.7 Effective Specification and Contract

A type descriptor's **effective specification** is the complete set of semantics it imposes on
its instances after resolution across its own lineage. It includes, as applicable:

- the `InstanceTypeKind` of its instances;
- the properties and relationships those instances may or must populate;
- the effective key rule for holon instances;
- inherited affordances such as Commands and Dances; and
- other descriptor members selected by the kernel inheritance table for descendants.

This document uses **instance contract** more narrowly for the property and relationship member
declarations against which populated instance state is validated. The contract is part of the
effective specification; it is not a synonym for every inherited semantic product.

This distinction keeps the two axes clear:

- `L(D(H))` determines the effective specification to which `H` must conform; and
- when `H` is itself a type descriptor, `L(H)` determines the effective specification that `H`
  imposes on the instances it describes.

### 1.8 Contract Members and Binding

A holon's populated state and its conformance contract refer to members differently:

- populated properties and relationships are organized under compact names such as `Title` and
  `AuthoredBy`; and
- the contract contains references to descriptor holons such as `Title.PropertyType` and the
  declared `AuthoredBy` relationship descriptor.

Property values and relationship instances are not holons and do not carry `DescribedBy`. Their
characteristics must be discovered through the owning or source holon. At runtime, the source
holon's `HolonDescriptor` looks up the populated member in the effective contract and returns the
descriptor whose effective definition governs it.

An instance-contract member is identified by resolved descriptor identity:

- the referenced property descriptor for an instance property; or
- the referenced relationship descriptor for an instance relationship.

Names are the representation-level means of selecting those descriptors from a contract. They do
not replace descriptor identity after binding.

`PropertyMemberName` and `RelationshipMemberName` are member-navigation names,
not descriptor keys and not global relationship-type names. The same local
relationship member name may therefore identify distinct relationship
descriptors when those descriptors belong to separate effective conformance
contracts. A navigation surface that exposes both descriptors must use distinct
member names unless the navigation API is explicitly qualified by descriptor
identity.

For a property descriptor `P` and declared relationship descriptor `R`:

    PropertyMemberName : Holon -> PropertyName
    RelationshipMemberName : Holon -> RelationshipName

    PropertyMemberName(P)
        =
    the PropertyName formed from P's required local TypeName

    RelationshipMemberName(R)
        =
    the RelationshipName formed from R's required local TypeName

`TypeName` is used because it supplies the semantic name populated on a holon. `Key` instead
locates or references the descriptor holon before resolved identity is available. For example:

    contract declaration:    InstanceProperties -> Title.PropertyType
    populated property:      Title -> "The Dispossessed"

`Title.PropertyType` is the descriptor lookup key. `Title` is the property name. Binding resolves
the latter to the descriptor identity and validation consumes its effective definition.

Keys may incorporate category, immediate parent, or relationship endpoints. Such information is
useful for resolving descriptors but does not belong in member syntax. After resolution, semantic
validation uses descriptor identity and does not repeatedly interpret the key.

Property and relationship names occupy separate namespaces. Within each namespace names are exact,
case-sensitive `MapString` values. The kernel performs no case folding or Unicode normalization.

### 1.9 Enum Members and Tokens

Enum values are stored as scalar `BaseValue::EnumValue` tokens, not as self-describing holons or
references to enum-variant descriptors. Validation therefore needs one canonical token by which a
stored value selects a variant from its governing enum value type.

For every enum-variant descriptor `V`:

    EnumMemberName : Holon -> MapString

    EnumMemberName(V)
        =
    the MapString formed from V's required local TypeName

The runtime representation is `BaseValue::EnumValue` carrying that exact string token.
Keys, qualified keys, display names, case-folded strings, and normalized spellings do not
substitute for tokens.

The local `TypeName` is the semantic value token. The variant's key identifies and resolves the
descriptor holon; display names are presentation metadata. Neither the key, a qualified key suffix,
nor any display name participates in enum-value matching.

## 2. Job One: Validate Descriptor Semantics

### 2.1 Purpose

Descriptors are executable schema. Before their declarations can govern another holon, the kernel
must establish that their graph structure, classification, and effective definitions are coherent.

Some checks in this job are structural prerequisites for all later computation. Others consume the
effective products defined in Jobs Two and Three. Section 6 states the evaluation order without
duplicating the rules here.

### 2.2 Structural Graph Validity

#### DS-STRUCT-001: Exactly one describing type

For every holon `H`, the explicit representation must contain exactly one `DescribedBy` target.
Zero targets and multiple targets are distinct violations.

#### DS-STRUCT-002: At most one direct parent

For every holon `H`, the explicit representation must contain at most one direct `Extends` target.

#### DS-STRUCT-003: Acyclic Extends lineage

No resolved holon identity may occur more than once while traversing `L(H)`. This check is evaluated
only along paths for which the next parent is unique.

#### DS-STRUCT-004: Extends lineage terminates at TypeDescriptor

For every holon with a direct `Extends` parent, the final holon in its finite lineage must be the
member with record key `TypeDescriptor`. Termination is checked only for completed parented
lineages (`len > 1`); an ordinary holon with no `Extends` parent has a valid one-member lineage.

These checks establish the assumptions used by `D(H)`, `parent(H)`, `L(H)`, and every later product.
A malformed or inaccessible lineage does not yield a partial semantic result.

`TypeDescriptor` is the abstract root of the unified descriptor hierarchy.
`HolonType.TypeDescriptor` is the branch for descriptors whose instances are holons.
`MetaTypeDescriptor.HolonType` extends that branch and roots the meta-type hierarchy.
`RelationshipType.TypeDescriptor` roots the common declared and inverse relationship branches.

#### DS-STRUCT-005: TypeDescriptor is the unique descriptor root

Any lineage member with the `TypeDescriptor` role must have no direct `Extends` parent. This
root-has-parent check is separate from termination. Every other descriptor has a finite lineage
that contains that role. A holon whose lineage does not contain it is not treated as a
descriptor merely because it has a descriptor-like name, properties, or describing type.

### 2.3 Relationship-Specific Cycle Policy

Cycle policy belongs to the relationship being traversed:

- `Extends` is acyclic because inheritance requires a finite ancestor order.
- `DescribedBy` is single-valued but not transitively interpreted. Self-description and other
  `DescribedBy` cycles do not create semantic recursion.
- schema `DependsOn` is acyclic. Multi-pass loading resolves forward and circular references among
  components of one schema; it does not make mutually dependent schema versions independently
  versionable.
- inverse pairing and application relationships may form cycles unless their own descriptors
  prohibit them. Traversals over such cycles use bounded identity-based visitation.

#### DS-SCHEMA-001: Acyclic schema dependencies

The versioned schema `DependsOn` graph must be acyclic. Evaluate the exact Schema versions linked
by `DependsOn`; `Components` and `Rules` are not inputs to this cycle check.

#### DS-SCHEMA-002: Declared cross-schema dependencies

Every authored cross-schema reference must be covered by a direct `DependsOn` edge from the
source component's schema to the target component's schema. Transitive reachability is sufficient
for lookup but does not replace that declaration.

The subject is the exact staged Component or Rule whose authored references are checked. Its
owning Schema, referenced definitions, and their owning Schemas supply evidence; following them
does not make them additional validation subjects. No lineage-head discovery or whole-Schema
member scan is implied. Removing a Schema dependency requires a separately specified impact scope;
it does not broaden this subject-local check into database-wide validation.

#### DS-STRUCT-006: Concrete property definitions are leaves

An `Extends` edge whose parent is a property descriptor is permitted only when that
parent has local `IsAbstractType` equal to `true`. A concrete property descriptor
must not be extended, even by an abstract child or by a child that repeats the same
property name, requiredness, and ValueType. Abstract property families may extend
other abstract property families, and concrete properties may extend an abstract
family, including `PropertyType.TypeDescriptor`.

This rule applies to the exact parent definition selected by the edge. It does not
change member inheritance policies, infer abstractness from ancestry, or prohibit
concrete parents in other descriptor categories. Missing or malformed parent
abstractness is an unresolved prerequisite, not permission to extend the parent.

#### DS-SCHEMA-003: Kernel inheritance-rule table

Inheritance policy is a kernel semantic, not authored descriptor state. The
kernel's canonical `InheritanceRules` table assigns:

- `Additive` to `InstanceProperties`, `InstanceRelationships`,
  `AffordsCommand`, `AffordsDance`, `AffordsOperator`, `ValidationBindings`, and
  `Constraints`;
- `Override` to `InstanceKeyRule`; and
- `Local` to every other member, including every property and every
  relationship not explicitly listed above.

The table is keyed by canonical `CoreRelationshipTypeName` for its non-local
entries. A Core implementation must cover every listed relationship in unit
tests and prove the local fallback. The Core Schema corpus does not author or
validate inheritance-policy values.

`DS-SCHEMA-003` is exclusively a kernel invariant. It remains a stable normative
`DS-*` identity for diagnostics and test traceability, but it is not represented
by a `ValidationRule`, discovered through `ValidationBindings`, or dispatched
through the validation registry. Exhaustive kernel unit tests must name every
non-local entry above and a member that proves the `Local` fallback.

### 2.4 Describing-Type Compatibility

Describing-type compatibility preserves the graph-defined distinction between ordinary holons and
descriptor holons while pairing each descriptor category with the correct meta-type contract.

    IsMetaType : Holon -> Boolean

    IsMetaType(T)
        iff
    L(T) contains a member with the MetaTypeDescriptor.HolonType role

    DescribingLineagesCompatible : Holon -> Boolean

    DescribingLineagesCompatible(H)
        iff
    (IsDescriptor(H) iff IsMetaType(D(H)))
        and
    RequiredCategoryMatches(L(D(H)), RequiredDescribingCategory(H))

`RequiredCategoryMatches` requires exact definition membership for `ExactDefinition(R)` and
role membership for `CoreRole(R)`, as defined in §1.6.

The first clause requires descriptor holons, and only descriptor holons, to be described by
meta-types. The second clause applies the category selected by `RequiredDescribingCategory(H)`:
the graph-derived meta-type pairing for a descriptor, or the fixed
`HolonType.TypeDescriptor` role for an ordinary holon. The latter admits specialized holon
types such as Dance, Command, and Operator while rejecting property, relationship, and value
types as direct `DescribedBy` targets.

These clauses reject all of the important mismatches without a hard-coded category table:

- `MyBook DescribedBy MapString.ValueType` fails because a value type does not describe holons.
- `Title.PropertyType DescribedBy Book.HolonType` fails because a descriptor must be described by
  a meta-type.
- `Title.PropertyType DescribedBy MetaHolonType.MetaTypeDescriptor` fails because the meta-type is
  not the category paired with the Property instance-kind anchor.
- `Title.PropertyType DescribedBy MetaPropertyType.MetaTypeDescriptor` succeeds when the remaining
  descriptor structure also conforms.

The pairing is not inferred from names, TDL declaration forms, abstractness, or `TypeKind`.

#### DS-KIND-001: Local anchor designation

`DefinesInstanceTypeKind` must resolve locally to exactly one Boolean value on every descriptor
for which the completed contract requires it. It uses the kernel's `Local`
inheritance rule; inherited truth must never turn every descendant into another anchor.

#### DS-KIND-002: Anchors are abstract

For every descriptor `T`, `IsInstanceTypeKindAnchor(T)` implies `IsAbstract(T)`.

#### DS-KIND-003: Root kind exception

The subject whose own record key is `TypeDescriptor` must not define an instance kind. Containing
that role in its ancestry does not grant the exception. Every other descriptor must have exactly one
nearest `InstanceTypeKind` result in its single self-first lineage.

#### DS-KIND-004: Required describing-category compatibility

For every holon `H`, its governing lineage must match `RequiredDescribingCategory(H)`: exact
membership for an anchor's actual describer, role membership for the fixed default or root
category. A root described by a type whose lineage lacks `MetaHolonType.MetaTypeDescriptor` fails
this rule, independently of descriptor/meta-type correspondence.

#### DS-KIND-005: Descriptor/meta-type correspondence

For every holon `H`, `IsDescriptor(H)` must be equivalent to `IsMetaType(D(H))`.

A runtime `InstanceTypeKind` or legacy `TypeKind` projection must agree with the graph-derived
`InstanceTypeKind(T)`. Runtime projections do not participate in these validations.

### 2.5 Effective Contract Integrity

Contract construction is defined in Job Three. Once computed, a descriptor's contract must satisfy
the following declaration-level invariants.

#### DS-CONTRACT-001: No inherited-member redeclaration

An inherited contract member may not be redeclared locally. Repeating the same resolved member
descriptor identity is a `RedundantInheritedMemberDeclaration`, even when the declaration is
unchanged. The same target-identity uniqueness requirement applies to additive
Constraints, ValidationBindings, Dance affordances, and command affordances.
Local duplicate targets and ancestor redeclarations remain repeated in candidate
products so validation can reject them. EffectiveHolonDescriptor construction and
ordinary reads must not normalize away that evidence. After validation, readers
trust uniqueness rather than checking or deduplicating it again.

Schema 2.0 does not support subtype refinement of an inherited member's cardinality, value type,
requirement status, endpoints, or validation constraints. A subtype cannot express refinement by
substituting a different member descriptor with the same semantic member name; that violates
`DS-CONTRACT-002`. Variance and compatibility rules for safe subtype refinement are deliberately
deferred. Introducing them would be a future semantic change, not a relaxation inferred by an
implementation.

#### DS-CONTRACT-002: Unique semantic member names

Within one effective conformance contract, two distinct descriptor identities
may not claim the same `PropertyMemberName` in the property namespace or the
same `RelationshipMemberName` in the relationship namespace. Such a collision
is a `DuplicateSemanticMemberDeclaration`, including when the newer declaration
was intended to refine an inherited member. This rule does not impose global
uniqueness across independently owned contracts or descriptor identities.

<a id="ds-contract-003-well-formed-effective-member-definitions"></a>

#### DS-CONTRACT-003: Structural usability of effective member definitions

Every `EffectiveMemberDefinition(M)` must supply the unambiguous, usable facts needed to
interpret the property or relationship member:

- each singular field required for interpretation resolves to exactly one usable effective value;
- each optional singular interpretation field resolves to zero or one usable effective value; and
- each reference needed for interpretation identifies a usable definition, with its exact identity
  and contribution provenance preserved.

A relationship member's `SourceType` and `TargetType` must each identify a type descriptor with a
structurally valid `Extends` lineage. Abstract type descriptors are admissible endpoints.

Only fields needed to interpret the member fall within this rule. It does not require every
populated or required field to pass its own value, endpoint, collection or constraint evaluations.
Those are part of [member-definition conformance](#511-member-definition-conformance), not
DS-CONTRACT-003.

Descriptor-category compatibility is specified separately by DS-CONTRACT-004. Constraint
attachment applicability and configuration validity, including non-negative measured bounds and
valid minimum/maximum combinations, are specified by DS-CONSTRAINT-002/003. Consumers reuse
those results and their attribution; DS-CONTRACT-003 does not repeat their checking or findings.
The existing interpretation/default rules determine whether a field is usable; this rule does
not invent a missing value, choose an ambiguous contribution or supply a fallback definition.

DS-CONTRACT-003 is Always On for this structural-usability requirement. The
[Commit boundary](../validation/commit-validation-design-spec.md#362-structural-validity-and-minimum-applicability)
defines its assessment scope and blocking behavior. A structurally usable definition may still
fail its separate conformance obligations.

#### DS-CONTRACT-004: Contract member kind compatibility

Every `InstanceProperties` target must have an `InstanceTypeKind` equal to or specializing
`PropertyType.TypeDescriptor`. Every `InstanceRelationships` target must have an
`InstanceTypeKind` equal to or specializing
`DeclaredRelationshipType.RelationshipType`. A property descriptor's selected `ValueType` target
must have an `InstanceTypeKind` equal to or specializing `ValueType.TypeDescriptor`.

These are checks over the products computed by Jobs Two and Three. They are not alternate local-read
rules.

### 2.6 Default Declaration Integrity

For concrete property descriptor `P`, requiredness, `ValueType`, and `DefaultValue` are local
declarations, not inherited fields. Requiredness uses `P`'s own `IsValueRequired` value or, when
absent, the `DefaultValue` of the `IsValueRequired` member declared by `P`'s governing meta-type
(`MetaPropertyType.MetaTypeDescriptor` declares `false`). This meta-type default applies only to
requiredness; it does not supply a missing `ValueType` target or a property default. `P` selects
its own single `ValueType` target and may declare its own `DefaultValue`. Abstract property
families contribute constraints and validation bindings only. See
[Property requiredness](schema-design-spec.md#property-requiredness).

    IsValueRequired : Holon -> Boolean

    IsValueRequired(P)
        iff
    P's own IsValueRequired value, or its governing meta-type's default when absent, is true

    HasDefaultValue : Holon -> Boolean

    HasDefaultValue(P)
        iff
    P declares a local DefaultValue

#### Contextual ValueType resolution

A property's **declared ValueType** is the unique descriptor selected by its
local `ValueType` relationship. Its **contextual ValueType** is the descriptor
governing that property's value in the context of a particular holding holon.
Contextual resolution is distinct from effective inheritance computation;
"effective" continues to describe products flattened over an Extends lineage.

For holon `H` and property descriptor `P` belonging to H's property contract:

    DeclaredValueType : PropertyDescriptor -> ValueDescriptor

    DeclaredValueType(P) = the unique target of P.ValueType

    ContextualValueType : (Holon, PropertyDescriptor) -> ValueDescriptor

For an ordinary property occurrence:

    ContextualValueType(H, P) = DeclaredValueType(P)

For the canonical `DefaultValue.PropertyType` occurrence on PropertyType `H`:

    ContextualValueType(H, DefaultValue.PropertyType) = DeclaredValueType(H)

This dependent case exposes the existing default-declaration semantics. It does
not introduce a new schema declaration, configurable resolution path, or second
ValueType selection. Canonical member identity and descriptor-role rules govern
recognition; an unrelated property with the same display name does not acquire
these semantics. The holding PropertyType's existing `ValueType` relationship
remains authoritative.

Resolution belongs to the shared core descriptor semantics and is consumed by
both validation and DAHN. It uses the bound holder and property definition,
without reading the property's stored value or testing whether it is populated.
The contextual type is therefore available for an absent optional value as well
as a present one. Resolution neither supplies nor materializes a default.

The result retains the exact declared and contextual descriptor identities and
the semantic provenance for their relationship. Missing, ambiguous, or unusable
type dependencies are explicit resolution failures; they do not authorize a
fallback to the broad declared representation type. A contextual type need not
nominally extend the declared representation descriptor: the dependent-default
rule permits its value contract within BaseValue's broad representation domain.
Its own effective constraints still come from its descriptor lineage.

For example, the `DefaultValue` field on `InstanceDeletionAllowed.PropertyType`
has declared ValueType `BaseValueValueType.ValueType` and contextual ValueType
`MapBooleanValueType.BooleanValueType`. The latter is selected by the holding
PropertyType, not inferred from a stored `true` value.

#### DS-DEFAULT-001: Defaults require required properties

A default may be defined only for a required property:

    HasDefaultValue(P) implies IsValueRequired(P)

The valid declaration states are therefore optional without a default, required without a
default, and required with a default. Optional-with-default is intentionally not represented:
omission of an optional property means absence rather than implicit value selection.

`DefaultValue.PropertyType` uses `BaseValueValueType.ValueType` so its representation can hold any
runtime `BaseValue`. The contextual ValueType of a default is the selected `ValueType` of
the property descriptor that declares it, as defined by contextual ValueType resolution above.

#### DS-DEFAULT-002: Default value conformance

Every declared default must conform to the contextual ValueType of its `DefaultValue`
property occurrence, including that ValueType's effective constraints. An invalid default
makes the property descriptor invalid.

The rule consumes shared core contextual ValueType resolution. It does not independently
derive the target type. The resolved contract is the same one governing an explicitly
populated value of the carrying PropertyType.

This rule validates the declaration of a default. It does not authorize the kernel to materialize
that default into another holon.

Array-valued properties and defaults obey the
[Value Array contract](value-array-design-spec.md): omission expresses no values;
a present array must be non-empty. Required array properties require a non-empty
value, possibly supplied by ordinary producer default population. Explicit empty
arrays are invalid and are never normalized to absence. Element typing, array
constraints, and indexed findings use the same shared value semantics.
BaseValueValueType includes arrays; the contextual default rule above still selects
the holding property's exact ValueType rather than the broad representation type.
Explicit enum/bytes literals already carry their native representation, including in
DefaultValue. Contextual resolution validates that representation; it does not convert
strings into enum tokens or integer arrays into bytes scalars.

### 2.7 Relationship-Descriptor Integrity

#### DS-REL-001: Bijective inverse pairing

Every declared relationship descriptor has exactly one effective inverse, and every inverse is
paired back to exactly that declared descriptor.

#### DS-REL-002: Inverse endpoint correspondence

For a declared relationship descriptor `R` and paired inverse `I`, effective endpoints must
correspond:

    SourceType(I) = TargetType(R)
    TargetType(I) = SourceType(R)

Directional cardinality constraints need not match. Each direction is evaluated per source over
the same occurrence graph.

#### DS-REL-003: Directional deletion declarations

Declared and inverse relationship descriptors each require an effective `DeletionSemantic`. The
inverse value is resolved independently rather than copied from the declared direction. The kernel
validates presence and value type. Pairwise deletion execution, cascade cycles, and interactions
between `Block` and `Cascade` remain proposed rather than settled here; they are delegated to the
[Relationship Constraints specification](relationship-constraints-design-spec.md).

#### DS-REL-004: Inverse relationships are unordered

Every effective inverse relationship descriptor must have `IsOrdered = false`.
An inverse descriptor with `IsOrdered = true` is invalid, irrespective of its
paired declared descriptor's orderedness. The
[inverse orderedness contract](relationship-constraints-design-spec.md#inverse-orderedness)
defines the distinction between derived inverse membership and explicit
query or presentation sorting.

### 2.8 Key-Rule Integrity

#### DS-KEY-001: Exactly one effective instance key rule

Every type descriptor whose `InstanceTypeKind` equals or specializes
`HolonType.TypeDescriptor` must resolve exactly one effective `InstanceKeyRule` target. Zero or
multiple effective targets are invalid.

#### DS-KEY-002: Key-rule target compatibility

The selected target must conform to the effective target constraint of
`InstanceKeyRule` and be an instance of a concrete key-rule strategy. Resolve
strategy identity through the instance's describing type and its lineage against
the recognized strategy descriptors. Assess executable strategy support and
required configuration separately from target selection.

#### DS-KEY-003: Explicit keyless baseline

The effective `InstanceKeyRule` definition must remain singular, required, and `Override`.
`HolonType.TypeDescriptor` must explicitly select `Canonical.NoneRule`.

### 2.9 Instance deletion policy

`InstanceDeletionAllowed` is a required Boolean property on every holon-type
descriptor through `MetaHolonType.MetaTypeDescriptor`. Its property descriptor
has `DefaultValue true`, which loading materializes before validation. It is a
descriptor policy for instances, not a deletion property of the descriptor
holon itself.

For a holon-type descriptor `T`:

    EffectiveInstanceDeletionAllowed : Holon -> Boolean

    EffectiveInstanceDeletionAllowed(T)
        =
    logical AND of the completed local InstanceDeletionAllowed values of
    every holon-type descriptor in L(T)

For a persisted holon `H` described by a holon-type descriptor `D(H)`, a
deletion operation is permitted only when
`EffectiveInstanceDeletionAllowed(D(H))` is true. Missing, malformed, or
unresolvable policy state fails closed and rejects deletion.

This is a named lifecycle policy and deliberately does not change the kernel's
general `Local` inheritance rule for descriptor properties. A descendant can
make deletion more restrictive but cannot restore deletion after an ancestor
has set the policy to false. `HolonSpace.HolonType` sets the policy to false,
so every HolonSpace and its subtypes remain durable DHT anchors.

#### DS-LIFECYCLE-001: Instance deletion policy

Every holon-type descriptor must have one completed Boolean
`InstanceDeletionAllowed` value. A deletion request must reject an instance
whose effective deletion policy is false or cannot be evaluated.

#### Instance versioning policy

`InstanceVersioningAllowed` is a required Boolean policy on holon-type descriptors through
MetaHolonType.MetaTypeDescriptor. Its PropertyType declares DefaultValue true; ordinary default
completion supplies each local value before validation. It governs publication of successors of
instances, not evolution of the type-descriptor holon itself.

For a holon-type descriptor T:

    EffectiveInstanceVersioningAllowed(T)
        = AND of completed local InstanceVersioningAllowed values
          on T and every holon-type descriptor in its Extends ancestry

An ancestor's false cannot be relaxed by a descendant's true. This named lifecycle calculation,
like effective deletion permission, does not change the kernel's Local rule for properties.
Missing, malformed or unreadable required policy evidence fails closed; it is not an implicit true.

When false, publishing a successor of an existing instance is prohibited. Valid first creation,
NoAction, allowed graph-only changes against the existing exact version and incoming derived
memberships remain possible under their other constraints. Stage construction must not bypass
this policy; Commit rechecks reconstructed/transported work before any persistence. HolonSpace
sets false and remains keyless and domain-property-free under its separate instance contract.
This policy alone neither prohibits deletion nor authorizes otherwise invalid graph-only edits.

#### DS-LIFECYCLE-002: Instance versioning policy

Every holon-type descriptor has one completed local Boolean InstanceVersioningAllowed value.
A successor-producing operation rejects when the restrictive effective policy is false or
cannot be evaluated. No-op and graph-only disposition do not create a successor to circumvent
this rule. Exact governing-descriptor continuity prevents retyping to a more permissive contract.

Fixed relationship membership uses the independently specified restrictive OR policy in the
[relationship constraints specification](relationship-constraints-design-spec.md#fixed-membership-at-first-commit).
It likewise leaves the kernel's Local rule unchanged.

### 2.10 Enum-Descriptor Integrity

#### DS-ENUM-001: Unique, concrete enum members

For any enum value-type descriptor `E`, distinct concrete variant descriptor identities in the effective
`Variants` target collection must have distinct `EnumMemberName` values. A duplicate token makes
the enum definition ambiguous and is an error even when the variant descriptor keys differ.
Every `Variants` target must be a concrete variant descriptor. An abstract target is a
`DS-ENUM-001` violation naming that variant and never supplies a token, regardless of its
describer. Membership and duplicate-token detection exclude abstract targets. This is an
enum-definition requirement independent of endpoint compatibility. `Variants` is `Local`
under `DS-SCHEMA-003`, so a sub-enum does not acquire its parent's variants.

### 2.11 Constraint-Descriptor Integrity

#### DS-CONSTRAINT-001: Constraint monotonicity

For every type descriptor and constraint family, the effective accepted-state set of a subtype must
be a subset of, or equal to, the effective accepted-state set of its parent. The comparison is of
the **combined effective constraint set**, not each local contribution in isolation: every
effective applicable constraint must pass.

For example, if a parent string type has `StringLengthConstraint(minimum=3, maximum=80)`, a child may
add `StringLengthConstraint(minimum=10)` or `StringLengthConstraint(maximum=40)`; each narrows the combined
accepted set. It may also add `StringLengthConstraint(minimum=1, maximum=100)`: that contribution is
broader in isolation, but is valid and redundant because the inherited `3..80` constraint still
applies. A child may not remove the inherited constraint or replace the complete effective set
with `1..100`, because that would expand the accepted set. Authoring tools may diagnose redundant
or dominated contributions, but redundancy is not a conformance error.

#### DS-CONSTRAINT-002: Constraint applicability

For every occurrence `T -[Constraints]-> C`, `C` must be described by a concrete `ConstraintType`
whose effective `ApplicableToDescriptorTypes` targets contain a descriptor `A` such that `T` is
`A` or extends `A`. The check uses ordinary descriptor identity and `Extends` lineage; it does not
introduce or consult an Instance TypeKind capability taxonomy.

Concrete constraint types declare the precise descriptor family they govern. For example,
`StringLengthConstraint.ConstraintType` targets `StringValueType.ValueType`,
`BytesLengthConstraint.ConstraintType` targets `BytesValueType.ValueType`,
`NumericRangeConstraint.ConstraintType` targets `IntegerValueType.ValueType`, the array
constraints target `ValueArrayValueType.ValueType`, and
`CardinalityConstraint.ConstraintType` targets `RelationshipType.TypeDescriptor`. A broadly
applicable constraint may target `ValueType.TypeDescriptor`. No fixed second-stage
representation-compatibility check supplements these declarations.

#### DS-CONSTRAINT-003: Constraint configuration

Every constraint holon must conform to the effective property and relationship contract of its
concrete `ConstraintType`. A constraint family additionally validates every configuration
invariant necessary to interpret the configured constraint, such as non-negative bounds for
measured families (length, item-count, and cardinality) and a minimum that does not exceed a
present maximum. An invalid constraint makes the constrained type's effective definition invalid;
it is never advisory or silently ignored.

The effective `InstanceProperties` contract determines which configuration members are admitted
and the value type of each member. A shared property's `IsValueRequired` value supplies only
unconditional requiredness wherever that property is used. Family-specific and conditional
presence rules belong solely to `DS-CONSTRAINT-003`; they are not inferred from attachment order,
encoded as per-binding overrides, or copied into specialized property descriptors.

For Core's normalized bounded constraint types, `Minimum` and `Maximum` are independently
optional but at least one is required. Their signedness is family-specific:
`NumericRangeConstraint` bounds are signed integers, while string-length, byte-length, and
item-count bounds are non-negative. `MinimumIsInclusive` and `MaximumIsInclusive` are each
present if and only if their associated bound is present. When both bounds exist, the interval is
valid only when its lower bound is less than its upper bound, or when the two are equal and both
ends are inclusive. `CardinalityConstraint` is the discrete inclusive exception: it requires a
non-negative `Minimum`, permits an optional non-negative `Maximum` no less than that minimum, and
has no inclusivity flags. The concrete Core type/property declarations and each family's measure
remain authoritative in the schema and specialized constraint specifications.

## 3. Job Two: Compute Effective Semantic Inheritance

### 3.1 Purpose and Scope

Descriptor members can contribute semantics to descendant descriptors. One
generic inheritance engine computes those effective values, but its policy is
selected by the kernel's canonical `InheritanceRules` table rather than by
authored descriptor state.

Semantic inheritance applies only to descriptor semantics across `Extends`. It does not create
general value inheritance among ordinary runtime holons, and it never copies inherited values into
local descriptor state.

### 3.2 Inputs and Result

For member `M`:

    InheritanceRule : Member -> { Local, Additive, Override }

    InheritanceRule(M)
        =
    the kernel-selected rule for M

`InheritanceRules` is a closed kernel table. Its named entries are
`InstanceProperties`, `InstanceRelationships`, `AffordsCommand`,
`AffordsDance`, `AffordsOperator`, `ValidationBindings`, `Constraints`, and
`InstanceKeyRule`; all other members resolve to `Local`. The table is
available before effective contracts and member definitions are computed.

For type `T` and member `M`:

    LocalValues : (Holon, Member) -> ContributionCollection

    LocalValues(T, M)
        =
    the values or relationship occurrences populated locally on T through M

Local contributions retain authored occurrence identity, duplicates, and authoritative order so
invalid local state and contribution provenance remain observable.

    EffectiveValues : (Holon, Member) -> EffectiveCollection

    EffectiveValues(T, M)
        =
    the policy-aware collection produced by applying InheritanceRule(M) across L(T)
    and then applying M's collection policy

The collection operations used by all modes are:

    Concatenate : (ContributionCollection, ContributionCollection)
                  -> ContributionCollection
    NormalizeForMember : (Member, ContributionCollection) -> EffectiveCollection

### 3.3 Local

When `InheritanceRule(M) = Local`:

    EffectiveValues(T, M)
        =
    NormalizeForMember(M, LocalValues(T, M))

Only local contributions participate. An ancestor's value cannot satisfy a local requirement.

### 3.4 Additive

When `InheritanceRule(M) = Additive` and `T` has parent `P`:

    EffectiveValues(T, M)
        =
    NormalizeForMember(
        M,
        Concatenate(EffectiveValues(P, M), LocalValues(T, M))
    )

When `T` has no parent, additive resolution normalizes its local values.

Inherited contributions precede local contributions. Recursion therefore produces root-to-self
contribution order while preserving authoritative local order within each contributor.

Additive inheritance accumulates. It does not imply replacement, precedence, last-write-wins, or
removal of inherited contributions.

`Constraints` is an additive member. The effective constraint collection preserves
ancestor-before-local provenance, then `DS-CONSTRAINT-001` evaluates the resulting contribution
set for attempted relaxation. Applicability is validated on every local contribution before it can
participate in the effective collection. These checks establish valid definition data; they do not
select a validation engine or provide the context needed to execute every constraint.

### 3.5 Override

When `InheritanceRule(M) = Override`:

    EffectiveValues(T, M)
        =
    NormalizeForMember(M, LocalValues(T, M)),
        when LocalValues(T, M) is non-empty

    EffectiveValues(parent(T), M),
        otherwise, when parent(T) exists

    empty collection,
        otherwise

Override resolution is self-first. The nearest type in `L(T)` that locally populates `M` supplies
the complete effective collection. More distant contributions are shadowed rather than combined.

### 3.6 Effective Collection Policy

For the additive schema-declaration members InstanceProperties,
InstanceRelationships, Constraints, ValidationBindings, AffordsDance, and
AffordsCommand, effective computation is lossless accumulation of the selected
ancestor and local contributions. No duplicate checking or deduplication is
performed by construction or ordinary reads. Validation rejects local repetition
and inherited target redeclaration under §2.5; valid results are already unique.
For these members, NormalizeForMember in the formulas above preserves all
selected occurrences and authored order, including invalid candidate repetitions.
It is not a license to collapse declarations before assessment. The separate
Override selection of InstanceKeyRule remains unchanged.

The general collection policies below continue to describe relationship
occurrence/value contracts; they do not override this schema-accumulation rule.

Effective values are policy-aware collections, not universal sets. For relationship member `M`,
`NormalizeForMember` uses the effective ordering and duplicate policy:

| `IsOrdered` | `AllowsDuplicates` | Effective collection |
| --- | --- | --- |
| `false` | `false` | set |
| `false` | `true` | multiset |
| `true` | `false` | duplicate-free sequence |
| `true` | `true` | sequence |

For ordered relationships, local order comes from authoritative relationship-occurrence metadata,
not incidental storage, retrieval, or serialization order. For unordered relationships, retained
processing order has no semantic meaning.

When duplicates are allowed, every occurrence and occurrence identity remain. When duplicates are
disallowed, targets are compared by semantic identity. The first occurrence in ancestor-before-
local order supplies the retained occurrence and, when ordered, its position.

For property members, the local representation contains at most one value per property name.
Across inheritance, equal contributions normalize as one value. More than one distinct contribution
is a conflicting effective property value and fails `DS-PROP-002`; property singularity does not
come from relationship cardinality fields.

Properties use the `Local` rule. A descriptor property therefore never inherits
an ancestor's populated value through `EffectiveValues`; a descriptor that
requires a property value must carry it locally.

Normalization never excuses invalid local state. It must not hide duplicate local occurrences or an
inherited contract-member redeclaration.

### 3.7 Contribution Provenance

Effective resolution retains enough provenance to explain and validate the result.

For additive schema inheritance, lightweight provenance identifies each selected
member and its declaring type (and local position where needed). Repeated
candidate declarations remain explicit for validation; none is collapsed. Valid
schema has one declaring origin for each selected additive target. Other
policy-normalized value products retain the evidence required by their rules.

For override inheritance, provenance identifies the winning contribution collection and shadowed
collections from more distant ancestors. Shadowed values do not contribute to effective
cardinality.

The exact provenance representation is an implementation concern. Preserving these semantic facts
is mandatory.

An `Additive` relationship member with a finite maximum shares that maximum across every
contribution in the lineage. The maximum is not reset for each descendant. In particular, maximum
one means an inherited contribution leaves no room for a distinct local contribution. This is a
valid but potentially surprising schema design; authoring tools should surface it without
prohibiting it.

### 3.8 Instance TypeKind Selection

`InstanceTypeKind(T)` is an effective classification product resolved self-first across `L(T)`.
The first local `DefinesInstanceTypeKind = true` designation wins. More distant anchors remain in
the lineage and establish kind substitutability; their Boolean values are not inherited onto `T`.

This uses the local `DefinesInstanceTypeKind` designation with a dedicated
self-first classification rule; it is not an authored inheritance policy. The
anchor rules are validated by `DS-KIND-001` through `DS-KIND-003`.

### 3.9 Effective Key-Rule Selection

`InstanceKeyRule` is an ordinary inherited relationship member. The kernel
assigns it the `Override` rule. Its effective definition declares cardinality
`1..1` and a `KeyRuleType.HolonType` target; key-rule selection then resolves
targets through the generic inheritance engine.

Only holon types participate. Property values, value instances, and relationship instances are not
holons and do not have independent semantic keys.

For holon type `T`:

    instance_key_rule : Holon -> Holon

    instance_key_rule(T)
        =
    the unique target in EffectiveValues(T, InstanceKeyRule)

The root holon type establishes explicit keylessness under `DS-KEY-003`.

Resolution fails when the effective target collection contains zero or more than one key rule.

For every holon `H`:

    holon_key_rule : Holon -> Holon

    holon_key_rule(H) = instance_key_rule(D(H))

A key rule populated on type `T` governs holons described by `T`; it does not govern the key of `T`
itself. The key of descriptor `T` is governed by the effective key rule of `D(T)`.

`ExtendedTypeRule.KeyRuleType` derives descriptor keys from the local type name and immediate
`Extends` target type name. A descriptor without `Extends` falls back to its local type name.
Changing the immediate parent is therefore key-affecting for newly created descriptor versions.

`DescribedTypeRule.KeyRuleType` derives named ordinary-holon keys from the local type name and the
local type name of `D(H)`. Key-rule instances inherit this strategy from
`KeyRuleType.HolonType` under the
[Core key-rule contract](schema-design-spec.md#94-core-key-rule-families).

Key lookup is not identity. Before identity is available, a source reference may bind by key only
when that key resolves to exactly one version in the schema package and dependency closure. After resolution,
relationships and semantic validation use resolved identity.

Schema-qualified key namespaces and coexistence of colliding local keys from independent extension
schemas belong to the deferred Extension Schema identity design. The kernel does not silently infer
qualification or claim that the current unqualified-key model resolves those collisions.

A persisted key is explicit state:

    PersistedKey : Holon -> Optional<Key>

    PersistedKey(H)
        =
    the Key stored when the holon version was created, when present

`PersistedKey(H)` is absent for a keyless holon.

Later key-rule or schema changes do not retroactively recompute persisted keys. Migration and alias
behavior must be explicit.

### 3.10 Stored and Effective Inverse Occurrences

A declared relationship occurrence is the authoritative authored fact. Commit materializes its
paired inverse occurrence for traversal. Effective inheritance is then resolved independently in
each direction from the occurrences locally available in that direction.

The kernel does not reverse the declared direction's `EffectiveValues` to manufacture virtual
inverse edges. Consequently:

- `Instances` discovers holons whose explicit `DescribedBy` occurrences have committed inverse
  occurrences;
- `KeyRuleForInstancesOf` discovers types that explicitly populate `InstanceKeyRule`, not every
  descendant that inherits the same rule through `Override`; and
- a query for every type effectively governed by a key rule must evaluate each candidate type's
  effective key-rule selection.

Commit outcomes, deferred cross-space inverse materialization, recognition, and repair belong to the
[Relationship Persistence specification](../transactions/relationship-persistence-design-spec.md).
The kernel consumes the explicit occurrence graph supplied to it.

## 4. Job Three: Compute Effective Specifications and Contracts

### 4.1 Purpose

Inheritance produces effective collections. Specification computation assembles those products
into the semantics a type imposes on its instances. Contract computation interprets the subset
that declares populated property and relationship members.

This distinction matters because `InstanceProperties` and
`InstanceRelationships` are ordinary populated relationship members. The
kernel's `InheritanceRules` table assigns both `Additive`; contract computation
begins only after that generic resolution finishes.

### 4.2 Effective Specification

For type descriptor `T`:

    EffectiveSpecification : Holon -> Specification

    EffectiveSpecification(T)
        =
    the descriptor semantics resolved from L(T), including:
        InstanceTypeKind(T)
        EffectiveInstanceContract(T)
        EffectiveValues(T, M) for applicable inherited descriptor member M
        instance_key_rule(T), when T describes holons

The effective specification includes inherited affordances, key selection, constraints, and other
member-controlled semantics in addition to the instance contract. It is a computed semantic
product; the runtime EffectiveHolonDescriptor is a derived projection of its
HolonType subset, not a persistent semantic authority or replacement kernel.

The planned EffectiveDescriptor representation requires separate reconciliation with this wording;
see the [representation boundary](../validation/commit-validation-design-spec.md#352-recognition-boundaries).

### 4.3 Effective Instance Contract

For type descriptor `T`:

    EffectiveInstanceContract : Holon -> Contract

    EffectiveInstanceContract(T)
        =
    the contract interpretation of:
        EffectiveValues(T, InstanceProperties)
        and
        EffectiveValues(T, InstanceRelationships)

The kernel assigns both contract relationships `Additive`. Descendants
therefore accumulate inherited and local contract declarations. This policy is
not configurable by an authored descriptor.

After effective values are available, contract interpretation checks inherited redeclarations and
duplicate member names under Job One. The surviving property and relationship descriptor
identities form the effective instance contract.

### 4.4 Conformance Contract

For every holon `H`:

    ConformanceContract : Holon -> Contract

    ConformanceContract(H) = EffectiveInstanceContract(D(H))

`DescribedBy` therefore selects the contract that the current holon must satisfy.

More broadly, `EffectiveSpecification(D(H))` supplies every type-dependent semantic that governs
`H`; `ConformanceContract(H)` selects the member-declaration portion used to validate populated
state.

### 4.5 Effective Member Definition

For property or relationship descriptor `M`:

    EffectiveMemberDefinition : Holon -> MemberDefinition

    EffectiveMemberDefinition(M)
        =
    for every semantic member S in ConformanceContract(M):
        S -> EffectiveValues(M, S), with contribution provenance

An effective member definition is a computed view over `M` and its `Extends` lineage. It is not a
stored intermediate representation and does not copy values into `M`.

For a property descriptor, the view includes effective `ValueType`, `IsValueRequired`,
`DefaultValue`, and constraints of the selected value type.

For a relationship descriptor, the view includes effective endpoints, cardinalities, ordering,
duplicate policy, definitional and deletion semantics, and applicable relationship constraints.

Every field is resolved through the kernel-selected inheritance rule for its
canonical member identity. Properties and unnamed relationship members use
`Local`; no field becomes inherited merely because it participates in a member
definition.

### 4.6 Descriptor Self-Semantics and Described Instances

Every type descriptor `T` plays two distinct semantic roles:

1. `EffectiveSpecification(D(T))`, including `ConformanceContract(T)`, governs `T` as a holon.
2. `EffectiveSpecification(T)`, including `EffectiveInstanceContract(T)`, governs the instances
   that `T` describes.

These roles are connected through `DescribedBy` but are never flattened into one surface.

For example:

    Book.HolonType
        Extends HolonType.TypeDescriptor
        DescribedBy MetaHolonType.MetaTypeDescriptor

means:

- `Book.HolonType` itself conforms to
  `EffectiveInstanceContract(MetaHolonType.MetaTypeDescriptor)`; and
- holons described by `Book.HolonType` conform to
  `EffectiveInstanceContract(Book.HolonType)`.

Extending `HolonType.TypeDescriptor` classifies `Book.HolonType` as a holon-type descriptor. It does
not impose the populated self-contract of `MetaHolonType`. Conversely, being described by
`MetaHolonType` does not add meta-type declarations to the ordinary Book instance contract.

This separation is the central reason the existing holonic representation can serve as the
semantic intermediate representation. The kernel computes views over ordinary holons and
relationships rather than translating them into a second semantic object model.

### 4.7 Product Evaluation and Memoization

Effective products are computed from one immutable graph snapshot and memoized by product kind and
resolved descriptor identity. Products involving multiple identities, such as
`EffectiveValues(T, M)`, are memoized by the complete tuple.

Computing `EffectiveInstanceContract(T)` does not first validate `T`. Selecting
`ConformanceContract(H)` reads the already computed contract of `D(H)` without recursively asking
whether either holon conforms.

Encountering the same in-progress product dependency is a semantic evaluation cycle unless a rule
explicitly defines a fixed point. `DescribedBy` edges do not themselves create product dependencies
because conformance is evaluated after product computation.

Any graph mutation, including default materialization, invalidates affected snapshot products.
Final conformance uses products computed from the completed graph supplied to validation.

## 5. Job Four: Validate Holon Conformance

### 5.1 Purpose

Conformance asks whether one explicit holon representation conforms to the effective specification
selected by its `DescribedBy` relationship. It does not fill omissions, materialize defaults, or
normalize the holon's authored state.

For every holon `H`:

    H conforms
        iff
    its describing type is valid
        and
    every populated or required member satisfies ConformanceContract(H)

Descriptor holons use exactly this process. Their describing meta-types select the contracts that
govern their own populated descriptor state.

### 5.1.1 Member-definition conformance

A property or relationship member descriptor is itself a holon. Its describing meta-type selects
`ConformanceContract(M)`, and its populated or required fields must satisfy that contract through
the ordinary holon-conformance process. Every effective field satisfies its own value, endpoint,
collection and constraint policy. This is the broader conformance requirement; structural usability
under DS-CONTRACT-003 alone does not establish it.

Required-field presence, actual values, relationship endpoints, collection policies and configured
constraints are assessed through their respective obligations. Configured Constraint holons also
satisfy their own governing contracts and the declaration rules in section 2.11, including bound
validity. Those requirements are preserved here rather than enforced by an umbrella
DS-CONTRACT-003 evaluation.

This section defines full semantic conformance. Commit uses the normal obligation-selection
contract: Always On requirements remain mandatory; Switchable obligations use the activation on
the exact referenced Rule or configured Constraint. A Disabled obligation remains skipped without
recording. It cannot produce a DS-CONTRACT-003 failure indirectly, and acceptance does not imply
that its conformance was assessed. Pure kernel/literal helpers retain their other consumers'
contracts; Commit selection does not globally disable an evaluator.

Conformance is distinct from computing or consuming an effective member definition. The
[Commit scope](../validation/commit-validation-design-spec.md#36-interpretation-guards-and-blocking)
owns which holons are assessed; reading a member definition as supporting evidence does not
schedule full reassessment of it or its owning Schema.

### 5.2 Describing-Type Validity

The holon's describing lineage must satisfy `DescribingLineagesCompatible(H)` as defined in Job
One through `DS-KIND-004` and `DS-KIND-005`. Conformance consumes that result; it does not define
another classification rule.

#### DS-CONFORM-001: Concrete describing type

The describing type must also be concrete:

    not IsAbstract(D(H))

Abstract descriptors may participate in lineages and endpoint classification, but no holon may use
an abstract descriptor as its direct describing type.

### 5.3 Member Binding

For each populated property or relationship name, binding searches the corresponding namespace of
`ConformanceContract(H)`.

#### DS-BIND-001: Unique property-member binding

Every populated property name must resolve to exactly one property descriptor in
the property namespace of `ConformanceContract(H)`. Zero matches is invalid; more than one match
within that contract is always ambiguous and invalid. This binding rule does not
compare property-member names across other contracts.

#### DS-BIND-002: Unique relationship-member binding

Every populated independently authored relationship name must resolve to exactly one declared
relationship descriptor in the relationship namespace of
`ConformanceContract(H)`. Zero matches is invalid; more than one match within that contract is
always ambiguous and invalid. Separate source contracts may use the same
forward relationship member name; if they are both exposed through one
name-based inverse navigation surface, their inverse member names must differ.

After binding, conformance and occurrence grouping use resolved descriptor identity rather than the
name string. There is no permitted unbound-member grouping by name.

Binding is necessary because property values and relationship instances are not self-describing.
Their source holon and its effective contract supply the route to the descriptor that governs them.

### 5.4 Abstract Descriptor Completeness

Abstract descriptors may omit category-specific required members so that abstract categories can
declare contracts that only concrete descendants fully realize. They may not omit universal
descriptor structure.

Define the graph-derived baseline for descriptor subject `H`, using the actual meta-type member
of its governing lineage:

    MetaTypeBaseline(H) = the member of L(D(H)) with role MetaTypeDescriptor.HolonType

    UniversalDescriptorContract(H)
        =
    EffectiveInstanceContract(MetaTypeBaseline(H))

    UniversalDescriptorMember : (Holon, Member) -> Boolean

    UniversalDescriptorMember(H, M)
        iff
    M's exact definition identity is a member of UniversalDescriptorContract(H)

This baseline includes universal members such as `DescribedBy` and `ComponentOf`. A member such as
`ValueType`, introduced below that baseline by a category-specific meta-type, remains
category-specific.

The baseline is not a separately resolved Core definition. Different exact meta-type versions
supply separate contracts, even when their role keys match. Member names do not establish
universal membership: a distinct category-specific member with the same name remains
category-specific. Preparation is needed only for descriptor subjects and is reused by exact
baseline definition identity. Its effective member inputs are prepared during construction;
later identity-set assembly adds no schema-side backend reads.

For an ordinary holon, `MinimumApplies(H, M)` is true. For a descriptor with a usable
baseline and member `M` in `ConformanceContract(H)`:

    MinimumApplies : (Holon, Member) -> Boolean

    MinimumApplies(H, M)
        iff
    not IsAbstract(H)
        or
    UniversalDescriptorMember(H, M)

Without a meta-type-role member in an otherwise valid governing lineage, `MinimumApplies`
is true: no abstract exemption applies. Such a descriptor separately violates DS-KIND-005.
Missing or defective governing lineages block dependent checks; unavailable classification facts
must not be interpreted as an exemption. Classification uses prepared descriptor facts and reads
`IsAbstractType` lazily. An ordinary holon carrying that property gains no exemption.

<a id="ds-conform-002-member-specific-minimum-enforcement"></a>

#### DS-CONFORM-002: Member-specific minimum applicability

Compute `MinimumApplies(H, M)` using the classification and exact member identities above.
This Always On predicate determines applicability only. It neither tests presence nor compares
an occurrence count, and it does not supply a minimum or make an optional member required.

The property-presence Rule or configured cardinality Constraint owns the actual minimum test.
For Commit, that obligation's policy and persistent activation determine whether it is evaluated;
a Disabled Switchable obligation is skipped even when `MinimumApplies` is true. When an evaluated
obligation receives false, it exempts only the lower-bound/presence test. Maximum cardinality,
value, endpoint and other applicable checks remain governed by their own obligations.

The historical schema key `AbstractMemberMinimumEnforcement.ValidationRule` retains its identity;
its name does not expand DS-CONFORM-002 into the underlying presence or count checks. See the
[Commit boundary](../validation/commit-validation-design-spec.md#362-structural-validity-and-minimum-applicability).

The exemption does not relax structural validity. Abstract descriptors still require one concrete,
lineage-compatible `DescribedBy` target, one schema through `ComponentOf`, and a valid optional
`Extends` parent.

### 5.5 Property Conformance

For each property descriptor `P` in `ConformanceContract(H)`, conformance consumes
`EffectiveMemberDefinition(P)`.

#### DS-PROP-001: Required property presence

For a property whose effective `IsValueRequired` is true, DS-PROP-001 requires presence in
the explicit representation when `MinimumApplies(H, P)` is true. False exempts that presence
requirement; true does not make an optional property required. A default materialized before
validation is ordinary explicit state. Failed or skipped population does not exempt an omission; validation never
refills a removed value or reads a fallback.

#### DS-PROP-002: Property value conformance

Each present value must satisfy its contextual ValueType, native representation, and that
type's effective value constraints, using shared core contextual ValueType resolution. A property name carries at most one property value; optionality is expressed by
`IsValueRequired`, while multiplicity within a value is modeled by an applicable array value type.
When semantic inheritance supplies property values across a descriptor lineage, more than one
distinct contribution is a `ConflictingEffectivePropertyValues` error rather than a cardinality
violation. Equal contributions normalize to one effective value.

The shared value semantics include:

- enum membership follows `DS-ENUM-002` and `DS-ENUM-003`;
- integer bounds honor inclusive and exclusive declarations; and
- string lengths follow the Unicode grapheme-cluster policy owned by the
  [Value Constraints specification](value-constraints-design-spec.md) rather than counting scalar
  values or encoded bytes.

#### DS-ENUM-002: Exact enum token membership

For a value governed by enum value-type descriptor `E`, a stored token `S` conforms exactly when
there is exactly one variant `V` in the effective `Variants` target collection of `E` for which:

    S = EnumMemberName(V)

Comparison is exact and case-sensitive. The kernel performs no case folding or Unicode
normalization. A variant key, qualified key, display name, or plural display name is not an enum
token and must not be accepted as one.

#### DS-ENUM-003: Enum token non-retroactivity

Changing a variant descriptor's local `TypeName` changes its `EnumMemberName` and is therefore a
value-affecting, breaking schema change. A successor version may change its `TypeName`, and with it
the derived key, while retaining its lineage identity: lineage represents continuity of identity, not
a non-breaking change.

A token change does not rewrite, alias, or reinterpret persisted enum values. Stored values remain
interpreted through the exact enum and variant versions their descriptors reference. Because
`Variants` and value-type references are `Version`-bound, an existing enum version continues to
admit exactly its original tokens; only an enum version that references the successor admits the
new token. Non-retroactivity depends on those references remaining `Version`-bound;
making them `Lineage`-bound would require a different mechanism.

Retaining acceptance of an older token or migrating affected values is an explicit schema-evolution
responsibility. Creating a separate variant lineage is an option for an evolution that needs both
tokens during a transition, not a requirement imposed by non-retroactivity. Under
`DS-KEY-006`, a renamed variant's earlier derived key remains associated with its lineage, so a
different variant lineage cannot later claim it.

Changes to a variant's key or display metadata do not change the token when its local `TypeName`
remains unchanged.

This rule governs concrete enum-variant descriptors. Abstract variant-family anchors never serve as
tokens and are not subject to it. It is a guarantee of exact-version interpretation, not a Commit
check: Commit does not compare a successor's token with its recorded `Predecessor`.
Ordinary Commit does not prove that value migration has completed or assess the migration
consequences of variant removal.

#### DS-PROP-003: Undescribed-property rejection

An unbound instance property is invalid under `DS-BIND-001`.

### 5.6 Relationship Conformance

For each relationship descriptor `R` in `ConformanceContract(H)`, conformance consumes
`EffectiveMemberDefinition(R)`.

#### DS-OCC-001: Relationship occurrence grouping

All occurrences bound to the same resolved descriptor identity form one relationship collection.
An absent relationship has count zero. Unbound relationships fail `DS-BIND-002` rather than
forming a separate collection grouped by name.

The final collection, rather than a mode-specific intermediate collection, is evaluated against the
effective minimum and maximum. Job Two already determines whether the collection is local,
additive, or overridden. Cardinality therefore needs one rule, not a separate restatement for each
kernel inheritance rule.

#### DS-OCC-002: Endpoint compatibility

Every source and target must satisfy the effective endpoint type declarations. Define:

    EndpointCompatible : (Holon, TypeDescriptor) -> Boolean

    EndpointCompatible(H, requiredType)
        iff
    TypeSubstitutable(D(H), requiredType)

For occurrence:

    source -[R]-> target

the validator checks:

    EndpointCompatible(source, SourceType(R))
    EndpointCompatible(target, TargetType(R))

Every holon is an instance of its direct describing type. Endpoint compatibility therefore asks
only whether the holon's `DescribedBy` target can substitute for the required type. A descriptor
holon is tested through its describing meta-type like every other holon; its own `Extends` lineage
is not an independent endpoint-admission path.

Endpoint compatibility does not select the contract against which `H` conforms.

#### DS-OCC-003: Relationship collection policy

When `IsOrdered` or `AllowsDuplicates` is true, every occurrence carries an
`OccurrenceId` preserved while the occurrence survives. Its complete identity
includes the exact source, relationship and binding-governed target anchor
(exact for Version, normalized root for Lineage); the ID alone is not
required to be unique within a collection. Historical inverse entries with
reused IDs and different exact version targets remain distinct. Paired inverse realization preserves shared identity under the
[storage occurrence-identity contract](../guest/storage-layer-services/storage-layer-design-spec.md#6-occurrence-identity).
Distinct occurrence IDs do not waive semantic target uniqueness when
`AllowsDuplicates` is false.

The final occurrence collection must satisfy the effective ordering and duplicate policy. Ordered
relationships require authoritative ordering metadata. When duplicates are allowed, distinct
occurrence identities must remain distinguishable.

#### DS-OCC-004: Unbound authored-relationship rejection

An unbound independently authored relationship is invalid under `DS-BIND-002`. Bound occurrences
must also have structurally valid sources, targets, and native occurrence representations.

### 5.7 Relationship Cardinality and Value Constraints

Relationship cardinality is evaluated against the final occurrence collection supplied to
conformance:

- populated relationship state of ordinary `H` is checked under `ConformanceContract(H)`;
- inherited descriptor relationships are checked against `EffectiveValues(T, R)`; and
- duplicate policy determines which occurrences remain in the counted collection.

Properties have no descriptor cardinality fields. `IsValueRequired` controls property presence,
and the holon property map permits at most one value for each property name. Multiplicity inside a
property value is governed by its selected array value type; `ItemCountConstraint`,
`UniqueItemsConstraint`, and other array constraints belong to that value type.

#### DS-CARD-001: Effective cardinality

For a bound relationship descriptor `R`, every effective applicable
`CardinalityConstraint` supplies a minimum and optional maximum applied to the final effective
occurrence collection. An absent maximum means unbounded; no finite sentinel represents infinity.
All applicable constraints must pass, so additive subtype contributions can only retain or narrow
the admitted collection. `DS-CARD-001` is the stable validation and diagnostic identity for this
evaluation; it is not a second store of cardinality parameters.

For member `R` on subject `H`, apply the configured lower bound only when
`MinimumApplies(H, R)` is true. A false result exempts that lower bound, not the upper bound or
the rest of the Constraint. It does not excuse invalid Constraint configuration. For Commit,
only Always On or Enabled Switchable obligations are evaluated; this predicate cannot enable a
Disabled Constraint or cause its evaluator to run.

The caller supplies the final collection; the kernel does not construct a transaction view.
For Commit, [prospective occurrence preparation](../validation/commit-validation-design-spec.md#67-prospective-commit-local-occurrence-collections)
owns the affected buckets, staged and saved contributions, removals, and local inverse effects.
The [relationship persistence specification](../transactions/relationship-persistence-design-spec.md)
owns the cross-Space boundary.

Distinct contributions that normalize to one effective occurrence count once when duplicates are
disallowed. Retained duplicates count separately when duplicates are allowed. Provenance remains
available even when normalization reduces the count.

### 5.8 Key Conformance

For every holon `H`, `holon_key_rule(H)` selects the rule in
`EffectiveSpecification(D(H))` that governs the key of `H`.

#### DS-KEY-004: Explicit keylessness

A create or new immutable version governed by the `NoneRule` strategy carries
no semantic key.

#### DS-KEY-005: Key presence and value

This rule applies only when the effective selected KeyRule carries `ValidationActivation` Enabled.
That is a necessary condition, not a sufficient one: it does not by itself establish the rule's
Commit applicability or supply an implementation. KeyRule selection, key composition and DS-KEY-006
do not depend on activation. See the
[activation contract](../validation/commit-validation-design-spec.md#52-activation-and-introduction-contract).

A create or new immutable version governed by a keyed strategy must carry
exactly one key equal to the composed result for its explicit completed state.
Validate the result against the [semantic-key shape contract](schema-design-spec.md#96-key-composition-and-identity-contract).
Missing, multiple, or mismatched keys are violations.

Apply the [declaring-owner evidence contract](schema-design-spec.md#declaring-owner-evidence)
when the strategy requires it. A new concrete variant version requires a declaring
enum candidate in the same Commit. Missing or conflicting required evidence is
a key finding. An incomplete view leaves the check unevaluable. In
`EnumVariantRule`, only the subject's local `IsAbstractType = true` selects the
[extended-type form](schema-design-spec.md#93-descriptor-keys).

A reused committed version retains its stored key as historical state.

#### DS-KEY-006: Key uniqueness across lineages

Within the local HolonSpace, the complete semantic key, excluding only the pool version qualifier,
may be associated with at most one lineage. Equal keys across versions or branches of one lineage
are allowed. Staging constructors establish lineage independently of key equality or changes.

Every create or new version with a key is checked against saved associations and other live
candidate claims. Previously committed keys remain associated with their lineage after a rekey;
abandoned candidates and intermediate values never committed reserve nothing. No implicit release,
reassignment, reuse, or cross-lineage swap follows from publishing a successor. Keyless subjects
make no key claim.

This Holon-level rule is Contextual: saved key associations are supporting evidence. Discover
lineages by key without selecting active heads or validating those supporting holons. The rule
does not establish globally serialized uniqueness and is independent of key composition and
`DS-KEY-001`–`005`. No-op and graph-only candidates do not produce a new key claim; mutations of keys
or key-producing relationship inputs are definitional.

### 5.9 Conformance Results

The Holon Validator reports each independently detected violation. It does not collapse unrelated
failures into one semantic exception.

Structural dependencies still affect which checks can be evaluated. For example, lineage-cycle and
root checks require a unique parent path, and member conformance requires a uniquely bound member
descriptor. An unevaluable dependent check is not fabricated from partial semantic data.

Kernel helpers may return immediately when a prerequisite failure makes their own product or
predicate unreliable. That local fail-fast behavior does not change the validator's collection
contract: the caller continues other independent checks and subjects and records every finding
that can still be assessed reliably.

## 6. Evaluation Order and Boundaries

### 6.1 Evaluation Order

The four jobs are documentation responsibilities, not a claim that each runs as one indivisible
phase. A conforming evaluation proceeds in dependency order:

1. resolve references and validate structural prerequisites;
2. compute lineages and effective inherited values;
3. compute effective specifications, contracts, member definitions, and other derived products;
4. validate post-computation descriptor invariants; and
5. validate every holon against the specification selected by its describing type.

This ordering lets descriptor validation consume effective definitions without making conformance
part of product computation. It also makes self-description finite.

### 6.2 Default Materialization Boundary

Default materialization is best-effort construction assistance, not a kernel operation or
validation prerequisite. The [Layered Descriptor Architecture §6](../descriptors/layered-desc-arch.md#6-best-effort-default-population)
owns its triggers, idempotence, and error contract, including the loader's final pass.

For each assessable property member in the effective conformance contract, population:

1. preserves every existing value, including an earlier default;
2. otherwise materializes the effective default when the property is required and a default exists;
3. otherwise leaves the property absent for conformance to evaluate.

An interactive workflow may instead present the effective default for confirmation. The semantic
requirement is that validation assess actual explicit state, including omissions.

Defaults are creation-time semantics, not read-time fallback. Once materialized, a default is
ordinary state. A later descriptor change does not replace it or require equality with a new
default; validation assesses its conformance. Commit never invokes population.

### 6.3 Outside the Kernel

The descriptor kernel does not own:

- TDL, JSON, or other concrete grammars;
- source-language shorthand or omission syntax;
- source conversion;
- identity and key reference transport;
- default materialization;
- persistence layout, transactions, or loader orchestration;
- diagnostic wording or source locations; or
- migration policy for existing keys and materialized values.

Equivalent explicit representations have the same semantics regardless of whether they originated
from TDL, MAP JSON, a migration, bootstrap content, or a programmatic API.

Commit Validation determines the subjects and bounded evidence needed by each check; the kernel
does not own Nursery traversal. Staging a descriptor does not automatically schedule all members of
its owning Schema. Supporting reads do not create validation subjects or prerequisite assessments.
Schema dependency cycles and subject-local cross-schema references have distinct inputs, as
specified by `DS-SCHEMA-001` and `DS-SCHEMA-002`. Enforcement delivery and temporary gaps are recorded
in the Commit validation implementation plan.

### 6.4 Kernel Outputs

The kernel supplies representation-neutral:

- descriptor-semantic validation results;
- effective inherited collections with semantic provenance;
- effective specifications, instance contracts, and member definitions;
- graph-derived `InstanceTypeKind` classification;
- classification and endpoint-compatibility predicates;
- effective key-rule selection; and
- holon-conformance results.

These outputs are computed over existing holonic representations and reference-layer operations.
They do not require a separate semantic IR or a persisted effective-descriptor representation.

### 6.5 Enforcement Traceability

This document defines validity, not which checks a release enforces. Stable `DS-*` identifiers
name semantic requirements; they do not encode Always On or Switchable enforcement, enabled
state, or implementation status.

The [Commit validation specification](../validation/commit-validation-design-spec.md#12-obligations-attachments-and-enforcement)
owns that consumer's enforcement contract: Always On interpretation, lifecycle and Schema
dependency-integrity checks run unconditionally within their scopes, while
Switchable obligations are selected by attachments and enabled through persistent properties on
the Rule or configured Constraint. Registrations select implementations for required execution.
Disabling enforcement does not change the invariant or establish conformance. A successful
Commit assessment proves only its Always On and applicable enabled Switchable checks passed; it must
ignore Disabled Switchable obligations without recording. Query definitions for their activation.
Full conformance, as
defined here, still requires every applicable semantic condition to hold.

The kernel owns definitions and predicates. Commit owns triggers, subject discovery, bounded
prospective inputs, obligation discovery, registration lookup, invocation and result aggregation.
Commit must reuse kernel computations and predicates rather than define competing semantics.
The [implementation plan](../validation/commit-validation-impl-plan.md) records delivery status
and the unfinished validation infrastructure; this rule index is not evidence of completed enforcement.

## 7. Validation Rule Index

| Rule ID | Required validation |
| --- | --- |
| `DS-STRUCT-001` | Every holon has exactly one describing type |
| `DS-STRUCT-002` | Every holon has at most one direct parent |
| `DS-STRUCT-003` | Every `Extends` lineage is acyclic |
| `DS-STRUCT-004` | Every parented lineage terminates at `TypeDescriptor` |
| `DS-STRUCT-005` | `TypeDescriptor` is the unique descriptor root |
| `DS-SCHEMA-001` | Versioned schema dependencies are acyclic |
| `DS-SCHEMA-002` | Every cross-schema reference has a direct dependency declaration |
| `DS-SCHEMA-003` | Kernel inheritance-rule table defines all non-local Core policies |
| `DS-KIND-001` | Instance-kind anchor designation is local and singular |
| `DS-KIND-002` | Every instance-kind anchor is abstract |
| `DS-KIND-003` | Only `TypeDescriptor` lacks an instance-kind anchor |
| `DS-KIND-004` | Every describing type belongs to the required category |
| `DS-KIND-005` | Descriptor holons, and only descriptor holons, use meta-type describers |
| `DS-CONTRACT-001` | Redundant inherited-member declarations are prohibited |
| `DS-CONTRACT-002` | Semantic member names are unique within each namespace |
| `DS-CONTRACT-003` | Every effective member definition supplies usable, unambiguous interpretation facts |
| `DS-CONTRACT-004` | Contract members have the required instance kinds |
| `DS-DEFAULT-001` | Only required properties declare defaults |
| `DS-DEFAULT-002` | Every default conforms to its contextual ValueType and that type's effective constraints |
| `DS-REL-001` | Declared and inverse relationship pairing is bijective |
| `DS-REL-002` | Inverse endpoints correspond to declared endpoints |
| `DS-REL-003` | Both directions declare valid deletion semantics |
| `DS-REL-004` | Inverse relationship descriptors require `IsOrdered = false` |
| `DS-KEY-001` | Every holon type resolves exactly one instance key rule |
| `DS-KEY-002` | The selected key-rule target is compatible and executable |
| `DS-KEY-003` | The keyless root is explicit and key-rule inheritance is `Override` |
| `DS-LIFECYCLE-001` | Instance deletion honors the restrictive effective deletion policy |
| `DS-LIFECYCLE-002` | Successor publication honors the restrictive effective instance-versioning policy |
| `DS-CONSTRAINT-001` | A subtype must not relax an inherited applicable constraint |
| `DS-CONSTRAINT-002` | Every constraint attachment is applicable to the constrained descriptor through its `Extends` lineage |
| `DS-CONSTRAINT-003` | Every constraint configuration conforms to its constraint type and family invariants |
| `DS-ENUM-001` | Enum members are concrete variant descriptors with names unique within each effective enum definition |
| `DS-ENUM-002` | Stored enum tokens match canonical member names exactly |
| `DS-ENUM-003` | Enum token changes never rewrite or alias persisted values |
| `DS-CONFORM-001` | Every direct describing type is concrete |
| `DS-CONFORM-002` | Minimum applicability is member-specific; presence/count checks are separate |
| `DS-BIND-001` | Every populated property name binds uniquely |
| `DS-BIND-002` | Every populated independently authored relationship name binds uniquely |
| `DS-PROP-001` | Every enforced required property is explicitly present |
| `DS-PROP-002` | Every populated property value conforms |
| `DS-PROP-003` | Unbound instance properties are invalid |
| `DS-OCC-001` | Relationship occurrences are grouped by resolved descriptor identity |
| `DS-OCC-002` | Every relationship source and target is endpoint-compatible |
| `DS-OCC-003` | Every relationship collection satisfies ordering and duplicate policy |
| `DS-OCC-004` | Unbound independently authored relationships are invalid |
| `DS-CARD-001` | Effective relationship cardinality is satisfied |
| `DS-KEY-004` | A keyless holon carries no semantic key |
| `DS-KEY-005` | A keyed new holon carries exactly the computed key |
| `DS-KEY-006` | A local-Space semantic key remains associated with at most one lineage, including historical committed keys |
