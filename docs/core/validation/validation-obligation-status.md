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
standard library. The authored-activation summary counts the Rule table's Authored activation column.

## Reading and maintaining this register

**Evidence reviewed: December 30, 2026.** Runtime statuses below are initialized from the recorded
map-holons `919a24e` evidence. They are the latest recorded support, not a fresh audit of every
current runtime path. Subsequent delivery evidence must update the affected rows, including
regressions and changes in supported scope. The tooling row separately records #914 delivered
through merged PR #915 at `d7bc24d` on December 18, 2026. This static-tooling delivery does not
establish runtime DS-SCHEMA-002 support. [Section 8](#8-always-on-routing-evidence-f1) records the
F1 routing delivered in [PR #920](https://github.com/evomimic/map-holons/pull/920).
[Section 9](#9-f4-evidence) records the F4 delivery in [PR #925](https://github.com/evomimic/map-holons/pull/925).
[Section 10](#10-f2-evidence) records the F2 implementation, which is not yet merged.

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
  versions. **Authored activation is recorded for Core Schema v0.0.15**, as authored by the F2
  implementation. Core v0.0.14 and earlier have no activation values. Do not infer enforcement from
  an authored value, or an authored value from recorded enforcement. Always On
  is a required policy, not proof of a delivered unconditional route. Activation of a configured
  Constraint belongs to that instance, not to its evaluator type.

For every delivery, retain the row and record the implementation revision, verification date,
supported subjects/operations, attachment and activation evidence, and remaining limits. When a
definition's authored activation changes, update its row and the Core release named above; record
Unknown when evidence is unavailable. Activation evidence is scoped to a named
Core release or Space and exact referenced definitions; one Space's configuration does not establish
another's. Existing lineages retain their exact governing references. A merged evaluator alone does
not establish that an obligation is attached, enabled or enforced.

The inventory retains all **47 declared Rules, seven concrete Core constraint types and 11
built-in checks** from closeout, plus configured Constraint instances and additional feature,
operation and tooling obligations. These overlapping views must not be summed as distinct
semantic obligations: a built-in path can enforce part of a named Rule.

<a id="1-foundation-progress"></a>

## 1. Infrastructure progress

| Candidate PR | Status | Evidence |
| --- | --- | --- |
| [F1: Always On obligations](commit-validation-impl-plan.md#21-f1-always-on-obligations) | Delivered | [#916](https://github.com/evomimic/map-holons/issues/916), [PR #920](https://github.com/evomimic/map-holons/pull/920) at [`2129a6b5`](https://github.com/evomimic/map-holons/commit/2129a6b520f84ca70e2fe4bcd3acc9c705dea4ea); [routing evidence](#8-always-on-routing-evidence-f1) |
| [F4: Descriptor structure and conformance separation](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation) | Delivered | [#923](https://github.com/evomimic/map-holons/issues/923), [PR #925](https://github.com/evomimic/map-holons/pull/925) at [`535820bf`](https://github.com/evomimic/map-holons/commit/535820bf8d4e8b021c651b8494f2d0967ed32bdd); [F4 evidence](#9-f4-evidence) |
| [F2: Persistent activation and implementation lookup](commit-validation-impl-plan.md#22-f2-persistent-activation-and-implementation-lookup) | Unfinished; implemented, awaiting merge | [#926](https://github.com/evomimic/map-holons/issues/926) at [`11337af8`](https://github.com/evomimic/map-holons/commit/11337af809060c2e26929fc8253efd38c71575cc); [F2 evidence](#10-f2-evidence) |
| [F3: Relationship subject and obligation discovery](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) | Unfinished | Pending implementation revision and evidence |

## 2. Rule obligations

All 47 declared Rules remain visible, including delivered checks. Names omit the common
`.ValidationRule` suffix. Each row inherits the evidence date above. Authored activation is the value in
Core Schema v0.0.15. The baseline evidence is linked per row; follow-up links retain the detailed gaps.

| Rule | Policy | Implementation / mechanism | Attached? | Recorded enforcement | Authored activation | Evidence and remaining work |
| --- | --- | --- | --- | --- | --- | --- |
| `AtMostOneDirectParent` (DS-STRUCT-002) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `AbstractPropertyParent` (DS-STRUCT-006) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `AcyclicExtendsLineage` (DS-STRUCT-003) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `ExtendsLineageTerminatesAtTypeDescriptor` (DS-STRUCT-004) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `UniqueTypeDescriptorRoot` (DS-STRUCT-005) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `SchemaDependenciesAcyclic` (DS-SCHEMA-001) | Always On | Yes; Registered Schema aggregate | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Runtime direct-dependency enforcement outstanding (#836). [dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| `LocalInstanceKindAnchorDesignation` (DS-KIND-001) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `InstanceKindAnchorsAreAbstract` (DS-KIND-002) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `TypeDescriptorRootKindException` (DS-KIND-003) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `DescribingCategoryCompatibility` (DS-KIND-004) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `DescriptorMetaTypeCorrespondence` (DS-KIND-005) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `NoInheritedMemberRedeclaration` (DS-CONTRACT-001) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `UniqueSemanticMemberNames` (DS-CONTRACT-002) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); F4 completed the structural-only scope, including endpoint usability. The baseline's Partial status covered a broader definition. [F4 evidence](#9-f4-evidence); [separate member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance); [F1 routing](#rule-routes) |
| `ContractMemberKindCompatibility` (DS-CONTRACT-004) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `InheritedValueConstraintNonRelaxation` (DS-CONSTRAINT-001) | Always On | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `DefaultsRequireRequiredProperties` (DS-DEFAULT-001) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `DefaultValueConformance` (DS-DEFAULT-002) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `InverseEndpointCorrespondence` (DS-REL-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `DirectionalDeletionDeclarations` (DS-REL-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessBaseline` (DS-KEY-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Commit enforcement outstanding; Gate 5 explicitly deferred December 19 to future key-enforcement delivery, which must name an accountable owner when scheduled and settle the route before activation. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `EnumMemberNamesUnique` (DS-ENUM-001) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Always On | Yes; `MinimumApplies` target; baseline evidence handler | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); F4 separates Always On `MinimumApplies` from the presence check that consumes it. Count checks do not exist yet. It is retained when the presence check is Disabled. [F4 evidence](#9-f4-evidence), [F2 evidence](#10-f2-evidence); [kernel predicate](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability); [F1 routing](#rule-routes) |
| `UniquePropertyMemberBinding` (DS-BIND-001) | Always On | Yes; Contract guard | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); [F1 routing](#rule-routes) |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `ExplicitKeylessness` (DS-KEY-004) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyPresenceAndValue` (DS-KEY-005) | Switchable | Partial; Shared helpers; Commit dispatch pending | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Partial shared helpers; Commit conformance not enforced. [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ConcreteDescribingType` (DS-CONFORM-001) | Switchable | Yes; Descriptor product | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `KeyUniqueness` (DS-KEY-006) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `NoUndescribedProperties` (DS-PROP-003) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `RequiredPropertyPresence` (DS-PROP-001) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `PropertyValueConformance` (DS-PROP-002) | Switchable | Yes; Evidence handler + shared value checks | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesString` | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesInteger` | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesBoolean` | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `BaseValueKindMatchesEnum` | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `EnumTokenMembership` (DS-ENUM-002) | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `EnumTokenNonRetroactivity` (DS-ENUM-003) | Always On | Delivered; exact-version construction guarantee; no separate handler required | No | Guaranteed; no separate invocation | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Always On guarantee is supplied; [F1 routing](#rule-routes) |
| `BaseValueKindMatchesBytes` | Switchable | Yes; Registered subject/value check | Yes | Active | Enabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status) |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | Switchable | Partial; Intrinsic declaredness guard; remainder pending | No | Partial | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Declaredness guard exists; remaining occurrence binding unfinished. [infrastructure PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Endpoint enforcement outstanding. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring) |
| `RelationshipCollectionPolicy` (DS-OCC-003) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipDescriptorPairing` (DS-REL-001) | Switchable | Unavailable; no evaluator implemented | No | Inactive | Disabled | [Recorded runtime evidence](commit-validation-closeout.md#32-declared-rule-status); Relationship evaluator not delivered; shared discovery is separate validation infrastructure work. [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

`PropertyValueConformance` and `AbstractMemberMinimumEnforcement` have execution-evidence handlers;
the shared value/member checks produce the actual conformance findings. Their Active status does
not claim duplicate checking. [F4](#9-f4-evidence) aligned DS-CONTRACT-003 with its structural-only
contract and separated the Always On `MinimumApplies` predicate of DS-CONFORM-002 from the presence
check. [F2](#10-f2-evidence) verifies both against an independently activated presence check; count checks do not exist yet. Relationship
conformance moved out of DS-CONTRACT-003 remains tracked by its own rows. DS-BIND-002 has only intrinsic declaredness coverage, not general occurrence
binding. [Section 8](#8-always-on-routing-evidence-f1) records F1 policy routing. It changes attribution
and duplicate handling, not the support counts above. [Section 10](#10-f2-evidence) records F2 activation,
which leaves the enforcement recorded above unchanged.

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
identifies definitions and attachments; it is not new runtime-enforcement evidence. Authored
activation is recorded separately from the F2 implementation, with Core Schema v0.0.15.

| Configured instance | Source scope / attachment | Authored activation | Implementation and recorded enforcement |
| --- | --- | --- | --- |
| `Length16k.StringLengthConstraint` | Core; `MapStringValueType` | Enabled | Delivered evaluator; Active on reached values; attachment restored by #811 |
| `ValidSyntax.PositionalStringTemplateSyntaxConstraint` | Core; `PositionalStringTemplateValueType` | Enabled | Delivered evaluator; Active on reached values |
| `ZeroOrMore.CardinalityConstraint` | Core relationship declarations | Disabled | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ExactlyOne.CardinalityConstraint` | Core relationship declarations | Disabled | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ZeroOrOne.CardinalityConstraint` | Core relationship declarations | Disabled | Declaration checks delivered; subject cardinality enforcement outstanding |
| `OneOrMore.CardinalityConstraint` | Core relationship declarations | Disabled | Declaration checks delivered; subject cardinality enforcement outstanding |
| `OneToFive.CardinalityConstraint` | Query; `OrderBySpecs` | Disabled | Declaration checks delivered; subject cardinality enforcement outstanding |
| `ShortText.StringLengthConstraint` | Test schema `BookAuthorInverseSchema` | Enabled | Supported value evaluator; test-only configuration, not production activation evidence |
| `SignedScore.NumericRangeConstraint` | Test schema `BookAuthorInverseSchema` | Enabled | Supported value evaluator; test-only configuration, not production activation evidence |
| `ShortBytes.BytesLengthConstraint` | Test schema `BookAuthorInverseSchema` | Enabled | Supported value evaluator; test-only configuration, not production activation evidence |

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
| Constraint attachment applicability (DS-CONSTRAINT-002) | Always On | Yes; Intrinsic declaration check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Constraint configuration validity (DS-CONSTRAINT-003) | Always On | Yes; Intrinsic declaration check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Reject undeclared authored relationships | Always On | Yes; Intrinsic declaredness guard | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Reject duplicate updates to one saved source | Always On | Yes; Candidate identity check | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Enforce permission to create a successor version | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Preserve relationship membership fixed at first publication | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Preserve the governing descriptor across versions | Always On | Yes; Lifecycle admission | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); [F1 evidence](#intrinsic-safeguards) |
| Check supported relationship removals | Always On | Partial; Bounded removal-safety preparation | Partial | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status); #834 bounded support; verify identity, evidence/authority, lifecycle legality, paired effects and atomic preparation/retry for each supported operation; unsupported effects or unavailable coordination block; [F1](commit-validation-impl-plan.md#21-f1-always-on-obligations) and [removal safety](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety); [F1 evidence](#intrinsic-safeguards) |
| Check property values and their effective constraints | Per-obligation assignment | Yes; Shared value/element checking | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Check native array kinds and individual elements | Per-obligation assignment | Yes; Shared value/element checking | Active | [Recorded built-in evidence](commit-validation-closeout.md#34-built-in-check-status) |
| Validate each HolonNode and SmartLink before authoring | Always On | Yes; Coordinator PVL and independent Integrity checks | Active | [Publication boundary](commit-validation-design-spec.md#84-relationship-persistence-and-concurrency) and [implementation evidence](#intrinsic-safeguards) |

Constraint applicability/configuration checks validate declarations, not actual relationship counts.
The declaredness guard reports `UndeclaredRelationship`; lifecycle guards retain
`DuplicateSavedSource`, `InstanceVersioningDenied`, `FixedMembershipChanged`,
`FixedMembershipPolicyUnavailable` and `GoverningDescriptorContinuity` attribution. Bounded removal
safety does not establish general endpoint, occurrence or cardinality conformance. Shared value
and array paths assess reached values/elements and supported constraints; they do not discover
relationship collections. The [#921 review](https://github.com/evomimic/map-holons/issues/921#issuecomment-8034340889)
supersedes the earlier whole-workset preflight requirement. Earlier checking of the entire
workset remains an optional optimization.

<a id="5-additional-feature-obligations"></a>

## 5. Additional Switchable obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work. The three Theme Rules are authored Disabled in the F2 implementation. Runtime support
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
been made. Completing the infrastructure plan alone does not supply it or establish production readiness.

This decision is required before establishing production lineages because successors retain their
exact governing descriptor and the activation values reached through its exact references.
Publishing an Enabled successor definition does not upgrade those lineages. See the
[activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract).
If production adoption requires changing existing lineages, a separately approved migration,
retyping or reset strategy is needed; none is defined by this plan. This is a release-readiness
decision, not another aggregate evaluator-implementation milestone. F2 supplies the authored values
in [sections 2](#2-rule-obligations) and [3](#3-constraint-obligations) as input to this decision; they preserve
existing enforcement and do not choose the production Enabled set. Consuming feature plans still deliver evaluators, context and activation evidence.

## 8. Always On routing evidence (F1)

**Delivered December 24, 2026.** [PR #920](https://github.com/evomimic/map-holons/pull/920)
merged into map-holons at [`2129a6b5`](https://github.com/evomimic/map-holons/commit/2129a6b520f84ca70e2fe4bcd3acc9c705dea4ea).

One exhaustive `enforcement_policy` match classifies the 34 rules in the built-in Commit vocabulary:
19 Always On and 15 Switchable. The other 13 declared Rules in section 2 are Switchable and have no
entry in that vocabulary. Policy does not depend on attachments, registrations or implementations.

A compatible binding supplies only the declaring descriptor of an Always On finding. The first
compatible binding is used, additional ones do not repeat the check, and an unbound finding has no
`descriptor_identity`. Bindings are still checked: an incompatible one reports
`IncompatibleValidationBinding` beside the rule's own finding.

<a id="rule-routes"></a>

### Always On Rules

Test names refer to
[`shared_crates/holons_validation/src/tests`](https://github.com/evomimic/map-holons/tree/45e4e0bcc712d1708242c3b5f5c18637158de50c/shared_crates/holons_validation/src/tests).
The policy and execution routes are recorded in
[`policy.rs`](https://github.com/evomimic/map-holons/blob/45e4e0bcc712d1708242c3b5f5c18637158de50c/shared_crates/holons_validation/src/policy.rs),
[`dispatch.rs`](https://github.com/evomimic/map-holons/blob/45e4e0bcc712d1708242c3b5f5c18637158de50c/shared_crates/holons_validation/src/dispatch.rs)
and
[`assessment/subjects.rs`](https://github.com/evomimic/map-holons/blob/45e4e0bcc712d1708242c3b5f5c18637158de50c/shared_crates/holons_validation/src/assessment/subjects.rs)
at that exact revision.

| Rules | Mechanism | Evidence | Remaining work |
| --- | --- | --- | --- |
| DS-STRUCT-002–006; DS-KIND-004/005 | Descriptor product, reported once per subject with or without a binding | `unbound_descriptor_products_reject_under_their_own_rules` | None for F1 |
| DS-KIND-001–003 | Descriptor product, as above | `unbound_kind_reports_match_commit`; `staged_descriptor_findings_are_independent_of_binding_count` (DS-KIND-001); public Commit conformance sweetest (DS-KIND-001) | None for F1 |
| DS-CONTRACT-001, 002 and 004 | Descriptor product, as above | `unbound_contract_reports_match_commit` | None for F1 |
| DS-CONTRACT-003 | Descriptor product, as above | `unbound_contract_reports_match_commit`; `staged_descriptor_findings_are_independent_of_binding_count` | [F4](#9-f4-evidence) completes its structural usability scope |
| DS-CONSTRAINT-001 | Descriptor product, as above | Detection: `malformed_effective_state_cannot_remove_or_reattribute_an_inherited_constraint`. Unbound reporting: `unbound_descriptor_products_reject_under_their_own_rules`. Normal authoring cannot remove an inherited constraint, so there is no end-to-end case. | None for F1 |
| DS-BIND-001 | Contract guard: one finding per populated colliding property name. Unpopulated collisions and other vocabulary defects keep the generic blocker. | `contract_guard_attributes_populated_collisions_independently_of_bindings`; `contract_guard_reports_each_populated_name_once_with_all_claimants` | None for F1 |
| DS-SCHEMA-001 | Registered Schema aggregate, run once per affected Schema; a missing handler rejects | `owning_schema_cycle_and_staged_members_are_assessed_independently`; `cyclic_owner_with_unusable_describer`; `cyclic_owner_assessment_skips_unrelated_saved_schema`; `missing_schema_aggregate_handler_rejects_even_without_cycle_evidence` | None for F1 |
| DS-CONFORM-002 | Existing evidence handler, run at most once per subject when bound; property minimums are applied intrinsically with or without a binding | `historical_bindings_prepare_once_only_for_always_on_rules`; `abstract_descriptor_exemption_is_computed_from_the_universal_contract` | [F4](#9-f4-evidence) separates `MinimumApplies` |
| DS-ENUM-003 | `GuaranteedByConstruction`: exact-version references; no evaluator, rule-family read or dispatch | `historical_enum_guarantee_is_discovered_without_dispatch`; `package_retains_guaranteed_binding_without_reading_its_family` | None for F1 |

An unstaged saved governor with defective members keeps its single aggregate finding
(`saved_governor_defects_are_aggregated_once_across_consumers`).

<a id="intrinsic-safeguards"></a>

### Intrinsic safeguards

F1 leaves these paths unchanged. They run without a Rule binding, registration or policy lookup.

| Safeguard | Where it runs | Evidence | Remaining work |
| --- | --- | --- | --- |
| `NoDescriptor` | Assessment | `missing_and_multiple_descriptors_stop_bootstrap_with_distinct_findings` | None for F1 |
| `DuplicateSavedSource` and candidate identity | Assessment and lifecycle admission | `reconstructed_updates_reject_duplicate_exact_sources_in_either_order`; `scoped_installation_uses_the_same_distinct_candidate_check_as_commit` | None for F1 |
| `InstanceVersioningDenied` | `assessment/lifecycle.rs` | `saved_lifecycle_denial_applies_to_successors_but_allows_no_action_and_graph_edits` | None for F1 |
| `FixedMembershipChanged` | `assessment/lifecycle.rs` | `fixed_saved_membership_including_absence_rejects_reconstructed_updates` | None for F1 |
| `FixedMembershipPolicyUnavailable` | `assessment/lifecycle.rs` | No focused unit test asserts this code | Add focused coverage |
| `GoverningDescriptorContinuity` | `assessment/lifecycle.rs` | `saved_governor_continuity_refuses_a_newer_exact_descriptor_in_all_update_dispositions` | None for F1 |
| `UndeclaredRelationship` | `assessment/subjects.rs` | `subject_gate_rejects_unlicensed_relationships_assembled_before_descriptors` | None for F1 |
| DS-CONSTRAINT-002/003 | `constraints/declarations.rs` | `invalid_declarations_accumulate_attachment_findings_and_fresh_assessment_accepts_correction` | None for F1 |
| Supported relationship removals | Guest `commit_functions/removals.rs` | Relationship-removal sweetest fixture | Broader removal kinds remain with their operation plans |
| Per-operation publication integrity | Guest storage `preflight_holon_node` and `prepare_validated_smartlink_tag`, independent Integrity checks | Existing `pvl_validation_tests.rs`, `commit_conflict_tests.rs` and `commit_atomic_rollback_tests.rs` | Existing enforcement predates F1 |

### Verification record

The reviewed implementation is map-holons
[`45e4e0bcc712d1708242c3b5f5c18637158de50c`](https://github.com/evomimic/map-holons/commit/45e4e0bcc712d1708242c3b5f5c18637158de50c).

| Evidence source | Checks | Result |
| --- | --- | --- |
| [Reviewed-head CI run 51517325538](https://github.com/evomimic/map-holons/actions/runs/51517325538), checked December 24, 2026 | `light`, `heavy (storage)`, `heavy (commit)`, `heavy (rest)`, `fmt`, `ci_pass` | All passed on the reviewed revision; `dance` was skipped |
| [PR #920 preparation report](https://github.com/evomimic/map-holons/pull/920) | `holons_validation` unit tests (223 passed), `npm run check -w map-happ` (WASM), `npm run fmt:check`, full sweetest suite including strict bootstrap, `sweet:rejection-writes`, `sweet:scalar-audit`, `test:unit` | Reported passed by the PR author |
| Maintainer manual verification supplied during the December 24, 2026 review of PR #920 | `build:happ`, `build:host`, `npm test`, `npm start` | Maintainer reported successful happ/host builds and nominal test/start behavior; these commands were not rerun during the review |

<a id="9-f4-evidence"></a>

## 9. Structural usability and minimum applicability evidence (F4)

**Delivered December 27, 2026.** [PR #925](https://github.com/evomimic/map-holons/pull/925), for
[#923](https://github.com/evomimic/map-holons/issues/923), merged into map-holons at
[`535820bf`](https://github.com/evomimic/map-holons/commit/535820bf8d4e8b021c651b8494f2d0967ed32bdd).
The tested and captured revision is [`3705e8b1`](https://github.com/evomimic/map-holons/commit/3705e8b1d06f890e87b66d322373ad50e95724ac);
the merge has identical content.

Test names refer to `shared_crates/holons_validation/src/tests` at the tested revision.

| Obligation | Behavior | Evidence |
| --- | --- | --- |
| DS-CONTRACT-003, endpoint declarations | A missing or ambiguous `SourceType` or `TargetType` is a finding, with or without a binding. A missing or ambiguous `SourceType` previously aborted the assessment. | `staged_contract_reports_endpoint_defects_beside_independent_member_defects`; `saved_governor_with_an_endpoint_defect_rejects_once_and_keeps_subject_findings`; `inverse_navigation_evidence_never_satisfies_a_declared_source` |
| DS-CONTRACT-003, endpoint usability | Each endpoint must select a type descriptor with a structurally valid lineage. Abstract endpoints are accepted. | `endpoints_must_select_structurally_valid_descriptors`; `endpoint_facts_belong_to_exact_versions`; `only_declared_members_classify_their_endpoints` |
| DS-CONTRACT-001 | Every repeated exact member is reported, whether the repeat is on one type or inherited. The member is assessed once per subject. | `repeated_declaration_is_a_finding_and_members_are_assessed_once`; `repeated_declarations_are_redeclarations_and_never_name_collisions` |
| DS-CONTRACT-002 | A collision requires distinct definitions and is reported once. | `each_relationship_name_collision_is_reported_once` |
| DS-CONFORM-002 | `MinimumApplies` is computed separately from the property-presence check that consumes it. `IsAbstractType` is read at most once per subject, and only when it decides a minimum. An unusable value is a finding; it previously aborted the assessment. | `minimums_apply_by_subject_and_exact_membership`; `abstractness_is_evaluated_once_and_only_when_it_decides_a_minimum`; `unusable_abstractness_blocks_only_undecidable_minimums`; `exemption_leaves_other_checks_on_the_same_member` |
| Member-definition conformance | Reported on the member under its own Rule or Constraint, never as DS-CONTRACT-003 on the declaring type. | `member_conformance_is_reported_on_the_member_and_never_on_its_declaring_type`; `constraint_violation_on_a_usable_member_reports_only_that_constraint` |
| Read failures and read demand | Failed reads still abort without changing prior outcomes. Checks make no backend reads after preparation. | `endpoint_read_failure_aborts_without_changing_prior_outcomes`; `endpoint_checks_need_no_backend_reads_after_preparation`; `relationship_preparation_demand_is_exact_for_cold_warm_and_restored_governors` |

**Not included:** persistent activation (F2), relationship occurrence and cardinality evaluators,
and DS-OCC-002 endpoint compatibility. Endpoint usability does not establish that an occurrence's
target conforms to the declared endpoint.

**Known limitation:** computed and restored saved types have the same navigation vocabulary, but neither
includes pending local `SourceOf` inverses. A new relationship definition can therefore introduce a
navigation name collision that Commit does not reject. The DS-CONTRACT-002 check itself remains Active;
its evidence is incomplete for the prospective state.
[F3](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) owns this guarantee.
Current behavior is pinned by `pending_source_relationship_is_absent_from_saved_navigation` and
`pending_source_relationship_does_not_affect_a_co_committed_instance`.

**Verification at the tested revision:** [CI run 52051364701](https://github.com/evomimic/map-holons/actions/runs/52051364701)
passed; its `dance` job was skipped. 252 `holons_validation` unit tests, formatting, and the
host and WASM checks passed. The implementer reported `npm run sweet:scalar-audit`, which includes
strict Core bootstrap, and the full `npm run sweetest` suite as passed. The
[performance capture](../performance/evidence/2026-12-issue-923/README.md) records read demand and timings.

<a id="10-f2-evidence"></a>

## 10. Persistent activation and implementation lookup evidence (F2)

**Status: implemented at map-holons [`11337af8`](https://github.com/evomimic/map-holons/commit/11337af809060c2e26929fc8253efd38c71575cc)
for [#926](https://github.com/evomimic/map-holons/issues/926), not yet merged.** Reviewed December 30, 2026.
When the PR merges, record the merge revision here and mark F2 Delivered in [section 1](#1-foundation-progress).

### Authored activation

Core Schema v0.0.15 requires `ValidationActivation` on every Rule, configured Constraint and configured
KeyRule, with no default. The 71 definitions in the generated schema corpus are authored as follows:

| Definitions | Enabled | Disabled |
| --- | --- | --- |
| Core Rules (47) | 33: 19 Always On and the 14 Switchable Rules already enforced | 14 unfinished Switchable Rules |
| Theme Rules (3) | None | All 3 |
| Configured Constraints (10) | 5: `Length16k`, `ValidSyntax` and the 3 test-schema instances | 5 cardinality instances |
| Configured KeyRules (11) | None | 8 `Canonical.*` rules, `ImplementationName.FormatRule`, `PersonAgentName.FormatRule`, `ThemeTokenAssignmentPairRule.RelationshipPairRule` |

`every_authored_obligation_carries_its_expected_activation` compares the corpus with an explicit
table, so a definition added without a value fails. These values preserve the enforcement that existed
before F2. They are not the [production readiness decision](#7-long-running-persistent-space-readiness),
which remains open.

### Behavior

Test names refer to `shared_crates/holons_validation/src/tests` unless marked as sweetests.

| Behavior | Evidence |
| --- | --- |
| Policy and activation decide enforcement before implementation lookup | `policy_and_activation_determine_enforcement`; `a_disabled_rule_needs_no_implementation_placement_or_readable_family` |
| Missing, malformed or prohibited values reject, once per exact definition, and block each affected subject once | `unattached_staged_obligations_check_their_own_activation`; `a_subject_is_blocked_once_by_each_defective_rule`; `versions_sharing_a_key_keep_their_own_activation_and_blocker`; sweetest `commit_activation_declaration_fixture` |
| An Always On Rule is still enforced when its value is defective | `an_always_on_rule_with_defective_activation_still_enforces_once`; `disabling_a_bound_always_on_rule_blocks_its_subjects` |
| Constraints sharing an evaluator follow their own values; a Disabled one still has its declaration checked | `constraints_sharing_an_evaluator_follow_their_own_activation`; `a_disabled_constraint_reports_only_its_declaration_defects` |
| Disabling one value or default obligation leaves the others independent | `disabling_property_value_conformance_leaves_value_checks_independent`; `required_enum_membership_blocks_a_mismatched_value_when_native_kind_is_disabled`; `each_default_rule_follows_its_own_activation` |
| Evaluator-only inputs are read only for a compatible, required binding | `saved_key_evidence_is_read_only_for_a_compatible_required_binding`; `enum_members_are_read_only_for_a_compatible_required_binding`; `default_value_contracts_are_read_only_to_assess_a_declared_default` |
| Disabled key claimants still conflict with enforced ones | `an_enforced_key_conflicts_with_a_claimant_that_is_not_enforced` |
| Results do not depend on candidate order, or on whether a governor is computed, warm or restored | `candidate_order_changes_neither_findings_nor_demand`; `computed_warm_and_restored_governors_agree_under_mixed_activation` |
| Existing lineages keep the version they reach, including after an Enabled successor is saved; only types adopting the successor enforce it | `descriptors_enforce_the_exact_rule_version_they_bind`; sweetests `commit_constraint_activation_continuity_fixture` and `commit_rule_activation_continuity_fixture` |
| Values survive bootstrap | Sweetest `bootstrap_persists_authored_activation` |

`ConcreteDescribingType` (DS-CONFORM-001) now needs an Enabled binding; it previously also ran unbound.
Core binds it at the root type, so production enforcement is unchanged.

### Limits

- **KeyRules:** an Enabled KeyRule is accepted, but nothing enforces key conformance. A holon whose key
  differs from the composed key still commits. This is transitional and is pinned by the sweetest
  `key_rules_compose_and_commit_regardless_of_activation`, which key-conformance delivery must replace.
  Binding an Enabled `KeyPresenceAndValue` Rule rejects with `UnsupportedValidationRule`.
- **Cardinality:** the subject evaluator is still missing, so all cardinality instances are Disabled.
- **Existing Spaces:** a Space created with Core v0.0.14 or earlier has no activation values and must
  be recreated.

### Verification

| Checks at map-holons `3afc6045`, unless noted | Result |
| --- | --- |
| 286 `holons_validation` unit tests; formatting; sweetest compilation and fixture authoring | Passed |
| Sweetest `obligation_activation_acceptance` | Reported passed by the maintainer |
| `npm run sweet:scalar-audit`, including strict Core bootstrap | Reported passed by the maintainer |
| Full `npm run sweetest`, `npm run sweet:rejection-writes`, `npm run test:unit` and `npm run check`, at `11337af8` | Reported passed by the maintainer |

The later commit, `11337af8`, changes only diagnostic messages and a comment. Its unit tests, formatting and
WASM check passed.

The [performance capture](../performance/evidence/2026-12-issue-926/README.md) at `11337af8` found no added
storage work at runtime for ordinary Commits, and bootstrap validation about 2 s faster.
