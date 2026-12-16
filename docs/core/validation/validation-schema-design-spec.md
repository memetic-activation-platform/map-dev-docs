# Validation Extension Schema Design Spec

> This is intended schema and execution-boundary design. Delivered corpus counts, bindings,
> implementations and invocation at the recorded baseline belong in the
> [delivery closeout record](commit-validation-closeout.md#3-full-baseline-enforcement-inventory).
> The [implementation plan](commit-validation-impl-plan.md) proposes foundation PRs, including activation.
> The [status register](validation-obligation-status.md) tracks remaining obligation delivery.

## Purpose and authority

This specification defines the Validation Schema extension: the one-way Core-dependent holon
types and relationships for validation implementation, organization, result/evidence, `Validate`,
and non-Commit validation consumers.

The [Validation Architecture](validation-arch.md) owns validation layers, validator hierarchy,
execution boundaries, result semantics, and PVL separation. The
[Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) own the
representation-neutral meaning of Schema 2.0 descriptor conformance rules. This document owns the
runtime extension shape used to implement, group, invoke, and report validation rules. The
type-system-owned `Constraints` relationship defines configured invariants; Core owns the
complementary rule and binding vocabulary for Commit obligations that are not constraints.
The [Commit Validation Design Specification](commit-validation-design-spec.md#5-resolve-feature-registrations)
owns foundation execution, subject discovery, static registrations, activation and the acceptance
decision. This document defines the schema's role in those contracts; it does not introduce a
second activation policy.

## Package boundary

Core owns:

- `MetaValidationRule`, abstract `ValidationRule`, and the Commit rule-family descriptors;
- the initial Commit-rule metadata closure: `ValidationLevel`, `ValidationSeverity`, and
  `ValidationDeterminismClass`, including their required enum variants, plus `ValidationLevel`,
  `DeterminismClass`, `SemanticAuthority`, and `ValidationRuleDescription` property descriptors;
- the generic additive `ValidationBindings` / `ValidationBindingFor` relationship pair for
  non-constraint rules; and
- the `RuleOf` / materialized `Rules` relationship pair that records rule package provenance; and
- the classified Core rule vocabulary and intended applicability attachments.

The Validation Schema extension owns:

- `ValidationImplementation`;
- `ValidationRuleSet`;
- `ValidationResult`;
- `Validate.OperatorType` and its extension-owned affordance relationships;
- `CommandValidationRule`, `DanceValidationRule`, and `AgreementValidationRule` families;
- no VAL0b relationship contract that connects those types to rules, subjects, or one another.

The extension structurally depends on Core. Core has neither a structural dependency nor a
`load_with` dependency on the extension. The extension lives in
`map-holons/schema-src/validation/schema.tdl`; its generated loader artifact is
`map-holons/generated/json-imports/validation/schema.json`. The package is
`MAP Validation Schema-v0.1.0` and explicitly depends on `MAP Core
Schema-v0.0.7`.

The Validation Schema does not own:

- TDL syntax or source lowering;
- descriptor-kernel conformance algorithms;
- descriptor retrieval or effective-product computation;
- Holon Loading default materialization;
- Holochain Integrity callback behavior;
- descriptor-independent PVL semantics; or
- TypeActivation and governance policy.

Static Commit Enabled/Disabled state belongs to runtime registrations, not to a Core or extension
holon property. It creates no Core dependency on `ValidationImplementation`, no binding-level
override, and no caller-selected validation profile. Runtime Recognition/TypeActivation and future
dynamic implementation selection retain their separate contracts.

## Core-owned rule and binding model

### Foundation checks and feature obligations

Foundation identity, structural, declaration and interpretation checks run directly and always
block on failure. They need stable diagnostic vocabulary, not `ValidationBindings` or feature
registrations. A historical `ValidationRule` identity may remain for attribution; neither its
absence nor an omitted binding can turn off the check. Retained bindings to known foundation
identities are recognized without duplicate execution or a missing-feature-registration finding.

Feature obligations use schema attachments to declare applicability. Their registrations are
explicitly Enabled or Disabled. A rule or configured constraint can be declared and attached
before implementation if it has a disabled entry. Introducing an obligation does not enable it.
Activation requires affected-subject discovery, a compatible implementation, required prepared
context and public-path acceptance/rejection evidence, as defined by the Commit specification.

| Concern | Schema responsibility | Runtime responsibility |
| --- | --- | --- |
| Foundation check | May retain a historical diagnostic identity; no required attachment | Direct unconditional execution, including intrinsic declaration checks |
| Feature rule | Declare a rule and its effective `ValidationBindings` applicability | Resolve rule-key registration and evaluate when enabled |
| Configured constraint | Define type and parameters; attach configured instances through `Constraints` | Resolve concrete-type registration and evaluate when enabled |
| Disabled feature obligation | Preserve its intended declaration and attachment | Record non-evaluation separately; do not demand evaluator-only inputs |

### ValidationRule

A Core-owned `ValidationRule` is a holon that names one semantic validation condition.

It defines the commitment content, not the executable implementation. The target Core-owned
metadata surface is the four property descriptors listed in the package boundary above.
Constraint parameters belong only to `Constraint` instances and their `ConstraintType` contracts.
Future remediation or execution-selection metadata require an explicit schema-design decision;
they are not implied by this initial Core closure.

Rule instances must have stable `ValidationRule` identities even when their first implementation is
a Rust method on a family-specific wrapper. Rule identity is a stable authored semantic key, such
as `RequiredPropertyPresence.ValidationRule` or `ExtensionFoo.StringPattern.ValidationRule`, not a
generated storage identity. Saved holon identity may be resolved normally, but semantic rule
identity and wrapper dispatch must remain stable across loads and schema packaging.

Fixed or contextual feature checks outside the configured constraint model may be represented
by Core rule holons before executable support exists. A compatible `ValidationBindings` occurrence
makes a rule applicable; its registration makes it enabled or disabled. Applications and extensions
cannot remove inherited Core relationships or alter the runtime's activation state. An unbound
feature rule is not discovered through attachments. A foundation check still runs independently
of bindings. A parameterized invariant does not become a rule merely to gain a stable identity.

Rust may expose typed `ValidationRule` wrappers around `HolonReference`s to ValidationRule holons.
Those wrappers provide schema-backed access to rule metadata and dispatch inputs. They are runtime
facades over holon data, not separate semantic authorities and not the
descriptor-kernel algorithms themselves.

Execution-layer and required-context compatibility belong to the implementation, not the semantic
rule. The initial built-in implementation records them in its static registry; future dynamic
resolution may represent them on `ValidationImplementation` holons.

### Core rule families and extension `Validate`

Core's `MetaValidationRule` describes validation-rule type descriptors. Core Commit rule families
do not require a `Validate` affordance: initial Commit execution uses static dispatch and is not a
schema-dispatched operator call.

The Validation Schema defines a local `Validate` operator for future extension execution modes.
Its Command, Dance, and Agreement rule families may eventually afford that operator through
extension-owned relationships. VAL0b declares the `AffordsOperator` /
`ValidationRuleAffordedBy` descriptor pair but authors no affordance occurrence.

Validation's `AffordsOperator` is an extension-owned relationship identity, distinct from Core's
ValueType-owned `AffordsOperator` relationship. The two source contracts may share the forward
semantic member name. Their inverses are distinct because both are navigable from `OperatorType`
by name:

- `OperatorType -[ValueTypeAffordedBy]-> ValueType` is Core-owned;
- `OperatorType -[ValidationRuleAffordedBy]-> ValidationRule` is
  Validation-owned.

This does not add a Core dependency on Validation or widen operator affordance to general
`HolonType` contracts. `Validate` is not required by the initial static Commit implementation.

### ValidationRule families

`ValidationRule.HolonType` is abstract. It is the root of the validation-rule hierarchy, not the
describing type for ordinary concrete rule holons. Core Commit families specialize the rule shape
by validator level and descriptor family; they do not inherit or require the extension's `Validate`
operator.

Core Commit families include:

```text
ValidationRule.HolonType
  HolonValidationRule.HolonType
  PropertyValidationRule.HolonType
  ValueValidationRule.HolonType
    StringValidationRule.HolonType
    IntegerValidationRule.HolonType
    BooleanValidationRule.HolonType
    EnumValueValidationRule.HolonType
    BytesValidationRule.HolonType
    ValueArrayValidationRule.HolonType
  RelationshipValidationRule.HolonType
  TransactionValidationRule.HolonType
```

The Validation Schema extension defines `CommandValidationRule.HolonType`,
`DanceValidationRule.HolonType`, and `AgreementValidationRule.HolonType`, each extending the
Core `ValidationRule` root.

Specific families may add metadata appropriate to their validation context. They do not define a
second parameter model for configured definitional constraints; string length, numeric bounds,
cardinality, and analogous parameters belong to constraint instances.

Concrete validation rule holons should be described by the narrowest applicable rule-family
descriptor. A fixed string representation rule, if retained, should be described by
`StringValidationRule.HolonType`, not directly by abstract `ValidationRule.HolonType`; configured
string length is a `Constraint`, not a `ValidationRule`.

### Validation level and determinism

`ValidationLevel` identifies the semantic unit whose invariants are evaluated by a
`ValidationRule`, independent of the scope of data, graph traversal, or contextual dependencies
required to evaluate the rule. A Holon-level check may therefore require saved-data evidence
without becoming a Schema- or transaction-wide validation subject.

`KeyUniqueness.ValidationRule` has `SemanticAuthority DS-KEY-006`, is described by
`HolonValidationRule.HolonType`, and has `ValidationLevel Holon` and `DeterminismClass Contextual`.
It uses locally visible saved and staged key-to-lineage associations in the local HolonSpace.
Its binding on `HolonType.TypeDescriptor` makes it applicable to ordinary and descriptor holons
through inheritance; the registration controls enforcement. Key dispatch identifies an implementation; it does not
establish the identity of the discovered rule definition or replace its provenance.

### `ValidationBindings` relationships

`ValidationBindings` is the Core-owned declared relationship pair for non-constraint rule
commitments:

```text
TypeDescriptor -[ValidationBindings 0..*]-> ValidationRule
ValidationRule -[ValidationBindingFor 0..*]-> TypeDescriptor
```

The forward relationship is additive through `Extends`. Its generic contract is licensed once by
`MetaTypeDescriptor` through inherited `InstanceRelationships`, making it available to descriptor
kinds through ordinary inheritance. Each forward occurrence is authored on the descriptor
family root selected by the binding-placement convention below. Validation discovers occurrences
through the governed descriptor's populated effective-member targets, using
`effective_validation_bindings()` over the generic `effective_relationship_targets(member)`
descriptor-runtime primitive.

This pair replaces the superseded association model. Core defines no `ValidationBinding.HolonType`,
`AppliesTo` / `HasValidationBinding`, `UsesRule` / `UsedByValidationBinding`, or replacement
association holon.

Declared bindings must be well formed and have compatible schema placement. Disabling a subject
evaluator does not exempt its declaration from foundation checks. Enabled dispatch additionally
verifies implementation-level subject, family, declaring-role and native-kind compatibility.

`ValidationBindings` carries applicability only. The current Commit contract has no
binding-specific severity, blocking, profile, override, label, or remediation metadata. Every
applicable enabled obligation is mandatory and every finding uses `Error` severity. A disabled
obligation is recorded as unenforced, not evaluated as advisory and not converted into a finding
solely for being disabled. Missing registrations and failed enabled evaluations block Commit.

#### Binding placement

Additive inheritance is what makes applicability declarations economical. `ValidationBindings` accumulates through
`Extends`, and the governing descriptor at every validation subject level is itself a member of the
descriptor family it belongs to. One occurrence authored on a family root is therefore effective for
every descriptor in that family, discovered through the ordinary effective-member surface:

- Property Validation governs by a property descriptor such as `Title.PropertyType`, whose lineage
  reaches `PropertyType.TypeDescriptor`;
- Value Validation governs by a value descriptor such as `MapStringValueType.StringValueType`,
  whose lineage reaches `StringValueType.ValueType` and `ValueType.TypeDescriptor`;
- Holon Validation governs by a holon type such as `Book.HolonType`, whose lineage reaches
  `HolonType.TypeDescriptor`; and
- Relationship Validation governs by a declared relationship descriptor, whose lineage reaches
  `DeclaredRelationshipType.RelationshipType`.

**Bind each rule exactly once, on the root of the descriptor family that governs its subject
level.** Per-type or per-member authoring is not the default applicability model. It multiplies occurrences
without narrowing the commitment, and it fails open wherever an author omits one.

| Rule kind | Binding target |
| --- | --- |
| Universal descriptor invariant | `MetaTypeDescriptor.HolonType` |
| Category-specific descriptor invariant | `MetaPropertyType.MetaTypeDescriptor`, `MetaRelationshipType.MetaTypeDescriptor`, `MetaValueType.MetaTypeDescriptor`, or the applicable concrete meta-type |
| Holon instance conformance | `HolonType.TypeDescriptor` |
| Property instance conformance | `PropertyType.TypeDescriptor` |
| Value instance conformance | the applicable value-type family root, such as `StringValueType.ValueType` |
| Relationship occurrence conformance | `DeclaredRelationshipType.RelationshipType` |
| Schema aggregate | `Schema.HolonType` |

These rows specify placement of feature bindings or retained historical attribution. They do not
require a binding for a foundation check or turn a foundation identity into a feature registration.

The meta-type row and the `HolonType.TypeDescriptor` row select deliberately different populations,
and that difference is what keeps descriptor invariants off ordinary holons:

- a descriptor holon `T` selects `D(T)`, a meta-type whose lineage reaches
  `MetaTypeDescriptor.HolonType`. A binding there is effective for every descriptor holon and for no
  ordinary holon.
- an ordinary holon `H` selects `D(H)`, a concrete holon type whose lineage reaches
  `HolonType.TypeDescriptor` but never `MetaTypeDescriptor.HolonType`. A binding on
  `HolonType.TypeDescriptor` is effective for ordinary holons *and* for descriptor holons, because
  every meta-type also extends that root. That is the correct population for rules such as
  `ConcreteDescribingType` and `NoUndescribedProperties`, which govern every holon.

Never bind on bare `TypeDescriptor`. Every governing descriptor's lineage reaches it, so a binding
there is indistinguishable in effect from one on `HolonType.TypeDescriptor` while reading as though
it were descriptor-specific. The superseded association corpus bound sixteen descriptor invariants
that way; their correct target is `MetaTypeDescriptor.HolonType`.

A capability may bind more narrowly than the family root when a rule genuinely governs only part of
a family. Narrower placement is a deliberate scoping decision, not the default.

### Rule package provenance

Core owns the required `Rule -[RuleOf]-> Schema` and materialized inverse
`Schema -[Rules]-> Rule` pair. `RuleOf` records the single owning package for each concrete
`Constraint`, `ValidationRule`, or key-rule instance. It does not activate a rule or
replace `Constraints` or `ValidationBindings`. The Schema Design Specification owns the complete
ownership semantics; this package boundary ensures the pair remains available to the validation
vocabulary. `RuleOf` and `Rules` preserve exact forward/inverse version evidence. Raw Rules reads
retain historical participation; ordinary effective projection does not choose rule execution
versions. Publishing a Schema successor does not automatically copy inverse memberships.

### Core seed data

Core seeds stable rule identities and the intended applicability attachments. The owning package
authors each feature binding at its family root. Descendants inherit it through `Extends` and
cannot remove the Core commitment. Registration state determines whether its enforcement is ready;
seeding or attaching a rule does not register an implementation or enable it.

For example:

```text
PropertyType.TypeDescriptor
  ValidationBindings -> RequiredPropertyPresence.ValidationRule
```

This makes required-property presence applicable to every property descriptor. The rule is not
repeated on `RequiredDisplayName.PropertyType` or other individual descriptors. With an Enabled
registration it must evaluate or block; with a Disabled registration its applicable subjects are
recorded as unenforced. Configured length or other value constraints are separately attached
through `Constraints` and use their concrete constraint-type registrations.

Foundation checks execute without this seed data. Historical rule identities retained for their
diagnostics do not control enforcement or require a second execution path.

## TDL corpus deliverable

The target Core corpus must provide `MetaValidationRule`, abstract `ValidationRule`, the Commit
families, the four-property metadata closure described above, the generic
`ValidationBindings` / `ValidationBindingFor` pair licensed through `MetaTypeDescriptor`, and the
classified Core feature-rule declarations and intended family-root bindings. It also provides the
Core-owned `RuleOf` / `Rules` package provenance pair. It must never contain a `ValidationBinding`
association holon. There is no
requirement that attachment wait for executable support. A binding can precede implementation
when the runtime has an explicit disabled entry. Foundation checks do not require bindings.
The Core type-system corpus separately provides `Constraint`,
`ConstraintType`, `Constraints`, applicability declarations, and every Core constraint type used by
Core definitions.

The target corpus excludes the superseded `DefaultSeverity` and `MinimumBlockingBehavior`
surfaces. Registration activation is not a replacement schema blocking-policy property. Dated
source cleanup and regeneration status belongs in the implementation plan.

The Validation Schema extension must provide `ValidationImplementation`, `ValidationRuleSet`,
`ValidationResult`, `Validate`, and Command/Dance/Agreement rule families. VAL0b defines no
rule-to-implementation, rule-set-membership, result/evidence, or `Validate`-affordance occurrence.

The corpus should be usable both as loader input and as a golden fixture for TDL/JSON round-trip
tests. It must not encode executable Rust behavior; it names the holonic rule inventory and
relationship commitments that the runtime recognizes. Registrations and activation state remain
runtime code, not generated executable schema content.

The Core sources and their generated JSON are canonical for Commit rule/binding vocabulary. The
extension source remains `map-holons/schema-src/validation/schema.tdl`, with generated JSON at
`map-holons/generated/json-imports/validation/schema.json`.

The design must maintain traceability for every stable `DS-*` rule ID listed in
[Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md). The
[Validation Architecture](validation-arch.md) defines guarantees and layers; it does not define a
fixed set of enforcement categories. Feature predicates retain stable rule identities for
diagnostics and unsupported-rule handling. Foundation checks can use stable diagnostic identifiers
without rule holons, attachments or registrations. Kernel computations, coordination obligations
and evolution policies retain their owning contracts; one-to-one `ValidationRule` corpus coverage
is not required for every invariant.

### ValidationImplementation

`ValidationImplementation` reserves a future extension surface for describing executable behavior.
VAL0b defines neither its property shape nor a relationship that selects it for a rule. Dynamic
implementation resolution is outside the first Descriptor-Aware Commit Validation track.

### ValidationRuleSet

`ValidationRuleSet` reserves a future extension surface for reusable validation organization.
VAL0b defines no membership relationship, expansion semantics, or execution behavior.
Initial Descriptor-Aware Commit Validation operates on configured constraints discovered through
effective `Constraints` relationships and individual non-constraint `ValidationRule` identities
discovered through effective `ValidationBindings` relationships.

### ValidationResult

`ValidationResult` reserves a future extension surface for durable validation evidence. VAL0b
defines no property shape, attachment relationship, persistence policy, or evidence lifecycle.
Commit uses the transient Rust `CommitValidationReport` and `CommitValidationViolation` contracts
defined by the Commit Validation Design Specification instead.

Those transient contracts already have a delivery path to clients, and it is not the report.
Per-holon findings are stored on the staged holon itself and travel outward with the staged pool:
every dance response restores session state by exporting the complete staged pool into its wire
projection, so a staged holon's identity-only findings reach the client alongside its
`validation_state` on the same round trip that returns the Commit response. A client inspects the
findings for a rejected holon by reading that holon in the returned pool, not by reading a report.

The Commit response carries the acceptance decision, rejected staged identities, the derived
violation count, and `HasValidationFinding` transient carriers for findings without a staged
subject. Each `CommitValidationFinding.Projection` maps the existing violation fields to string
properties: kind, optional rule identity and code, optional constraint and constraint-type
identities, severity, subject kind and identities, message, and optional descriptor identity.
Carrier typing is best effort during bootstrap; allocation and population are required. Both
staged and carrier findings contribute to `ValidationViolationCount`. This transport requires no
durable evidence holon.

Disabled feature obligations have separate transient assessment metadata on completed accepted and
rejected responses. They identify subject, obligation, declaring provenance, configured constraint
where relevant, reason and the runtime release/registration configuration. They are not findings,
do not contribute to `ValidationViolationCount`, and do not require a durable `ValidationResult`
holon. Acceptance means foundation and enabled checks passed, not that disabled obligations were
satisfied. The Commit specification owns this metadata's projection contract.

## Deferred parameter and execution-selection model

VAL0b defines no rule parameter-schema, binding override, or execution-selection contract. String
length, integer range, cardinality, and analogous configured semantics are owned by their
constraint instances and the descriptor kernel; required-property behavior remains fixed descriptor
semantics. Any future rule parameter or execution-selection model must define its own Core or extension
property and relationship surface explicitly; it is not implied by `ValidationRule` or
`ValidationBindings`.

## Initial execution mode

The Commit runtime statically links checking code. Schema holons declare feature obligations and
applicability; they do not supply Rust function pointers, enable flags or implementation loaders.
The extension `Validate` operator and `ValidationImplementation` are not required by this path.
The [Commit registration contract](commit-validation-design-spec.md#5-resolve-feature-registrations)
defines the exact registration types and lookup order.

<a id="built-in-rule-registrations"></a>

### Feature-rule registrations

A static Rust table or exhaustive `match` maps each known feature-rule key to a `RuleRegistration`.
Adding a schema rule or a checking function does not populate that registry automatically; its
entry is authored in runtime source and compiled into the release, including disabled placeholders.

| Registration field | Contract |
| --- | --- |
| Activation | Enabled, or Disabled with an explicit reason; fixed for the assessment by the runtime release |
| Implementation or route | Typed subject handler, prepared semantic product or Schema aggregate handler; may be absent on a disabled entry |
| Subject level and required context | Compatible subject boundary and bounded inputs required by the implementation |
| Expected family role | Core role required in the encountered rule describer's lineage for enabled dispatch |
| Declaring-descriptor role | Core role required in the actual binding contributor's lineage |
| Native kind | Required native representation where the implementation is kind-specific |
| Diagnostic code | Stable invariant code supplied to the handler or product emitter |
| Subject applicability | Predicate over prepared classification; does not infer applicability from successful ownership checks |

A foundation check is not represented by a prerequisite flag on an optional feature registration.
Its stable identity and direct execution belong to the foundation inventory. A retained historical
binding to that identity neither disables the check nor causes duplicate execution.

### Constraint registrations

`StaticConstraintRegistry` is a separate static lookup keyed by the configured constraint's
concrete type. Each `ConstraintRegistration` has activation state, a compatible evaluator when
enabled, and subject/context preparation requirements. The configured instance supplies parameters;
it does not select an activation state. One concrete-type entry controls all applicable configured
instances it selects. Commit activation does not disable the shared pure evaluator for other
consumers such as `ValueDescriptor::validate_literal`.

Constraint discovery and evaluation do not require a non-constraint rule binding. The foundation
finds both effective attachment collections independently. Specialized value or relationship inputs
are prepared for enabled evaluators, not for disabled entries.

### Lookup, execution and acceptance

| Encountered obligation | Required behavior |
| --- | --- |
| Foundation check, attached historical identity or not | Execute directly as required by the algorithm, without a feature registration; a historical binding never causes duplicate execution |
| Applicable feature with Disabled entry | Record obligation, subject, declaring provenance, configured constraint identity where relevant and reason; do not invoke the evaluator or demand evaluator-only inputs |
| Applicable feature with Enabled entry | Verify compatibility, prepare required inputs and invoke; a violation or inability to complete blocks |
| Missing feature entry, or enabled entry without compatible implementation | Block with `UnsupportedValidationRule` or `UnsupportedConstraintType`; never treat it as implicitly disabled |

Rule lookup uses the encountered rule's key before any evaluator-only describer read. A missing
entry or enabled entry without implementation produces `UnsupportedValidationRule`; enabled
incompatible placement produces `IncompatibleValidationBinding`. Constraint lookup uses the
concrete type; unsupported enabled evaluation identifies both configured instance and type in
`UnsupportedConstraintType`. The actual bound references remain authoritative for identity and
provenance; a matching key does not establish definition identity, authority or version equivalence.

Foundation declaration checks independently assess inherited-obligation preservation
(DS-CONSTRAINT-001), attachment applicability (DS-CONSTRAINT-002) and configuration validity
(DS-CONSTRAINT-003). A malformed declaration still blocks when its evaluator is disabled. A
well-formed attachment can be declared before its evaluator is ready, but needs an explicit
disabled registration to defer subject evaluation. Missing registration is never an exemption.

Subject determination is foundation work. It includes relationship occurrences, empty directional
collections, removals, omitted successor memberships and affected inverse endpoints on unstaged
holons. Unimplemented evaluators cannot justify omitting those subjects. Features supply the
evaluators and specialized prospective context before enabling their registrations. Bootstrap
can succeed with disabled feature obligations if discovery and foundation checks succeed and all
applicable enabled checks pass; it does not thereby certify the disabled obligations.

An enabled constraint violation is Commit-blocking and retains Error severity, the family's
semantic code, configured instance, concrete type, subject and declaring provenance. Attribution
may use `PropertyValueConformance` or DS-CARD-001 without requiring that rule's binding. That
binding does not activate the constraint: the concrete-type registration does. The property
execution-evidence handler does not repeat native-kind or configured-value checks. Resolving a
usable governing descriptor and contextual ValueType remains a foundation requirement, regardless
of feature state.

The DS-SCHEMA-002 feature applies at Holon level on `HolonType.TypeDescriptor`, limited to
Components and Rules. Components are recognized through `TypeDescriptor` in their subject lineage;
Rules through `Rule.HolonType` or `ConstraintType.HolonType` in their governing lineage. For enabled
dependency assessment, missing or malformed `ComponentOf` or `RuleOf` produces `SchemaOwnership`,
not inapplicability. Exact source-local evidence and compatibility follow the
[role-recognition contract](commit-validation-design-spec.md#35-core-role-recognition).

Registries are not schema catalogs, dynamic loaders or author-controlled policies. The
[implementation plan](commit-validation-impl-plan.md#2-candidate-prs) records the
unfinished transition to this model. Its dated inventory, not these target contracts, establishes
which checking code and activation machinery are delivered.

## Schema-seeded non-authorable rule inventory

Core may seed rule holons for stable identity, diagnostics and feature dispatch. Feature bindings
declare applicability; enabled registrations control execution. Foundation identities can remain
diagnostic vocabulary without optional registrations. Inherited Core commitments are not removable
by application or extension authors, and authors cannot override runtime activation.

| Invariant area | Primary validator level | Semantic authority |
|---|---|---|
| Description and descriptor binding prerequisites | Holon | `DS-STRUCT-001`, `DS-CONFORM-001`, operation-specific no-retyping rules |
| Undescribed property policy and property binding | Holon / Property | `DS-BIND-001`, `DS-PROP-003` |
| Required property presence | Property | `DS-PROP-001` |
| Property value conformance | Property / Value | `DS-PROP-002` |
| BaseValue and selected ValueType kind matching | Generic Value | MAP-seeded value-dispatch rule |
| Core value-constraint conformance | Specific Value | Value-constraint semantics selected by the value type descriptor |
| Enum definition / token validity | Holon / Enum Value | `DS-ENUM-001/002` |
| Relationship declaration and occurrence binding | Relationship | `DS-BIND-002`, `DS-OCC-001`, `DS-OCC-004` |
| Endpoint compatibility | Relationship | `DS-OCC-002` |
| Relationship collection policy | Relationship | `DS-OCC-003` |
| Configured relationship cardinality | Relationship / Commit | Effective `CardinalityConstraint`; `DS-CARD-001` where graph context is available |
| Relationship descriptor pairing and deletion declarations | Relationship Descriptor | `DS-REL-*` |
| Descriptor structure, kind, and contract validity | Descriptor Holon | `DS-STRUCT-*`, `DS-KIND-*`, `DS-CONTRACT-*` |
| Default declaration validity | Descriptor Holon | `DS-DEFAULT-*` |
| Schema dependency validity | Schema / Descriptor Holon | `DS-SCHEMA-*` |
| Instance key rule validity | Holon | `DS-KEY-*` |

<a id="current-validationrule-disposition"></a>

### Core rule identity disposition

The table records semantic ownership and replacements in the Core vocabulary, not release
activation. "Kernel semantics" identifies the normative algorithm; it does not mean every such
identity is an always-on foundation check or that kernel code runs only through a binding.
The Commit specification's foundation catalog and interpretation guards define direct checks;
feature obligations use explicit registrations. "Remove" means configured constraints or an
exclusively kernel-owned invariant replace the former identity.

Delivered identity counts, authored bindings, implementations and enabled/disabled states belong
in the implementation plan. Retained historical foundation names are diagnostic vocabulary, not
activation controls. `ExactlyOneDescribedBy.ValidationRule` is not required: resolving a usable
governing descriptor is a direct foundation check, separate from configured cardinality evaluation.

| Identity | Semantic disposition | Semantic authority / replacement |
| --- | --- | --- |
| `AtMostOneDirectParent.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `AcyclicExtendsLineage.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `ExtendsLineageTerminatesAtTypeDescriptor.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `UniqueTypeDescriptorRoot.ValidationRule` | Kernel semantics | `DS-STRUCT-005` |
| `SchemaDependenciesAcyclic.ValidationRule` | Kernel semantics | `DS-SCHEMA-*` |
| `CrossSchemaDependenciesDeclared.ValidationRule` | Kernel semantics; Core feature obligation with Holon-level Component/Rule subject scope | `DS-SCHEMA-002`; activation follows the dependency-representation work recorded in the implementation plan |
| `CoreAccumulatorsAreAdditive.ValidationRule` | Remove | `DS-SCHEMA-003` is exclusively a kernel invariant with exhaustive unit tests |
| `LocalInstanceKindAnchorDesignation.ValidationRule` | Kernel semantics | `DS-KIND-*` |
| `InstanceKindAnchorsAreAbstract.ValidationRule` | Kernel semantics | `DS-KIND-*` |
| `TypeDescriptorRootKindException.ValidationRule` | Kernel semantics | `DS-KIND-*` |
| `DescribingCategoryCompatibility.ValidationRule` | Kernel semantics | `DS-KIND-*` |
| `DescriptorMetaTypeCorrespondence.ValidationRule` | Kernel semantics | `DS-KIND-*` |
| `NoInheritedMemberRedeclaration.ValidationRule` | Foundation declaration check | kernel inheritance rules |
| `UniqueSemanticMemberNames.ValidationRule` | Foundation interpretation check | `DS-CONTRACT-*` |
| `WellFormedEffectiveMemberDefinitions.ValidationRule` | Foundation interpretation guards; remaining relationship policies are feature obligations | `DS-CONTRACT-*` |
| `ContractMemberKindCompatibility.ValidationRule` | Kernel semantics | `DS-CONTRACT-*` |
| `InheritedValueConstraintNonRelaxation.ValidationRule` | Foundation declaration check | `DS-CONSTRAINT-001` |
| `DefaultsRequireRequiredProperties.ValidationRule` | Kernel semantics; Holon-level definition check | `DS-DEFAULT-001` |
| `DefaultValueConformance.ValidationRule` | Kernel semantics; Holon-level definition check | `DS-DEFAULT-002` |
| `InverseEndpointCorrespondence.ValidationRule` | Kernel semantics | `DS-REL-002` |
| `DirectionalDeletionDeclarations.ValidationRule` | Kernel semantics | `DS-REL-003` |
| `EffectiveKeyRuleSelection.ValidationRule` | Kernel semantics | `DS-KEY-001` |
| `KeyRuleTargetCompatibility.ValidationRule` | Kernel semantics | `DS-KEY-002` |
| `ExplicitKeylessBaseline.ValidationRule` | Kernel semantics | `DS-KEY-003` |
| `EnumMemberNamesUnique.ValidationRule` | Kernel semantics | `DS-ENUM-001` |
| `AbstractMemberMinimumEnforcement.ValidationRule` | Kernel semantics | `DS-CONFORM-002`; member-specific minimum exemptions preserve structural requirements |
| `UniquePropertyMemberBinding.ValidationRule` | Foundation guard attribution; no feature registration required | `DS-BIND-001`; contract-guard attribution |
| `RelationshipOccurrenceGrouping.ValidationRule` | Kernel semantics | `DS-OCC-001` |
| `AdditionalRelationshipPolicy.ValidationRule` | Kernel semantics | `DS-OCC-004` |
| `ExplicitKeylessness.ValidationRule` | Kernel semantics | `DS-KEY-004` |
| `KeyPresenceAndValue.ValidationRule` | Kernel semantics | `DS-KEY-005`, including missing or conflicting required declaring-owner evidence on creates and new immutable versions |
| `KeyUniqueness.ValidationRule` | Contextual, local HolonSpace | `DS-KEY-006` |
| `ConcreteDescribingType.ValidationRule` | Kernel semantics | `DS-CONFORM-001` |
| `NoUndescribedProperties.ValidationRule` | Kernel semantics | `DS-PROP-003` |
| `RequiredPropertyPresence.ValidationRule` | Kernel semantics | `DS-PROP-001` |
| `PropertyValueConformance.ValidationRule` | Kernel semantics | `DS-PROP-002` |
| `BaseValueKindMatchesString.ValidationRule` | Kernel semantics | native value-kind conformance |
| `StringLength.ValidationRule` | Remove | `StringLengthConstraint.ConstraintType` attached to a string value type |
| `BaseValueKindMatchesInteger.ValidationRule` | Kernel semantics | native value-kind conformance |
| `IntegerRange.ValidationRule` | Remove | `NumericRangeConstraint.ConstraintType` attached to an integer value type |
| `BaseValueKindMatchesBoolean.ValidationRule` | Kernel semantics | native value-kind conformance |
| `BaseValueKindMatchesEnum.ValidationRule` | Kernel semantics | native value-kind conformance |
| `EnumTokenMembership.ValidationRule` | Kernel semantics | enum value semantics |
| `EnumTokenNonRetroactivity.ValidationRule` | Exact-version guarantee; no separate Commit evaluator required | `DS-ENUM-003`, guaranteed by exact-version interpretation of `Version`-bound enum references |
| `BaseValueKindMatchesBytes.ValidationRule` | Kernel semantics | native value-kind conformance |
| `BytesLength.ValidationRule` | Remove | `BytesLengthConstraint.ConstraintType` attached to a bytes value type |
| `RelationshipOccurrenceBinding.ValidationRule` | Kernel semantics | `DS-BIND-002` |
| `RelationshipEndpointCompatibility.ValidationRule` | Kernel semantics | `DS-OCC-002` |
| `RelationshipCollectionPolicy.ValidationRule` | Kernel semantics | `DS-OCC-003` |
| `RelationshipCardinality.ValidationRule` | Remove | `CardinalityConstraint.ConstraintType`; `DS-CARD-001` is the stable finding identity for evaluating effective instances |
| `RelationshipDescriptorPairing.ValidationRule` | Kernel semantics | `DS-REL-001` |

### Enum, default, and holon conformance placement

Feature rules use the canonical applicability roots below, with inherited bindings. Historical
foundation names retain their attribution roots without requiring bindings or registrations to
execute the check. All seven listed identities have Deterministic semantics. An enabled feature
implementation must be compatible with its family and subject independently of placement.

| Identity | Family / level | Feature applicability root or historical attribution root |
| --- | --- | --- |
| `EnumTokenMembership` | EnumValue / Value | `EnumValueType.ValueType` |
| `EnumMemberNamesUnique` | Holon / Holon | `MetaEnumValueType.MetaValueType` |
| `DefaultsRequireRequiredProperties` | Holon / Holon | `MetaPropertyType.MetaTypeDescriptor` |
| `DefaultValueConformance` | Holon / Holon | `MetaPropertyType.MetaTypeDescriptor` |
| `ConcreteDescribingType` | Holon / Holon | `HolonType.TypeDescriptor` |
| `UniquePropertyMemberBinding` | Holon / Holon | `HolonType.TypeDescriptor` |
| `AbstractMemberMinimumEnforcement` | Holon / Holon | `MetaTypeDescriptor.HolonType` |

`EnumMemberNamesUnique` owns duplicate-token and concrete-`Variants`-target checks
(`DS-ENUM-001`) when enabled. `EnumTokenNonRetroactivity` names the exact-version guarantee,
not a required separate evaluator or a feature that must be activated.

Enabled default rules assess property-descriptor definitions. `DS-DEFAULT-001` produces a
`RuleViolation` on the property-descriptor Holon subject. `DefaultValueConformance` invokes
the shared value assessment once against the declaring property's effective value type.
Constraint failures use `ConstraintViolation` with subject
`Value { holon_identity: <property descriptor>, property: "DefaultValue" }`, rule key
`DefaultValueConformance`, and `descriptor_identity` identifying the descriptor that
contributed the constraint, retaining constraint and constraint-type provenance. Native-kind
and enum findings retain their own rule keys.
The ordinary assessment of `DefaultValue` under `AnyBaseValue` is a separate contract and
must not duplicate findings. Staged property definitions are assessed even when unused; saved
supporting definitions and unrelated Schema members are not independently scheduled. Commit
never supplies a default to satisfy an omission.

The contract-vocabulary guard is a direct foundation check. A populated colliding property name
receives one DS-BIND-001 finding with the historical `UniquePropertyMemberBinding` identity,
naming the colliding descriptors and declaring owners. Other unusable vocabulary, or a subject
without a populated colliding name, retains an explaining generic blocker. No contribution is
selected arbitrarily. The guard needs neither a binding nor a feature registration; a retained
historical binding does not cause duplicate checking or optional feature dispatch. An undeclared
property with zero matching declarations is the separate DS-PROP-003 feature check when enabled.

The Core constraint inventory additionally introduces `ItemCountConstraint.ConstraintType` and
`UniqueItemsConstraint.ConstraintType` for configured value-array invariants. They have no
same-named current `ValidationRule` identity to retain or replace.

Extension-authored `ValidationRule` holons are for additional non-constraint validation
commitments. They extend the Core rule vocabulary, use the same type-specific
`ValidationBindings` mechanism, and are added by schemas that depend on Core. An extension-defined
configured invariant is instead an extension `ConstraintType` and constraint instance under the
type-system model.

## Extension authoring

An extension author introduces a non-constraint feature obligation by:

1. Defining its semantics and subject scope and declaring a `ValidationRule` holon in a Schema
   that depends on Core.
2. Declaring a `ValidationBindings` occurrence at the root of the extension-owned descriptor
   family it governs, under the placement convention above. Attachment may precede implementation.
3. Providing an explicit runtime feature registration. Until enforcement is ready, the entry is
   Disabled with a reason. An unknown rule with no entry blocks; authoring schema alone does not
   populate the registry.

Activation is a runtime delivery: supply a compatible implementation, complete affected-subject
discovery and input preparation, demonstrate valid acceptance, invalid rejection and blocking on
missing required context through the public operation path, then enable the entry. The schema
author or caller cannot enable it per request. Every applicable enabled obligation must evaluate
or block; explicitly disabled obligations are recorded separately.

For a configured invariant, define the extension `ConstraintType`, its applicability declarations
and parameters, then attach a configured instance through `Constraints`. Provide an explicit
concrete-type registration, initially disabled if needed. Enabling it applies to all selected
configured instances, not just the initiating feature's example. No Core descriptor property or
specialized relationship pair is needed. Foundation checks validate declarations independently;
disabling a subject evaluator does not excuse a malformed attachment or configuration.

## Deferred behavior

The following remain deferred:

- additional dynamic rule-set selection beyond effective attachment discovery;
- dynamic `ValidationImplementation` activation and selection;
- WASM, third-party, or process-isolated validation engines;
- generic Dance-based validation dispatch;
- `ValidationRuleSet` expansion and nested rule-set semantics;
- persisted `ValidationResult` policies beyond explicit evidence use cases; and
- validation receipt acceptance rules.

## Open decisions

- Exact property and relationship names for the deferred extension implementation, rule-set, and
  result/evidence surfaces.
- Duplicate normalization for additive effective bindings collected across an `Extends` lineage. The
  binding-placement convention makes this a narrow case rather than a routine one: binding once at
  the family root leaves no inherited occurrence for a descendant to repeat, and a descendant that
  repeats one anyway is an inherited-member redeclaration under `DS-CONTRACT-001`. The remaining
  question is whether two independently owned schemas may both bind the same rule into one
  effective collection, and how such a collection normalizes.
