# Commit Validation Implementation Plan

This plan tracks delivery of the shared validation infrastructure and Always On
Commit guards described by the
[Commit Validation Design Specification](commit-validation-design-spec.md). It references the
specification for runtime contracts rather than restating them.

The [delivery closeout record](commit-validation-closeout.md) owns baseline evidence and history.
The [obligation status register](validation-obligation-status.md) tracks the complete obligation
inventory, current enforcement and delivery evidence.

## 1. Scope and sequence

**F1 was delivered on December 24, 2026** in [PR #920](https://github.com/evomimic/map-holons/pull/920)
for [#916](https://github.com/evomimic/map-holons/issues/916).
**F4 was delivered on December 27, 2026** in [PR #925](https://github.com/evomimic/map-holons/pull/925)
for [#923](https://github.com/evomimic/map-holons/issues/923); see its
[delivery evidence](validation-obligation-status.md#9-f4-evidence). F2 → F3 remain (13 Planned Dev Points).
**F2 is implemented and awaiting merge** for [#926](https://github.com/evomimic/map-holons/issues/926);
see its [evidence](validation-obligation-status.md#10-f2-evidence).

**Completing this plan does not establish readiness for long-running production lineages.**
The release plan must [choose the initial Enabled set](validation-obligation-status.md#7-long-running-persistent-space-readiness)
before establishing those lineages because they retain their exact governing descriptors.

Each PR preserves existing enforced behavior and includes evidence for the public paths it
changes. The historical starting gap is recorded in the
[closeout algorithm inventory](commit-validation-closeout.md#appendix-b-algorithm-support-at-the-baseline),
whose superseded proposal rows are annotated inline. Current scope and mechanisms are defined
by the bundles below and the design spec, rather than the retired proposals.

| Foundation PR | Enhancement | Dependency | Planned Dev Points |
| --- | --- | --- | --- |
| [F1 (delivered)](validation-obligation-status.md#8-always-on-routing-evidence-f1) | Explicit enforcement policy and routing for existing Always On safeguards | Existing descriptor/validation machinery | 3 |
| [F4 (delivered)](validation-obligation-status.md#9-f4-evidence) | Separate descriptor structural usability and minimum applicability from conformance | F1; precedes F2 activation | 5 |
| [F2 (implemented, awaiting merge)](validation-obligation-status.md#10-f2-evidence) | Persist Rule/Constraint activation and gate implementation lookup and preparation | F1, F4 | 5 |
| F3 | Complete relationship subject and obligation discovery using that activation model; assess prospective navigation vocabulary | F2; #894 occurrence/intent evidence and #898 stored relationship reads | 8 |

**Total: 21 Planned Dev Points.** F1–F3 retain their candidate identifiers and estimates;
F4 makes previously implicit work explicit. The table follows
execution dependencies rather than identifier order. F4 is the additional implementation work
created by narrowing DS-CONTRACT-003 and DS-CONFORM-002. The December 24, 2026
[F5 disposition](#25-f5-whole-workset-pvl-preflight) removes whole-workset PVL preflight from
foundation completion; mandatory per-operation PVL and atomic abort remain in force.

These estimates use the Planned rubric and assume reuse of existing descriptor, occurrence,
reference and PVL machinery. F1 remains 3 because descriptor/conformance restructuring is scoped
separately in F4. F4 is 5 for coordinated kernel-product, consumer and diagnostic changes; F2 is
5 for persistent schema migration, exact-version activation, preparation and dispatch. F3 remains
8 for uncertainty around inverse endpoints, empty collections and removal evidence.
Re-estimate when implementation issues are grounded, if F4 needs new descriptor products or
consumer APIs. Split F3 if existing interfaces cannot
supply its discovery facts. No delivered actuals or historical baseline statuses are changed.

PR boundaries may be refined when grounded against current code. Keep each independently
reviewable and preserve baseline enforcement at every merge; no PR depends on delivering the
remaining obligation evaluators.

<a id="2-candidate-prs"></a>

## 2. Foundation PRs

<a id="21-f1-unconditional-foundation-checks"></a>

<a id="21-f1-unconditional-always-on-checks"></a>

### 2.1 F1: Always On obligations

**Change:** make Always On versus Switchable policy explicit independently of attachment and
registration presence. Map the agreed catalog to existing intrinsic, registered or construction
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
disabled-observation wire or SDK DTO is needed. Link the authored corpus values to the unresolved
[persistent-space readiness decision](validation-obligation-status.md#7-long-running-persistent-space-readiness).
The owning release plan chooses the required production Enabled set; F2 neither certifies
production readiness nor migrates existing saved lineages.

**Implementation:** [#926](https://github.com/evomimic/map-holons/issues/926) advances Core to v0.0.15,
because activation is required on every Rule and configured Constraint. A Space created with an earlier
Core release must be recreated. Configured KeyRules carry activation but have no
key-conformance enforcement; see the [recorded limits](validation-obligation-status.md#10-f2-evidence).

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

**Prospective navigation vocabulary:** close the gap that F4 leaves, following the
[architectural decision on #923](https://github.com/evomimic/map-holons/issues/923#issuecomment-8123271827):

- Discover saved source types affected by pending `SourceOf` changes, even when neither they nor their
  instances are candidates.
- Discover affected descendants under an explicit, bounded scope and completeness contract.
- Prepare pending inverse additions and removals with exact identities and provenance.
- Assess the resulting vocabulary with shared descriptor semantics and existing effective products,
  and reject newly introduced name collisions, including inherited ones.

This applies existing Always On vocabulary safeguards to prospective evidence. It adds no DS-OCC-002,
cardinality or other relationship evaluator. Re-estimate F3 for this added scope when it is grounded.

**Design authority:** [subject discovery](commit-validation-design-spec.md#32-infrastructure-subject-discovery),
[relationship subjects and affected scope](commit-validation-design-spec.md#311-relationship-occurrences),
[obligation discovery](commit-validation-design-spec.md#4-discover-obligations),
[prospective navigation vocabulary](commit-validation-design-spec.md#prospective-navigation-vocabulary), and
[preparation boundaries](commit-validation-design-spec.md#611-demand-and-retention-guarantees).

**Evidence:** with relationship Switchable obligations carrying Disabled, verify full affected-set
discovery through the shared assessment and its public entry points, without recording skipped
obligations. Cover empty and affected
inverse collections and discovery failures. For prospective navigation, cover direct and inherited
collisions, non-conflicting additions, removals, and computed/restored parity. Preserve bootstrap, existing enforcement and the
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

**Delivery:** [PR #925](https://github.com/evomimic/map-holons/pull/925), for [#923](https://github.com/evomimic/map-holons/issues/923), also carries the navigation-read reduction
[O10 (a)](commit-validation-proposed-optimizations.md#o10--navigation-reads), previously planned in #903.
F2 extends the member-conformance test for a violated configured Constraint to its Disabled case.
F4 does not check navigation names introduced by pending `SourceOf` inverses;
[F3](#23-f3-relationship-subject-and-obligation-discovery) owns that guarantee.

### 2.5 F5: Whole-workset PVL preflight

**Withdrawn from foundation completion on December 24, 2026.** The
[#921 architectural review](https://github.com/evomimic/map-holons/issues/921#issuecomment-8034340889)
and [follow-up disposition](https://github.com/evomimic/map-holons/issues/921#issuecomment-8039404281)
retain whole-workset node and SmartLink preflight only as a potential performance optimization.
The former 3-point candidate is excluded from the active total above; no implementation is
claimed by this disposition.

Existing coordinator PVL checks before each individual write, independent Integrity validation,
structured publication errors and atomic abort/corrected-retry behavior remain required. A failed
Commit leaves no persisted prefix; provisional scratch-space write attempts do not establish
partial publication. Preserve the distinction between confirmed rollback and unknown outcomes.

**Design authority:** [persistence boundary](commit-validation-design-spec.md#84-relationship-persistence-and-concurrency)
and [PVL rules and limits](pvl-design-spec.md).

**Reconsideration:** measure representative failed-Commit latency, avoided host calls and peak
WASM memory before proposing whole-workset preparation. Any future optimization must preserve
the existing per-operation checks, exact write inputs and atomic outcomes without materially
regressing successful Commits. Zero attempted writes is not a foundation completion criterion.

## 3. Feature-driven enforcement

Obligation-specific evaluators, specialized context and activation belong in the feature plans
that need them. This plan defines no validation-track PR sequence for those obligations. The
[status register](validation-obligation-status.md) provides the shared progress checklist and links
to retained acceptance and consuming deliveries. Whole-workset PVL preflight remains optional
under the [F5 disposition](#25-f5-whole-workset-pvl-preflight).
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
