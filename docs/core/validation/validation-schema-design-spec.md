# Validation Extension Schema Design Spec

> This is intended schema and execution-boundary design. Delivered corpus counts, bindings,
> implementations and invocation at the recorded baseline belong in the
> [delivery closeout record](commit-validation-closeout.md#3-full-baseline-enforcement-inventory).
> The [implementation plan](commit-validation-impl-plan.md) proposes infrastructure PRs, including activation.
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
The [Commit Validation Design Specification](commit-validation-design-spec.md#5-read-activation-and-locate-implementations)
owns Always On execution, subject discovery, static registrations, activation and the acceptance
decision. This document defines the schema's role in those contracts; it does not introduce a
second activation policy.

## Package boundary

Core owns:

- `MetaValidationRule`, abstract `ValidationRule`, and the Commit rule-family descriptors;
- the initial Commit-rule metadata closure: `ValidationLevel`, `ValidationSeverity`, and
  `ValidationDeterminismClass`, including their required enum variants, plus `ValidationLevel`,
  `DeterminismClass`, `SemanticAuthority`, and `ValidationRuleDescription` property descriptors;
- the `ValidationActivation` enum (Enabled/Disabled) and `ValidationActivation.PropertyType` on
  Rule, configured Constraint and configured KeyRule holons, inherited through their Core contracts;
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

Enabled/Disabled is persistent Core schema data on Rule and configured Constraint holons,
not metadata on runtime registrations. Static registries identify implementations. This creates no
Core dependency on extension `ValidationImplementation` and no per-binding or per-request override.
Runtime Recognition/TypeActivation and dynamic implementation selection remain separate concerns.

## Core-owned rule and binding model

### Obligation and Attach

An **Obligation** is either a Rule or a configured Constraint. **Attach** means to declare its
applicability to a type's governed subjects through a schema relationship: `ValidationBindings`
for a Rule, `Constraints` for a configured Constraint. An **attachment** is the relationship
occurrence; inherited applicability uses ordinary effective relationship semantics.

These collective terms introduce no `Obligation` or `Attachment` holon type. Attaching does not
implement or enable enforcement. The [Commit terminology](commit-validation-design-spec.md#12-obligations-attachments-and-enforcement)
defines Always On and Switchable enforcement and validation infrastructure. Neither enforcement
category is an ontology-defined type. Enabled/Disabled is a persistent enum property on each
Rule or configured Constraint, independent of implementation registration.

<a id="foundation-checks-and-feature-obligations"></a>

### Always On and Switchable obligations

Always On policy protects interpretation, operation legality and unconditional infrastructure
or lifecycle invariants. Versioning permission, fixed membership, governor continuity and
DS-SCHEMA-001 are Always On under the [Commit catalog](commit-validation-design-spec.md#91-always-on-checks).
Always On policy requires enforcement whenever an obligation applies. The implementation mechanism can be
registered evaluation, an intrinsic check or a construction guarantee; policy does not select it. Intrinsic checks can be scheduled by
the algorithm without an attachment. An Always On obligation represented by a schema holon must
carry Enabled; Disabled is invalid configuration and cannot suppress the check. Historical
bindings or semantic products do not cause duplicate execution.

Switchable obligations declare applicability through attachments and carry their own activation
property. Disabled obligations are ignored during subject evaluation: no findings, observations,
response metadata or evaluator-only preparation are produced. Registrations can be supplied before
activation; implementation availability does not change persistent state. Query definitions to
inspect which obligations are Enabled or Disabled.

### Persistent activation property

Core owns `ValidationActivation.MapEnumValueType` with Enabled and Disabled variants and the required
`ValidationActivation.PropertyType` in the Rule contract, inherited by configured Constraints and
configured KeyRules. `ValidationRule`, Constraint and KeyRule families carry this property on their instances.
It is not on a new `Obligation` type, an attachment, an evaluator registration or solely on
`ConstraintType`. The runtime name `ObligationActivation` denotes the decoded enum value.

Every Rule, configured Constraint and configured KeyRule definition explicitly authors its activation value.
No TDL authoring default is defined by this contract.
A future authoring convenience would have to materialize a persistent value before Commit;
it could not introduce an assessment-time fallback.

Missing or malformed activation is a declaration defect. An operational failure while reading
activation aborts assessment. Neither condition permits an implicit activation value. State is read from the exact bound obligation version, including an
explicitly referenced staged definition. Changing state is an ordinary schema-data change under
existing authoring, versioning and adoption contracts, not an assessment option.

Two configured Constraints of one type can have different activation. Every effective attachment
to one exact configured Constraint version sees the same value; attachments cannot override it.
Always On declarations must carry Enabled. Declaration/configuration checks remain mandatory even
when the subject-evaluation obligation is Disabled.

| Concern | Schema responsibility | Runtime responsibility |
| --- | --- | --- |
| Enforcement policy | No new Always On/Switchable holon type is introduced | Use explicit per-check policy; do not infer it from registry presence |
| Rule or configured Constraint | Persist explicit activation on the holon and declare its applicability | Read the exact version's state before implementation lookup |
| Always On obligation | If represented by a holon, it carries Enabled | Enforce through its specified registered or intrinsic route; reject Disabled configuration |
| Switchable obligation carrying Disabled | Preserve intended declaration and attachments | Skip without lookup, evaluation or recording |
| Obligation requiring evaluation | Supply valid definition and activation | Locate compatible code, prepare bounded inputs and evaluate or block |

### ValidationRule

A Core-owned `ValidationRule` is a holon that names one semantic validation condition.

It defines the commitment content, not the executable implementation. The target Core-owned
metadata surface includes the descriptive property descriptors and persistent activation listed
in the package boundary above.
Constraint parameters belong only to `Constraint` instances and their `ConstraintType` contracts.
Future remediation or execution-selection metadata require an explicit schema-design decision;
they are not implied by this initial Core closure.

Rule instances must have stable `ValidationRule` identities even when their first implementation is
a Rust method on a family-specific wrapper. Rule identity is a stable authored semantic key, such
as `RequiredPropertyPresence.ValidationRule` or `ExtensionFoo.StringPattern.ValidationRule`, not a
generated storage identity. Saved holon identity may be resolved normally, but semantic rule
identity and wrapper dispatch must remain stable across loads and schema packaging.

Fixed or contextual Switchable checks outside the configured constraint model may be represented
by Core rule holons before executable support exists. A compatible `ValidationBindings` occurrence
makes a rule applicable; its persistent activation property controls Switchable enforcement. Applications and extensions
cannot remove inherited Core relationships or override activation per request. An unbound
Switchable rule is not discovered through attachments. An Always On check still runs independently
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
evaluator does not exempt its declaration from Always On checks. Enabled dispatch additionally
verifies implementation-level subject, family, declaring-role and native-kind compatibility.

`ValidationBindings` carries applicability only. The current Commit contract has no
binding-specific severity, blocking, profile, override, label, or remediation metadata. Every
applicable enabled obligation is mandatory and every finding uses `Error` severity. A disabled
Switchable obligation is skipped without recording. Missing required support and failed
Always On or Enabled evaluations block Commit; missing state never implies Disabled.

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

These rows specify placement of rule bindings or retained historical attribution. They do not
require a binding for an Always On check or turn an Always On identity into a Switchable obligation registration.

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
authors each Switchable rule binding at its family root. Descendants inherit it through `Extends` and
cannot remove the Core commitment. The Rule's persistent activation determines Switchable enforcement;
seeding or attaching a rule does not register an implementation or enable it.

For example:

```text
PropertyType.TypeDescriptor
  ValidationBindings -> RequiredPropertyPresence.ValidationRule
```

This makes required-property presence applicable to every property descriptor. The rule is not
repeated on `RequiredDisplayName.PropertyType` or other individual descriptors. With Enabled on
the Rule holon it must evaluate or block; with Disabled it is skipped without recording. Configured length or other value constraints are separately attached
through `Constraints` and use their concrete constraint-type registrations.

Always On checks execute without this seed data. Historical rule identities retained for their
diagnostics do not control enforcement or require a second execution path.

## TDL corpus deliverable

The target Core corpus must provide `MetaValidationRule`, abstract `ValidationRule`, the Commit
families, the descriptive metadata and persistent activation defined above, the generic
`ValidationBindings` / `ValidationBindingFor` pair licensed through `MetaTypeDescriptor`, and the
classified Core Switchable rule declarations and intended family-root bindings. It also provides the
Core-owned `RuleOf` / `Rules` package provenance pair. It must never contain a `ValidationBinding`
association holon. There is no
requirement that attachment wait for executable support. A binding can precede implementation
when the Rule holon explicitly carries Disabled. Always On checks do not require bindings.
The Core type-system corpus separately provides `Constraint`,
`ConstraintType`, `Constraints`, applicability declarations, and every Core constraint type used by
Core definitions.

The target corpus excludes the superseded `DefaultSeverity` and `MinimumBlockingBehavior`
surfaces. The persistent activation property is not a per-binding severity or blocking-policy override. Dated
source cleanup and regeneration status belongs in the implementation plan.

The Validation Schema extension must provide `ValidationImplementation`, `ValidationRuleSet`,
`ValidationResult`, `Validate`, and Command/Dance/Agreement rule families. VAL0b defines no
rule-to-implementation, rule-set-membership, result/evidence, or `Validate`-affordance occurrence.

The corpus should be usable both as loader input and as a golden fixture for TDL/JSON round-trip
tests. It must not encode executable Rust behavior; it names the holonic rule inventory and
relationship commitments that the runtime recognizes. Implementation registrations remain runtime code. Activation is ordinary Rule/Constraint
property data and is carried through TDL and generated loader representations.

The Core sources and their generated JSON are canonical for Commit rule/binding vocabulary. The
extension source remains `map-holons/schema-src/validation/schema.tdl`, with generated JSON at
`map-holons/generated/json-imports/validation/schema.json`.

The design must maintain traceability for every stable `DS-*` rule ID listed in
[Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md). The
[Validation Architecture](validation-arch.md) defines guarantees and layers; it does not define a
fixed set of enforcement categories. Rule predicates with Switchable enforcement retain stable rule identities for
diagnostics and unsupported-rule handling. Always On checks can use stable diagnostic identifiers
without requiring rule holons or attachments; their specified route may be intrinsic or registered. Kernel computations, coordination obligations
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

Disabled Switchable obligations are not recorded in Commit reports or responses. Their
persistent activation is queried from Rule and configured Constraint definitions. This introduces
no `DisabledObligationObservation`, result holon, transient response holon or receipt. Commit
acceptance establishes only that applicable Always On and Enabled checks passed.

## Deferred parameter and execution-selection model

VAL0b defines no rule parameter-schema, binding override, or execution-selection contract. String
length, integer range, cardinality, and analogous configured semantics are owned by their
constraint instances and the descriptor kernel; required-property behavior remains fixed descriptor
semantics. Any future rule parameter or execution-selection model must define its own Core or extension
property and relationship surface explicitly; it is not implied by `ValidationRule` or
`ValidationBindings`.

## Initial execution mode

The Commit runtime statically links checking code. Schema holons declare Switchable obligations and
applicability; they do not supply Rust function pointers, enable flags or implementation loaders.
The extension `Validate` operator and `ValidationImplementation` are not required by this path.
The [Commit registration contract](commit-validation-design-spec.md#5-read-activation-and-locate-implementations)
defines the exact registration types and lookup order.

<a id="built-in-rule-registrations"></a>

<a id="feature-rule-registrations"></a>

<a id="switchable-rule-registrations"></a>

### Rule implementation registrations

Static Rust mappings connect rule keys to checking implementations and compatible input contracts.
They may serve Always On and Switchable obligations. Adding a Rule holon or checking function does
not automatically register code, and editing a registration does not alter a holon's activation.

| Registration field | Contract |
| --- | --- |
| Implementation or route | Typed subject handler, prepared semantic product or Schema aggregate handler |
| Subject level and context | Compatible subject boundary and bounded inputs |
| Family and declaring roles | Required semantic roles; attachment provenance is optional for algorithm-selected Always On invocation |
| Native kind | Required representation for kind-specific implementations |
| Diagnostic code | Stable invariant code |
| Subject applicability | Predicate over prepared classification; not inferred from implementation availability |

Registrations carry no activation property. If policy requires registered execution and compatible
support is missing, assessment blocks. An intrinsic Always On path may execute without a registry
entry. A historical binding or registered route never causes duplicate checking.

### Constraint registrations

The concrete type key selects a compatible evaluator; each configured Constraint supplies its own
persistent activation and parameters. Sharing an evaluator does not couple configured instances'
activation. Commit does not change QueryCore's literal-evaluation contract or other consumers'
use of the shared pure evaluator.

### Lookup, execution and acceptance

| Encountered obligation | Required behavior |
| --- | --- |
| Missing or malformed activation | Block as a declaration defect; never infer Disabled |
| Operational failure while reading activation | Abort assessment and preserve prior outcomes; never report it as a defect or infer a value |
| Always On | Enforce via the required intrinsic or registered route; a schema holon carrying Disabled is invalid |
| Well-formed Switchable Rule or Constraint carrying Disabled | Skip without implementation lookup, evaluator-only inputs, findings, observations or response metadata |
| Enabled Switchable obligation | Locate compatible implementation, prepare required inputs and evaluate or block |
| Required registered execution without compatible support | Block with `UnsupportedValidationRule` or `UnsupportedConstraintType` |

Read activation during definition discovery, before evaluator-only describer reads or compatibility
preparation. Required incompatible rule dispatch retains `IncompatibleValidationBinding`. Exact
bound versions remain authoritative for identity and state; matching keys only select code.

Declaration safeguards still assess inherited-obligation preservation, attachment applicability
and configuration validity. Disabled skips subject evaluation, not these Always On checks or
relationship-subject discovery. State changes affect every attachment to the same exact obligation
version and cannot be overridden by the caller. They do not certify earlier accepted data.

Constraint failures retain their configured-instance and type identities and semantic codes.
`PropertyValueConformance` attribution does not enable a Constraint or replace its activation
property. The execution-evidence handler does not repeat value checks. Obtaining a usable governing
descriptor and contextual ValueType remains infrastructure work independently of activation.

The DS-SCHEMA-002 policy and inputs remain as specified by the Commit contract and descriptor
semantics; changing activation storage does not reclassify it. Current infrastructure delivery
and remaining per-obligation work belong in the plan and status register.

## Schema-seeded non-authorable rule inventory

Core may seed rule holons for stable identity, diagnostics and dispatch for Switchable obligations. Rule bindings
declare applicability; persistent activation controls Switchable execution. Always On identities can remain
diagnostic vocabulary without making registration presence an enforcement-policy flag. Inherited Core commitments are not removable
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
identity is an always-on Always On check or that kernel code runs only through a binding.
The Commit specification's Always On catalog and guards define required enforcement;
Switchable obligations use explicit registrations. "Remove" means configured constraints or an
exclusively kernel-owned invariant replace the former identity.

Baseline identity counts, bindings and implementations belong in the closeout record. Current
progress belongs in the status register; persistent activation is queried from the definitions. Retained historical Always On diagnostic names are diagnostic vocabulary, not
activation controls. `ExactlyOneDescribedBy.ValidationRule` is not required: resolving a usable
governing descriptor is a direct Always On check, separate from configured cardinality evaluation.

| Identity | Semantic disposition | Semantic authority / replacement |
| --- | --- | --- |
| `AtMostOneDirectParent.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `AbstractPropertyParent.ValidationRule` | Always On; concrete property definitions are leaves | `DS-STRUCT-006` |
| `AcyclicExtendsLineage.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `ExtendsLineageTerminatesAtTypeDescriptor.ValidationRule` | Kernel semantics | `DS-STRUCT-*` lineage integrity |
| `UniqueTypeDescriptorRoot.ValidationRule` | Kernel semantics | `DS-STRUCT-005` |
| `SchemaDependenciesAcyclic.ValidationRule` | Always On; bounded Schema dependency integrity | `DS-SCHEMA-001` |
| `CrossSchemaDependenciesDeclared.ValidationRule` | Kernel semantics; Core Switchable obligation with Holon-level Component/Rule subject scope | `DS-SCHEMA-002`; activation follows the dependency-representation work recorded in the implementation plan |
| `CoreAccumulatorsAreAdditive.ValidationRule` | Remove | `DS-SCHEMA-003` is exclusively a kernel invariant with exhaustive unit tests |
| `LocalInstanceKindAnchorDesignation.ValidationRule` | Always On; descriptor-kind interpretation | `DS-KIND-*` |
| `InstanceKindAnchorsAreAbstract.ValidationRule` | Always On; descriptor-kind model | `DS-KIND-*` |
| `TypeDescriptorRootKindException.ValidationRule` | Always On; descriptor-kind interpretation | `DS-KIND-*` |
| `DescribingCategoryCompatibility.ValidationRule` | Always On; governing category compatibility | `DS-KIND-*` |
| `DescriptorMetaTypeCorrespondence.ValidationRule` | Always On; descriptor/meta-type correspondence | `DS-KIND-*` |
| `NoInheritedMemberRedeclaration.ValidationRule` | Always On declaration check | kernel inheritance rules |
| `UniqueSemanticMemberNames.ValidationRule` | Always On interpretation check | `DS-CONTRACT-*` |
| `WellFormedEffectiveMemberDefinitions.ValidationRule` | Always On; structural usability only | `DS-CONTRACT-003`; member-definition self-conformance is a separate process |
| `ContractMemberKindCompatibility.ValidationRule` | Always On; member descriptor category compatibility | `DS-CONTRACT-*` |
| `InheritedValueConstraintNonRelaxation.ValidationRule` | Always On declaration check | `DS-CONSTRAINT-001` |
| `DefaultsRequireRequiredProperties.ValidationRule` | Kernel semantics; Holon-level definition check | `DS-DEFAULT-001` |
| `DefaultValueConformance.ValidationRule` | Kernel semantics; Holon-level definition check | `DS-DEFAULT-002` |
| `InverseEndpointCorrespondence.ValidationRule` | Kernel semantics | `DS-REL-002` |
| `DirectionalDeletionDeclarations.ValidationRule` | Kernel semantics | `DS-REL-003` |
| `EffectiveKeyRuleSelection.ValidationRule` | Kernel semantics | `DS-KEY-001` |
| `KeyRuleTargetCompatibility.ValidationRule` | Kernel semantics | `DS-KEY-002` |
| `ExplicitKeylessBaseline.ValidationRule` | Kernel semantics | `DS-KEY-003` |
| `EnumMemberNamesUnique.ValidationRule` | Kernel semantics | `DS-ENUM-001` |
| `AbstractMemberMinimumEnforcement.ValidationRule` | Always On applicability; underlying minimum obligations retain their own policies | `DS-CONFORM-002`; `MinimumApplies` computes applicability only; presence/count obligations enforce their own requirements |
| `UniquePropertyMemberBinding.ValidationRule` | Always On guard attribution; intrinsic or registered execution as specified | `DS-BIND-001`; contract-guard attribution |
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
| `EnumTokenNonRetroactivity.ValidationRule` | Always On | `DS-ENUM-003`; mechanism: guaranteed by construction through exact-version interpretation of Version-bound enum references |
| `BaseValueKindMatchesBytes.ValidationRule` | Kernel semantics | native value-kind conformance |
| `BytesLength.ValidationRule` | Remove | `BytesLengthConstraint.ConstraintType` attached to a bytes value type |
| `RelationshipOccurrenceBinding.ValidationRule` | Kernel semantics | `DS-BIND-002` |
| `RelationshipEndpointCompatibility.ValidationRule` | Kernel semantics | `DS-OCC-002` |
| `RelationshipCollectionPolicy.ValidationRule` | Kernel semantics | `DS-OCC-003` |
| `RelationshipCardinality.ValidationRule` | Remove | `CardinalityConstraint.ConstraintType`; `DS-CARD-001` is the stable finding identity for evaluating effective instances |
| `RelationshipDescriptorPairing.ValidationRule` | Kernel semantics | `DS-REL-001` |

### Enum, default, and holon conformance placement

DS-CONTRACT-003's Always On scope is structural usability. It does not own or execute broader
member-definition conformance; the ordinary holon-conformance path assesses each descriptor under
its own meta-type and selects each obligation by its policy and state. DS-CONFORM-002 always
computes `MinimumApplies(H, M)`, including exact-identity abstract exemptions. It does not
perform presence/count tests, make optional members required or reactivate a Disabled obligation.
The historical `AbstractMemberMinimumEnforcement.ValidationRule` key remains unchanged. See the [Commit boundaries](commit-validation-design-spec.md#362-structural-validity-and-minimum-applicability).
Shared property/value/array checking paths carry no blanket enforcement policy of their own.

Switchable rules use the canonical applicability roots below, with inherited bindings. Historical
Always On diagnostic names retain their attribution roots without allowing attachment or registration presence to
determine enforcement policy. All seven listed identities have Deterministic semantics. An enabled Switchable obligation
implementation must be compatible with its family and subject independently of placement.

| Identity | Family / level | Switchable applicability root or historical attribution root |
| --- | --- | --- |
| `EnumTokenMembership` | EnumValue / Value | `EnumValueType.ValueType` |
| `EnumMemberNamesUnique` | Holon / Holon | `MetaEnumValueType.MetaValueType` |
| `DefaultsRequireRequiredProperties` | Holon / Holon | `MetaPropertyType.MetaTypeDescriptor` |
| `DefaultValueConformance` | Holon / Holon | `MetaPropertyType.MetaTypeDescriptor` |
| `ConcreteDescribingType` | Holon / Holon | `HolonType.TypeDescriptor` |
| `UniquePropertyMemberBinding` | Holon / Holon | `HolonType.TypeDescriptor` |
| `AbstractMemberMinimumEnforcement` | Holon / Holon | `MetaTypeDescriptor.HolonType` |

`EnumMemberNamesUnique` owns duplicate-token and concrete-`Variants`-target checks
(`DS-ENUM-001`) when enabled. `EnumTokenNonRetroactivity` (DS-ENUM-003) is Always On and
guaranteed by construction through exact-version references. Its retained Rule holon carries
Enabled; a missing dedicated evaluator does not justify Disabled or an unsupported finding.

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

The contract-vocabulary guard is a direct Always On check. A populated colliding property name
receives one DS-BIND-001 finding with the historical `UniquePropertyMemberBinding` identity,
naming the colliding descriptors and declaring owners. Other unusable vocabulary, or a subject
without a populated colliding name, retains an explaining generic blocker. No contribution is
selected arbitrarily. The guard is scheduled independently of optional bindings; a retained
historical binding does not cause duplicate checking or optional dispatch for Switchable obligations. An undeclared
property with zero matching declarations is the separate DS-PROP-003 Switchable check when enabled.

The Core constraint inventory additionally introduces `ItemCountConstraint.ConstraintType` and
`UniqueItemsConstraint.ConstraintType` for configured value-array invariants. They have no
same-named current `ValidationRule` identity to retain or replace.

Extension-authored `ValidationRule` holons are for additional non-constraint validation
commitments. They extend the Core rule vocabulary, use the same type-specific
`ValidationBindings` mechanism, and are added by schemas that depend on Core. An extension-defined
configured invariant is instead an extension `ConstraintType` and constraint instance under the
type-system model.

## Extension authoring

An extension author introduces a Switchable Rule by defining its semantics and scope, declaring
the Rule with explicit persistent activation, and attaching it at the appropriate family root.
An unfinished evaluator leaves that holon Disabled. Before authoring/adopting Enabled, provide
compatible registered implementation, full subject discovery, required inputs and public-path
acceptance/rejection evidence.

For a Constraint, define its concrete type, applicability and parameters, declare a configured
instance with explicit activation, and attach it through `Constraints`. Supply a compatible shared
evaluator before enabling that configured instance. Other instances of the type retain their own
state; all attachments to the same exact instance version share its state. No caller or binding
can override the property. Always On declaration checks continue regardless of subject-evaluation
activation; Disabled obligations produce no per-assessment records.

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
