# Commit Validation Implementation Plan

This plan proposes the PRs needed to complete the shared validation infrastructure and Always On
Commit guards described by the
[Commit Validation Design Specification](commit-validation-design-spec.md). It references the
specification for runtime contracts rather than restating them.

The [delivery closeout record](commit-validation-closeout.md) preserves baseline evidence.
The [obligation status register](validation-obligation-status.md) tracks enforcement and delivery.

## 1. Scope and sequence

Deliver six incremental PRs. Preserve existing enforcement at each merge and verify the public
paths each PR changes. The semantic work follows F1 → F4 → F2 → F3. Publication preflight can
proceed independently. Start F5a early, for example while the F1 PR is under review.

| Candidate PR | Enhancement | Dependency | Planned Dev Points |
| --- | --- | --- | --- |
| [F1 #916](https://github.com/evomimic/map-holons/issues/916) | Explicit enforcement policy and routing for existing Always On safeguards | Existing descriptor/validation machinery | 3 |
| F4 | Separate descriptor structural usability and minimum applicability from conformance | F1; precedes F2 activation | 5 |
| F2 | Persist Rule/Constraint activation and gate implementation lookup and preparation | F1, F4 | 5 |
| F3 | Complete relationship subject and obligation discovery using that activation model | F2; #894 occurrence/intent evidence and #898 stored relationship reads | 8 |
| F5a | Preflight all proposed HolonNodes before the first write | Existing node preparation and PVL checks | 2 |
| F5b | Complete preflight for all proposed local SmartLinks | F5a, coordinate compact metadata with [#897](https://github.com/evomimic/map-holons/issues/897) | 5 |

**Total: 28 Planned Dev Points.** Revisit estimates when grounding the remaining issues.
F3 may need splitting if existing interfaces cannot supply the discovery facts. F5b includes
preparing derived effects and preserving the validated inputs through publication.

**Completing this plan does not establish readiness for long-running production lineages.**
Before establishing those lineages, the release plan must [decide which obligations must be
Enabled](validation-obligation-status.md#7-long-running-persistent-space-readiness) in the initial
Core definitions. Existing lineages retain their exact governor and activation when successors
of those definitions are published.

## 2. Candidate PRs

<a id="21-f1-unconditional-foundation-checks"></a>

<a id="21-f1-unconditional-always-on-checks"></a>

### 2.1 F1: Always On obligations

**Change:** classify every built-in Rule as Always On or Switchable with one exhaustive match
independent of attachments and registrations. Keep intrinsic safeguards without Rule identities
in their owning paths. Map the catalog to intrinsic checks, registered execution or construction
guarantees, with stable attribution and no duplicate execution. Preserve lifecycle admission,
fixed membership, governing-descriptor continuity and bounded removal-safety refusal. Keep
DS-SCHEMA-001 Always On for the affected bounded Schema scope while independent member diagnostics
continue. Preserve DS-ENUM-003 through exact-version construction semantics without inventing an
evaluator. Shared execution paths select policy per obligation, not per handler or diagnostic prefix.
Descriptor/conformance restructuring belongs to F4; new removal capabilities and relationship
conformance evaluators are outside F1.

**Design authority:** [enforcement classification](commit-validation-design-spec.md#12-obligations-attachments-and-enforcement),
[Always On catalog](commit-validation-design-spec.md#91-always-on-checks), and
[removal safety](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety).

**Evidence:** representative interpretation failures still reject with rule bindings absent;
registered and intrinsic Always On paths run once, while construction guarantees require no
extra handler. Exercise lifecycle refusal, bounded removal refusal and Schema cycles through
public paths. A cycle must not suppress independent member diagnostics. Record the actual
mechanism for each catalog entry; do not infer completion from a classification label.

<a id="22-f2-registration-based-activation"></a>

### 2.2 F2: Persistent activation and implementation lookup

**Dependencies:** F1 supplies policy routing; F4 separates unconditional descriptor preparation
from conformance so Disabled obligations cannot fail indirectly during product construction.

**Change:** add the persistent Enabled/Disabled enum property to Core Rule and configured
Constraint contracts and populate the migrated corpus without weakening existing enforcement.
Author an explicit value in every Rule and configured Constraint definition, including all existing
cardinality instances: Enabled for Always On declarations and existing enforced Switchable
obligations, Disabled for unfinished Switchable obligations. Use no implicit TDL authoring default
or assessment-time fallback. Read exact authored state before implementation lookup and
evaluator-only preparation. Keep registries focused on implementations and compatibility.
Disabled Switchable obligations are skipped without report or response records; activation is queried from definitions.

**Design authority:** [registrations](commit-validation-design-spec.md#5-read-activation-and-locate-implementations),
[preparation demand](commit-validation-design-spec.md#611-demand-and-retention-guarantees),
[invocation outcomes](commit-validation-design-spec.md#74-evaluation-outcomes-and-prepared-diagnostics),
and [assessment metadata](commit-validation-design-spec.md#81-findings-and-assessment-results).

**Evidence:** Enabled, Disabled, missing/invalid activation and unavailable required implementation
exercise distinct public outcomes. Always On policy works with registered and intrinsic routes;
Disabled configuration cannot suppress it. Preserve DS-ENUM-003 as Always On and guaranteed by
construction, without a Disabled placeholder or a new handler requirement. Two Constraints sharing an evaluator can carry different
states. Disabled Switchable obligations cause no lookup, evaluator-only reads or report/response
items. Prove persistent enum round-tripping and exact-version state selection; preserve strict
bootstrap and current enforcement. Verify explicit activation in every generated Core Rule/configured Constraint
and reject missing state rather than fill it during assessment. Demonstrate that publishing an
Enabled obligation and a descriptor successor leaves existing lineages on their original
governor/activation, while new lineages using the new descriptor receive the new state. No new
disabled-observation wire or SDK DTO is needed. Record the authored values for the release
readiness decision in §1. F2 does not migrate existing lineages.

### 2.3 F3: Relationship subject and obligation discovery

**Dependencies:** consume [RC2 #894](https://github.com/evomimic/map-holons/issues/894) for scoped
occurrence identity and canonical mutation intent, and [Holon Evolution #898](https://github.com/evomimic/map-holons/issues/898)
for stored relationship evidence that preserves authored anchors. Both issues remain open at this
review. Ground F3 against their delivered interfaces/revisions; do not substitute ordinary selected
navigation or implement a second occurrence log or resolver. F3 does not adopt their unrelated
feature scope or claim their delivery.

**Change:** extend shared assessment to discover affected relationship occurrences, directional
collections and inverse endpoints, including empty collections, removals and omitted predecessor
targets. Discover their effective obligations and feed the F2 policy, activation and lookup path. Use shared
occurrence and exact-reference evidence; add no relationship evaluator or alternate resolver.

**Design authority:** [subject discovery](commit-validation-design-spec.md#32-infrastructure-subject-discovery),
[relationship subjects and affected scope](commit-validation-design-spec.md#311-relationship-occurrences),
[obligation discovery](commit-validation-design-spec.md#4-discover-obligations), and
[preparation boundaries](commit-validation-design-spec.md#611-demand-and-retention-guarantees).

**Evidence:** with relationship Switchable obligations carrying Disabled, verify full affected-set
discovery through the shared assessment and its public entry points, without recording skipped
obligations. Cover empty and affected
inverse collections and discovery failures. Preserve bootstrap, existing enforcement and the
post-construction schema-read contract without requiring evaluator-specific prospective inputs.
Compare Commit cost with [PR #910's recorded performance evidence](https://github.com/evomimic/map-holons/pull/910)
on matched create, update and graph-only workloads. Record repeated-sample timing and link-query/
node-read deltas, plus bootstrap and affected-inverse/removal scaling. Discovery can add reads and
new refusal paths even when evaluators are Disabled: demonstrate the scope and justify the cost,
rather than claiming unchanged performance or rejection behavior.

### 2.4 F4: Descriptor structure and conformance separation

**Change:** align descriptor products and their consumers with the narrowed DS-CONTRACT-003
and DS-CONFORM-002 contracts. Keep structural interpretation checks and separately attributed
category/Constraint-declaration safeguards Always On. Move broader member-definition value,
endpoint, collection and Constraint evaluation into ordinary holon assessment under each
obligation's policy. Reuse checks and findings rather than evaluating them twice. Preserve
existing checks in other kernel consumers; Commit activation must not change QueryCore's pure
evaluator contracts or expand assessment to unrelated saved descriptors.

Compute `MinimumApplies(H, M)` from the prepared exact-identity classification. Presence and
count checks consume it; they do not live inside DS-CONFORM-002. A lower-bound exemption must
not suppress an upper bound or structural guard. Retain historical Rule identities. Implement
the separation before F2 enables selective skipping; F2 supplies persistent state and verifies
the integrated Disabled behavior. Do not add the deferred relationship evaluators here.

**Design authority:** [structural/applicability boundary](commit-validation-design-spec.md#362-structural-validity-and-minimum-applicability),
[member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance),
and [`MinimumApplies`](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability).

**Evidence:** verify structural failures remain blocking, while ordinary member conformance is
attributed to its actual obligation. Cover ordinary holons, concrete and abstract descriptors,
exact universal-member identity, optional properties, minimum exemptions and retained upper
bounds. Missing classification facts block instead of granting exemptions. Compare affected cold
and warm descriptor paths and preserve post-construction schema-read guarantees. F2 then proves
that a structurally usable definition with a Disabled bound is not rejected indirectly by
DS-CONTRACT-003 or DS-CONFORM-002.

### 2.5 F5: Whole-workset PVL preflight

Deliver this Always On publication guard in two issues. Reuse the existing
[PVL rules](pvl-design-spec.md) and preserve the [publication boundary](commit-validation-design-spec.md#84-relationship-persistence-and-concurrency),
storage and Integrity defenses, atomic rollback and candidate-specific PVL errors.

**F5a — HolonNodes.** Prepare all root and successor node models and validate their canonical
serialization and properties before the first write. Publish those same models. Graph-only
updates produce no node.

**F5b — SmartLinks.** Extend graph preparation into one Commit-local plan covering deletions,
net additions, paired inverses and keyed `Owns` indexes. Account for shared memberships and
deduplication before checking the proposed tags. Preflight their exact encoded bytes before
any node or link write and reuse those bytes during publication.

Preflight cannot evaluate the actual persisted identity of a new node. Local target hashes
are carried outside the tag. Retain typed pending anchors until Pass 1 returns real identities,
then verify the expected lineage facts before Pass 2. Coordinate [conditional root encoding](pvl-design-spec.md#831-required-target-lineage-root)
with #897. A new root needs no explicit root bytes. A Version-bound successor needs its saved root.

**Evidence:** a late invalid node (F5a) or derived tag (F5b) causes zero attempted creates,
updates or link deletions, even with all Switchable obligations Disabled. Distinguish PVL
refusal from codec packing errors and semantic findings. Verify bootstrap, corrected retry,
atomic publication and that the writer cannot add unchecked effects.

## 3. Feature-driven enforcement

Obligation-specific evaluators, specialized context and activation belong in the feature plans
that need them. This plan defines no validation-track PR sequence for those obligations. The
[status register](validation-obligation-status.md) provides the shared progress checklist and links
to retained acceptance and consuming deliveries. F5 explicitly owns whole-workset PVL preflight.
F1 preserves current supported removal-safety checks; expanding supported removal kinds, coordination or other operation-specific capabilities
remains in the relevant operation/feature plans. Always On is an enforcement policy, not an
instruction to add every operation's implementation to this validation plan. Their remaining work
stays visible in the register without becoming a general relationship-conformance milestone.

### Key-enforcement decision handoff

On December 19, 2026, DevDocs #87 explicitly deferred Gate 5 to future key-enforcement
delivery: the identity, execution route and finding attribution for configured key-rule
assessment, including unused instances, and the DS-KEY-003 route. The implementation issue or
consuming feature plan must name an accountable owner when scheduled and settle these decisions
before activating the affected checks. The [retained Gate 5 proposal](commit-validation-closeout.md#c8-open-decisions)
is not adopted. These checks remain unenforced until that delivery; the shared composer and
configuration checker are already available. Per-population policy decisions remain with the
[report-only audit and feature alignment](commit-validation-closeout.md#c2-key-authoring-and-enforcement),
with Core alignment required before stabilization. Gate 3 source-binding verification is delivered
by map-holons #914/#915; the [status register](validation-obligation-status.md#6-operation-and-tooling-obligations)
records current evidence and distinguishes it from runtime DS-SCHEMA-002.

## Previous plan links

These targets preserve references published in existing issues; current delivery remains scoped above.

<a id="shared-dependency-and-adoption-handoff"></a>
[Dependency requirements retained at closeout](commit-validation-closeout.md#c3-source-binding-and-dependencies).

<a id="semantic-key-authoring-and-persistence-handoff"></a>
[Key requirements retained at closeout](commit-validation-closeout.md#c2-key-authoring-and-enforcement).

<a id="3-enforcement-inventory-at-baseline"></a>
[Full baseline enforcement inventory](commit-validation-closeout.md#3-full-baseline-enforcement-inventory).

<a id="relationship-mutation-consistency-handoff"></a>
[Relationship requirements retained at closeout](commit-validation-closeout.md#c5-relationship-obligations).

<a id="7-decision-record"></a>
[Closeout decision record](commit-validation-closeout.md#6-decision-record).
