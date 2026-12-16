# Commit Validation Implementation Plan v4.0

<a id="foundation-closeout-and-functional-capability-handoffs"></a>

## Delivery status and obligations by validation step

> **Status, December 16, 2026: foundation closeout remains pending.** The delivered baseline is
> map-holons `919a24e`; it does not implement the revised activation model. General relationship
> subject discovery and registration-based feature activation are unfinished foundation work.
> In the target model, foundation checks are unconditional. Feature obligations may be declared
> and attached before implementation, but become enforced only through enabled registrations. Their evaluators and
> specialized context ship with the features that need them. Original C3/C4 obligations and public
> Commit bypass removal remain outstanding.

The [Commit Validation Design Specification](commit-validation-design-spec.md) is the target
authority; its guarantees are not reduced to match delivery. This plan owns dated status,
enforcement limits, acceptance evidence and handoffs. The
[Validation Architecture](validation-arch.md), the
[Validation Schema Design Specification](validation-schema-design-spec.md) and the
[Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) own validation
layers, the rule vocabulary and `DS-*` meanings. This plan wires those meanings into delivery; it
does not reimplement descriptor inheritance, effective contracts or conformance algorithms.

Delivered requirements, task lists and measurement history for each unit remain in
[plan v3](https://github.com/memetic-activation-platform/map-dev-docs/blob/d03fd803a2d379e6668b3934f81c9b79dd1a60a1/docs/core/validation/commit-validation-impl-plan.md),
the last revision before this consolidation. Decided invariants from those sections now live in
the design specification. Corpus counts in this plan are snapshots at the recorded revision.

## Contents

1. [Algorithm overview and foundation closeout](#1-algorithm-overview-and-foundation-closeout)
2. [Validation triggers and scope](#2-validation-triggers-and-scope)
3. [Determine subjects and run foundation checks](#3-determine-subjects-and-run-foundation-checks)
4. [Discover obligations](#4-discover-obligations)
5. [Resolve feature registrations](#5-resolve-feature-registrations)
6. [Prepare evaluation inputs](#6-prepare-evaluation-inputs)
7. [Invoke implementations](#7-invoke-implementations)
8. [Collect results, decide and persist](#8-collect-results-decide-and-persist)
9. [Obligation status tables](#9-obligation-status-tables)

Appendices: [delivery ledger](#appendix-a-delivery-ledger), [decisions](#appendix-b-decision-record),
[execution routes](#appendix-c-baseline-rule-execution-map),
[delivery principles](#appendix-d-delivery-principles), [PVL boundary](#appendix-e-pvl-boundary).

## 1. Algorithm overview and foundation closeout

The main sections follow the same steps as the design spec. Use sections 2–8 to see which parts
of the algorithm are delivered and where work remains. Section 9 lists individual rule and
constraint status. Appendix A records delivery history and evidence, not current coverage.

The recorded runtime remains `919a24e`; this reorganization does not claim a new runtime audit.
Delivered means supported by the existing recorded evidence, Partial means a limited path or
reusable component exists, Outstanding means the revised requirement is not delivered, and
Deferred means no consuming delivery is scheduled here. Open identifies an unresolved decision.
These are manually maintained delivery assessments, not runtime activation fields.

| Algorithm step | Status at the recorded baseline | Remaining work |
| --- | --- | --- |
| Triggers and workset | Partial | Commit, bootstrap and report-only assessment exist; deletion remains separately scoped and storage bypasses remain |
| Subjects and foundation checks | Partial | Existing holon/property/value checks run; general relationship discovery and the direct-foundation classification transition remain |
| Obligation discovery | Partial | Effective bindings and constraints are discovered for supported subjects; general relationship obligations are not yet reached |
| Registrations | Partial | Static lookup exists; explicit feature Enabled/Disabled state and placeholders are not implemented |
| Input preparation | Partial | Shared descriptor and value preparation exists; enabled-only demand and specialized prospective relationship inputs remain |
| Invocation | Partial | Existing subject and aggregate routes run; key and relationship feature enforcement remains incomplete |
| Results and persistence | Partial | Findings, rejection and atomic outcomes exist; disabled metadata, complete pre-write PVL checks and bypass removal remain |

No aggregate feature-validation milestone is introduced. Foundation completion requires the shared
algorithm below; individual evaluators and specialized context follow their consuming features.

<a id="1-foundation-closeout"></a>

### 1.1 Foundation closeout

Close this foundation phase after reconciling delivery evidence, recording enforcement limits,
assigning unfinished obligations and citing verification evidence for the runtime baseline
([DevDocs #121](https://github.com/memetic-activation-platform/map-dev-docs/issues/121)). New key
APIs, general relationship cardinality and a new dependency mechanism are not prerequisites for
closeout. Completing the shared relationship-subject discovery and activation mechanism in
[section 3.1](#31-unfinished-foundation-delivery) is a foundation requirement; implementing every
feature evaluator is not. The current baseline is partial foundation delivery, not evidence that
the revised foundation is complete. Demonstrated regressions still require repair.

After the checklist below is satisfied, the closeout statement will be:

> Shared subject discovery, unconditional foundation checks and registration-based activation
> are delivered and verified at the recorded closeout revision.
> Remaining semantic coverage and persistence convergence are delivered with their owning
> functional capabilities.

This is not the current status: `919a24e` does not complete the revised foundation. The statement
becomes available only when the checklist below is satisfied. It does not claim
complete C3/C4 coverage, enforcement of all TDL semantics, or Commit as the sole public
production persistence gate.

<a id="closeout-checklist"></a>

### 1.2 Closeout checklist

Documentation alone does not close any original issue or milestone.

- [ ] Record the exact runtime revision and bootstrap release, and reconcile the
  [status ledger](#appendix-a-delivery-ledger) against merged evidence.
- [ ] Deliver and verify [unfinished foundation work](#31-unfinished-foundation-delivery): complete
  subject discovery, unconditional foundation checks, explicit feature registrations and separate
  disabled-obligation reporting. Record the new runtime revision and its evidence before claiming
  the revised foundation is complete. Relationship evaluator completion is not required.
- [ ] Confirm the [enforcement inventory](#9-obligation-status-tables) against code at
  that revision: seeded identities, active bindings, fixed checks, implemented handlers and
  evaluators, and untraversed subjects, each reported separately.
- [ ] Cite green CI and the recorded manual evidence for that revision. A rerun is needed only if
  the baseline changes or a regression is reported; a demonstrated regression is repaired before
  closeout.
- [ ] Confirm that every unfinished obligation and its acceptance criteria are retained in
  [section 7.1](#71-feature-driven-delivery), with an explicit status and any known consuming feature.
  Work committed for delivery needs an accountable owner and an issue or owning plan; work with
  no scheduled consumer remains deferred. A new project for each group of obligations is not a
  closeout requirement. Reconcile [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87),
  [map-holons #836](https://github.com/evomimic/map-holons/issues/836) and affected cross-track
  references. Transferred C3/C4 acceptance stays outstanding.
- [ ] Record a dated closeout decision using the scoped claim. Retain the key, dependency and
  relationship enforcement limits, the production SpaceProfile gate and the public persistence
  bypasses. Closing the foundation does not complete the deferred enforcement work or remove
  the [remaining Commit bypasses](#84-remaining-commit-bypasses).

<a id="closeout-record"></a>

### 1.3 Baseline and verification evidence

| Item | Value |
| --- | --- |
| Runtime baseline | map-holons [`919a24e`](https://github.com/evomimic/map-holons/commit/919a24ebe5f688a53a75ec6aad9757d503906932), the PR #910 merge and `main` head on December 14, 2026 |
| Bootstrap release | `MAP Core Schema-v0.0.12` (generated bootstrap manifest at that revision) |
| Plan and specification revision | Pending: DevDocs merge of this revision |
| Decision date | Pending |

The evidence below covers the recorded delivered baseline. This documentation change needs no
fresh runtime test run on that unchanged baseline. It does not verify the new discovery or
activation machinery; delivering section 3.1 requires new evidence at its implementation revision.

| Evidence | Covers | Source |
| --- | --- | --- |
| CI on the `919a24e` push to `main` | SDK wire fixtures, schema artifact verification, light tests, sharded heavy Sweettests, packaged coordinator surface, dance tests | [Run 49294333890](https://github.com/evomimic/map-holons/actions/runs/49294333890) |
| CI on the reviewed PR head `ba2690bc` | The same jobs | [Run 49178485846](https://github.com/evomimic/map-holons/actions/runs/49178485846) |
| Manual evidence outside CI | Ignored commit-audit `commit_fact_reuse_tests` run; Commit performance captures against the #892 baseline | [PR #910](https://github.com/evomimic/map-holons/pull/910) description |
| Inventory and ledger accuracy | Appendix A and section 9 match the code at `919a24e` | Review of the DevDocs PR that publishes this revision |

The CI jobs cover bootstrap; semantic rejection, findings and corrected retry; scalar, enum,
default and array conformance; supported removals and the keyless Space; and atomic rollback and
unknown-outcome safety.

## 2. Validation triggers and scope

This section matches the design spec's trigger boundary. An operation outside Commit still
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
   another semantic validator. [section 8.4](#84-remaining-commit-bypasses) lists the bypasses.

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
   unfinished Commit step that would check the complete write set before the first write.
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
   See [section 7.5](#75-source-binding-and-dependency-obligations).

## 3. Determine subjects and run foundation checks

Subject discovery is a shared foundation requirement. It must run even when feature evaluators
are disabled. The existing checks and the unfinished migration to direct foundation execution
must be distinguished from implementing additional feature semantics.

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

The individual built-in-check status is in section 9.3. Scope and traversal semantics are owned
by [design spec section 3](commit-validation-design-spec.md#3-determine-subjects-and-run-foundation-checks).

<a id="50-unfinished-foundation-work"></a>

### 3.1 Unfinished foundation delivery

The runtime at `919a24e` provides holon, property and value assessment, array-element traversal and
supported Schema aggregates. General relationship-subject discovery and explicit registration
activation are not implemented. The foundation cannot be called complete under the revised
design until the work below is delivered. None of it requires implementing all C4 evaluators.

| Foundation work | Status | Required result |
| --- | --- | --- |
| Classify and preserve unconditional checks | Partial; transition outstanding | Document foundation identities and invariants; run identity, structural, declaration and interpretation safeguards directly, independent of attachments or registrations. Audit historical registered checks and remove duplicate execution, retaining existing diagnostic identities. |
| Complete relationship-subject discovery | Outstanding | Enumerate occurrences and affected directional collections, including empty collections, additions/removals, omitted successor membership and affected inverse endpoints on unstaged holons. Retain subject identities, bucket scope and change provenance even when all feature obligations are disabled. |
| Introduce explicit feature registrations | Outstanding | Give every feature rule and concrete constraint type an Enabled/Disabled entry. Preserve existing enforced behavior during transition. Register unfinished obligations as disabled; missing entries, unknown states and enabled entries without compatible implementations block. Activation is static runtime-release metadata, not a caller option. |
| Separate preparation and reporting | Partial shared machinery; disabled integration outstanding | Keep required foundation discovery unconditional; prepare specialized inputs only for enabled consumers. Prevent disabled feature checks from enforcing indirectly during product preparation. Report disabled subjects and attachment provenance separately from findings in accepted and rejected responses. |

Subject discovery identifies which occurrence or collection is affected and why. A feature can
later supply the prospective selected memberships or other specialized context its evaluator
needs through shared preparation interfaces. Discovery must not select an arbitrary version,
scan the whole Space or pretend unavailable required discovery facts are disabled obligations.

**Delivery boundaries.** Define bounded issues for classification/registration, relationship
discovery, and preparation/reporting integration before implementation; assign owners there.
Reuse the descriptor runtime, exact-reference semantics, RC2/RC3 occurrence evidence and Holon
Evolution selection/evidence interfaces. Specialized cardinality computation and remote authority
remain with their enabled consumers. Do not implement a second resolver or evaluator in discovery.
The architecture and schema specs now describe the revised model. Reconcile runtime code and
remaining descriptor/consumer artifacts with that authority as part of foundation delivery.

**Acceptance.** Prove foundation failures still reject without bindings or registrations, including
cyclic inheritance, ambiguous member names and invalid inherited-member redeclarations. Prove
the full relationship subject set is discovered with all corresponding feature entries disabled,
including empty and affected inverse collections. Disabled observations must identify the subject,
obligation, attachment provenance, reason and runtime registration configuration without becoming
findings or requiring evaluator-only inputs. Missing registrations block. Enabled obligations with
missing implementations or context block. Preserve all baseline enforced behavior and single
evaluation/reporting; verify cold and warm descriptor paths and the post-construction zero-read
contract. Accepted and rejected wire/SDK responses carry disabled metadata separately. Current
strict bootstrap succeeds with unfinished feature entries disabled. None of these tests substitutes
for the retained feature-specific enforcement acceptance below.

## 4. Discover obligations

Applicability comes from effective schema attachments. Discovery must preserve inherited
contributions and exact declaring provenance. Enabling an evaluator is a separate step.

| Discovery obligation | Status | Remaining work |
| --- | --- | --- |
| Effective rule bindings for supported holon/property/value subjects | Delivered | Preserve inherited contributions and exact rule identities |
| Effective value-constraint attachments | Delivered | Existing configured-constraint discovery and declaration assessment |
| Constraint declaration assessment, including unused staged configured constraints in scope | Delivered | Do not confuse declaration validity with subject evaluation support |
| Recognize historical foundation identities without requiring feature registrations | Partial transition | Existing direct guards and legacy routes need consistent classification and single execution |
| Effective obligations for general relationship occurrences and collections | Outstanding | Depends on foundation subject discovery, not on implementing every evaluator |
| Preserve applicability while an explicit feature registration is disabled | Outstanding revised mechanism | No explicit disabled state exists at the recorded baseline; attachment remains intended applicability |

Definition and attachment contracts are in
[design spec section 4](commit-validation-design-spec.md#4-discover-obligations).

## 5. Resolve feature registrations

The runtime already has static dispatch lookups, but does not yet store the revised explicit
activation state. Do not label a current missing implementation as a delivered Disabled entry.

| Registration obligation | Status at `919a24e` | Next delivery |
| --- | --- | --- |
| Look up known validation-rule names and their implementation routes | Delivered legacy lookup | 34 registered names, 32 with implementations; per-rule coverage remains in section 9 |
| Look up concrete value-constraint evaluators | Delivered for six value families | Replace evaluator-or-missing lookup with explicit registration state |
| Give every feature obligation a known Enabled/Disabled entry | Outstanding | Author disabled placeholders for unfinished features; preserve existing enforcement |
| Attach compatible implementations and preparation requirements to enabled entries | Partial | Existing routes and compatibility metadata need activation-aware integration |
| Treat missing registrations as blocking | Delivered for reached legacy subjects | Retain this distinction from explicitly disabled entries |
| Keep foundation checks outside optional feature registration | Partial transition | Preserve stable identities and prevent duplicate execution |
| Use one release-defined activation configuration per assessment | Outstanding explicit model | No caller, transaction or schema-instance override |
| Apply concrete constraint-type activation to all applicable configured instances | Outstanding explicit model | No per-instance exemption when enabling a shared evaluator |

The [design registration contract](commit-validation-design-spec.md#5-resolve-feature-registrations)
defines the target types and behavior. Foundation delivery in section 3.1 includes this machinery;
enabling a particular feature still requires that feature's evaluator and context.

## 6. Prepare evaluation inputs

Preparation reuses shared descriptor products and declares demand by named consumer. Discovery
facts remain unconditional; evaluator-only inputs should be demanded only by enabled consumers.
The baseline shared machinery exists, but this activation-aware separation is not yet delivered.

<a id="appendix-b-preparation-demand"></a>

### 6.1 Preparation contracts and evidence

Each capability extends declared preparation demand under the
[preparation contract](commit-validation-design-spec.md#61-assessment-scoped-descriptorpackages) and
[retention guarantees](commit-validation-design-spec.md#611-demand-and-retention-guarantees), and
keeps the post-construction zero-backend-query regression as acceptance evidence.

<a id="descriptorpackage-preparation-demand"></a>

### 6.2 Prepared input status by obligation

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

| Cross-cutting preparation obligation | Status | Remaining work |
| --- | --- | --- |
| Keep foundation discovery usable with feature evaluators disabled | Outstanding revised integration | Do not require specialized cardinality or key-evaluation context merely to discover subjects |
| Suppress evaluator-only demand for disabled registrations | Outstanding | Preserve independent foundation/declaration checks |
| Prepare selected prospective directional memberships and inverse effects | Partial reusable infrastructure | Extend #834 removal preparation with feature-owned bounded context |
| Share one pre-write relationship plan across assessment and persistence | Outstanding full plan | Reuse existing exact removal effects; coordinate with RC3 |
| Preserve post-construction zero-schema-read and cold/warm equivalence contracts | Delivered for existing consumers; retained requirement | Every added preparation role needs matching regression evidence |

## 7. Invoke implementations

Existing rule and value-evaluator routes are reusable. Feature priorities determine which
unfinished semantic obligations receive implementations and specialized context next. Their
applicable registrations become enabled only when public-path enforcement is complete.

<a id="5-remaining-obligations-and-feature-driven-delivery"></a>

<a id="5-functional-handoffs"></a>

### 7.1 Feature-driven delivery

This section preserves the unfinished work from the old plan and the evidence still required to
show it is complete. The groups below organize requirements; they are not replacement projects
for C3 or C4. Section 3.1 records the shared foundation still to deliver. Feature priorities
determine when feature evaluators and specialized context are implemented and enabled. A feature
that introduces or expands supported behavior must deliver the validation that behavior requires.

A known consumer identifies a reason to implement an obligation. It does not assign the work to
that feature's owner or schedule it. Obligations without a scheduled consumer remain explicitly
deferred here. Existing issues retain their tracking role; this edit does not assign owners or
change their status. Core Schema release prerequisites and persistence integrity gaps also remain
explicit, even where they need a priority decision separate from a domain feature.

| Remaining work | Known consumer or delivery trigger | Tracking and status |
| --- | --- | --- |
| [3.1 Foundation discovery and activation](#31-unfinished-foundation-delivery) | Completing the shared validation algorithm independently of feature evaluator availability | Unfinished; needs bounded implementation issues, ownership and runtime evidence before foundation closeout |
| [7.4 Key authoring and enforcement](#74-key-authoring-and-enforcement-obligations) | Producer APIs, keyless populations, Theme assignments and Agent Spaces; Core alignment before schema stabilization | Deferred except where adopted by a feature or release plan; relevant decisions remain in DevDocs #87 |
| [7.5 Source binding and dependencies](#75-source-binding-and-dependency-obligations) | Schema verification, dependency-driven loading and runtime schema authoring | #914 tracks static verification; #836 tracks runtime DS-SCHEMA-002; shared dependency design remains authoritative |
| [7.6 Typed relationship authoring](#76-typed-relationship-authoring) | Authoring relationships with compatible endpoints | #839 tracks the feature and its required enforcement |
| [7.7 Relationship obligations](#77-deferred-relationship-obligations) | SpaceProfile lifecycle, typed relationships and supported collection operations | Deferred unless adopted by a consuming feature; RC2/RC3 (#894/#895) and Holon Evolution (#897/#898) supply related infrastructure |
| [8.3 Persistence integrity and Commit entry points](#83-persistence-integrity-obligations) | Guaranteeing pre-write refusal and making Commit the sole persistence gate | Outstanding; needs an explicit priority, owner and tracking decision before delivery is committed |
| [7.8 Other tracked work](#78-related-tracked-work) | Update staging, measured performance needs and DAHN Theme behavior | Tracked in the linked issues and owning plans |

<a id="how-a-feature-takes-on-an-obligation"></a>

### 7.2 Taking on an obligation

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
4. Prove acceptance and rejection through the feature's public Commit path, then enable its
   registrations. Shared subject discovery runs regardless of feature activation. Every applicable
   enabled obligation must evaluate or block; explicitly disabled obligations must be recorded as
   unenforced. Enabling one shared constraint-type entry affects every applicable configured
   instance it selects, not just the feature's immediate example.
5. Update section 9 and the obligations below with what was delivered, its evidence and what
   remains deferred. Completing one feature does not establish completion of all former C3/C4
   acceptance criteria.

Retained acceptance below is cumulative: it remains outstanding until delivery evidence satisfies
it, whether one feature or several provide that evidence. Performance proposals in
[Proposed Commit Validation Optimizations](commit-validation-proposed-optimizations.md) follow
the feature that needs the affected work. Their groups do not establish a delivery sequence.

<a id="evidence-required-from-each-delivery"></a>

### 7.3 Evidence required from each delivery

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
- Section 9 matches the delivered TDL schema, generated artifacts and code. It distinguishes
  declarations, attachments, checking code and actual Commit execution, and identifies remaining
  gaps and unsupported behavior. Deferred obligations stay recorded until evidence closes them.

Source binding and strict-bootstrap key conformance remain acceptance requirements for the
corresponding work in sections 7.4 and 7.5. Changes affecting Core Schema bootstrap must show
that the designated Space and Core graph are validated and persisted through the ordinary loader
and Commit. Each delivery supplies the relevant root checks, formatting, unit, WASM and Sweettest
evidence. Record any checks that could not run. These requirements belong to the affected delivery;
there is no aggregate validation milestone.

<a id="51-key-authoring-and-enforcement-obligations"></a>

<a id="semantic-key-authoring-and-persistence-handoff"></a>

### 7.4 Key authoring and enforcement obligations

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
  keys for transient and staged holons here ([open decision](#b1-open-decisions)): keyless holons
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
  instances ([gate 5](#b1-open-decisions)).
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
| DS-KEY-001–005 public Commit enforcement | Outstanding | Per-rule implementation and execution status is in section 9.1 |
| Configured key-rule validity, including unused staged instances | Open route; enforcement outstanding | Gate 5 and proposed DS-KEY-007 |
| Strict bootstrap with key conformance enabled | Outstanding acceptance | Supported manifest-selected corpus; no second composer |

<a id="52-source-binding-and-dependency-obligations"></a>

<a id="shared-dependency-and-adoption-handoff"></a>

### 7.5 Source binding and dependency obligations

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
- **DS-SCHEMA-002.** Reassess #836 against the shared model before implementation. Direct
  dependency declarations and exact source binding remain distinct obligations.
- **Open:** 358 generated instances (Theme instances, design tokens, visualizers) have no
  `ComponentOf` or `RuleOf`. Dependency-driven loading needs a Schema owner or another unit for
  them; until then the source-binding check treats the manifest import package as their unit.

**Retained acceptance.** Schema verification gates source binding for canonical packages. A
combined successful load or ordinary saved-key lookup is not accepted as proof of scoped binding.
Record the supported import scope and its limits until dependency-driven loading lands.

| Dependency obligation | Status | Tracking / remaining work |
| --- | --- | --- |
| Static authored source binding and direct dependency verification | Outstanding production check; prototype exists | #914 |
| Dependency-driven loading replacing file-based load_with | Deferred shared integration | KEA owns dependency/adoption semantics |
| Runtime DS-SCHEMA-002 enforcement | Outstanding | #836; subject-local direct dependencies |
| Dependency-loading unit for ownerless generated instances | Open decision | 358 instances at the recorded snapshot; package provenance is the temporary static-check unit |

<a id="53-typed-relationship-authoring"></a>

<a id="typed-relationship-authoring-handoff"></a>

### 7.6 Typed relationship authoring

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

<a id="54-deferred-relationship-obligations"></a>

<a id="relationship-mutation-consistency-handoff"></a>

### 7.7 Deferred relationship obligations

This is the register of unfinished relationship feature obligations from C4. General subject
discovery has moved to section 3.1; it is not deferred behind these evaluators. This register has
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
takes on the corresponding obligation. Subject discovery records every applicable attachment;
enabling shared cardinality support may activate more than the initiating feature's configured
constraints. Its delivery plan must account for every attachment selected by that registration.

**Reuse.** #834's exact removal preparation, fixed-membership and atomic-outcome guarantees;
#896 version selection; #898 stored navigation evidence; RC2/RC3 occurrence and order engines.
Commit owns the prospective overlay and affected buckets, not another resolver.

**Obligations.**

- Implement DS-REL inverse pairing, mirrored effective endpoints and directional deletion
  declarations, and DS-OCC grouping by resolved descriptor identity, ordering and duplicate
  policy. Apply them to descriptor holons as well as instances, completing the relationship
  portion of DS-CONTRACT-003.
- Keep the `CardinalityConstraint` registration disabled until its evaluator and required
  Commit-local view are ready. When enabled, evaluate every applicable effective constraint
  conjunctively; unavailable context blocks rather than implicitly disabling an assessment.
  Retain DS-CARD-001 attribution. Enabling enforcement of the 394 baseline attachments tightens
  acceptance even though foundation discovery already records them; re-count before delivery.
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

<a id="56-related-tracked-work"></a>

### 7.8 Related tracked work

- [#913](https://github.com/evomimic/map-holons/issues/913): settle default population when staging
  updates of saved holons; Commit continues to supply no defaults.
- [#903](https://github.com/evomimic/map-holons/issues/903) and
  [#816](https://github.com/evomimic/map-holons/issues/816): measured validation performance.
- The [DAHN Theme-validation follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up)
  owns lineage-pair uniqueness, token coverage and value conformance against the exact token
  version, including the seeded `THEME-001/002/003` declarations.

## 8. Collect results, decide and persist

Semantic rejection and atomic persistence already have delivery evidence. Separate disabled
observations and release-configuration metadata are new foundation delivery requirements. Passing
validation still does not establish that persistence succeeded.

<a id="what-passing-commit-validation-means-and-what-remains-open"></a>

### 8.1 Current acceptance and remaining limits

Before writing changes, Commit collects the validation findings in an internal validation report
and uses it to decide whether the proposed changes pass validation. Any finding rejects the
changes. The report itself stays internal; its findings are included in the Commit response.
Passing validation allows persistence to proceed, but does not establish that saving succeeded.

Passing validation means the required checks passed for the data Commit actually examined.
It does not prove that every declared rule or attached constraint was enforced. If Commit
encounters a required rule or constraint it cannot execute, it blocks; that protection cannot
detect constraints on relationships it does not yet examine. See
[design spec §5.2](commit-validation-design-spec.md#52-activation-and-introduction-contract).

Under the revised target, acceptance requires all applicable foundation and enabled feature checks
to pass. Applicable disabled feature obligations are reported separately as unenforced. The
existing baseline does not yet produce that disabled-obligation record or provide complete
relationship-subject discovery.

Other limits remain:

- `holon_storage_persist`, `smartlink_put` and `smartlink_delete` are production entry points
  that can bypass Commit. Their restriction is part of the
  [remaining Commit bypasses and entry-point inventory](#84-remaining-commit-bypasses).
- Production SpaceProfile creation, replacement and revival remain gated on effective version
  selection and prospective inverse-cardinality enforcement.
- `OutcomeUnknown` prevents unsafe replay after an uncertain result. Recovery from that state
  remains deferred.

### 8.2 Outcome and reporting obligations

| Obligation | Status at `919a24e` | Remaining work |
| --- | --- | --- |
| Aggregate findings and derive rejection/violation count | Delivered | Preserve independent candidate and aggregate provenance |
| Replace staged findings and validation state after a complete assessment | Delivered | Operational failure must preserve prior outcomes |
| Carry staged and unattached findings through rejection responses | Delivered | Existing staged-pool and transient finding projection |
| Record applicable disabled obligations separately from findings | Outstanding | No violation or fabricated conformance result for disabled entries |
| Expose disabled metadata on completed accepted and rejected responses | Outstanding | Wire and SDK projection, exact subject and attachment provenance |
| Identify runtime release/registration configuration for assessment | Outstanding explicit contract | Not a durable receipt or caller-controlled profile |
| Atomic publication, confirmed rollback and unsafe-replay fencing | Delivered (#834) | Retain host work on confirmed abort; OutcomeUnknown is not recovery |
| General unknown-outcome recovery protocol | Deferred | No recovery record or protocol adopted |

<a id="55-persistence-integrity-obligations"></a>

<a id="persistence-boundary-hardening-handoff"></a>

### 8.3 Persistence integrity obligations

These gaps affect publication integrity and whether all writes go through Commit. They remain
explicit even if no domain feature naturally drives them. Choose their priority and release
requirements directly, and assign an owner and tracking issue when committing to delivery.
Foundation closeout neither completes nor schedules this work. Atomic rollback already protects
against partial publication; it does not provide the pre-write checks or remove the bypasses below.

- Run the existing PVL node and SmartLink tag checks over the exact publication workset before the
  first write, using the prepared plan. Refuse the whole Commit and project the refusal without a
  `DS-*` finding. PVL stays descriptor-independent; storage keeps its defensive checks.
- Internalize `holon_storage_persist`, `smartlink_put` and `smartlink_delete`, or restrict them to
  Commit execution.
- Holon deletion retains the separate obligations and design decisions in the
  [outside-Commit operations table](#21-operations-outside-commit-obligation-status).
  Unknown-outcome recovery also remains separately deferred.

**Retained acceptance.** Multi-candidate worksets with a later PVL failure (a string within its
grapheme bound but over the byte ceiling, an oversized node, an oversized SmartLink tag) write
nothing, and the response distinguishes the refusal from semantic rejection.

| Persistence obligation | Status | Delivery requirement |
| --- | --- | --- |
| Whole-workset PVL before the first write | Outstanding | Storage defensive checks already exist; prepare exact nodes and tags before writing |
| Internalize/restrict direct storage mutation entry points | Outstanding | Explicit priority, owner and issue when scheduled; inventory below |
| Preserve atomic rollback while hardening persistence | Delivered behavior to preserve | #834 outcomes remain unchanged |

<a id="6-remaining-commit-bypasses"></a>

### 8.4 Remaining Commit bypasses

Three production storage entry points can write data without going through Commit:
`holon_storage_persist`, `smartlink_put` and `smartlink_delete`. They must be made internal or
restricted to Commit execution, as recorded in [section 8.3](#83-persistence-integrity-obligations).
Until then, public create, update and relationship-occurrence mutations do not all pass through
Commit. Holon deletion has its own
[validation obligations](#21-operations-outside-commit-obligation-status); it is not classified
as a create, update or relationship-mutation bypass here.

Removing these bypasses does not implement missing validation checks. Likewise, pre-write PVL
checks remain a separate obligation in section 8.3; atomic rollback already protects against
partial publication.

<a id="production-entry-point-inventory"></a>

### 8.5 Production entry-point inventory

The production coordinator exports at the recorded baseline are listed in
`happ/coordinator-surface.toml`:

| Export | Disposition |
| --- | --- |
| `dance`, `dance_adapter` | Supported; every mutation dispatched here uses Commit |
| `holon_storage_persist`, `smartlink_put`, `smartlink_delete` | Direct Commit bypasses; internalize or restrict |
| `delete_holon_node` (internal, reached through `delete_holon_dance`) | Out-of-scope deletion surface |
| `holon_storage_get`, `holon_storage_get_many`, `smartlink_expand`, `smartlink_expand_all`, `smartlink_expand_by_key` | Read-only |
| `get_holon_node_by_path`, `get_original_holon_node`, `get_original_holon_node_with_details`, `get_all_deletes_for_holon_node`, `get_oldest_delete_for_holon_node` | Legacy read-only ingress |

When removing a bypass, trace the affected production entry points to their write paths and
demonstrate that callers cannot use them to persist changes outside Commit. Update the inventory
with those call paths and the resulting restrictions. Test probes must remain outside the
packaged production surface (`npm run check:happ-artifacts`).

<a id="3-what-commit-currently-validates"></a>

<a id="3-enforcement-inventory-at-baseline"></a>

## 9. Obligation status tables

This section shows what Commit actually checks and where enforcement is still missing, rule by
rule and constraint by constraint. Use it to distinguish a schema declaration or available checking
code from a check that Commit actually runs. Appendix A explains how the work was delivered; the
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
execution and registration-based feature activation are delivery work in section 3.1. In
particular, the general relationship subjects are not yet discovered; their absence is a foundation
gap, separate from the deferred evaluators for their obligations.

<a id="from-declaration-to-enforcement"></a>

### 9.0 Reading the baseline status columns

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

<a id="rules"></a>

### 9.1 Declared rule status

There are **47 declared validation rules**, one per row below. Names omit the common
`.ValidationRule` suffix. Of these, **32 have active attachments and registered implementations**,
although one has partial coverage. Two more are registered by name without an implementation;
13 have no registered rule implementation. Shared code or a built-in check can cover part of an
unregistered rule, as the notes explain.

| Rule | Attached? | Implemented? | Invoked by Commit? |
| --- | --- | --- | --- |
| `AtMostOneDirectParent` (DS-STRUCT-002) | Yes | Yes | Yes |
| `AbstractPropertyParent` (DS-STRUCT-006) | Yes | Yes | Yes |
| `AcyclicExtendsLineage` (DS-STRUCT-003) | Yes | Yes | Yes |
| `ExtendsLineageTerminatesAtTypeDescriptor` (DS-STRUCT-004) | Yes | Yes | Yes |
| `UniqueTypeDescriptorRoot` (DS-STRUCT-005) | Yes | Yes | Yes |
| `SchemaDependenciesAcyclic` (DS-SCHEMA-001) | Yes | Yes | Yes |
| `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) | No [2] | No | No |
| `LocalInstanceKindAnchorDesignation` (DS-KIND-001) | Yes | Yes | Yes |
| `InstanceKindAnchorsAreAbstract` (DS-KIND-002) | Yes | Yes | Yes |
| `TypeDescriptorRootKindException` (DS-KIND-003) | Yes | Yes | Yes |
| `DescribingCategoryCompatibility` (DS-KIND-004) | Yes | Yes | Yes |
| `DescriptorMetaTypeCorrespondence` (DS-KIND-005) | Yes | Yes | Yes |
| `NoInheritedMemberRedeclaration` (DS-CONTRACT-001) | Yes | Yes | Yes |
| `UniqueSemanticMemberNames` (DS-CONTRACT-002) | Yes | Yes | Yes |
| `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) | Yes | Partial [1] | Partial [1] |
| `ContractMemberKindCompatibility` (DS-CONTRACT-004) | Yes | Yes | Yes |
| `InheritedValueConstraintNonRelaxation` (DS-CONSTRAINT-001) | Yes | Yes | Yes |
| `DefaultsRequireRequiredProperties` (DS-DEFAULT-001) | Yes | Yes | Yes |
| `DefaultValueConformance` (DS-DEFAULT-002) | Yes | Yes | Yes |
| `InverseEndpointCorrespondence` (DS-REL-002) | No | No | No [8] |
| `DirectionalDeletionDeclarations` (DS-REL-003) | No | No | No [8] |
| `EffectiveKeyRuleSelection` (DS-KEY-001) | No | Partial [3] | No |
| `KeyRuleTargetCompatibility` (DS-KEY-002) | No | Partial [3] | No |
| `ExplicitKeylessBaseline` (DS-KEY-003) | No | No [4] | No |
| `EnumMemberNamesUnique` (DS-ENUM-001) | Yes | Yes | Yes |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Yes | Yes | Yes [7] |
| `UniquePropertyMemberBinding` (DS-BIND-001) | Yes | Yes | Yes |
| `RelationshipOccurrenceGrouping` (DS-OCC-001) | No | No | No [8] |
| `AdditionalRelationshipPolicy` (DS-OCC-004) | No | No | No [8] |
| `ExplicitKeylessness` (DS-KEY-004) | No | Partial [3] | No |
| `KeyPresenceAndValue` (DS-KEY-005) | No | Partial [3] | No |
| `ConcreteDescribingType` (DS-CONFORM-001) | Yes | Yes | Yes |
| `KeyUniqueness` (DS-KEY-006) | Yes | Yes | Yes |
| `NoUndescribedProperties` (DS-PROP-003) | Yes | Yes | Yes |
| `RequiredPropertyPresence` (DS-PROP-001) | Yes | Yes | Yes |
| `PropertyValueConformance` (DS-PROP-002) | Yes | Yes | Yes [7] |
| `BaseValueKindMatchesString` | Yes | Yes | Yes |
| `BaseValueKindMatchesInteger` | Yes | Yes | Yes |
| `BaseValueKindMatchesBoolean` | Yes | Yes | Yes |
| `BaseValueKindMatchesEnum` | Yes | Yes | Yes |
| `EnumTokenMembership` (DS-ENUM-002) | Yes | Yes | Yes |
| `EnumTokenNonRetroactivity` (DS-ENUM-003) | No | No | No [5] |
| `BaseValueKindMatchesBytes` | Yes | Yes | Yes |
| `RelationshipOccurrenceBinding` (DS-BIND-002) | No | Partial [6] | Partial [6] |
| `RelationshipEndpointCompatibility` (DS-OCC-002) | No | No | No [8] |
| `RelationshipCollectionPolicy` (DS-OCC-003) | No | No | No [8] |
| `RelationshipDescriptorPairing` (DS-REL-001) | No | No | No [8] |

Notes:

1. `WellFormedEffectiveMemberDefinitions` (DS-CONTRACT-003) checks structure, declarations and
   value policies. Relationship endpoint, collection and occurrence checks remain unfinished;
   see [typed relationship authoring](#76-typed-relationship-authoring) and
   [relationship mutation consistency](#77-deferred-relationship-obligations).
2. `CrossSchemaDependenciesDeclared` (DS-SCHEMA-002) was deactivated by #829. Its name remains
   registered, but it has no implementation. Remaining work is recorded under
   [shared dependency and adoption](#75-source-binding-and-dependency-obligations).
3. The shared key-rule resolver, read-only composer and configuration checker exist. These supply
   part of DS-KEY-001/002/004/005, but Commit does not invoke those rules to enforce key conformance.
   DS-KEY-006 is separate: Commit already checks locally visible historical key-to-lineage
   uniqueness. The remaining key work is in
   [semantic key authoring and persistence](#74-key-authoring-and-enforcement-obligations).
4. DS-KEY-003 has no registered Commit implementation. Its proposed split between kernel tests
   and root-schema checks remains an open decision in the semantic key handoff.
5. `EnumTokenNonRetroactivity` (DS-ENUM-003) has a registered name but no implementation or
   attachment. Exact-version interpretation supplies the guarantee; no separate runtime check
   is required.
6. Commit rejects undeclared authored relationships through a built-in check. That covers part
   of DS-BIND-002 without invoking `RelationshipOccurrenceBinding` as an attached rule.
7. These attached handlers run, but some enforcement lives in built-in checks:
   `PropertyValueConformance` records rule execution while the value-checking path reports value
   violations; `AbstractMemberMinimumEnforcement` records execution while built-in member checks
   enforce the minimums. Neither handler repeats those checks.
8. General relationship checks were deferred to C4. Commit does not yet run these occurrence
   and relationship-definition rules. Endpoint work is recorded under typed relationship
   authoring; the other obligations remain under relationship mutation consistency.

<a id="constraints"></a>

### 9.2 Constraint evaluator status

This table lists the **seven concrete Core constraint types**. "Attached?" means that a
configured instance of the type is attached through `Constraints`; declaring the type itself
does not attach it. The production schema has **two value-constraint attachments** and
**394 relationship-cardinality attachments**.

| Constraint type | Attached? | Implemented? | Invoked by Commit? |
| --- | --- | --- | --- |
| `StringLengthConstraint` | Yes [1] | Yes | Yes |
| `BytesLengthConstraint` | No [2] | Yes | No [2] |
| `NumericRangeConstraint` | No [2] | Yes | No [2] |
| `ItemCountConstraint` | No [2] | Yes | No [2] |
| `UniqueItemsConstraint` | No [2] | Yes | No [2] |
| `PositionalStringTemplateSyntaxConstraint` | Yes [3] | Yes | Yes |
| `CardinalityConstraint` | Yes [4] | Partial [4] | No [4] |

Notes:

1. `Length16k` is attached to `MapStringValueType`. It was detached during early delivery and
   restored by #811. No production attachments remain detached at this revision.
2. These four evaluators are implemented and connected to Commit's value-checking path, but
   the production schema has no attachments that invoke them at this revision. Test schemas
   exercise them. A supported attachment supplied to Commit is evaluated.
3. `ValidSyntax` is attached to `PositionalStringTemplateValueType`.
4. The **394 occurrences are attachments, not distinct constraint types**. Configuration and
   attachment checks exist, but there is no registered relationship-cardinality evaluator.
   General relationship-subject discovery is unfinished foundation work (section 3.1).
   Cardinality evaluation and its specialized prospective context remain feature obligations
   (section 7.7). The new disabled-registration model is not present at this baseline.
   For example, checking that an `ExactlyOne` declaration is valid does not check that a holon
   actually has exactly one target for that relationship.

The original rollout policy was to attach a constraint only when its implementation and Commit
integration were ready. Relationship cardinality attachments were added before that enforcement
was delivered. The revised target separates attachment from activation: preserve those declarations,
discover the affected subjects and register the unfinished feature evaluators as explicitly
disabled. Until section 3.1 is delivered, that target must not be described as current behavior.

<a id="built-in-checks"></a>

### 9.3 Built-in check status

These checks do not need their own schema rule attachment. Some enforce parts of the named
rules above; they are listed here to show where that enforcement actually happens.

| Built-in check | Implemented? | Invoked by Commit? |
| --- | --- | --- |
| Constraint attachment applicability (DS-CONSTRAINT-002) | Yes | Yes [1] |
| Constraint configuration validity (DS-CONSTRAINT-003) | Yes | Yes [1] |
| Reject undeclared authored relationships | Yes | Yes [2] |
| Reject duplicate updates to one saved source | Yes | Yes |
| Enforce permission to create a successor version | Yes | Yes |
| Preserve relationship membership fixed at first publication | Yes | Yes [3] |
| Preserve the governing descriptor across versions | Yes | Yes |
| Check supported relationship removals | Partial [4] | Partial [4] |
| Check property values and their effective constraints | Yes | Yes [5] |
| Check native array kinds and individual elements | Yes | Yes [5] |
| Check every proposed node and SmartLink against PVL before the first write | No [6] | No [6] |

Notes:

1. These checks assess declarations, separately from checking actual values or relationship
   counts. A well-formed constraint can pass declaration checks even when no evaluator exists.
   [Design spec §4.4](commit-validation-design-spec.md#44-validate-declarations-independently-of-activation)
   defines the checked declarations and reporting.
2. Reports `UndeclaredRelationship`; this is the partial DS-BIND-002 coverage in the rule table.
3. Reports `FixedMembershipChanged` or blocks with `FixedMembershipPolicyUnavailable`.
   The other lifecycle checks report `DuplicateSavedSource`, `InstanceVersioningDenied` and
   `GoverningDescriptorContinuity`.
4. #834 delivered bounded removal support, not general relationship validation. Unsupported
   removals produce `UnsupportedRelationshipRemoval`; cases needing unavailable coordination
   also block. General cardinality and occurrence-policy enforcement remain unfinished.
5. Commit checks applicable property values, array elements and reached value constraints.
   Missing required inputs produce an explaining blocker such as `UnresolvedLocalDependency`.
   A reached constraint with no compatible evaluator blocks with `UnsupportedConstraintType`.
   These checks do not walk relationship collections.
6. Storage already performs defensive PVL checks during persistence; a failure aborts the whole
   call. The missing step is checking the complete proposed write set before starting writes;
   see [persistence-boundary hardening](#83-persistence-integrity-obligations).

### 9.4 Additional tracked feature obligations

These obligations are tracked beyond the 47-rule baseline table. Deferred means the owning plan
retains the work; it is not a claim that a Disabled registration already exists. Runtime support
must be verified at activation.

| Obligation | Status | Requirement destination |
| --- | --- | --- |
| Configured key-rule validity (proposed DS-KEY-007) | Open diagnostic/route decision; enforcement outstanding | Key delivery, Gate 5 |
| `ThemeTokenAssignmentPairUniqueness` (THEME-001): lineage-pair uniqueness | Deferred owning-feature follow-up | DAHN Theme-validation plan |
| `ThemeTokenAssignmentDesignTokenType` (THEME-002): value conformance to the exact token version | Deferred owning-feature follow-up | DAHN Theme-validation plan |
| `ThemeCompleteDesignTokenCoverage` (THEME-003): complete token coverage and exclusion of extraneous tokens | Deferred owning-feature follow-up | DAHN Theme-validation plan |

The detailed acceptance for key validity, Theme scope and relationship/cardinality work remains in
the feature-delivery sections and their linked owning plans. These rows do not create another
validation-led project.

<a id="2-status-ledger"></a>

## Appendix A: Delivery ledger

This section records the delivery history: what each completed piece of work added, which issue
and PR delivered it, when the issue closed, and what remained unfinished. Use it to trace a
capability back to its requirements and evidence. Completing a piece of work does not necessarily
mean Commit enforces every related rule; [section 9](#9-obligation-status-tables) shows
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
| C3c-1 key decisions | [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87) | DevDocs #98 | 2026-11-29 | Gates 1, 2, 4 and 6 closed in the specifications | Gates 3 and 5: [Appendix B](#appendix-b-decision-record) |
| C3c-2 key runtime | [#888](https://github.com/evomimic/map-holons/issues/888) | [#891](https://github.com/evomimic/map-holons/pull/891) | 2026-12-03 | Canonical key-rule instances, resolver, read-only composer, configuration checker, declaring-owner preparation | Key conformance not active in Commit |
| Commit fact reuse | [#892](https://github.com/evomimic/map-holons/issues/892) | #905 | 2026-12-10 | Pass 2 reuses facts from the same Commit | — |
| Scalar arrays | [#866](https://github.com/evomimic/map-holons/issues/866) | [#906](https://github.com/evomimic/map-holons/pull/906) | 2026-12-11 | Five array kinds, element checks, item-count and uniqueness constraints, explicit enum/bytes literals | No array query operators or key interpolation |
| Atomic Commit and stable Space | [#834](https://github.com/evomimic/map-holons/issues/834) | [#910](https://github.com/evomimic/map-holons/pull/910) | 2026-12-14 | Outer-call rollback, `OutcomeUnknown`, lifecycle admission, one candidate per saved source, bounded removals, `loading_space`, keyless HolonSpace | No general cardinality, keyless imports or production profiles; unknown-outcome recovery deferred |

Related deliveries consumed by validation: graph-only replacement and inverse cleanup
([PR #880](https://github.com/evomimic/map-holons/pull/880)), and the RC1 collection read
boundary ([#893](https://github.com/evomimic/map-holons/issues/893) /
[PR #899](https://github.com/evomimic/map-holons/pull/899)).

<a id="7-decision-record"></a>

## Appendix B: Decision record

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
| Adopt foundation closeout as the delivery direction; remaining validation follows features (closeout still pending under the December 16 model) | 2026-12-14 | [foundation closeout](#11-foundation-closeout); DevDocs #121 |
| Gate 3: static source-binding check in `map-schema` | 2026-12-14 | [7.5](#75-source-binding-and-dependency-obligations) |
| Retire file-based `load_with`; dependency-driven loads; `DependsOn` targets may be external or mirrored | 2026-12-14 | [7.5](#75-source-binding-and-dependency-obligations) |
| Report-only key audit replaces the recorded family-policy matrix | 2026-12-14 | [7.4](#74-key-authoring-and-enforcement-obligations); DevDocs #87 |
| Foundation checks run directly and cannot be disabled; stable identifiers do not encode activation class | 2026-12-16 | [Design spec §1.2](commit-validation-design-spec.md#12-foundation-checks-and-feature-obligations); [3.1](#31-unfinished-foundation-delivery) |
| Relationship-subject discovery is unfinished foundation work; feature delivery supplies specialized evaluation context | 2026-12-16 | [Design spec §3.2](commit-validation-design-spec.md#32-foundation-subject-discovery); [3.1](#31-unfinished-foundation-delivery) |
| Attachments declare feature applicability; explicit release-defined registrations enable enforcement or record disabled obligations | 2026-12-16 | [Design spec §5](commit-validation-design-spec.md#5-resolve-feature-registrations); [3.1](#31-unfinished-foundation-delivery) |

<a id="open-decisions"></a>

### B.1 Open decisions

- **Gate 5: configured key-rule assessment and the DS-KEY-003 route.** Proposal, not yet adopted:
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

<a id="appendix-a-rule-execution-map"></a>

## Appendix C: Baseline rule execution map

Registrations live in `holons_validation::dispatch::registration`. Bindings are authored in Core
TDL at the listed family roots.

This is a manually maintained map of the delivered `919a24e` mechanisms and planned execution
routes. Its "Active" labels describe observed baseline execution, not an Enabled property in
the runtime. The target model moves foundation checks to direct unconditional execution and
uses explicit enabled/disabled registrations for feature obligations. Section 3.1 owns that
transition; historical schema identities can remain diagnostic names without controlling a
foundation check. Do not infer current registration activation from this table.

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
| `CrossSchemaDependenciesDeclared` | DS-SCHEMA-002 | Registered, no implementation | Unbound | 7.5 |
| `EffectiveKeyRuleSelection`, `KeyRuleTargetCompatibility` | DS-KEY-001/002 | Planned: descriptor self-conformance through the key resolver | `MetaHolonType.MetaTypeDescriptor` | 7.4 |
| `ExplicitKeylessBaseline` | DS-KEY-003 | Planned: kernel assertion plus root data checks | Gate 5 | 7.4 |
| Configured key-rule validity (identity pending) | Staged key-rule instances, including unused ones | Planned: staged-Rule declaration pass | Gate 5 | 7.4 |
| `ExplicitKeylessness`, `KeyPresenceAndValue` | DS-KEY-004/005 | Planned: Holon validation using `compose_key` | `HolonType.TypeDescriptor` | 7.4 |
| `RelationshipEndpointCompatibility` | DS-OCC-002 | Planned | Relationship family root | 7.6 |
| Remaining DS-OCC, DS-REL, `RelationshipOccurrenceBinding` (DS-BIND-002), DS-CARD-001 | Relationship conformance | Planned: relationship traversal and aggregate pass | Relationship family roots | 7.7 |

At the recorded baseline, a reached mandatory check with missing context blocks. Under the target
model, foundation and enabled feature checks retain that behavior; explicitly disabled entries
produce observations. Reclassify incompatible feature families before enabling their registrations;
an attachment alone does not activate them.

<a id="4-delivery-principles"></a>

## Appendix D: Delivery principles

These principles guide planning and delivery from this closeout forward. Use them when assigning
the remaining work and planning new features: each feature delivers the validation needed to
support its behavior. They describe how future work should be delivered; Appendix A records
delivery history and section 9 records current obligation status.

- A capability is complete only when it shows an observable accept or reject outcome for a real
  holon through a real consumer path, with its validation running on public Commit.
- Supported behavior and its applicable enforcement ship together. There is no advisory or
  skip-validation mode, and no capability replaces earlier rule selection or result semantics.
- Introduce feature obligations by declaring and attaching them at the intended family roots,
  with explicit registrations. An unfinished obligation has a disabled entry and remains visible
  in the backlog. Foundation checks execute directly and are never disabled or gated by bindings.
- Activate a feature obligation only when its affected subjects, evaluator, required context and
  public-path acceptance/rejection tests are ready. Every applicable enabled obligation must run
  or block. Missing registrations are errors, not implicit disabled entries.
- Preserve intended constraint attachments while their registrations are disabled. Do not detach
  obligations to avoid unfinished enforcement. Enabling a registration can tighten acceptance;
  production adoption must address existing data through versioning, migration or reset as needed.
- Extend the shared validator, registry, preparation demand and diagnostics. Add each new input to
  [section 6](#6-prepare-evaluation-inputs) with a post-construction zero-read regression.
- Re-count corpus snapshots before implementing against them; recorded counts are not targets.
- Report native and WASM checks, unit and conformance checks, and Sweettest evidence separately,
  including any environment-dependent check that could not run.

<a id="appendix-c-relationship-to-descriptor-independent-pvl"></a>

## Appendix E: PVL boundary

Descriptor-aware validation has no implementation dependency on the PVL implementation plan. PVL
remains a small, fixed, descriptor-independent set of integrity-safe functions and does not consume
this validator framework. The descriptor-aware crate may reuse compatible pure utilities only where
that does not make PVL depend on descriptor runtime, schema-loaded rules, dynamic dispatch or
consumer contexts. The pre-write PVL check in
[8.3](#83-persistence-integrity-obligations) runs the existing PVL rules; PVL keeps ownership of
its rules and limits, and storage keeps its defensive checks.
