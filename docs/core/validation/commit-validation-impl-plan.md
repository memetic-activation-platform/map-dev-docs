# Commit Validation Implementation Plan

This plan proposes the PRs needed to complete the shared validation foundation described by the
[Commit Validation Design Specification](commit-validation-design-spec.md). It references the
specification for runtime contracts rather than restating them.

The [delivery closeout record](commit-validation-closeout.md) owns baseline evidence and history.
The [obligation status register](validation-obligation-status.md) tracks unfinished work and delivery
evidence. The bundles below are candidates; owners and implementation issues are not yet assigned.

## 1. Scope and sequence

Complete the foundation in three incremental PRs. Each PR preserves existing enforced behavior
and includes evidence for the public paths it changes. The starting gap is recorded in the
[closeout algorithm inventory](commit-validation-closeout.md#appendix-b-algorithm-support-at-the-baseline).

| Candidate PR | Enhancement | Dependency | Planned Dev Points |
| --- | --- | --- | --- |
| F1 | Separate unconditional foundation checks from feature dispatch | Existing descriptor/validation machinery | 3 |
| F2 | Introduce registration-based activation, preparation gating and disabled-obligation reporting | F1 | 5 |
| F3 | Complete relationship subject and obligation discovery using that activation model | F2; shared occurrence/reference evidence | 8 |

**Total: 16 Dev Points.** These Planned estimates assume reuse of existing descriptor, occurrence
and reference machinery. F1 mainly separates existing execution paths; F2 spans registries,
preparation, dispatch and wire/SDK reporting. F3 carries the most uncertainty around affected
inverse endpoints, empty collections and removal evidence. Re-estimate when implementation issues
are grounded; split F3 if existing interfaces cannot supply the discovery facts it needs.

PR boundaries may be refined when grounded against current code. Keep each independently
reviewable and preserve baseline enforcement at every merge; no PR depends on delivering the
remaining feature evaluators.

## 2. Candidate PRs

### 2.1 F1: Unconditional foundation checks

**Change:** separate interpretation safeguards from optional feature dispatch. Reconcile historical
rule bindings and diagnostic attribution so each safeguard runs once without requiring a feature
registration. Reuse descriptor-kernel predicates and existing checks.

**Design authority:** [foundation classification](commit-validation-design-spec.md#12-foundation-checks-and-feature-obligations),
[interpretation guards](commit-validation-design-spec.md#36-interpretation-guards-and-blocking), and
[declaration assessment](commit-validation-design-spec.md#44-validate-declarations-independently-of-activation).

**Evidence:** representative interpretation failures still reject with feature bindings absent;
existing checks retain their findings and run once. Verify affected cold and warm descriptor paths.

### 2.2 F2: Registration-based activation

**Change:** extend the static rule and constraint lookup machinery with explicit release-defined
activation. Migrate existing feature enforcement, introduce disabled entries for unfinished
obligations, and integrate activation with input preparation, dispatch and result projection for
currently traversed subjects. Include accepted/rejected wire and SDK responses in this PR so
non-evaluation is visible when activation becomes effective.

**Design authority:** [registrations](commit-validation-design-spec.md#5-resolve-feature-registrations),
[preparation demand](commit-validation-design-spec.md#611-demand-and-retention-guarantees),
[invocation outcomes](commit-validation-design-spec.md#74-evaluation-outcomes-and-prepared-diagnostics),
and [assessment metadata](commit-validation-design-spec.md#81-findings-and-assessment-metadata).

**Evidence:** enabled, disabled, missing and incompatible entries exercise distinct operation-level
outcomes. Disabled entries cause no evaluator-only preparation; existing enforced behavior is
preserved. Both accepted and rejected responses expose the required disabled metadata and
registration configuration. Strict bootstrap remains successful.

### 2.3 F3: Relationship subject and obligation discovery

**Change:** extend shared assessment to discover affected relationship occurrences, directional
collections and inverse endpoints, including empty collections, removals and omitted predecessor
targets. Discover their effective obligations and feed the F2 activation/reporting path. Use shared
occurrence and exact-reference evidence; add no relationship evaluator or alternate resolver.

**Design authority:** [subject discovery](commit-validation-design-spec.md#32-foundation-subject-discovery),
[relationship subjects and affected scope](commit-validation-design-spec.md#311-relationship-occurrences),
[obligation discovery](commit-validation-design-spec.md#4-discover-obligations), and
[preparation boundaries](commit-validation-design-spec.md#611-demand-and-retention-guarantees).

**Evidence:** with relationship feature entries disabled, public Commit and report-only assessment
still discover the full affected subject set and report non-evaluation. Cover empty and affected
inverse collections and discovery failures. Preserve bootstrap, existing enforcement and the
post-construction schema-read contract without requiring evaluator-specific prospective inputs.

## 3. Feature-driven enforcement

Obligation-specific evaluators, specialized context and activation belong in the feature plans
that need them. This plan defines no validation-track PR sequence for those obligations. The
[status register](validation-obligation-status.md) provides the shared progress checklist and links
to retained acceptance and consuming deliveries. Persistence integrity and operation-specific work
also remain tracked there for explicit prioritization; they are not silently added to these
foundation bundles.
