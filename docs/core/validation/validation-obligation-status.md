# Validation Obligation Status

This is the current progress register for unfinished validation obligations. It is not an
implementation sequence. The [infrastructure plan](commit-validation-impl-plan.md) proposes shared
infrastructure PRs; obligation-specific implementation is planned by the features that need it.

Initial statuses derive from the [closeout baseline](commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
at map-holons `919a24e`. No new runtime audit is claimed. Planning statuses here are manually
maintained; they do not assert that the new persistent activation property is already populated.
The closeout record retains the full 47-rule inventory, seven constraint types, built-in checks,
delivery history and [transferred requirements](commit-validation-closeout.md#appendix-c-transferred-requirements-and-acceptance).

Update a row when its consuming delivery is assigned or merged. Link the owning issue/plan and,
when complete, its implementation revision and evidence. A shared evaluator counts as delivered
only for its demonstrated scope. Completed rows may leave this active register once their evidence
is linked from the consuming delivery; the closeout snapshot remains unchanged.

<a id="1-foundation-progress"></a>

## 1. Infrastructure progress

| Candidate PR | Status | Evidence |
| --- | --- | --- |
| [F1: Always On obligations](commit-validation-impl-plan.md#21-f1-always-on-obligations) | Unfinished; existing guards reusable | Pending implementation revision and evidence |
| [F4: Descriptor structure and conformance separation](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation) | Unfinished; narrowed contracts require runtime alignment | Pending implementation revision and evidence |
| [F2: Persistent activation and implementation lookup](commit-validation-impl-plan.md#22-f2-persistent-activation-and-implementation-lookup) | Unfinished | Pending implementation revision and evidence |
| [F3: Relationship subject and obligation discovery](commit-validation-impl-plan.md#23-f3-relationship-subject-and-obligation-discovery) | Unfinished | Pending implementation revision and evidence |
| [F5: Whole-workset PVL preflight](commit-validation-impl-plan.md#25-f5-whole-workset-pvl-preflight) | Unfinished; existing storage defenses are not preflight | Pending implementation revision and evidence |

## 2. Rule obligations

These rows retain the incomplete rule coverage identified at closeout. Destinations identify
requirements, not assigned delivery owners or scheduled validation-track PRs. Enum-token
non-retroactivity (DS-ENUM-003) is Always On, guaranteed by construction through exact-version
interpretation. It needs no new runtime evaluator and is not a Disabled backlog item.

| Rule obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | Runtime direct-dependency enforcement outstanding (#836) | [dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Structural-only scope requires runtime alignment and coverage verification; historical Partial covered a broader definition | [F4](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation); [separate member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance) |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Verify runtime separation of Always On `MinimumApplies` from presence/count evaluation and persistent activation; baseline handler execution alone does not establish this alignment | [F4](commit-validation-impl-plan.md#24-f4-descriptor-structure-and-conformance-separation), [F2 integration](commit-validation-impl-plan.md#22-f2-persistent-activation-and-implementation-lookup); [kernel predicate](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability) |
| `InverseEndpointCorrespondence` (DS-REL-002) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `DirectionalDeletionDeclarations` (DS-REL-003) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessBaseline` (DS-KEY-003) | Commit enforcement outstanding; retain Gate 5 decision where applicable | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `ExplicitKeylessness` (DS-KEY-004) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `KeyPresenceAndValue` (DS-KEY-005) | Partial shared helpers; Commit conformance not enforced | [key requirements](commit-validation-closeout.md#c2-key-authoring-and-enforcement) |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | Declaredness guard exists; remaining occurrence binding unfinished | [infrastructure PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | Endpoint enforcement outstanding | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring) |
| `RelationshipCollectionPolicy` (DS-OCC-003) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| `RelationshipDescriptorPairing` (DS-REL-001) | Relationship evaluator not delivered; shared discovery is separate validation infrastructure work | [typed relationship requirements](commit-validation-closeout.md#c4-typed-relationship-authoring), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

Relationship endpoint, collection and occurrence requirements formerly grouped under
DS-CONTRACT-003 remain in the corresponding obligations above and the retained feature
requirements. Moving their conformance assessment does not complete or remove them.

## 3. Constraint obligations

| Constraint obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| CardinalityConstraint (DS-CARD-001) | General subject discovery and persistent activation support are unfinished validation infrastructure work; evaluator and prospective selected context are feature work. Preserve conjunctive enabled contributions and all existing schema attachments. Each configured Constraint has its own state. Before enabling one, inventory and verify all attachments to that exact instance, including affected bootstrap and inverse paths; sharing the evaluator does not enable other configured Constraints. | [infrastructure PRs](commit-validation-impl-plan.md#2-candidate-prs), [relationship requirements](commit-validation-closeout.md#c5-relationship-obligations) |

## 4. Built-in and persistence obligations

| Obligation | Remaining gap | Requirement destination |
| --- | --- | --- |
| Relationship removal safety | Bounded support exists; verify identity, evidence/authority, lifecycle legality, paired effects and atomic preparation/retry for each supported operation. Refuse unsupported effects or unavailable required coordination. General relationship conformance is tracked by its own Rule/Constraint rows, not by this safety row. | [F1 verification](commit-validation-impl-plan.md#21-f1-always-on-obligations); [removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety); [retained requirements](commit-validation-closeout.md#c5-relationship-obligations) |
| Whole-workset node and SmartLink PVL before the first write | Reuse structural checks over the exact publication workset and distinguish refusal from semantic findings. | [F5](commit-validation-impl-plan.md#25-f5-whole-workset-pvl-preflight); [persistence requirements](commit-validation-closeout.md#c7-persistence-integrity-and-entry-points) |

<a id="5-additional-feature-obligations"></a>

## 5. Additional Switchable obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work; it does not assert that the new activation property is already authored as Disabled. Runtime support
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
| Static authored source binding and direct dependencies | In review in map-holons #915: `map-schema verify-references` runs in CI over every repository source root, rejects authored `Predecessor` and reports `DependsOn` cycles; the corpus is clean. The reference surface is in review in [DevDocs #123](https://github.com/memetic-activation-platform/map-dev-docs/pull/123) (TDL specification §6, Schema Design §9.6 and §14). | [#914](https://github.com/evomimic/map-holons/issues/914), [#915](https://github.com/evomimic/map-holons/pull/915); [decision record](commit-validation-closeout.md#6-decision-record); [retained dependency requirements](commit-validation-closeout.md#c3-source-binding-and-dependencies) |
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
been made. Completion of F1–F5 alone does not supply it or establish production readiness.

This decision is required before establishing production lineages because successors retain their
exact governing descriptor and the activation values reached through its exact references.
Publishing an Enabled successor definition does not upgrade those lineages. See the
[activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract).
If production adoption requires changing existing lineages, a separately approved migration,
retyping or reset strategy is needed; none is defined by this plan. This is a release-readiness
decision, not another aggregate evaluator-implementation milestone. F2 records explicit authored
values; consuming feature plans still deliver evaluators, context and activation evidence.
