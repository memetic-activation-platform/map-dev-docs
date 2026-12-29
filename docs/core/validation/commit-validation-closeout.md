# Commit Validation Delivery Closeout

> **Status, December 16, 2026: closeout pending.** This record accounts for the delivery phase
> ending at map-holons `919a24e`; it does not certify completion of the revised foundation.
> Once the closeout checklist is satisfied and the decision recorded, retain this as the fixed
> baseline record. Later implementation status belongs in the
> [forward implementation plan](commit-validation-impl-plan.md).

This document owns the closeout decision, verification evidence, full baseline enforcement
inventory and delivery history. Its outstanding-work snapshot preserves what was transferred;
implementation does not revise that historical snapshot. The forward plan owns infrastructure
and Always On Commit-guard bundles; the [status register](validation-obligation-status.md) owns
current obligation progress. Feature plans own obligation-specific implementation. Neither document replaces the
[design specification](commit-validation-design-spec.md).

**Target-model clarification (December 17, 2026):** the current design now puts persistent activation
on Rule and configured Constraint holons, permits Always On implementations to use registration,
and skips Disabled Switchable obligations without recording. Earlier proposal language in this
historical record about registration-owned state, constraint-type-wide enablement and disabled
reporting is superseded by the [current activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract).
The recorded baseline inventory is unchanged; transferred semantic enforcement requirements remain.

