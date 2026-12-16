# Validation Obligation Status

This is the current progress register for unfinished validation obligations. It is not an
implementation sequence. The [foundation plan](commit-validation-impl-plan.md) proposes shared
foundation PRs; obligation-specific implementation is planned by the features that need it.

Initial statuses derive from the [closeout baseline](commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
at map-holons `919a24e`. No new runtime audit is claimed. Planning statuses here are manually
maintained; they do not assert that an Enabled or Disabled runtime registration exists.
The closeout record retains the full 47-rule inventory, seven constraint types, built-in checks,
delivery history and [transferred requirements](commit-validation-closeout.md#appendix-c-transferred-requirements-and-acceptance).

Update a row when its consuming delivery is assigned or merged. Link the owning issue/plan and,
when complete, its implementation revision and evidence. A shared evaluator counts as delivered
only for its demonstrated scope. Completed rows may leave this active register once their evidence
is linked from the consuming delivery; the closeout snapshot remains unchanged.

## 1. Foundation progress

| Candidate PR | Status | Evidence |
| --- | --- | --- |
| [F1: Unconditional foundation checks](commit-validation-impl-plan.md#21-f1-unconditional-foundation-checks) | Unfinished; existing guards reusable | Pending implementation revision and evidence |
| [F2: Registration-based activation](commit-validation-impl-plan.md#22-f2-registration-based-activation) | Unfinished | Pending implementation revision and evidence |
| [F3: Relationship subject and obligation discovery](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) | Unfinished | Pending implementation revision and evidence |

## 2. Rule obligations

These rows retain the incomplete rule coverage identified at closeout. Destinations identify
requirements, not assigned delivery owners or scheduled validation-track PRs. Enum-token
non-retroactivity is already a consequence of exact-version interpretation and requires no new
runtime evaluator.

| Rule obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | Runtime direct-dependency enforcement outstanding (#836) | [dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Relationship endpoint, collection and occurrence coverage incomplete | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `InverseEndpointCorrespondence` (DS-REL-002) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `DirectionalDeletionDeclarations` (DS-REL-003) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessBaseline` (DS-KEY-003) | Commit enforcement outstanding; retain Gate 5 decision where applicable | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `ExplicitKeylessness` (DS-KEY-004) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyPresenceAndValue` (DS-KEY-005) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | Declaredness guard exists; remaining occurrence binding unfinished | [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | Endpoint enforcement outstanding | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring) |
| `RelationshipCollectionPolicy` (DS-OCC-003) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipDescriptorPairing` (DS-REL-001) | Relationship evaluator not delivered; shared discovery is separate foundation work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

## 3. Constraint obligations

| Constraint obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| CardinalityConstraint (DS-CARD-001) | General subject discovery and registration activation are unfinished foundation work; evaluator and prospective selected context are feature work. Preserve conjunctive contributions and all existing schema attachments. | [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

## 4. Built-in and persistence obligations

| Obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| Relationship removal assessment | Existing bounded support does not deliver general occurrence/cardinality policies or unavailable coordination. Preserve refusal of unsupported removals. | [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| Whole-workset node and SmartLink PVL before the first write | Reuse structural checks over the exact publication workset and distinguish refusal from semantic findings. | [persistence requirements](commit-validation-closeout.md#c7-persistence-integrity-and-entry-points) |

## 5. Additional feature obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work; it is not a claim that a Disabled registration already exists. Runtime support
must be verified at activation.

| Obligation | Status | Requirement destination |
| --- | --- | --- |
| Configured key-rule validity (proposed DS-KEY-007) | Open diagnostic/route decision; enforcement outstanding | Key delivery, Gate 5 |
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
| Static authored source binding and direct dependencies | Production verification and CI integration outstanding | #914; [retained dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| Restrict direct storage mutation entry points | Outstanding; explicit priority/owner decision required | [Retained persistence requirements](commit-validation-closeout.md#c7-persistence-integrity-and-entry-points) |
| Unknown-outcome recovery | Deferred; no protocol adopted | [Open decisions](commit-validation-closeout.md#c8-open-decisions) |
| Update-staging default population | Tracked follow-up | #913; [related work](commit-validation-closeout.md#c6-other-tracked-work) |
| Validation performance | Tracked proposals; adoption and measurement required | #903/#816; [optimization proposals](commit-validation-proposed-optimizations.md) |

Obligation-specific delivery retains the acceptance recorded at closeout and the target contracts
in the design spec. Foundation delivery does not mark these obligations complete. Feature plans
supply evaluators, specialized context and activation evidence; this register does not schedule
them. Persistence integrity work needs an explicit priority even where no domain feature drives it.
