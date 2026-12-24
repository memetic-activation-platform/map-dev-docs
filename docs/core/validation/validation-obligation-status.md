# Validation Obligation Status

This living register covers the complete validation-obligation inventory: delivered, partially
implemented and outstanding obligations. Keep completed rows in the register and update them as
support, attachments and enforcement change. The [infrastructure plan](commit-validation-impl-plan.md)
owns implementation sequencing; the [closeout record](commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
preserves the dated baseline and delivery history.

## Dashboard

[![Count-based validation dashboard: implementation support, recorded enforcement and activation status](../media/validation-obligation-dashboard.png)](../media/validation-obligation-dashboard.html)

[Open the expandable dashboard](../media/validation-obligation-dashboard.html).
Completion is by inventory-row count, with no credit for partial support. The inventories overlap
and have separate denominators; these percentages do not measure production readiness or effort.

The tables below are the source of the dashboard counts. After changing support, enforcement,
infrastructure status or the evidence date, run `python3 tools/update-validation-dashboard.py` from
the repository root. Regenerate the PNG preview from the updated SVG, and commit the HTML, SVG
and PNG with the register. The PNG can also be uploaded directly to Discord. Run
`python3 tools/update-validation-dashboard.py --check` to detect stale HTML/SVG outputs; this check
does not validate the PNG. Dashboard layout is
maintained in `docs/core/media/validation-obligation-dashboard.html.in`; generation uses only Python's
standard library. Persistent activation remains explicitly unrecorded until its evidence is supplied.

## Reading and maintaining this register

**Evidence reviewed: December 18, 2026.** Runtime statuses below are initialized from the recorded
map-holons `919a24e` evidence. They are the latest recorded support, not a fresh audit of every
current runtime path. Subsequent delivery evidence must update the affected rows, including
regressions and changes in supported scope. The tooling row separately records #914 delivered
through merged PR #915 at `d7bc24d` on December 18, 2026. This static-tooling delivery does not
establish runtime DS-SCHEMA-002 support.

Track these dimensions independently:

- **Policy:** the intended Always On or Switchable assignment from the design specifications.
- **Implementation:** checking code or a construction guarantee, with its demonstrated scope.
- **Attachment:** whether the production schema supplies an applicable Rule binding or configured
  Constraint attachment. A declared type or available evaluator does not establish attachment.
- **Recorded enforcement:** whether the public path actually performs the check when applicable.
  `Active` means recorded execution; `Partial` means only the stated subset; `Inactive` means no
  subject enforcement is recorded. `Guaranteed` identifies construction semantics. These labels
  describe behavior, not persistent activation-property values.
- **Persistent activation:** exact Enabled/Disabled values on Rule or configured Constraint
  versions. **Not recorded for this inventory; F2 delivery remains pending.** Do not translate
  legacy Active into an authored Enabled value, or Inactive/unfinished into Disabled. Always On
  is a required policy, not proof of a delivered unconditional route. Activation of a configured
  Constraint belongs to that instance, not to its evaluator type.

For every delivery, retain the row and record the implementation revision, verification date,
supported subjects/operations, attachment and activation evidence, and remaining limits. When F2
lands, add exact Rule/configured Constraint versions and their authored Enabled/Disabled values to
these rows; record Unknown when evidence is unavailable. Activation evidence is scoped to a named
Core release or Space and exact referenced definitions; one Space's configuration does not establish
another's. Existing lineages retain their exact governing references. A merged evaluator alone does
not establish that an obligation is attached, enabled or enforced.

The inventory retains all **47 declared Rules, seven concrete Core constraint types and 11
built-in checks** from closeout (the former whole-workset PVL proposal is replaced by the
existing atomic publication safeguard), plus configured Constraint instances and additional feature,
operation and tooling obligations. These overlapping views must not be summed as distinct
semantic obligations: a built-in path can enforce part of a named Rule.

<a id="1-foundation-progress"></a>

## 1. Infrastructure progress

| Candidate PR | Status | Evidence |
| --- | --- | --- |
| [F1: Always On obligations](commit-validation-impl-plan.md#21-f1-always-on-obligations) | Unfinished; existing guards reusable | Pending implementation revision and evidence |
| [F4: Descriptor structure and conformance separation](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation) | Unfinished; narrowed contracts require runtime alignment | Pending implementation revision and evidence |
| [F2: Persistent activation and implementation lookup](commit-validation-impl-plan.md#22-f2-persistent-activation-and-implementation-lookup) | Unfinished | Pending implementation revision and evidence |
| [F3: Relationship subject and obligation discovery](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) | Unfinished | Pending implementation revision and evidence |

## 2. Rule obligations

All 47 declared Rules remain visible, including delivered checks. Names omit the common
`.ValidationRule` suffix. Each row inherits the evidence date and persistent-activation status
above. The baseline evidence is linked per row; follow-up links retain the detailed gaps.

| Rule | Policy | Implementation / mechanism | Attached? | Recorded enforcement | Evidence and remaining work |
| --- | --- | --- | --- | --- | --- |
| `AtMostOneDirectParent` (DS-STRUCT-002) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `AbstractPropertyParent` (DS-STRUCT-006) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `AcyclicExtendsLineage` (DS-STRUCT-003) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `ExtendsLineageTerminatesAtTypeDescriptor` (DS-STRUCT-004) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `UniqueTypeDescriptorRoot` (DS-STRUCT-005) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `SchemaDependenciesAcyclic` (DS-SCHEMA-001) | Always On | Yes; Registered Schema aggregate | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Runtime direct-dependency enforcement outstanding (#836). [dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| `LocalInstanceKindAnchorDesignation` (DS-KIND-001) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `InstanceKindAnchorsAreAbstract` (DS-KIND-002) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `TypeDescriptorRootKindException` (DS-KIND-003) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `DescribingCategoryCompatibility` (DS-KIND-004) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `DescriptorMetaTypeCorrespondence` (DS-KIND-005) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `NoInheritedMemberRedeclaration` (DS-CONTRACT-001) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `UniqueSemanticMemberNames` (DS-CONTRACT-002) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Always On | Partial; Descriptor product | Yes | Partial | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Structural-only scope requires runtime alignment and coverage verification; historical Partial covered a broader definition. [F4](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation); [separate member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance) |
| `ContractMemberKindCompatibility` (DS-CONTRACT-004) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `InheritedValueConstraintNonRelaxation` (DS-CONSTRAINT-001) | Always On | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `DefaultsRequireRequiredProperties` (DS-DEFAULT-001) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `DefaultValueConformance` (DS-DEFAULT-002) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `InverseEndpointCorrespondence` (DS-REL-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `DirectionalDeletionDeclarations` (DS-REL-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessBaseline` (DS-KEY-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Commit enforcement outstanding; Gate 5 explicitly deferred December 19 to future key-enforcement delivery, which must name an accountable owner when scheduled and settle the route before activation. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `EnumMemberNamesUnique` (DS-ENUM-001) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Always On | Yes; `MinimumApplies` target; baseline evidence handler | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Verify runtime separation of Always On `MinimumApplies` from presence/count evaluation and persistent activation; baseline handler execution alone does not establish this alignment. [F4](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation), [F2 integration](commit-validation-impl-plan.md#22-f2-persistent-activation-and-implementation-lookup); [kernel predicate](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability) |
| `UniquePropertyMemberBinding` (DS-BIND-001) | Always On | Yes; Contract guard | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `ExplicitKeylessness` (DS-KEY-004) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyPresenceAndValue` (DS-KEY-005) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ConcreteDescribingType` (DS-CONFORM-001) | Switchable | Yes; Descriptor product | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `KeyUniqueness` (DS-KEY-006) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `NoUndescribedProperties` (DS-PROP-003) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `RequiredPropertyPresence` (DS-PROP-001) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `PropertyValueConformance` (DS-PROP-002) | Switchable | Yes; Evidence handler + shared value checks | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesString` | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesInteger` | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesBoolean` | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesEnum` | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `EnumTokenMembership` (DS-ENUM-002) | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `EnumTokenNonRetroactivity` (DS-ENUM-003) | Always On | Delivered; exact-version construction guarantee; no separate handler required | No | Guaranteed; no separate invocation | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Always On guarantee is supplied; activation-property migration remains with F2 |
| `BaseValueKindMatchesBytes` | Switchable | Yes; Registered subject/value check | Yes | Active | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | Switchable | Partial; Intrinsic declaredness guard; remainder pending | No | Partial | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Declaredness guard exists; remaining occurrence binding unfinished. [infrastructure PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Endpoint enforcement outstanding. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring) |
| `RelationshipCollectionPolicy` (DS-OCC-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipDescriptorPairing` (DS-REL-001) | Switchable | Unavailable; no evaluator implemented | No | Inactive | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

`PropertyValueConformance` and `AbstractMemberMinimumEnforcement` have execution-evidence handlers;
the shared value/member checks produce the actual conformance findings. Their Active status does
not claim duplicate checking. DS-CONTRACT-003's Partial status preserves the broader historical
coverage qualification; F4 must verify alignment with its current structural-only contract.
DS-CONFORM-002 must separately align the Always On `MinimumApplies` predicate with independently
activated presence/count obligations. Relationship conformance moved out of DS-CONTRACT-003 remains
tracked by its own rows. DS-BIND-002 has only intrinsic declaredness coverage, not general occurrence
binding. F1/F2 policy routing and persistent activation remain separate from existing enforcement.

## 3. Constraint obligations

### Evaluator support

All seven concrete Core constraint types are retained. Evaluator support does not establish the
activation of any configured instance. Production attachment evidence here is the recorded
closeout scope; test-only attachments do not establish production enforcement.

| Constraint type | Policy | Evaluator support | Production attachments | Recorded enforcement | Evidence / remaining work |
| --- | --- | --- | --- | --- | --- |
| `StringLengthConstraint` | Switchable | Yes; Shared pure value evaluator | Yes | Active when applicable | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `BytesLengthConstraint` | Switchable | Yes; Shared pure value evaluator | None recorded; test coverage only | Inactive in production; supported attachments are evaluated | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `NumericRangeConstraint` | Switchable | Yes; Shared pure value evaluator | None recorded; test coverage only | Inactive in production; supported attachments are evaluated | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `ItemCountConstraint` | Switchable | Yes; Shared pure value evaluator | None recorded; test coverage only | Inactive in production; supported attachments are evaluated | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `UniqueItemsConstraint` | Switchable | Yes; Shared pure value evaluator | None recorded; test coverage only | Inactive in production; supported attachments are evaluated | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `PositionalStringTemplateSyntaxConstraint` | Switchable | Yes; Shared pure value evaluator | Yes | Active when applicable | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status) |
| `CardinalityConstraint` | Switchable | Partial; Declaration checks; subject evaluator pending | Yes; 394 recorded attachments, not 394 types | Inactive for relationship counts | [Recorded evaluator evidence](commit-validation-closeout.md#33-constraint-evaluator-status); configuration/attachment checks exist; subject evaluator and prospective context remain feature work; [F3](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) supplies discovery; [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

### Configured Constraint instances

The following source inventory was inspected at map-holons `232d6fe2` on December 18. Each instance
is a separate obligation configuration even when several share a type. This source inspection
identifies definitions and attachments; it is not new runtime-enforcement or persistent-activation
evidence. Persistent Enabled/Disabled values remain unrecorded for all rows pending F2.

| Configured instance | Source scope / attachment | Implementation and recorded enforcement |
| --- | --- | --- |
| `Length16k.StringLengthConstraint` | Core; `MapStringValueType` | Delivered evaluator; Active on reached values; attachment restored by #811 |
| `ValidSyntax.PositionalStringTemplateSyntaxConstraint` | Core; `PositionalStringTemplateValueType` | Delivered evaluator; Active on reached values |
| `ZeroOrMore.CardinalityConstraint` | Core relationship declarations | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ExactlyOne.CardinalityConstraint` | Core relationship declarations | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ZeroOrOne.CardinalityConstraint` | Core relationship declarations | Declaration checks delivered; subject cardinality enforcement outstanding |
| `OneOrMore.CardinalityConstraint` | Core relationship declarations | Declaration checks delivered; subject cardinality enforcement outstanding |
| `OneToFive.CardinalityConstraint` | Query; `OrderBySpecs` | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ShortText.StringLengthConstraint` | Test schema `BookAuthorInverseSchema` | Supported value evaluator; test-only configuration, not production activation evidence |
| `SignedScore.NumericRangeConstraint` | Test schema `BookAuthorInverseSchema` | Supported value evaluator; test-only configuration, not production activation evidence |
| `ShortBytes.BytesLengthConstraint` | Test schema `BookAuthorInverseSchema` | Supported value evaluator; test-only configuration, not production activation evidence |

[Core value instances](https://github.com/evomimic/map-holons/blob/232d6fe2/schema-src/core/concrete-value-types.tdl),
[Core cardinality instances](https://github.com/evomimic/map-holons/blob/232d6fe2/schema-src/core/root.tdl),
[Query instance](https://github.com/evomimic/map-holons/blob/232d6fe2/schema-src/query/schema.tdl), and
[test instances](https://github.com/evomimic/map-holons/blob/232d6fe2/schema-src/test/book-person-inverse.tdl)
provide source evidence. Add new instances here when introduced; retain delivered configurations
with their release/version and activation evidence. Historical attachment totals above must not
be read as a fresh attachment audit of this source revision.

Each configured Constraint has its own state. Before enabling one, verify every attachment to that
exact instance, including bootstrap and inverse paths. Sharing an evaluator does not enable other
instances. Preserve conjunctive enabled contributions and intended schema attachments.

## 4. Built-in and persistence obligations

All 11 built-in checks remain visible. They need no separate attachment; their implementation and
recorded enforcement are independent of the target policy routing in F1/F2. Shared paths retain
per-obligation policy and activation rather than acquiring a single policy of their own.

| Built-in check | Policy | Implementation / mechanism | Recorded enforcement | Evidence and remaining work |
| --- | --- | --- | --- | --- |
| Constraint attachment applicability (DS-CONSTRAINT-002) | Always On | Yes; Intrinsic declaration check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Constraint configuration validity (DS-CONSTRAINT-003) | Always On | Yes; Intrinsic declaration check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Reject undeclared authored relationships | Always On | Yes; Intrinsic declaredness guard | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Reject duplicate updates to one saved source | Always On | Yes; Candidate identity check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Enforce permission to create a successor version | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Preserve relationship membership fixed at first publication | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Preserve the governing descriptor across versions | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Check supported relationship removals | Always On | Partial; Bounded removal-safety preparation | Partial | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); #834 bounded support; verify identity, evidence/authority, lifecycle legality, paired effects and atomic preparation/retry for each supported operation; unsupported effects or unavailable coordination block; [F1](commit-validation-impl-plan.md#21-f1-always-on-obligations) and [removal safety](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety) |
| Check property values and their effective constraints | Per-obligation assignment | Yes; Shared value/element checking | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Check native array kinds and individual elements | Per-obligation assignment | Yes; Shared value/element checking | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Enforce PVL at persistence boundaries and publish the local call atomically | Always On | Yes; Existing PVL/storage checks, final Integrity validation and outer-call abort | Active | [Recorded storage and atomic-outcome evidence](commit-validation-closeout.md#34-built-in-check-status); [PR #910](https://github.com/evomimic/map-holons/pull/910); separate whole-workset preflight withdrawn December 24, 2026; no new runtime implementation claimed |

Constraint applicability/configuration checks validate declarations, not actual relationship counts.
The declaredness guard reports `UndeclaredRelationship`; lifecycle guards retain
`DuplicateSavedSource`, `InstanceVersioningDenied`, `FixedMembershipChanged`,
`FixedMembershipPolicyUnavailable` and `GoverningDescriptorContinuity` attribution. Bounded removal
safety does not establish general endpoint, occurrence or cardinality conformance. Shared value
and array paths assess reached values/elements and supported constraints; they do not discover
relationship collections. Existing storage/Integrity defenses and outer-call rollback enforce
atomic local publication. The December 24, 2026 removal of the separate F5 preflight proposal
changes the required mechanism, not recorded runtime behavior or the evidence review date.

<a id="5-additional-feature-obligations"></a>

## 5. Additional Switchable obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work; it does not assert that the new activation property is already authored as Disabled. Runtime support
must be verified at activation.

| Obligation | Status | Requirement destination |
| --- | --- | --- |
| Configured key-rule validity (proposed DS-KEY-007) | Diagnostic/route decision explicitly deferred December 19, 2026; enforcement outstanding; DS-KEY-007 remains an unadopted proposal | Future key-enforcement delivery owns Gate 5; name an accountable owner when scheduled and settle identity, route and attribution before activation. [Recorded deferral](commit-validation-closeout.md#c8-open-decisions) |
| `ThemeTokenAssignmentPairUniqueness` (THEME-001): lineage-pair uniqueness | Deferred owning-feature follow-up | [DAHN Theme follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up) |
| `ThemeTokenAssignmentDesignTokenType` (THEME-002): value conformance to the exact token version | Deferred owning-feature follow-up | [DAHN Theme follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up) |
| `ThemeCompleteDesignTokenCoverage` (THEME-003): complete token coverage and exclusion of extraneous tokens | Deferred owning-feature follow-up | [DAHN Theme follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up) |

The [transferred acceptance](commit-validation-closeout.md#appendix-c-transferred-requirements-and-acceptance)
and linked owning plans retain the detailed requirements. These rows do not create another
validation-led project.

## 6. Operation and tooling obligations

| Obligation | Status | Requirement destination |
| --- | --- | --- |
| DeleteHolon relationship policies and combined transaction effects | Deferred; deletion design decisions open | [Closeout operation obligations](commit-validation-closeout.md#21-operations-outside-commit-obligation-status); consuming deletion plan to be assigned |
| Static authored source binding and direct dependencies | Delivered; merged December 18, 2026 at map-holons `d7bc24d`. `map-schema verify-references` is enforced in schema verification and CI over `schema-src` (including test), `house-troupe` and `visualizer-commons`. Checks ownership-based closure binding, direct dependencies, corpus-wide key uniqueness and dependency cycles; rejects authored `Predecessor`. The corpus is clean; 112 map-schema tests and all four maintainer manual checks passed. TDL v0.14 reference-surface documentation is delivered through merged DevDocs #123 and the decision record in #122. Runtime DS-SCHEMA-002 remains outstanding in #836. | [#914 closed](https://github.com/evomimic/map-holons/issues/914), [#915 merged](https://github.com/evomimic/map-holons/pull/915), [implementation d7bc24d](https://github.com/evomimic/map-holons/commit/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7), [passing CI on reviewed head 232d6fe2](https://github.com/evomimic/map-holons/actions/runs/50227979987), [DevDocs #123](https://github.com/memetic-activation-platform/map-dev-docs/pull/123); [decision record](commit-validation-closeout.md#6-decision-record); [retained dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| Restrict direct storage mutation entry points | Outstanding; explicit priority/owner decision required | [Retained persistence requirements](commit-validation-closeout.md#c7-persistence-integrity-and-entry-points) |
| Unknown-outcome recovery | Deferred; no protocol adopted | [Open decisions](commit-validation-closeout.md#c8-open-decisions) |
| Update-staging default population | Tracked follow-up | #913; [related work](commit-validation-closeout.md#c6-other-tracked-work) |
| Validation performance | Tracked proposals; adoption and measurement required | #903/#816; [optimization proposals](commit-validation-proposed-optimizations.md) |

Obligation-specific delivery retains the acceptance recorded at closeout and the target contracts
in the design spec. Infrastructure delivery does not mark these obligations complete. Feature plans
supply evaluators, specialized context and activation evidence; this register does not schedule
them. Persistence integrity work needs an explicit priority even where no domain feature drives it.

## 7. Long-running persistent-space readiness

**Decision required; owner unassigned.** Before declaring long-running persistent spaces production
ready, the owning release plan must name the Switchable obligations that must be Enabled in the
initial Core definitions. Record the exact Core release and Rule/configured Constraint versions,
their attachments, implementation and context evidence, and the supported production behavior
that depends on them. Review the retained key, dependency, endpoint, occurrence and cardinality
requirements above; this record does not preselect their release scope or mark them delivered.

For each obligation permitted to remain Disabled, record the resulting enforcement limit and
whether the supported production behavior can operate within it. No such readiness decision has
been made. Completion of F1–F4 alone does not supply it or establish production readiness.

This decision is required before establishing production lineages because successors retain their
exact governing descriptor and the activation values reached through its exact references.
Publishing an Enabled successor definition does not upgrade those lineages. See the
[activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract).
If production adoption requires changing existing lineages, a separately approved migration,
retyping or reset strategy is needed; none is defined by this plan. This is a release-readiness
decision, not another aggregate evaluator-implementation milestone. F2 records explicit authored
values; consuming feature plans still deliver evaluators, context and activation evidence.