**Publication-integrity clarification (December 24, 2026):** the
[#921 architectural review](https://github.com/evomimic/map-holons/issues/921#issuecomment-8034340889)
and [follow-up disposition](https://github.com/evomimic/map-holons/issues/921#issuecomment-8039404281)
withdraw whole-workset PVL preflight as a foundation completion requirement. Mandatory per-operation
PVL, independent Integrity validation and atomic abort remain required. Earlier references to
checking every proposed write before the first write are superseded by this decision, not delivered
by a new implementation. The baseline inventory remains historical; see the current
[persistence requirements](#c7-persistence-integrity-and-entry-points) and
[status register](validation-obligation-status.md#4-built-in-and-persistence-obligations).

Detailed delivery task lists and measurements remain in the pinned
[plan v3](https://github.com/memetic-activation-platform/map-dev-docs/blob/d03fd803a2d379e6668b3934f81c9b79dd1a60a1/docs/core/validation/commit-validation-impl-plan.md).

## Contents

1. [Delivery-phase closeout](#1-delivery-phase-closeout)
2. [Baseline triggers and operation checks](#2-baseline-triggers-and-operation-checks)
3. [Full baseline enforcement inventory](#3-full-baseline-enforcement-inventory)
4. [Outstanding work transferred at closeout](#4-outstanding-work-transferred-at-closeout)
5. [Delivery ledger](#5-delivery-ledger)
6. [Decision record](#6-decision-record)

Appendices: [baseline rule execution map](#appendix-a-baseline-rule-execution-map),
[algorithm support at the baseline](#appendix-b-algorithm-support-at-the-baseline),
[transferred requirements and acceptance](#appendix-c-transferred-requirements-and-acceptance).


<a id="1-foundation-closeout"></a>

<a id="11-foundation-closeout"></a>

<a id="11-delivery-phase-closeout"></a>

## 1. Delivery-phase closeout

Close the existing Commit Validation delivery phase by confirming its delivered baseline,
recording enforcement limits and preserving every unfinished obligation in the follow-on work
([DevDocs #121](https://github.com/memetic-activation-platform/map-dev-docs/issues/121)).
Closeout retires the old delivery sequence; it does not complete its unfinished acceptance criteria
or certify the revised foundation. New relationship discovery, registration activation, key APIs,
feature evaluators and persistence hardening are follow-on implementation, not closeout tasks.

After the checklist below is satisfied, record this scoped statement:

> The existing Commit Validation delivery phase is closed at the recorded baseline. Its delivered
> behavior and limitations are documented, and all unfinished obligations are retained in the
> follow-on plan. The revised foundation remains incomplete.

The decision date remains pending until the checklist is satisfied. Closing the phase does not
establish complete C3/C4 coverage, enforcement of all TDL semantics, or Commit as the sole public
production persistence gate. Completing the revised foundation later requires the distinct
implementation and evidence in [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs).

<a id="closeout-checklist"></a>

<a id="12-closeout-checklist"></a>

### 1.1 Closeout checklist

Documentation alone does not close any original implementation issue or satisfy its acceptance.

- [ ] **Confirm the delivered baseline.** Record the exact runtime revision and bootstrap release;
  reconcile the [delivery ledger](#5-delivery-ledger) against merged evidence and the
  [enforcement inventory](#3-full-baseline-enforcement-inventory) against code. Report declarations,
  attachments, implementations, actual invocation and untraversed subjects separately.
- [ ] **Cite verification evidence.** Cite green CI and recorded manual evidence for that baseline.
  Rerun affected checks if the baseline changes or a regression is reported. Resolve demonstrated
  regressions before making the corresponding delivered-behavior claim; this does not require
  implementing new target-model capabilities.
- [ ] **Account for every outstanding obligation.** Retain its requirements and acceptance
  criteria, explicit status and destination in the follow-on work. Include the revised foundation
  in [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs), the obligations indexed in
  [obligation register](validation-obligation-status.md#2-rule-obligations), [outside-Commit obligations](validation-obligation-status.md#6-operation-and-tooling-obligations), and
  [persistence integrity and bypasses](#c7-persistence-integrity-and-entry-points). Transferred C3/C4 acceptance stays
  outstanding; an obligation with no scheduled consumer remains explicitly deferred.
- [ ] **Record the transition contract.** Preserve existing enforced behavior while moving to
  unconditional foundation checks and explicit feature activation. Identify baseline/target
  differences and retain the transition safeguards in [forward-plan transition safeguards](commit-validation-impl-plan.md#1-scope-and-sequence).
  Documenting the transition is a closeout task; implementing it is follow-on work.
- [ ] **Establish follow-on tracking.** Define bounded foundation tasks and retain feature
  obligations individually. Work committed for delivery needs an accountable owner and an issue
  or owning plan; deferred work may remain in this inventory without a new issue or project for
  every group. DevDocs #87 is reconciled by the [December 19 decision](#6-decision-record):
  key-delivery decisions and acceptance remain in the key handoff, including the explicit Gate 5
  deferral. Reconcile [map-holons #836](https://github.com/evomimic/map-holons/issues/836) and other
  affected cross-track references with their destinations.
- [ ] **Record the dated closeout decision.** Use the [scoped closeout statement](#1-delivery-phase-closeout). Retain the
  key, dependency and relationship enforcement limits, the production SpaceProfile gate and
  [remaining Commit bypasses](#remaining-commit-bypasses). Record foundation completion only
  after its separate implementation and verification; closing this phase does not schedule or
  complete that work.

<a id="closeout-record"></a>

<a id="13-baseline-and-verification-evidence"></a>

### 1.2 Baseline and verification evidence

| Item | Value |
| --- | --- |
| Runtime baseline | map-holons [`919a24e`](https://github.com/evomimic/map-holons/commit/919a24ebe5f688a53a75ec6aad9757d503906932), the PR #910 merge and `main` head on December 14, 2026 |
| Bootstrap release | `MAP Core Schema-v0.0.12` (generated bootstrap manifest at that revision) |
| Plan and specification revision | Pending: DevDocs merge of this revision |
| Decision date | Pending |

The evidence below covers the recorded delivered baseline. This documentation change needs no
fresh runtime test run on that unchanged baseline. It does not verify the new discovery or
activation machinery; delivering [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs) requires new evidence at its implementation revision.

| Evidence | Covers | Source |
| --- | --- | --- |
| CI on the `919a24e` push to `main` | SDK wire fixtures, schema artifact verification, light tests, sharded heavy Sweettests, packaged coordinator surface, dance tests | [Run 49294333890](https://github.com/evomimic/map-holons/actions/runs/49294333890) |
| CI on the reviewed PR head `ba2690bc` | The same jobs | [Run 49178485846](https://github.com/evomimic/map-holons/actions/runs/49178485846) |
| Manual evidence outside CI | Ignored commit-audit `commit_fact_reuse_tests` run; Commit performance captures against the #892 baseline | [PR #910](https://github.com/evomimic/map-holons/pull/910) description |
| Inventory and ledger accuracy | Sections 5 and 3 match the code at `919a24e` | Review of the DevDocs PR that publishes this revision |

The CI jobs cover bootstrap; semantic rejection, findings and corrected retry; scalar, enum,
default and array conformance; supported removals and the keyless Space; and atomic rollback and
unknown-outcome safety.

<a id="2-validation-triggers-and-scope"></a>

## 2. Baseline triggers and operation checks

This section records the baseline against the design spec's trigger boundary. An operation outside Commit still
needs its own semantic validation. Checks performed by storage, Integrity or schema tooling
are a separate dimension; their existence does not establish that an operation's policies run.

| Trigger or path | Status | Supported boundary / remaining work |
| --- | --- | --- |
| Commit | Delivered path; partial overall enforcement | Complete live Nursery assessment and existing findings/persistence behavior; phase gaps are listed below |
| Core Schema bootstrap load | Delivered path | Designated keyless Space and Core graph use the loader and Commit (#834); revised discovery/activation still pending |
| Report-only assessment | Delivered | Shared assessment without outcome installation or persistence (#803/#804) |
| `DeleteHolon` | Separate immediate path; partial semantic checks | See the operation obligations below; future staging and relationship deletion semantics are not settled here |
| Storage/Integrity PVL and static verification | Separate checking mechanisms | See the checks-performed-elsewhere table; these do not activate Commit feature obligations |

<a id="validation-required-on-operations-outside-commit"></a>

### 2.1 Operations outside Commit: obligation status

These are obligations of operations that currently execute without Commit. "Enforced today?"
asks whether the operation actually performs the check at the recorded baseline. Being outside
the Commit implementation scope does not mean an operation has no validation obligations.

| Operation and required check | Implemented? | Enforced today? |
| --- | --- | --- |
| `DeleteHolon`: honor the type's `InstanceDeletionAllowed` policy | Yes | Yes [1] |
| `DeleteHolon`: require an existing exact version and refuse a version with a visible successor | Yes | Yes [1] |
| `DeleteHolon`: validate the structural deletion target | Yes | Yes [2] |
| `DeleteHolon`: apply relationship deletion policies (`Allow` / `Block` / `Cascade`) | No [3] | No [3] |
| `DeleteHolon`: assess effects on affected relationships and other changes in the same transaction | No [3] | No [3] |
| Direct storage writes: apply the semantic checks required for creates, updates and relationship mutations | Partial [4] | No [4] |

Notes:

1. Deletion is immediate. The transaction mutation facade checks `InstanceDeletionAllowed`, and
   the guest service checks the saved version and visible successors. An existing visible Delete
   is treated as success rather than writing another Delete. These checks do not provide general
   relationship deletion semantics.
2. Descriptor-independent PVL checks that the Delete targets a `Create` or `Update` action for a
   `HolonNode`. This is a structural check, listed again by execution location in the next table;
   it does not establish permission under relationship policies.
3. Semantic deletion work remains deferred. The deletion design must settle `Allow` / `Block` /
   `Cascade`, affected-relationship assessment and whether deletion should be staged through
   Commit. These are outstanding requirements and design decisions, not completed validation.
   See the [deletion boundary in the design spec](commit-validation-design-spec.md#2-validation-triggers-and-scope).
4. Some semantic checking code exists in Commit, but the direct storage entry points do not run
   that assessment. The remedy is to internalize or restrict those entry points, rather than add
   another semantic validator. [remaining bypasses](#remaining-commit-bypasses) lists the bypasses.

<a id="checks-performed-elsewhere"></a>

### 2.2 Checks performed elsewhere: status

This table identifies checking mechanisms and where they execute. A check here may protect an
operation above or a write initiated by Commit. Its existence does not establish that every
semantic obligation of that operation has been implemented.

| Check | Where it runs | Implemented? | Runs today? |
| --- | --- | --- | --- |
| Node and SmartLink PVL checks at the storage write boundary | Coordinator storage code | Yes | Yes [1] |
| Descriptor-independent structural and lifecycle PVL checks, including deletion-target validity | Holochain Integrity validation | Yes | Yes [2] |
| Verification of generated schema artifacts | Schema verification and CI | Yes | Yes [3] |
| Authored source binding and direct cross-schema dependencies (#914) | Planned static `map-schema` verification and CI | No [4] | No [4] |

Notes:

1. Storage checks each node or SmartLink as it is written. These checks are separate from the
   historical whole-workset preflight proposal, withdrawn from foundation completion on December 24.
   Storage refusal aborts the outer Commit call, preventing partial publication.
2. Integrity validates descriptor-independent storage facts. It does not resolve schema
   descriptors or enforce `Allow` / `Block` / `Cascade`. Coordinator preflight reuses shared pure
   rules but does not replace Integrity's operation routing and target-dependency checks. See
   the [PVL design](pvl-design-spec.md) and [PVL implementation plan](pvl-impl-plan.md).
3. Baseline CI includes schema artifact verification. Passing it does not establish the new
   source-binding and direct-dependency guarantees assigned to #914.
4. #914 tracks a static check of authored references against each Schema's dependency scope,
   including direct dependencies for cross-schema references. A prototype found no violations
   in the 13 canonical import packages; the production verification/CI check remains outstanding.
   It selects no runtime versions and does not replace runtime DS-SCHEMA-002 enforcement in #836.
   See [dependency requirements](#c3-source-binding-and-dependencies).

<a id="85-production-entry-point-inventory"></a>

<a id="production-entry-point-inventory"></a>

### 2.3 Production entry-point inventory

The production coordinator exports at the recorded baseline are listed in
`happ/coordinator-surface.toml`:

| Export | Disposition |
| --- | --- |
| `dance`, `dance_adapter` | Supported; every create, update and relationship-occurrence mutation dispatched here uses Commit. DeleteHolon retains its separate immediate path. |
| `holon_storage_persist`, `smartlink_put`, `smartlink_delete` | Direct Commit bypasses; internalize or restrict |
| `delete_holon_node` (internal, reached through `delete_holon_dance`) | Out-of-scope deletion surface |
| `holon_storage_get`, `holon_storage_get_many`, `smartlink_expand`, `smartlink_expand_all`, `smartlink_expand_by_key` | Read-only |
| `get_holon_node_by_path`, `get_original_holon_node`, `get_original_holon_node_with_details`, `get_all_deletes_for_holon_node`, `get_oldest_delete_for_holon_node` | Legacy read-only ingress |

When removing a bypass, trace the affected production entry points to their write paths and
demonstrate that callers cannot use them to persist changes outside Commit. Update the inventory
with those call paths and the resulting restrictions. Test probes must remain outside the
packaged production surface (`npm run check:happ-artifacts`).

<a id="9-obligation-status-tables"></a>

<a id="3-what-commit-currently-validates"></a>

<a id="3-enforcement-inventory-at-baseline"></a>

## 3. Full baseline enforcement inventory

This section shows what Commit actually checks and where enforcement is still missing, rule by
rule and constraint by constraint. Use it to distinguish a schema declaration or available checking
code from a check that Commit actually runs. Section 5 explains how the work was delivered; the
tables below describe the resulting behavior at map-holons `919a24e`, based on the production TDL
schema and validation code. Test schemas are excluded, and counts describe that revision rather
than targets for future releases.

The three baseline tables here cover checks inside Commit. Section 2 separately tables validation
required by operations outside Commit and checks performed by other components. An operation's semantic obligations and the location of a structural check are
different questions: storage-level PVL checks do not establish that deletion policies are enforced.

**Delivered behavior, not the revised target:** at `919a24e`, there are no explicit Enabled/Disabled
feature registrations. The tables below describe attachments, available checking code and actual
execution at that revision. "Active" in historical evidence means bound and executed under that
older mechanism. It is not a stored activation state. Foundation classification, unconditional
execution and registration-based feature activation are delivery work in [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs). In
particular, the general relationship subjects are not yet discovered; their absence is a foundation
gap, separate from the deferred evaluators for their obligations.

<a id="from-declaration-to-enforcement"></a>

<a id="90-reading-the-baseline-status-columns"></a>

### 3.1 Reading the baseline status columns

A rule or constraint goes through four steps:

1. **Declare it** in the TDL schema.
2. **Attach it** to a type: through `ValidationBindings` for a rule, or `Constraints` for a
   configured constraint.
3. **Implement it** in validation code.
4. **Have Commit invoke it** on the relevant holons, values or relationships.

The tables omit a "Declared?" column: inclusion means the rule or constraint type is declared.
**Attached?** describes production schema attachments. **Implemented?** describes the available
checking code, including partial shared support. **Invoked by Commit?** describes whether Commit
actually performs the check when applicable. "Yes" does not mean the check runs on every Commit;
it runs when the relevant data is assessed. Numbered notes explain qualifications.

**Policy** is the current target enforcement assignment, Always On or Switchable. **Mechanism**
summarizes the recorded execution path or guarantee, such as a registered check, an intrinsic
check or a construction guarantee; a pending route is labeled as pending. Shared execution paths say "Per-obligation assignment": that is not a third policy.
These annotations are separate from the historical Attached/Implemented/Invoked columns. The
agreed rule assignments are explicit; broad execution paths retain their per-obligation boundary.
"No" under Implemented/Invoked describes absence of a separate check, not absence of a documented
construction guarantee. DS-ENUM-003 is the example: Always On, guaranteed by construction.


<a id="rules"></a>

<a id="91-declared-rule-status"></a>

### 3.2 Declared rule status

There are **47 declared validation rules**, one per row below. Names omit the common
`.ValidationRule` suffix. Of these, **32 have active attachments and registered implementations**,
although one has partial coverage. Two more are registered by name without an implementation;
13 have no registered rule implementation. Shared code or a built-in check can cover part of an
unregistered rule, as the notes explain.

| Rule | Policy | Mechanism | Attached? | Implemented? | Invoked by Commit? |
| --- | --- | --- | --- | --- | --- |
| `AtMostOneDirectParent` (DS-STRUCT-002) | Always On | Descriptor product | Yes | Yes | Yes |
| `AbstractPropertyParent` (DS-STRUCT-006) | Always On | Descriptor product | Yes | Yes | Yes |
| `AcyclicExtendsLineage` (DS-STRUCT-003) | Always On | Descriptor product | Yes | Yes | Yes |
| `ExtendsLineageTerminatesAtTypeDescriptor` (DS-STRUCT-004) | Always On | Descriptor product | Yes | Yes | Yes |
| `UniqueTypeDescriptorRoot` (DS-STRUCT-005) | Always On | Descriptor product | Yes | Yes | Yes |
| `SchemaDependenciesAcyclic` (DS-SCHEMA-001) | Always On [9] | Registered Schema aggregate | Yes | Yes | Yes |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | Switchable | No evaluator implemented | No [2] | No | No |
| `LocalInstanceKindAnchorDesignation` (DS-KIND-001) | Always On | Descriptor product | Yes | Yes | Yes |
| `InstanceKindAnchorsAreAbstract` (DS-KIND-002) | Always On | Descriptor product | Yes | Yes | Yes |
| `TypeDescriptorRootKindException` (DS-KIND-003) | Always On | Descriptor product | Yes | Yes | Yes |
| `DescribingCategoryCompatibility` (DS-KIND-004) | Always On | Descriptor product | Yes | Yes | Yes |
| `DescriptorMetaTypeCorrespondence` (DS-KIND-005) | Always On | Descriptor product | Yes | Yes | Yes |
| `NoInheritedMemberRedeclaration` (DS-CONTRACT-001) | Always On | Descriptor product | Yes | Yes | Yes |
| `UniqueSemanticMemberNames` (DS-CONTRACT-002) | Always On | Descriptor product | Yes | Yes | Yes |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Always On [10] | Descriptor product [1] | Yes | Partial [1] | Partial [1] |
| `ContractMemberKindCompatibility` (DS-CONTRACT-004) | Always On | Descriptor product | Yes | Yes | Yes |
| `InheritedValueConstraintNonRelaxation` (DS-CONSTRAINT-001) | Always On | Descriptor product | Yes | Yes | Yes |
| `DefaultsRequireRequiredProperties` (DS-DEFAULT-001) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `DefaultValueConformance` (DS-DEFAULT-002) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `InverseEndpointCorrespondence` (DS-REL-002) | Switchable | No evaluator implemented | No | No | No [8] |
| `DirectionalDeletionDeclarations` (DS-REL-003) | Switchable | No evaluator implemented | No | No | No [8] |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | Switchable | Shared helpers; Commit dispatch pending [3] | No | Partial [3] | No |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | Switchable | Shared helpers; Commit dispatch pending [3] | No | Partial [3] | No |
| `ExplicitKeylessBaseline` (DS-KEY-003) | Switchable | No evaluator implemented | No | No [4] | No |
| `EnumMemberNamesUnique` (DS-ENUM-001) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Always On [11] | `MinimumApplies` target; baseline evidence handler [7] | Yes | Yes | Yes [7] |
| `UniquePropertyMemberBinding` (DS-BIND-001) | Always On | Contract guard | Yes | Yes | Yes |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | Switchable | No evaluator implemented | No | No | No [8] |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | Switchable | No evaluator implemented | No | No | No [8] |
| `ExplicitKeylessness` (DS-KEY-004) | Switchable | Shared helpers; Commit dispatch pending [3] | No | Partial [3] | No |
| `KeyPresenceAndValue` (DS-KEY-005) | Switchable | Shared helpers; Commit dispatch pending [3] | No | Partial [3] | No |
| `ConcreteDescribingType` (DS-CONFORM-001) | Switchable | Descriptor product | Yes | Yes | Yes |
| `KeyUniqueness` (DS-KEY-006) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `NoUndescribedProperties` (DS-PROP-003) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `RequiredPropertyPresence` (DS-PROP-001) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `PropertyValueConformance` (DS-PROP-002) | Switchable | Evidence handler + shared value checks [7] | Yes | Yes | Yes [7] |
| `BaseValueKindMatchesString` | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `BaseValueKindMatchesInteger` | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `BaseValueKindMatchesBoolean` | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `BaseValueKindMatchesEnum` | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `EnumTokenMembership` (DS-ENUM-002) | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `EnumTokenNonRetroactivity` (DS-ENUM-003) | Always On | Guaranteed by construction [5] | No | No | No [5] |
| `BaseValueKindMatchesBytes` | Switchable | Registered subject/value check | Yes | Yes | Yes |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | Switchable | Intrinsic declaredness guard; remainder pending [6] | No | Partial [6] | Partial [6] |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | Switchable | No evaluator implemented | No | No | No [8] |
| `RelationshipCollectionPolicy` (DS-OCC-003) | Switchable | No evaluator implemented | No | No | No [8] |
| `RelationshipDescriptorPairing` (DS-REL-001) | Switchable | No evaluator implemented | No | No | No [8] |

Notes:

1. The historical Partial statuses cover DS-CONTRACT-003's earlier, broader definition: the
   delivered descriptor-product path checked structure, declarations and value policies while
   relationship conformance remained incomplete. The current Rule is structural usability only;
   see note 10. That narrowing is not evidence of completed runtime alignment. Full member-definition
   conformance remains required through ordinary holon assessment, including the still-outstanding
   [typed relationship](#c4-typed-relationship-authoring) and [relationship](#c5-relationship-obligations)
   obligations. No retained semantic requirement is retired by moving it out of this Rule.
2. `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) was deactivated by #829. Its name remains
   registered, but it has no implementation. Remaining work is recorded under
   [shared dependency and adoption](#c3-source-binding-and-dependencies).
3. The shared key-rule resolver, read-only composer and configuration checker exist. These supply
   part of DS-KEY-001/002/004/005, but Commit does not invoke those rules to enforce key conformance.
   DS-KEY-006 is separate: Commit already checks locally visible historical key-to-lineage
   uniqueness. The remaining key work is in
   [semantic key authoring and persistence](#c2-key-authoring-and-enforcement).
4. DS-KEY-003 has no registered Commit implementation. Its proposed split between kernel tests
   and root-schema checks remains an open decision in the semantic key handoff.
5. `EnumTokenNonRetroactivity` (DS-ENUM-003) is **Always On**, with mechanism **guaranteed by
   construction** through exact-version interpretation. Its registered name has no separate
   handler or attachment at the baseline; the No statuses describe that absence. The guarantee
   is already supplied and is not an implementation gap. Its retained Rule holon carries Enabled
   under the target property model; do not create a Disabled placeholder or require a new evaluator.
6. Commit rejects undeclared authored relationships through a built-in check. That covers part
   of DS-BIND-002 without invoking `RelationshipOccurrenceBinding` as an attached rule.
7. These attached handlers run, but some enforcement lives in built-in checks:
   `PropertyValueConformance` records rule execution while the value-checking path reports value
   violations; `AbstractMemberMinimumEnforcement` records execution while built-in member checks
   enforce the minimums. Neither handler repeats those checks.
8. General relationship checks were deferred to C4. Commit does not yet run these occurrence
   and relationship-definition rules. Endpoint work is recorded under typed relationship
   authoring; the other obligations remain under relationship mutation consistency.
9. **Always On is the current target enforcement policy for DS-SCHEMA-001.** It protects the
   dependency DAG used by loading. Assess the affected Schema's bounded dependency graph;
   independent member diagnostics continue. The Policy column annotates enforcement, not implementation or
   persistent activation at the recorded baseline.

10. DS-CONTRACT-003 is Always On for structural usability of effective member definitions only.
    It consumes separately attributed category and Constraint-declaration safeguards without
    repeating them. Full field/value/endpoint/collection conformance is outside this Rule and is
    assessed under the descriptor's own meta-type and individual obligations. The Rule must not
    turn a Disabled obligation into an indirect failure. See the [kernel definition](../type-system/descriptor-semantics-rules.md#ds-contract-003-structural-usability-of-effective-member-definitions)
    and [member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance).
11. DS-CONFORM-002's target is the Always On
    [`MinimumApplies(H, M)` predicate](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability).
    It computes applicability, not requiredness or counts. Actual presence/lower-bound tests
    belong to their underlying obligations and activation; a false result does not exempt upper
    bounds or Always On structural guards. The Yes statuses and historical Rule name record
    baseline execution, not verification of the revised separation.

<a id="constraints"></a>

<a id="92-constraint-evaluator-status"></a>

### 3.3 Constraint evaluator status

This table lists the **seven concrete Core constraint types**. "Attached?" means that a
configured instance of the type is attached through `Constraints`; declaring the type itself
does not attach it. The production schema has **two value-constraint attachments** and
**394 relationship-cardinality attachments**.

| Constraint type | Policy | Mechanism | Attached? | Implemented? | Invoked by Commit? |
| --- | --- | --- | --- | --- | --- |
| `StringLengthConstraint` | Switchable | Shared pure value evaluator | Yes [1] | Yes | Yes |
| `BytesLengthConstraint` | Switchable | Shared pure value evaluator | No [2] | Yes | No [2] |
| `NumericRangeConstraint` | Switchable | Shared pure value evaluator | No [2] | Yes | No [2] |
| `ItemCountConstraint` | Switchable | Shared pure value evaluator | No [2] | Yes | No [2] |
| `UniqueItemsConstraint` | Switchable | Shared pure value evaluator | No [2] | Yes | No [2] |
| `PositionalStringTemplateSyntaxConstraint` | Switchable | Shared pure value evaluator | Yes [3] | Yes | Yes |
| `CardinalityConstraint` | Switchable | Declaration checks; subject evaluator pending [4] | Yes [4] | Partial [4] | No [4] |

Notes:

1. `Length16k` is attached to `MapStringValueType`. It was detached during early delivery and
   restored by #811. No production attachments remain detached at this revision.
2. These four evaluators are implemented and connected to Commit's value-checking path, but
   the production schema has no attachments that invoke them at this revision. Test schemas
   exercise them. A supported attachment supplied to Commit is evaluated.
3. `ValidSyntax` is attached to `PositionalStringTemplateValueType`.
4. The **394 occurrences are attachments, not distinct constraint types**. Configuration and
   attachment checks exist, but there is no registered relationship-cardinality evaluator.
   General relationship-subject discovery is unfinished foundation work ([foundation PRs](commit-validation-impl-plan.md#2-candidate-prs)).
   Cardinality evaluation and its specialized prospective context remain feature obligations
   ([relationship requirements](#c5-relationship-obligations)). The persistent activation model is not present at this baseline.
   For example, checking that an `ExactlyOne` declaration is valid does not check that a holon
   actually has exactly one target for that relationship.

The delivered rollout rule was based on **reachability**: detach a canonical constraint
attachment only when a delivered traversal would reach it without a compatible evaluator.
[Plan v3's VAL0 follow-up](https://github.com/memetic-activation-platform/map-dev-docs/blob/d03fd803a2d379e6668b3934f81c9b79dd1a60a1/docs/core/validation/commit-validation-impl-plan.md#val0-follow-up--superseded-rule-metadata-and-inventory-removals)
identified exactly one temporary detachment, Length16k, later restored by #811. VAL0 deliberately
retained the cardinality attachments as the schema's cardinality declarations while relationship
subject traversal remained deferred. Their presence was not a violation of that delivered rule.

The current target replaces reachability-based staging with complete discovery and persistent
activation on each configured Constraint. Intended attachments remain; Disabled Switchable
obligations are skipped without recording. Neither the persistent activation property nor general
relationship-subject discovery is claimed as delivered at this baseline.

<a id="built-in-checks"></a>

<a id="93-built-in-check-status"></a>

### 3.4 Built-in check status

These checks do not need their own schema rule attachment. Some enforce parts of the named
rules above; they are listed here to show where that enforcement actually happens.
The Policy and Mechanism columns separate current enforcement assignments from implementation
routes. Implemented/Invoked remain historical baseline facts; unassigned or multi-obligation cases
remain explicit instead of inferring policy from built-in execution.

| Built-in check | Policy | Mechanism | Implemented? | Invoked by Commit? |
| --- | --- | --- | --- | --- |
| Constraint attachment applicability (DS-CONSTRAINT-002) | Always On | Intrinsic declaration check | Yes | Yes [1] |
| Constraint configuration validity (DS-CONSTRAINT-003) | Always On | Intrinsic declaration check | Yes | Yes [1] |
| Reject undeclared authored relationships | Always On | Intrinsic declaredness guard | Yes | Yes [2] |
| Reject duplicate updates to one saved source | Always On | Candidate identity check | Yes | Yes |
| Enforce permission to create a successor version | Always On [7] | Lifecycle admission | Yes | Yes |
| Preserve relationship membership fixed at first publication | Always On [7] | Lifecycle admission | Yes | Yes [3] |
| Preserve the governing descriptor across versions | Always On [7] | Lifecycle admission | Yes | Yes |
| Check supported relationship removals | Always On [4] | Bounded removal-safety preparation [4] | Partial [4] | Partial [4] |
| Check property values and their effective constraints | Per-obligation assignment [5] | Shared value/element checking | Yes | Yes [5] |
| Check native array kinds and individual elements | Per-obligation assignment [5] | Shared value/element checking | Yes | Yes [5] |
| Check every proposed node and SmartLink against PVL before the first write | Always On [6] | PVL preflight pending [6] | No [6] | No [6] |

Notes:

1. These checks assess declarations, separately from checking actual values or relationship
   counts. A well-formed constraint can pass declaration checks even when no evaluator exists.
   [Design spec §4.4](commit-validation-design-spec.md#44-validate-declarations-independently-of-activation)
   defines the checked declarations and reporting.
2. Reports `UndeclaredRelationship`; this is the partial DS-BIND-002 coverage in the rule table.
3. Reports `FixedMembershipChanged` or blocks with `FixedMembershipPolicyUnavailable`.
   The other lifecycle checks report `DuplicateSavedSource`, `InstanceVersioningDenied` and
   `GoverningDescriptorContinuity`.
4. #834 delivered bounded removal support. Its Partial statuses record limited supported scope;
   they do not measure general cardinality or occurrence conformance. The target
   [Always On removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety)
   cover identity, evidence/authority, lifecycle legality, paired effects and atomic preparation/retry.
   Unsupported removals produce `UnsupportedRelationshipRemoval`; unavailable required
   coordination also blocks. Relationship conformance has separate obligations, activation and
   unfinished coverage. No new safety implementation is claimed here.
5. Commit checks applicable property values, array elements and reached value constraints.
   Missing required inputs produce an explaining blocker such as `UnresolvedLocalDependency`.
   A reached constraint with no compatible evaluator blocks with `UnsupportedConstraintType`.
   These checks do not walk relationship collections. The shared execution path serves multiple
   obligations; it has no single policy of its own. Each obligation keeps its own enforcement
   assignment and activation, independently of this common mechanism.
6. This row records the historical whole-workset preflight proposal, not the per-operation PVL
   checks already performed by storage. A PVL failure aborts the whole call. The December 24, 2026
   decision withdrew whole-workset preflight from foundation completion; the historical No/No
   values do not imply that per-operation PVL is missing. See the current
   [persistence requirements](#c7-persistence-integrity-and-entry-points). No baseline delivery
   status is changed by this clarification.
7. The versioning-permission, fixed-membership and governor-continuity checks are **Always On**.
   They always enforce the applicable schema policy, rather than always denying versioning or
   fixing every membership. They can use intrinsic or registered implementations. This current
   policy annotation changes none of the baseline statuses above.

## 4. Outstanding work transferred at closeout

This is the transfer snapshot, not a delivery schedule. Every incomplete rule, constraint and
built-in check remains visible in section 3; the tables below retain the broader work groups and
additional feature obligations. Their detailed requirements and acceptance criteria remain in
the transferred requirements in Appendix C and linked owning plans. A destination does not assign an owner or mark work complete.

| Remaining work | Known consumer or delivery trigger | Tracking and status |
| --- | --- | --- |
| [3.1 Foundation discovery and activation](commit-validation-impl-plan.md#2-candidate-prs) | Completing the shared validation algorithm independently of feature evaluator availability | Follow-on work; needs bounded implementation issues and ownership when scheduled, and new runtime evidence before claiming foundation completion |
| [7.4 Key authoring and enforcement](#c2-key-authoring-and-enforcement) | Producer APIs, keyless populations, Theme assignments and Agent Spaces; Core alignment before schema stabilization | Deferred except where adopted by a feature or release plan; Gate 5 is explicitly deferred to future key-enforcement delivery under the December 19 decision |
| [7.5 Source binding and dependencies](#c3-source-binding-and-dependencies) | Schema verification, dependency-driven loading and runtime schema authoring | #914 tracks static verification; #836 tracks runtime DS-SCHEMA-002; shared dependency design remains authoritative |
| [7.6 Typed relationship authoring](#c4-typed-relationship-authoring) | Authoring relationships with compatible endpoints | #839 tracks the feature and its required enforcement |
| [7.7 Relationship obligations](#c5-relationship-obligations) | SpaceProfile lifecycle, typed relationships and supported collection operations | Deferred unless adopted by a consuming feature; RC2/RC3 (#894/#895) and Holon Evolution (#897/#898) supply related infrastructure |
| [8.3 Persistence integrity and Commit entry points](#c7-persistence-integrity-and-entry-points) | Guaranteeing pre-write refusal and making Commit the sole persistence gate | Outstanding; needs an explicit priority, owner and tracking decision before delivery is committed |
| [7.8 Other tracked work](#c6-other-tracked-work) | Update staging, measured performance needs and DAHN Theme behavior | Tracked in the linked issues and owning plans |

### 4.1 Additional tracked feature obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work; it is not a claim that a Disabled registration already exists. Runtime support
must be verified at activation.

| Obligation | Status | Requirement destination |
| --- | --- | --- |
| Configured key-rule validity (proposed DS-KEY-007) | Decision explicitly deferred December 19; enforcement outstanding | Future key-enforcement delivery, Gate 5; accountable owner must be named when scheduled |
| `ThemeTokenAssignmentPairUniqueness` (THEME-001): lineage-pair uniqueness | Deferred owning-feature follow-up | DAHN Theme-validation plan |
| `ThemeTokenAssignmentDesignTokenType` (THEME-002): value conformance to the exact token version | Deferred owning-feature follow-up | DAHN Theme-validation plan |
| `ThemeCompleteDesignTokenCoverage` (THEME-003): complete token coverage and exclusion of extraneous tokens | Deferred owning-feature follow-up | DAHN Theme-validation plan |

The detailed acceptance for key validity, Theme scope and relationship/cardinality work remains in
the [forward feature-delivery sections](validation-obligation-status.md#2-rule-obligations)
and their linked owning plans. These rows do not create another
validation-led project.

<a id="appendix-a-delivery-ledger"></a>

<a id="2-status-ledger"></a>

## 5. Delivery ledger

This section records the delivery history: what each completed piece of work added, which issue
and PR delivered it, when the issue closed, and what remained unfinished. Use it to trace a
capability back to its requirements and evidence. Completing a piece of work does not necessarily
mean Commit enforces every related rule; [section 3](#3-full-baseline-enforcement-inventory) shows
which checks actually run. The linked issues and PRs contain the requirements and evidence;
plan v3 retains the detailed task lists.

| Unit | Issue | PR | Closed | Delivered | Stated limits |
| --- | --- | --- | --- | --- | --- |
| VAL0 vocabulary | [#628](https://github.com/evomimic/map-holons/issues/628), [#656](https://github.com/evomimic/map-holons/issues/656) | #643, #658 | 2026-08-24 | Core constraint and rule vocabulary, Core constraint types, seeded unbound rules, Validation extension re-scope | Vocabulary activates nothing |
| VAL0 retirements | [#677](https://github.com/evomimic/map-holons/issues/677) | #682 | 2026-09-04 | Superseded constraint, cardinality and rule-metadata model removed; inventory reduced | — |
| VAL-PRE | [#678](https://github.com/evomimic/map-holons/issues/678) | #685 | 2026-09-05 | Dependency-safe findings, controlled outcome replacement, best-effort default population | Update-staging defaults: [#913](https://github.com/evomimic/map-holons/issues/913) |
| C1a validator core | [#651](https://github.com/evomimic/map-holons/issues/651) | #694 | 2026-09-09 | `holons_validation`, static registries, first active bindings, fail-closed unsupported rules and constraints | — |
| C1b Commit integration | [#681](https://github.com/evomimic/map-holons/issues/681) | #713 | 2026-09-14 | Complete-Nursery gate, `Rejected` surface, findings with the staged pool | — |
| Declared authoring | [#717](https://github.com/evomimic/map-holons/issues/717) | #720 | 2026-09-19 | Undeclared authored relationships rejected before writes | Partial DS-BIND-002 only |
| C2 descriptor self-conformance | [#721](https://github.com/evomimic/map-holons/issues/721) | #745 | 2026-09-27 | DS-STRUCT, DS-KIND, DS-CONTRACT, DS-CONSTRAINT; open-member policy retired; declaration assessment | DS-CONTRACT-003 partial |
| DescriptorPackages | [#753](https://github.com/evomimic/map-holons/issues/753) | #754 | 2026-09-28 | Assessment-scoped package construction | Narrowed by #822 |
| Validator entry alignment | [#803](https://github.com/evomimic/map-holons/issues/803) | #804 | 2026-10-09 | Non-production traversal retired; report-only `assess_commit_candidates` | — |
| Reference semantics | [#829](https://github.com/evomimic/map-holons/issues/829) | [#837](https://github.com/evomimic/map-holons/pull/837) | 2026-10-23 | Exact bound references; replacement readers removed; DS-KEY-006 | DS-SCHEMA-002 deactivated |
| Readiness retirement | [#831](https://github.com/evomimic/map-holons/issues/831) | [#845](https://github.com/evomimic/map-holons/pull/845) | 2026-10-29 | Core role recognition, one registration table, exact meta-type universal contract | — |
| Preparation demand | [#822](https://github.com/evomimic/map-holons/issues/822) | [#854](https://github.com/evomimic/map-holons/pull/854) | 2026-11-07 | Consumer-declared demand, interpretation guards, shared descriptor products | — |
| Crate reorganization | [#856](https://github.com/evomimic/map-holons/issues/856) | [#857](https://github.com/evomimic/map-holons/pull/857) | 2026-11-09 | `assessment`, `rules`, `constraints` layout | — |
| C3a/C3b value conformance | [#811](https://github.com/evomimic/map-holons/issues/811), [#812](https://github.com/evomimic/map-holons/issues/812) | [#869](https://github.com/evomimic/map-holons/pull/869) | 2026-11-17 | Scalar constraints, `Length16k` restored, enums, defaults, remaining property conformance | — |
| Positional templates | [#868](https://github.com/evomimic/map-holons/issues/868) | [#883](https://github.com/evomimic/map-holons/pull/883) | 2026-11-29 | Parser, renderer, specialized ValueType, mandatory syntax constraint | — |
| C3c-1 key decisions | [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87) | DevDocs #98 | 2026-11-29 | Gates 1, 2, 4 and 6 closed in the specifications | Gate 3 delivered by #914/#915; Gate 5 explicitly deferred December 19: [section 6](#6-decision-record) |
| C3c-2 key runtime | [#888](https://github.com/evomimic/map-holons/issues/888) | [#891](https://github.com/evomimic/map-holons/pull/891) | 2026-12-03 | Canonical key-rule instances, resolver, read-only composer, configuration checker, declaring-owner preparation | Key conformance not active in Commit |
| Commit fact reuse | [#892](https://github.com/evomimic/map-holons/issues/892) | #905 | 2026-12-10 | Pass 2 reuses facts from the same Commit | — |
| Scalar arrays | [#866](https://github.com/evomimic/map-holons/issues/866) | [#906](https://github.com/evomimic/map-holons/pull/906) | 2026-12-11 | Five array kinds, element checks, item-count and uniqueness constraints, explicit enum/bytes literals | No array query operators or key interpolation |
| Atomic Commit and stable Space | [#834](https://github.com/evomimic/map-holons/issues/834) | [#910](https://github.com/evomimic/map-holons/pull/910) | 2026-12-14 | Outer-call rollback, `OutcomeUnknown`, lifecycle admission, one candidate per saved source, bounded removals, `loading_space`, keyless HolonSpace | No general cardinality, keyless imports or production profiles; unknown-outcome recovery deferred |

Related deliveries consumed by validation: graph-only replacement and inverse cleanup
([PR #880](https://github.com/evomimic/map-holons/pull/880)), and the RC1 collection read
boundary ([#893](https://github.com/evomimic/map-holons/issues/893) /
[PR #899](https://github.com/evomimic/map-holons/pull/899)).

<a id="appendix-b-decision-record"></a>

<a id="7-decision-record"></a>

## 6. Decision record

The December 16 model below supersedes attachment-gated activation in the earlier rollout.
It is intended design; the delivered runtime inventory remains dated at `919a24e` until new
implementation evidence is recorded.

| Decision | Date | Recorded in |
| --- | --- | --- |
| Gate 1: semantic-name delivery follows the TDL local name contract | 2026-11-29 | [TDL spec](../type-system/tdl/tdl-spec.md#local-semantic-names); delivered by #888 |
| Gate 2: Core key-rule inventory and family placement | 2026-11-29 | [Schema Design §9.1–9.5](../type-system/schema-design-spec.md#91-instancekeyrule) |
| Gate 4: declaring-owner evidence from exact authored forward occurrences | 2026-11-29 | [Schema Design](../type-system/schema-design-spec.md#declaring-owner-evidence); delivered by #888 |
| Gate 6: canonical key-rule instances and instance-only selection; keyless, non-versionable HolonSpace | 2026-11-29 | Schema Design §9.4; delivered by #888 and #834 |
| Atomic Commit outcomes and `OutcomeUnknown` | 2026-12-10 | [Transactions §7](../transactions/transactions-design-spec.md#commit-outcomes-and-resubmission) |
| Propose closeout of the existing delivery phase; remaining validation follows features. December 16 separates phase closeout from revised-foundation completion. | 2026-12-14 | [Delivery-phase closeout](#1-delivery-phase-closeout); DevDocs #121 |
| Gate 3: static source-binding check in `map-schema` | 2026-12-14 | [dependency requirements](#c3-source-binding-and-dependencies) |
| Retire file-based `load_with`; dependency-driven loads; `DependsOn` targets may be external or mirrored | 2026-12-14 | [dependency requirements](#c3-source-binding-and-dependencies) |
| Report-only key audit replaces the recorded family-policy matrix | 2026-12-14 | [key requirements](#c2-key-authoring-and-enforcement); DevDocs #87 |
| DevDocs #87 design closeout: explicitly defer Gate 5 to future key-enforcement delivery. That delivery owns the configured-rule identity/route/attribution and DS-KEY-003 route decisions, must name its accountable owner when scheduled, and must settle them before activating the affected checks. The retained proposal is not adopted. Per-population policy decisions remain with the report-only audit and consuming features; Core alignment remains required before stabilization. Gate 3 is delivered by #914/#915, as recorded in the current status register. | 2026-12-19 | [Key handoff](#c2-key-authoring-and-enforcement); [Gate 5 deferral](#c8-open-decisions); [current tooling evidence](validation-obligation-status.md#6-operation-and-tooling-obligations) |
| Closeout accounts for the existing delivery phase; completing the revised foundation is follow-on implementation, with every unfinished obligation retained | 2026-12-16 | [closeout scope](#1-delivery-phase-closeout) and [forward transition](commit-validation-impl-plan.md#1-scope-and-sequence) |
| **Partly superseded December 17:** foundation checks run directly and cannot be disabled; stable identifiers do not encode activation class. Always On remains mandatory but may use registrations or construction guarantees. | 2026-12-16 | [Design spec terminology](commit-validation-design-spec.md#terminology); [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs) |
| Relationship-subject discovery is unfinished foundation work; feature delivery supplies specialized evaluation context | 2026-12-16 | [Design spec §3.2](commit-validation-design-spec.md#32-infrastructure-subject-discovery); [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs) |
| **Superseded December 17:** attachments declare feature applicability; explicit release-defined registrations enable enforcement or record disabled obligations | 2026-12-16 | [Design spec §5](commit-validation-design-spec.md#5-read-activation-and-locate-implementations); [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs) |
| Always On / Switchable describes enforcement policy; implementation lookup remains separate, including intrinsic, registered and construction mechanisms | 2026-12-17 | [Design spec terminology](commit-validation-design-spec.md#terminology) |
| Enabled/Disabled persists on each exact Rule or configured Constraint; sharing an evaluator does not couple instance activation | 2026-12-17 | [Activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract) |
| Disabled Switchable obligations are ignored, with no observation, count or response metadata | 2026-12-17 | [Assessment results](commit-validation-design-spec.md#81-findings-and-assessment-results) |
| **Partly superseded December 24:** F4 makes descriptor/conformance separation explicit; F5 adds whole-workset PVL preflight; five candidate PRs total 24 Planned Dev Points | 2026-12-17 | [Forward plan](commit-validation-impl-plan.md#1-scope-and-sequence) |
| Withdraw F5 whole-workset node/SmartLink preflight from foundation completion; retain it as a measurement-driven optimization. Per-operation PVL, Integrity and atomic abort remain mandatory. Four active candidates total 21 Planned Dev Points; no new runtime implementation is claimed. | 2026-12-24 | [#921 review](https://github.com/evomimic/map-holons/issues/921#issuecomment-8034340889); [follow-up disposition](https://github.com/evomimic/map-holons/issues/921#issuecomment-8039404281); [F5 disposition](commit-validation-impl-plan.md#25-f5-whole-workset-pvl-preflight) |
| Source-binding package: a holon's explicit `ComponentOf`/`RuleOf` owner, otherwise its declaring file's Schema. This replaces the interim manifest-import-package unit. | 2026-12-17 | [dependency requirements](#c3-source-binding-and-dependencies); [#914](https://github.com/evomimic/map-holons/issues/914); TDL specification §6 ([DevDocs #123](https://github.com/memetic-activation-platform/map-dev-docs/pull/123)) |
| `Predecessor` is ancestry recorded by infrastructure, not an authored key reference. TDL rejects authoring it, and the static and runtime ([#836](https://github.com/evomimic/map-holons/issues/836)) dependency checks exclude it. Authored Schema-release ancestry is deferred to schema-evolution design. | 2026-12-17 | [dependency requirements](#c3-source-binding-and-dependencies); [#914](https://github.com/evomimic/map-holons/issues/914); TDL specification §6 ([DevDocs #123](https://github.com/memetic-activation-platform/map-dev-docs/pull/123)) |
| Static source verification analyzes the repository corpus as one compilation. Keys are unique across that corpus, which is stricter than the per-closure uniqueness in Schema Design §9.6. `DependsOn` cycles are reported statically, ahead of runtime DS-SCHEMA-001. | 2026-12-17 | [dependency requirements](#c3-source-binding-and-dependencies); [#914](https://github.com/evomimic/map-holons/issues/914); Schema Design §9.6 and §14 ([DevDocs #123](https://github.com/memetic-activation-platform/map-dev-docs/pull/123)) |
| Exact-version activation remains with existing lineages; decide the initial Core Enabled set before long-running persistent-space production readiness. F2 requires explicitly authored activation values. | 2026-12-18 | [Activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract); [readiness decision](validation-obligation-status.md#7-long-running-persistent-space-readiness) |

<a id="appendix-c-baseline-rule-execution-map"></a>

<a id="appendix-a-rule-execution-map"></a>

## Appendix A: Baseline rule execution map

Registrations live in `holons_validation::dispatch::registration`. Bindings are authored in Core
TDL at the listed family roots.

This is a manually maintained map of the delivered `919a24e` mechanisms and planned execution
routes. Its "Active" labels describe observed baseline execution, not an Enabled property in
the runtime. **The earlier proposal for direct-only foundation checks and registration-owned
activation is superseded.** The target policy is Always On / Switchable, with persistent activation
on Rule/configured Constraint holons and separate implementation lookup. The
[forward infrastructure work](commit-validation-impl-plan.md#2-candidate-prs) owns that transition.
Historical identities can remain diagnostic names. Do not infer persistent activation from this table.

| Rule identity | Semantics | Route | Bound at | Status |
| --- | --- | --- | --- | --- |
| `RequiredPropertyPresence`, `PropertyValueConformance` | DS-PROP-001/002 | Subject | `PropertyType.TypeDescriptor` | Active; DS-PROP-002 dispatch is execution evidence, fixed traversal owns value findings |
| `ConcreteDescribingType` | DS-CONFORM-001 | Descriptor product (prerequisite) | `HolonType.TypeDescriptor` | Active |
| `UniquePropertyMemberBinding` | DS-BIND-001 | Contract guard | `HolonType.TypeDescriptor` | Active |
| `NoUndescribedProperties` | DS-PROP-003 | Subject | `HolonType.TypeDescriptor` | Active |
| `KeyUniqueness` | DS-KEY-006 (Contextual) | Subject | `HolonType.TypeDescriptor` | Active |
| `DescribingCategoryCompatibility`, `DescriptorMetaTypeCorrespondence` | DS-KIND-004/005 | Descriptor product | `HolonType.TypeDescriptor` | Active |
| `AbstractMemberMinimumEnforcement` | DS-CONFORM-002 | Subject (evidence; fixed traversal enforces minimums) | `MetaTypeDescriptor.HolonType` | Active |
| DS-STRUCT-002–006, DS-KIND-001–003, DS-CONTRACT-001–004, `InheritedValueConstraintNonRelaxation` (DS-CONSTRAINT-001) | Descriptor structure and contracts | Descriptor product | `MetaTypeDescriptor.HolonType` | Active |
| `DefaultsRequireRequiredProperties`, `DefaultValueConformance` | DS-DEFAULT-001/002 | Subject | `MetaPropertyType.MetaTypeDescriptor` | Active |
| `EnumMemberNamesUnique` | DS-ENUM-001 | Subject | `MetaEnumValueType.MetaValueType` | Active |
| `BaseValueKindMatches*` ×5, `EnumTokenMembership` | Native kind, DS-ENUM-002 | Subject | String, Integer, Boolean, Bytes and Enum value types | Active |
| `SchemaDependenciesAcyclic` | DS-SCHEMA-001 | Schema aggregate | `Schema.HolonType` | Active |
| `EnumTokenNonRetroactivity` | DS-ENUM-003 | Registered, no implementation | Unbound | Guaranteed by exact-version interpretation |
| `CrossSchemaDependenciesDeclared` | DS-SCHEMA-002 | Registered, no implementation | Unbound | [dependency requirements](#c3-source-binding-and-dependencies) |
| `EffectiveKeyRuleSelection`, `KeyRuleTargetCompatibility` | DS-KEY-001/002 | Planned: descriptor self-conformance through the key resolver | `MetaHolonType.MetaTypeDescriptor` | [key requirements](#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessBaseline` | DS-KEY-003 | Planned: kernel assertion plus root data checks | Gate 5 | [key requirements](#c2-key-authoring-and-enforcement) |
| Configured key-rule validity (identity pending) | Staged key-rule instances, including unused ones | Planned: staged-Rule declaration pass | Gate 5 | [key requirements](#c2-key-authoring-and-enforcement) |
| `ExplicitKeylessness`, `KeyPresenceAndValue` | DS-KEY-004/005 | Planned: Holon validation using `compose_key` | `HolonType.TypeDescriptor` | [key requirements](#c2-key-authoring-and-enforcement) |
| `RelationshipEndpointCompatibility` | DS-OCC-002 | Planned | Relationship family root | [typed relationship requirements](#c4-typed-relationship-authoring) |
| Remaining DS-OCC, DS-REL, `RelationshipOccurrenceBinding` (DS-BIND-002), DS-CARD-001 | Relationship conformance | Planned: relationship traversal and aggregate pass | Relationship family roots | [relationship requirements](#c5-relationship-obligations) |

At the recorded baseline, a reached mandatory check with missing context blocks. Under the current
target, applicable Always On and Enabled Switchable checks retain that behavior. **The former
proposal to record Disabled observations is superseded:** Disabled Switchable obligations are
ignored without recording. Resolve compatibility before authoring Enabled on the exact Rule or
configured Constraint; an attachment alone does not activate it.

## Appendix B: Algorithm support at the baseline

These tables preserve the starting support and unfinished algorithm work at `919a24e`.
They are not updated as follow-on work ships; the [status register](validation-obligation-status.md)
owns current progress. Baseline delivery facts are retained. **Remaining-work/next-delivery columns
are annotated below for the December 17 target changes:** superseded proposal rows are not
implementation requirements. The [activation contract](commit-validation-design-spec.md#52-activation-and-introduction-contract)
and [forward plan](commit-validation-impl-plan.md) govern current scope.

### Algorithm overview

| Algorithm step | Status at the recorded baseline | Remaining work |
| --- | --- | --- |
| Triggers and workset | Partial | Commit, bootstrap and report-only assessment exist; deletion remains separately scoped and storage bypasses remain |
| Subjects and foundation checks | Partial | Existing checks run; general relationship discovery and Always On policy routing remain. Direct-only execution is superseded; registrations and construction guarantees are permitted. |
| Obligation discovery | Partial | Effective bindings and constraints are discovered for supported subjects; general relationship obligations are not yet reached |
| Registrations | Partial | Static lookup exists. Earlier registration-state/placeholders proposal superseded: author activation on exact Rule/configured Constraint versions and keep lookup separate. |
| Input preparation | Partial | Shared descriptor and value preparation exists; enabled-only demand and specialized prospective relationship inputs remain |
| Invocation | Partial | Existing subject and aggregate routes run; key and relationship feature enforcement remains incomplete |
| Results and persistence | Partial | Findings, rejection and atomic outcomes exist; bypass work remains. Whole-workset preflight was withdrawn December 24; existing per-operation PVL remains mandatory. Disabled metadata proposal superseded: no observation or response work is required. |

### Subject discovery

| Subject-discovery obligation | Status at `919a24e` | Basis / next delivery |
| --- | --- | --- |
| Enumerate every live staged holon, including descriptor, rule and constraint holons | Delivered | Existing complete-Nursery assessment |
| Enumerate effective properties, including absent potentially required values | Delivered | Existing property traversal |
| Identify populated values and individual array elements | Delivered | Shared value assessment; arrays #866 |
| Determine affected Schemas for supported aggregate checks | Delivered for supported scope | Existing Schema workset; no whole-Schema member reassessment implied |
| Inspect authored relationship names and supported removals | Partial | Declaredness and #834 bounded removal checks exist |
| Discover general relationship occurrence subjects | Outstanding | Shared discovery delivery; independent of endpoint/occurrence evaluator readiness |
| Discover affected directional collections, including empty buckets | Outstanding | Retain exact relationship identity, bucket scope and reason affected |
| Retain removals and omitted predecessor targets in the affected set | Outstanding general mechanism | Must not lose inverse-minimum subjects when final membership is empty |
| Discover affected inverse endpoints on unstaged holons | Outstanding general mechanism | Preserve bounded identity/scope without requiring the cardinality evaluator |
| Run identity, structure, declaration and interpretation safeguards without optional dispatch | Partial transition | Existing safeguards run; classification audit and removal of registration dependence remain |

### Obligation discovery

| Discovery obligation | Status | Remaining work |
| --- | --- | --- |
| Effective rule bindings for supported holon/property/value subjects | Delivered | Preserve inherited contributions and exact rule identities |
| Effective value-constraint attachments | Delivered | Existing configured-constraint discovery and declaration assessment |
| Constraint declaration assessment, including unused staged configured constraints in scope | Delivered | Do not confuse declaration validity with subject evaluation support |
| Recognize historical foundation identities without requiring feature registrations | Partial transition | Existing direct guards and legacy routes need consistent classification and single execution |
| Effective obligations for general relationship occurrences and collections | Outstanding | Depends on foundation subject discovery, not on implementing every evaluator |
| Preserve applicability while an explicit feature registration is disabled (**superseded mechanism**) | Outstanding revised mechanism | No persistent activation at baseline. Current target: preserve attachments while the referenced Rule/configured Constraint carries Disabled; not a registration flag. |

### Registration lookup

| Registration obligation | Status at `919a24e` | Next delivery |
| --- | --- | --- |
| Look up known validation-rule names and their implementation routes | Delivered legacy lookup | 34 registered names, 32 with implementations; per-rule baseline coverage remains in section 3 |
| Look up concrete value-constraint evaluators | Delivered for six value families | Earlier registration-state proposal superseded: read persistent obligation activation before required implementation lookup. |
| Give every feature obligation a known Enabled/Disabled entry (**superseded storage model**) | Outstanding | F2 explicitly authors activation on every Rule/configured Constraint, including existing cardinality instances; no registry placeholders or implicit authoring defaults. Preserve existing enforcement. |
| Attach compatible implementations and preparation requirements to enabled entries | Partial | Existing routes and compatibility metadata need activation-aware integration |
| Treat missing registrations as blocking | Delivered for reached legacy subjects | Qualify the former blanket requirement: missing compatible registered support blocks only when evaluation needs that route; explicitly Disabled obligations skip lookup, and intrinsic/construction mechanisms require no registration. |
| Keep foundation checks outside optional feature registration | Partial transition | Preserve stable identities and single execution. Current target separates mandatory Always On policy from implementation mechanism, which may use registration. |
| Use one release-defined activation configuration per assessment (**superseded source**) | Outstanding explicit model | Read each exact Rule/configured Constraint version, including explicitly referenced staged definitions. No caller override or process-local release flag. |
| Apply concrete constraint-type activation to all applicable configured instances (**superseded**) | Outstanding explicit model | Each configured Constraint has its own persistent activation. All attachments to the same exact instance version share it; a shared evaluator does not couple other instances. |

### Prepared inputs

| Consumer | Prepared demand | Status |
| --- | --- | --- |
| Structural diagnosis, kind and role classification | `DescribedBy`; subject and governing `Extends` lineages with member keys; kind designations; `IsAbstractType` for descriptors | Delivered (#822, #831) |
| Governing contract and name indexes | HolonType products restored per reference or computed locally; Properties, Dances, Commands and Relationships indexes; navigation inputs | Delivered; redundant navigation reads: #903 |
| Lifecycle admission | Saved `DescribedBy`, `OwnedBy` and fixed relationships per updated source; relationship lifecycle facts on `PreparedRelationship` | Delivered (#834) |
| Value constraints and declarations | Constraint configuration and concrete type lineage per exact constraint; attachment applicability; prepared value kind | Delivered (#822, #811) |
| Enums and defaults | `Variants` with exact identities, local `TypeName`, abstractness and provenance; local `DefaultValue`, requiredness and selected value contracts | Delivered (#812) |
| Arrays | Exact element ValueType, element constraints and enum members | Delivered (#866) |
| DS-KEY-006 | Candidate key and lineage; keyed `Owns` saved-lineage evidence, accounted separately | Delivered (#829) |
| Key conformance (7.4) | Selected `InstanceKeyRule` instance and strategy lineage; `TemplateString`, ordered `TemplateParameters` and their ValueTypes; pair selectors; key-input relationships and exact target versions; enum-variant and Theme declaring-owner evidence | Proposed; see optimization Group C |
| Relationship-subject discovery (3.1) | Occurrence and directional-bucket identities, declared/inverse descriptors, empty buckets, deltas, affected inverse endpoint scope and provenance | Unfinished foundation work; discovery is independent of enabled evaluators |
| Relationship conformance (7.6, 7.7) | Prepared subjects from 3.1 plus effective `CardinalityConstraint` configuration, selected prospective bucket members and evaluator-specific context | Deferred feature obligations; see optimization Group D |

### Outcomes and reporting

| Obligation | Status at `919a24e` | Remaining work |
| --- | --- | --- |
| Aggregate findings and derive rejection/violation count | Delivered | Preserve independent candidate and aggregate provenance |
| Replace staged findings and validation state after a complete assessment | Delivered | Operational failure must preserve prior outcomes |
| Carry staged and unattached findings through rejection responses | Delivered | Existing staged-pool and transient finding projection |
| Record applicable disabled obligations separately from findings (**superseded**) | Outstanding | No longer required: ignore Disabled Switchable obligations without observations, counts or findings; query definitions for state. |
| Expose disabled metadata on completed accepted and rejected responses (**superseded**) | Outstanding | No wire/SDK metadata or transient holons for skipped obligations. |
| Identify runtime release/registration configuration for assessment | Outstanding explicit contract | Release metadata does not supply activation. Exact referenced definition versions supply it; no durable receipt or caller-controlled profile is introduced. |
| Atomic publication, confirmed rollback and unsafe-replay fencing | Delivered (#834) | Retain host work on confirmed abort; OutcomeUnknown is not recovery |
| General unknown-outcome recovery protocol | Deferred | No recovery record or protocol adopted |


<a id="1-algorithm-overview-and-foundation-closeout"></a>

<a id="foundation-closeout-and-functional-capability-handoffs"></a>

## Appendix C: Transferred requirements and acceptance

These are the requirements transferred from the retiring delivery phase. They preserve its
outstanding acceptance and decisions; they are not candidate validation-track PRs or a delivery
schedule. Feature plans adopt the relevant obligations and refer to the design specification for
runtime semantics. Current progress belongs in the [obligation status register](validation-obligation-status.md).
The [infrastructure implementation plan](commit-validation-impl-plan.md) defines the shared
infrastructure and Always On Commit-guard bundles.

<a id="31-unfinished-foundation-delivery"></a>

### C.1 Foundation delivery evidence

**December 17 acceptance clarification:** the earlier transferred requirements for Disabled
observations, wire/SDK metadata and blanket blocking on missing registrations are superseded.
They are not work for F2/F3. The current acceptance below preserves baseline safeguards and
subject-discovery requirements under the revised enforcement policy.

**Acceptance.** Prove applicable Always On safeguards still reject when optional bindings or
registrations are absent, using their specified intrinsic, registered or construction mechanism;
missing required implementation support blocks. Cover cyclic inheritance, ambiguous member names
and invalid inherited-member redeclarations. Discover the full affected relationship subject set
with corresponding Switchable obligations carrying Disabled, including empty and affected inverse
collections. Prove skipping produces no evaluator-only preparation, observations, counts or
accepted/rejected wire/SDK metadata. Query exact definitions for activation state instead.

Explicitly Disabled obligations skip lookup; Always On or Enabled obligations requiring registered
evaluation block on missing/incompatible implementations or required context. Preserve baseline
enforcement, single evaluation/reporting, cold/warm descriptor behavior and the post-construction
zero-read contract. Strict bootstrap succeeds with explicitly authored activation values and
unfinished Switchable obligations Disabled. F4 proves structural/applicability separation.
Existing per-operation PVL and atomic abort remain required; the December 24 F5 disposition
does not require zero write attempts. None substitutes for feature-specific enforcement evidence below.

<a id="74-key-authoring-and-enforcement-obligations"></a>

<a id="semantic-key-authoring-and-persistence-handoff"></a>

### C.2 Key authoring and enforcement

**December 19 disposition of DevDocs #87.** Gate 5 is explicitly deferred to future
key-enforcement delivery. The implementation issue or consuming feature plan that activates
configured key-rule assessment or DS-KEY-003 owns the outstanding decisions and must name an
accountable owner when scheduled. It must settle rule identity, execution route and finding
attribution before activating the affected checks. The [Gate 5 proposal](#c8-open-decisions)
remains a starting point, not an adopted design. Until delivery, those Commit checks remain
inactive; shared composition/configuration helpers do not establish enforcement. This closes
the decision-tracking scope of #87 without completing the former C3d/C3e/C3f acceptance below.

Producer APIs and populations that need keyless or composed-key behavior drive this work. A
feature takes on the applicable producer, lookup and enforcement requirements together, rather
than waiting for every key-related obligation below to be complete. PersonAgent belongs with
Agent Spaces, and Theme assignment keys belong with Theme delivery. Core corpus alignment remains
a prerequisite for stabilizing and pinning the Core Schema; extension alignment can follow its
consuming feature. The full original acceptance below remains outstanding across those deliveries.

**Reuse.** The C3c-2 resolver, read-only composer, configuration checker and declaring-owner
preparation; DS-KEY-006 key evidence; #834's keyless Space delivery. Commit stays read-only with
respect to authored keys. No second composer, uniqueness check or key interpretation in tooling.

**Test boundaries.** Composition, strategy and configuration checks use focused Descriptor Runtime
tests. Checks that need the prospective Commit view use report-only `assess_commit_candidates`.
Imports use the manifest-selected Sweettest bootstrap and `LoadHolons` diagnostics. Source binding
is checked statically by [map-holons #914](https://github.com/evomimic/map-holons/issues/914).

**Corpus key audit and alignment** (former VAL-C3d).

- Add a report-only key audit over canonical Core and every manifest-selected extension, run
  against fresh imports through the shared resolver and composer. For each population it reports
  the effective key rule, distinguishing the rule on `D(T)` that keys descriptor `T` from the rule
  on `T` that keys its instances; authored versus composed keys; keyed holons under `NoneRule` and
  keyless holons under keyed rules; current and historical collisions; and references by key from
  imports or code. Canonical and configured key-rule instances form one population. The audit
  replaces a recorded family-policy matrix. Existing-Space migration is out of scope.
- Align the corpus until the audit is clean. Decide each population's key policy when the audit
  runs: a keyed strategy with the explicit name or stable-identifier inputs it requires, or explicit
  `NoneRule` with no `Key`. Until then, [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87)
  decision 6 stands: imported populations keep keyed rules while keyless imports are unsupported.
  Cover Validation Rules, design tokens,
  visualizers/dancers/canvases, themes, meta-design-system instances and theme assignments. Give
  the six specialized visualizer descriptors distinct semantic names. A clean audit shows
  consistency, not intent: a population that merely inherits `NoneRule` still needs a reviewed
  decision. Record deliberate rekeys, policy moves and consumer updates in the issue and PR.
- Align Core populations before the Core Schema is stabilized and pinned; extension populations
  may follow their owning capabilities.
- A population that imports reference by key stays keyed while keyless imports are unsupported.
  Preserve code-referenced keys unless deliberately changed with `type_names` and all consumers.
- Reconcile PersonAgent with
  [Agent Spaces Design §2.2.2](../agent-spaces/agent-spaces-design-spec.md#222-approved-personagent-name-and-key-contract)
  (`NoneRule`, no `Key`); the schema still selects `PersonAgentName.FormatRule` and the producer
  composes a name key. Coordinate with [#870](https://github.com/evomimic/map-holons/issues/870).
- Complete `ThemeTokenAssignmentPairRule`: `AssignedForTheme` at position 0, `ForDesignToken` at
  position 1, aligned assignment keys and references. Make the authored `HasThemeTokenAssignment`
  direction definitional and Version-bound, `AssignedForTheme` Version-bound with `ExactlyOne`
  assessed after selection and filtering, and keep `ForDesignToken` Version-bound. Coordinate
  activation with Holon Evolution; a Theme successor reuses an unchanged assignment version
  without changing its key or token reference.
- Align the Core `IsDefinitional` description with the source-version contract. Regenerate through
  `map-schema`.

**Producer support and keyless persistence** (former VAL-C3e).

- Add an explicit compose-and-set helper on the writable-reference surface: set the composed key
  or remove a stale key for explicit keylessness, changing nothing else. Equal state is a no-op; a
  real key change uses ordinary definitional classification. Expose read-only composition and
  compose-and-set through existing Commands and SDK boundaries. Make the `StageNewFromClone` key
  optional: a supplied key replaces the copied key, omission clears it.
- Make staged key lookup coherent after setting, changing or removing a key, through the existing
  mutation path, including duplicate-key ambiguity. Consider the proposed retirement of versioned
  keys for transient and staged holons here ([open decision](validation-obligation-status.md#2-rule-obligations)): keyless holons
  already receive pool-local temporary IDs, and a transaction holds at most one candidate per
  saved source. Either way, consumers that use `versionedKey()` as an identity or label fail on
  keyless holons and need updating when their population becomes keyless.
- Verify keyless read and hydration paths beyond the Space, including relationship loading that
  expects every SmartLink to carry a key. Keep physical empty-key encoding separate from semantic
  keylessness. General keyless import references remain unsupported.

**Commit key conformance** (former VAL-C3f).

- Implement and enable DS-KEY-001/002 through the shared resolver; resolver and composer semantic
  failures become findings, operational failures stay errors.
- Implement the DS-KEY-003 route and configured key-rule assessment, including unused staged rule
  instances ([gate 5](validation-obligation-status.md#2-rule-obligations)).
- Activate DS-KEY-004/005 for new immutable versions, including descriptor holons. `NoneRule`
  requires an absent `Key`; keyed rules require exactly the composed result with a valid shape.
  Historical graph-only and no-op versions are not recomposed.
- Exercise DS-KEY-006 with composed and relationship-derived keys and rekeys.

**Retained acceptance.** A producer composes and sets a key before public Commit; a staged
`NoneRule` holon commits with correct ownership and relationships and is readable, traversable and
updatable from a fresh transaction. Public Commit rejects an unused rule with an invalid
configuration, a variant with no declaring enum (DS-KEY-005), and key mismatches, before any
write, and accepts the corrections. The manifest-selected corpus commits with zero findings through
strict bootstrap with key enforcement active, and failed imports surface through `LoadHolons`
diagnostics. Key uniqueness evidence claims only locally visible associations.

| Key delivery obligation | Status | Consumer / outstanding decision |
| --- | --- | --- |
| Report-only corpus key audit | Outstanding | Shared resolver/composer exists; audit and reviewed population policies remain |
| Core population alignment before stabilization | Outstanding prerequisite | Deliberate rekeys and consumer changes must be recorded |
| PersonAgent keyless alignment | Outstanding | Coordinate Agent Spaces and #870 |
| ThemeTokenAssignmentPairRule completion and alignment | Outstanding | Theme delivery and Holon Evolution coordination |
| Writable compose-and-set API and Commands/SDK exposure | Outstanding | Producer feature delivery |
| Coherent staged lookup after key edits and duplicate ambiguity | Outstanding retained acceptance | Existing mutation paths must supply the complete producer workflow |
| General keyless read/hydration paths | Partial | Keyless Space delivered; other populations need feature proof |
| DS-KEY-001–005 public Commit enforcement | Outstanding | Current per-rule progress is in the [status register](validation-obligation-status.md#2-rule-obligations) |
| Configured key-rule validity, including unused staged instances | Route/identity decision explicitly deferred; enforcement outstanding | Future key-enforcement delivery owns Gate 5; proposed DS-KEY-007 is not adopted |
| Strict bootstrap with key conformance enabled | Outstanding acceptance | Supported manifest-selected corpus; no second composer |

<a id="75-source-binding-and-dependency-obligations"></a>

<a id="52-source-binding-and-dependency-obligations"></a>

<a id="shared-dependency-and-adoption-handoff"></a>

### C.3 Source binding and dependencies

Schema verification drives the static source-binding check in #914. Dependency-driven loading
drives loader integration with the shared dependency model. Runtime schema authoring drives
DS-SCHEMA-002 enforcement in #836. These are distinct deliveries; none establishes completion of
the others. Keep the relevant validation in each feature's acceptance criteria.

[KEA](../architecture/knowledge-evolution-architecture.md#14-dependency-and-adoption-architecture)
owns dependency and adoption semantics across knowledge artifacts. The
[Holon Evolution boundary](../architecture/holon-evolution-design-spec.md#21-standalone-lineagereference)
separates exact references, independent selection and adopted configuration selection.

- **Source binding (gate 3, decided December 14, 2026).** A static `map-schema` check verifies
  that every authored reference binds to exactly one definition within its Schema's transitive
  `DependsOn` closure, as Schema Design §9.6 requires. It runs in schema verification and CI as a
  regression guard. It verifies authored provenance only; it selects no versions and adds no
  loader or version resolver. A prototype over the 13 canonical import packages found no
  violations.
- **Dependency-driven loading.** File-based `load_with` is retired, and loads move from
  manifest-driven to dependency-driven. A `DependsOn` target need not reside in the loading Space;
  external references or local mirror holons can satisfy it.
- **DS-SCHEMA-002.** [#836](https://github.com/evomimic/map-holons/issues/836) now owns runtime-only,
  subject-local direct-dependency enforcement for exact staged Components and Rules. It reuses
  #914's checked reference surface; static source binding and runtime enforcement remain distinct.
  Richer dependency records and usage evidence retain KEA ownership.
- **Open:** 358 generated instances (Theme instances, design tokens, visualizers) have no
  `ComponentOf` or `RuleOf`. Dependency-driven loading needs a Schema owner or another unit for
  them; until then the source-binding check treats the manifest import package as their unit.
  *Decided December 17: the source-binding unit is the declaring file's Schema
  ([decision record](#6-decision-record)). Dependency-driven loading may still assign owners.*

**Retained acceptance.** Schema verification gates source binding for canonical packages. A
combined successful load or ordinary saved-key lookup is not accepted as proof of scoped binding.
Record the supported import scope and its limits until dependency-driven loading lands.

| Dependency obligation | Status | Tracking / remaining work |
| --- | --- | --- |
| Static authored source binding and direct dependency verification | Outstanding production check; prototype exists | #914 |
| Dependency-driven loading replacing file-based load_with | Deferred shared integration | KEA owns dependency/adoption semantics |
| Runtime DS-SCHEMA-002 enforcement | Outstanding | #836; subject-local direct dependencies |
| Dependency-loading unit for ownerless generated instances | Open decision | 358 instances at the recorded snapshot; package provenance is the temporary static-check unit |

<a id="76-typed-relationship-authoring"></a>

<a id="53-typed-relationship-authoring"></a>

<a id="typed-relationship-authoring-handoff"></a>

### C.4 Typed relationship authoring

The feature in #839 must support authoring relationships with compatible endpoints and reject
incompatible ones. Endpoint validation is part of that feature's delivery, together with the
schema and consumer repairs below. It need not wait for every other relationship obligation.

Before activating DS-OCC-002, reconcile descriptor-valued endpoints with the uniform
`EndpointCompatible(H, R) iff R ∈ L(D(H))` rule in #839. Align Schema Design §8.5a, §8.5 and §10,
the relationship-constraints specification and Descriptors Design §14.6; audit paired endpoints and
their qualified keys across Core, Dance and Commands; repair declarations, keys and inverses.
Descriptor `Extends` is not an alternate admission path. Run the key audit over the resulting
qualified relationship keys before enforcement.

**Retained acceptance.** Public Commit rejects an incompatible endpoint before any write, with
corrected declarations, keys and inverses across the canonical corpus.

| Typed-authoring obligation | Status | Tracking |
| --- | --- | --- |
| Uniform endpoint compatibility through public Commit | Outstanding | #839 and DS-OCC-002 |
| Canonical endpoint declarations, qualified keys and inverses aligned before enforcement | Outstanding | Corpus repair and report-only key audit |

<a id="77-deferred-relationship-obligations"></a>

<a id="54-deferred-relationship-obligations"></a>

<a id="relationship-mutation-consistency-handoff"></a>

### C.5 Relationship obligations

This is the register of unfinished relationship feature obligations from C4. General subject
discovery is covered by the [foundation PRs](commit-validation-impl-plan.md#2-candidate-prs); it is not deferred behind these evaluators. This register has
no aggregate delivery owner,
schedule or completion milestone. Each requirement stays deferred until a consuming feature takes
it on, subject to the production gates below. Related infrastructure issues do not implicitly own
all of these obligations.

| Obligation | Status | Known consumer or trigger |
| --- | --- | --- |
| Compatible endpoints and paired relationship declarations | Outstanding; feature-driven | Typed relationship authoring (#839) |
| Occurrence grouping, ordering and duplicate policy | Outstanding; feature-driven | Features exposing the corresponding collection operations; coordinate with RC2/RC3 |
| Prospective forward and inverse cardinality | Outstanding; feature-driven | Production SpaceProfile creation, replacement and revival is a known consumer |
| Exactly-one ownership on first publication | Outstanding; feature-driven | Any feature activating `OwnedBy` cardinality must first close the ownership-stamping gap below |
| Directional deletion declarations and validation of removals | Outstanding; feature-driven | Features relying on those relationship policies; holon deletion remains separately deferred |
| Extension-rule dispatch and affected-aggregate scheduling | Outstanding; feature-driven | An extension feature requiring those checks; no delivery is scheduled here |

The implementation requirements and acceptance criteria below remain in force when a feature
takes on the corresponding obligation. Subject discovery retains effective attachment provenance
without recording skipped obligations. **The earlier shared-evaluator activation proposal is
superseded:** enabling a configured Constraint affects all attachments to that exact instance
version, not other instances sharing its evaluator. Its delivery plan must account for those
attachments, including ones outside the initiating feature's immediate example.

**Reuse.** #834's exact removal preparation, fixed-membership and atomic-outcome guarantees;
#896 version selection; #898 stored navigation evidence; RC2/RC3 occurrence and order engines.
Commit owns the prospective overlay and affected buckets, not another resolver.

**Obligations.**

- Implement DS-REL inverse pairing, mirrored effective endpoints and directional deletion
  declarations, and DS-OCC grouping by resolved descriptor identity, ordering and duplicate
  policy. Apply them to descriptor holons as well as instances, preserving member-definition
  self-conformance formerly grouped under DS-CONTRACT-003. Those obligations now belong to
  ordinary holon assessment, not the narrowed structural-usability Rule.
- **Activation mechanism clarified December 17:** keep unfinished configured cardinality
  Constraints explicitly Disabled on their own exact definitions, not on a shared type registration.
  Before enabling one, supply its evaluator and required Commit-local view, and verify all
  attachments to that exact instance version. Evaluate applicable Enabled contributions
  conjunctively; unavailable required context blocks. Retain DS-CARD-001 attribution. The 394
  baseline attachments are a historical corpus count, not a single activation unit; re-count
  before delivery. Subject discovery remains independent and does not record Disabled obligations.
- Before enforcing `OwnedBy`'s `ExactlyOne`, guarantee that every described create reaching first
  Commit has exactly one current-Space owner. Ownership is stamped at staging, clone staging and
  `with_descriptor()`, but not when `DescribedBy` is authored directly on a staged create. Decide
  whether to stamp there or during Commit preparation. Ownership is fixed at first publication,
  so a holon published unowned cannot be repaired by a successor. Production producers already
  stamp; fixtures that describe after staging do not. This carries forward the remaining scope of
  [map-holons #794](https://github.com/evomimic/map-holons/issues/794).
- Build prospective buckets only from authoritative Commit-local relationship buckets, with
  inverse cardinality on the version selected after the Commit. Grow #834's removal preparation
  into one prepared plan per Commit, built before the first write, that serves cardinality, the
  PVL check and Pass 2. RC3 should prepare sequence positions the same way.
- Route occurrence removal through the same prospective validation and persistence path as
  creation. Emit `RelationshipCoordinationRequired` when a rule needs unavailable multi-cell
  authority.
- Migrate descriptor and Commit consumers to
  [effective cardinality constraint consumption](../type-system/relationship-constraints-design-spec.md#effective-cardinality-constraint-consumption),
  without compiler synthesis.
- Consume #898's internal stored evidence through the extended `FetchedRelationship`, retaining
  aligned members, binding, target roots and bucket scope on cold and warm paths.
- Decide extension-schema rule dispatch (delivery unit, registry composition, affected-aggregate
  scheduling) before implementing it; the
  [extension-authoring contract](validation-schema-design-spec.md#extension-authoring) stands.

**Production gates.** #898 and RC3 may activate supported reads and writes without completing
every obligation in this register; RC3 still enforces its own occurrence identity, position,
capacity and intent contracts. Production SpaceProfile creation, replacement and revival remain
gated on effective selection and the prospective inverse-cardinality enforcement those operations
need. Basic profile fixtures do not satisfy the gate. SpaceProfile need not complete unrelated
relationship obligations, but its delivery must include every check its supported behavior requires.
Holon deletion stays out of scope.

**Retained acceptance.** A fixture proves cardinality failure only when the Commit-local view is
supplied, rejects before any relationship write, and proves conjunctive constraints. An accepted
fixture persists the prepared directions. Strict bootstrap succeeds with the cardinality handler
enabled. A multi-cell fixture rejects with `RelationshipCoordinationRequired`, while deferred
remote inverse realization leaves a local Commit complete.

<a id="78-related-tracked-work"></a>

<a id="56-related-tracked-work"></a>

### C.6 Other tracked work

- [#913](https://github.com/evomimic/map-holons/issues/913): settle default population when staging
  updates of saved holons; Commit continues to supply no defaults.
- [#903](https://github.com/evomimic/map-holons/issues/903) and
  [#816](https://github.com/evomimic/map-holons/issues/816): measured validation performance.
- The [DAHN Theme-validation follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up)
  owns lineage-pair uniqueness, token coverage and value conformance against the exact token
  version, including the seeded `THEME-001/002/003` declarations.

<a id="83-persistence-integrity-obligations"></a>
<a id="84-remaining-commit-bypasses"></a>
<a id="85-entry-point-restriction-evidence"></a>

<a id="55-persistence-integrity-obligations"></a>

<a id="persistence-boundary-hardening-handoff"></a>

### C.7 Persistence integrity and entry points

**December 24, 2026 disposition:** whole-workset PVL preflight is an optional optimization,
not an outstanding correctness requirement. This supersedes the earlier zero-attempt requirement
without changing baseline implementation history. Existing per-operation PVL and atomic rollback
already protect publication integrity. Remaining entry-point restrictions still need explicit
priority, an accountable owner and a tracking issue when scheduled.

- Preserve coordinator PVL checks before each HolonNode or SmartLink write and independent
  Integrity validation. PVL stays descriptor-independent. Publication-integrity failures retain
  structured errors and candidate attribution, escape the enclosing zome call, and remain
  distinguishable from semantic `DS-*` rejection.
- Internalize `holon_storage_persist`, `smartlink_put` and `smartlink_delete`, or restrict them to
  Commit execution.
- Holon deletion retains the separate obligations and design decisions in the
  [outside-Commit operations table](validation-obligation-status.md#6-operation-and-tooling-obligations).
  Unknown-outcome recovery also remains separately deferred.

**Retained acceptance.** Multi-candidate worksets with a later PVL failure (a string within its
grapheme bound but over the byte ceiling, an oversized node, an oversized SmartLink tag) leave no
persisted changes after a confirmed abort. Earlier provisional scratch-space writes may have
been attempted. Preserve structured candidate attribution, corrected retry and the distinction
between confirmed rollback and unknown outcomes. The response distinguishes publication refusal
from semantic rejection.

| Persistence obligation | Status | Delivery requirement |
| --- | --- | --- |
| Per-operation PVL, independent Integrity and atomic abort | Existing enforcement | Preserve node/SmartLink checks and no persisted prefix after a confirmed abort |
| Whole-workset PVL before the first write | Optional optimization; withdrawn from foundation completion | Require measurements justifying avoided host calls, failed-Commit latency and memory cost before scheduling |
| Internalize/restrict direct storage mutation entry points | Outstanding | Explicit priority, owner and issue when scheduled; inventory below |

<a id="6-remaining-commit-bypasses"></a>

#### Remaining Commit bypasses

Three production storage entry points can write data without going through Commit:
`holon_storage_persist`, `smartlink_put` and `smartlink_delete`. They must be made internal or
restricted to Commit execution, as recorded in [persistence requirements](#c7-persistence-integrity-and-entry-points).
Until then, public create, update and relationship-occurrence mutations do not all pass through
Commit. Holon deletion has its own
[validation obligations](validation-obligation-status.md#6-operation-and-tooling-obligations); it is not classified
as a create, update or relationship-mutation bypass here.

Removing these bypasses does not implement missing validation checks. Per-operation PVL and
atomic rollback remain mandatory independently of entry-point restriction work; earlier checking
of the whole workset remains optional.


#### Entry-point restriction evidence

Use the [production entry-point inventory at closeout](commit-validation-closeout.md#23-production-entry-point-inventory)
as the starting surface audit. When removing a bypass, trace each affected production export to
its write path and demonstrate that callers cannot persist mutations outside Commit. Record the
resulting restrictions and current call paths with the delivery evidence. Test probes must remain
outside the packaged production surface (`npm run check:happ-artifacts`).

<a id="appendix-c-open-decisions"></a>

<a id="open-decisions"></a>

### C.8 Open decisions

- **Gate 5: configured key-rule assessment and the DS-KEY-003 route.** Explicitly deferred on
  December 19, 2026 to future key-enforcement delivery. The implementation issue or consuming
  feature plan must name an accountable owner when scheduled and resolve the identity, route
  and finding attribution before activating the affected checks. Until then, configured-rule
  Commit assessment and DS-KEY-003 enforcement remain outstanding. Retained proposal, not adopted:
  extend Commit's staged-Rule declaration pass to dispatch on the `KeyRuleType` role and call the
  C3c-2 configuration checker, attributing findings to the rule instance under a new unbound
  identity (DS-KEY-007, "Configured key-rule validity") and omitting template syntax defects the
  ValueType constraint already reports. For DS-KEY-003, unit-test the kernel's `Override` entry and
  run the root's data checks inside the DS-KEY-001 handler. Decide in the key-delivery issue.
- **Unit for instances without a Schema owner** under dependency-driven loading (7.5).
- **Retiring versioned keys** for transient and staged holons (7.4).
- **Where the occurrence index and prepared plan live**; recommended `holons_validation` assessment
  with persistence receiving a projection (7.7).
- **Saved-governor vocabulary checks**: whether they may be limited to governors whose navigation
  can change in the current Commit; decide after #903 is measured.
- **Unknown-outcome recovery**: deferred; no recovery record or protocol is adopted.



### C.9 Feature adoption and delivery evidence

When planning a feature:

1. Name the behavior being delivered, its production mutation paths and the invariants it relies
   on. Identify the obligations below that it must satisfy, including effects on other holons
   through inverse relationships.
2. Put those obligations and their applicable acceptance criteria in the feature's issue or plan,
   with an accountable owner. A feature cannot omit a required check merely to keep its scope
   small; narrow the supported behavior or deliver the prerequisite instead.
3. Implement reusable checks in the shared validation and Commit machinery. For example,
   SpaceProfile may drive cardinality support, but the result belongs in shared relationship
   validation. Reuse existing selection, occurrence and persistence engines.
4. Prove acceptance and rejection through the feature's public Commit path, then author Enabled
   on the relevant Rule/configured Constraint versions and adopt them through ordinary schema
   versioning. **The earlier registration-wide activation and Disabled-recording guidance is
   superseded.** Shared subject discovery runs regardless of activation. Every applicable Always
   On or Enabled obligation evaluates or blocks; Disabled Switchable obligations are ignored.
   Verify every attachment to the exact enabled instance; sharing an evaluator does not enable
   other instances. Existing lineages retain their exact governor and old activation references.
5. Update the [status register](validation-obligation-status.md) with what was delivered, its evidence and what
   remains deferred. Completing one feature does not establish completion of all former C3/C4
   acceptance criteria.

Retained acceptance below is cumulative: it remains outstanding until delivery evidence satisfies
it, whether one feature or several provide that evidence. Performance proposals in
[Proposed Commit Validation Optimizations](commit-validation-proposed-optimizations.md) follow
the feature that needs the affected work. Their groups do not establish a delivery sequence.

<a id="evidence-required-from-each-delivery"></a>

#### Delivery evidence

Each feature records the runtime revision, schema scope, supported behavior and mutation paths
being tested. Its evidence must show:

- Valid changes are accepted and invalid changes are rejected before persistence, including
  violations affecting related holons through inverse relationships. Missing required inputs or
  unsupported required checks block the changes.
- Every applicable enabled rule and constraint is checked. Disabled obligations remain discovered
  and recorded separately; an unknown or missing registration blocks. Activating a shared
  constraint-type entry covers all selected configured instances. Bindings follow the family-root
  convention and do not sit on bare `TypeDescriptor`.
- Any guarantee supplied by the design instead of a dedicated check, such as exact-version enum
  interpretation, has supporting evidence.
- The status register and delivery evidence match the delivered TDL schema, generated artifacts
  and code. They distinguish
  declarations, attachments, checking code and actual Commit execution, and identifies remaining
  gaps and unsupported behavior. Deferred obligations stay recorded until evidence closes them.

Source binding and strict-bootstrap key conformance remain acceptance requirements for the
corresponding [key](#c2-key-authoring-and-enforcement) and
[dependency](#c3-source-binding-and-dependencies) requirements. Changes affecting Core Schema bootstrap must show
that the designated Space and Core graph are validated and persisted through the ordinary loader
and Commit. Each delivery supplies the relevant root checks, formatting, unit, WASM and Sweettest
evidence. Record any checks that could not run. These requirements belong to the affected delivery;
there is no aggregate validation milestone.


### C.10 Transferred delivery principles

These principles guide planning and delivery from this closeout forward. Use them when assigning
the remaining work and planning new features: each feature delivers the validation needed to
support its behavior. The [closeout record](commit-validation-closeout.md) preserves delivery history; the [status register](validation-obligation-status.md)
records the complete current obligation inventory, including delivered support and enforcement.

- A capability is complete only when it shows an observable accept or reject outcome for a real
  holon through a real consumer path, with its validation running on public Commit.
- Supported behavior and its applicable enforcement ship together. There is no advisory or
  skip-validation mode, and no capability replaces earlier rule selection or result semantics.
- **December 17 clarification:** introduce Switchable obligations by declaring and attaching them
  at intended family roots, with explicit persistent activation on each Rule/configured Constraint.
  Unfinished obligations carry Disabled and remain in the status register. Always On policy is
  independent of registered, intrinsic or construction mechanisms; it cannot be disabled.
- Activate a Switchable obligation only when subjects, evaluator, required context and public-path
  evidence are ready. Required evaluation runs or blocks. Explicitly Disabled obligations skip
  implementation lookup and produce no record; missing state/support never implies Disabled.
- Preserve intended attachments while the referenced definitions carry Disabled. Do not detach
  obligations to avoid unfinished enforcement. Authored Enabled successors affect consumers that
  adopt them, not existing lineages pinned to old governors. Decide initial production activation
  through the [persistent-space readiness record](validation-obligation-status.md#7-long-running-persistent-space-readiness);
  no migration or retyping mechanism is adopted here.
- Extend the shared validator, registry, preparation demand and diagnostics. Add each new input to
  [design preparation contract](commit-validation-design-spec.md#61-assessment-scoped-descriptorpackages) with a post-construction zero-read regression.
- Re-count corpus snapshots before implementing against them; recorded counts are not targets.
- Report native and WASM checks, unit and conformance checks, and Sweettest evidence separately,
  including any environment-dependent check that could not run.


### C.11 PVL dependency boundary

Descriptor-aware validation has no implementation dependency on the PVL implementation plan. PVL
remains a small, fixed, descriptor-independent set of integrity-safe functions and does not consume
this validator framework. The descriptor-aware crate may reuse compatible pure utilities only where
that does not make PVL depend on descriptor runtime, schema-loaded rules, dynamic dispatch or
consumer contexts. The mandatory per-operation PVL checks in
[C.7](#c7-persistence-integrity-and-entry-points) run the existing PVL rules; PVL keeps ownership of
its rules and limits. Earlier checking of the entire workset remains an optional optimization.
