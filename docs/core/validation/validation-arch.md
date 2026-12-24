# MAP Validation Architecture

> **Status:** Draft
>
> This document maps MAP's validation landscape: the guarantees MAP distinguishes, the layers in
> which they can be established, and the boundaries between them. It is not the authoritative
> design for a particular validation consumer or execution path.

---

## 1. Purpose and authority

MAP validation is not one mechanism. Different questions require different context, authority,
determinism, and time horizons. This architecture defines the boundaries among those questions so
that an implementation does not accidentally treat one kind of result as another.

This document is authoritative for:

- the validation guarantee model and layer boundaries;
- the distinction between validation layers and validation subjects;
- the separation of semantic rules from their implementations;
- the broad role of constraints, `ValidationBindings`, results, evidence, Dances, and Promise
  Theory; and
- the direction of future validation evolution.

It is intentionally not authoritative for detailed algorithms, Rust types, handler registries,
rule sequencing, persistence decisions, or schema shapes. Those decisions belong to focused
specifications:

| Concern | Authoritative document |
|---|---|
| Semantic, descriptor-aware decision to persist a staged Nursery | [Commit Validation Design Specification](commit-validation-design-spec.md) |
| Infrastructure subject discovery and persistent obligation activation and implementation lookup | [Commit algorithm and activation contract](commit-validation-design-spec.md#1-algorithm-overview) |
| Candidate PRs for completing the validation infrastructure | [Commit Validation Implementation Plan](commit-validation-impl-plan.md) |
| Current progress on unfinished validation obligations | [Validation Obligation Status](validation-obligation-status.md) |
| Delivered Commit baseline, history and phase closeout | [Commit Validation Delivery Closeout](commit-validation-closeout.md) |
| Validation-extension schema shape and its Core boundary | [Validation Extension Schema Design Specification](validation-schema-design-spec.md) |
| Descriptor conformance and effective-contract semantics | [Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) |
| Relationship persistence and cross-Space inverse materialization | [Relationship Occurrence Persistence Design Specification](../transactions/relationship-persistence-design-spec.md) |
| Deterministic Integrity-Zome validation | [PVL Design Specification](pvl-design-spec.md) |

Future Runtime Recognition, agreement, and social-validation specifications must refine this
architecture without collapsing their guarantees into Commit or peer validity.

## 2. Architectural principles

### 2.1 Validation is layered

No single environment has enough context or authority to establish every useful proposition about
MAP data. A concern belongs in the innermost layer that can evaluate it correctly and safely. As a
rule moves outward, its dependencies tend to become less bounded, less deterministic, more
temporal, more social, or more dependent on open-world state.

### 2.2 Validation may use declarative rules, but not every requirement is a `ValidationRule`

The [Commit terminology](commit-validation-design-spec.md#12-obligations-attachments-and-enforcement)
uses **Obligation** for either a Rule or a configured Constraint, and **Attach** for declaring
its applicability through `ValidationBindings` or `Constraints`. **Always On** and **Switchable**
name enforcement categories; **validation infrastructure** names the shared machinery. These
are architectural terms, not new holon types or schema properties. A consuming feature is a
planning concept, not a validation subject classification.

Validation rules give durable semantic identities to fixed or contextual checks such as
required-property presence, value-kind conformance, and relationship endpoint compatibility. A
configured definitional invariant such as length, range, or cardinality is instead a first-class
`Constraint` holon attached to its type definition. A stable rule identity does not require a
single uniform execution mechanism.

The architecture distinguishes:

- descriptor resolution and other bootstrap mechanics;
- single-subject rule evaluation;
- bounded aggregate validation;
- fixed platform invariants; and
- temporal governance or evolution policy.

Within Commit, Always On obligations protect interpretation, operation legality and invariants
other supported operations rely upon unconditionally. Lifecycle safeguards and Schema dependency
acyclicity are Always On, within their specified scopes. They require enforcement independently of whether their
implementation uses registration, an intrinsic check or a guarantee by construction. Switchable obligations declare
applicability through attachments and carry persistent Enabled/Disabled values on their Rule
or configured Constraint holons. Implementation lookup is separate from policy and activation.
An Always On obligation represented by a holon must carry Enabled; Disabled is invalid data.
DS-ENUM-003 is Always On with a construction guarantee, rather than a separately invoked evaluator.
DS-STRUCT-006, DS-KIND-001–005 and DS-CONTRACT-004 are Always On descriptor-model safeguards.
DS-CONTRACT-003 owns Always On structural usability, while full member-definition conformance
belongs to ordinary holon assessment. DS-CONFORM-002 computes the Always On `MinimumApplies`
predicate. The underlying presence/count obligations own enforcement and activation. Neither
structural usability nor minimum applicability reactivates separate Disabled obligations.
Mutation-removal safety and PVL/storage publication checks are Always On operation safeguards,
separately from Switchable relationship conformance. Persistence failures escape the outer zome
call so Holochain commits all local writes or none; no separate whole-workset PVL preflight is
required. The [Commit boundary](commit-validation-design-spec.md#362-structural-validity-and-minimum-applicability)
defines those scopes. The relationship persistence spec owns the explicit
[removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety);
shared preparation does not merge them with relationship conformance.

`ValidationRule` is therefore a declarative mechanism, not a universal representation of every
validation requirement. Focused specifications decide which concerns are configured constraints,
which remain rule holons or fixed algorithms, how they are scheduled, and which context is
sufficient to execute them.

### 2.3 `ValidationRule` is a semantic object, not an implementation

A `ValidationRule` names the semantic condition. A Rust function, WASM module, Dance, or human
review process is an implementation capable of evaluating that condition in a particular context.
This separation permits one rule identity to acquire different implementations or evidence paths
over time without changing its meaning. It does not imply that every layer uses, discovers, or
executes `ValidationRule` holons.

| Architectural layer or concern | `ValidationRule` role |
|---|---|
| Commit Validation | Runs Always On checks unconditionally, discovers effective `Constraints` and `ValidationBindings`, evaluates Enabled Switchable obligations, and ignores Disabled obligations without recording them. |
| Runtime Recognition | May later reuse rule identities or execution machinery, but has no defined `ValidationRule` execution contract yet. Its focused design must establish one if needed. |
| Application, agreement, and social layers | May adopt `ValidationRule` where declarative, inspectable commitments are useful; they may also enforce workflow, authorization, or governance requirements through their own models. |
| Descriptor kernel and other fixed Core semantics | Implement fixed semantic algorithms and invariants. They need not be represented by executable rule holons. |
| Peer Validation | Makes **no use** of schema-authored `Constraint` holons, `ValidationRule` holons, `ValidationBindings`, descriptor lookup, rule registries, wrapper dispatch, or descriptor-aware durable evidence holons. It executes its separate fixed descriptor-independent Integrity contract compiled into the DNA. |

### 2.4 Validation is declaratively extensible

Open-ended design is a cornerstone of MAP. Core owns the declarative vocabulary that defines
Commit acceptance through two complementary declarative surfaces: the type-system-owned
`Constraints` relationship for configured invariants, and `ValidationRule` / `ValidationBindings`
for remaining Commit-relevant rule commitments. The one-way Validation Schema extension carries
implementations, result/evidence, `Validate`, rule sets, and non-Commit rule families.
`ValidationBindings` is the Core relationship through which a type makes compatible non-constraint
rule commitments applicable. Its exact Commit selection semantics are defined by the Commit
Validation Design Specification.

Declaration, attachment, persistent activation and implementation lookup are separate. A
Switchable obligation can be defined and attached before its evaluator exists, carrying Disabled
on the holon. It is then skipped without recording. Enabled or Always On execution requires
compatible support; missing support never changes activation implicitly. Definitions are read
through exact bound versions under ordinary schema-data contracts, not per-request overrides.

### 2.5 Validation results are contextual evidence

A result records that a rule was evaluated over an identified subject in a particular context and
produced an outcome. It does not, by itself, establish that the rule was appropriate, the context
was complete, the implementation was trustworthy, or the result is still current.



## 3. Validation guarantee model

MAP distinguishes the following guarantees.

### 3.1 Descriptor-relative structural validity

Descriptor-relative validation establishes that a subject conforms to its applicable effective
descriptor contract. Depending on scope, this can include required and permitted properties,
value-kind and value constraints, local relationship typing, and instantiability.

The stated scope matters: acceptance by a runtime with disabled Switchable obligations does not
establish complete conformance to every declared descriptor requirement.

It does not establish that the descriptor is currently recognized, socially legitimate, or active
in every AgentSpace.

### 3.2 Construction assistance

Shared best-effort default population assists construction, staging, cloning, and descriptor
attachment. The loader retries ordinary default population after assembly. Explicit enum
and bytes literals are already native-typed in LoaderHolon, including defaults. These
attempts copy typed values without conversion and establish no readiness guarantee or
deferred state. The [Layered Descriptor Architecture §6](../descriptors/layered-desc-arch.md#6-best-effort-default-population)
defines the workflow and operational error contract.

Default attempts do not change validation state or establish conformance, peer admissibility,
or Commit validity. Commit freshly assesses actual explicit state for every live candidate,
reports missing required values, and never supplies defaults. Removing a populated required
property therefore leaves an omission for validation unless a caller explicitly attempts defaults again.

### 3.3 Peer admissibility

Peer validation establishes that a DHT operation satisfies the deterministic integrity rules
compiled into the DNA. It is the responsibility of PVL. It does not establish descriptor-relative
conformance, current type activation, agreement compliance, or open-world graph claims.

### 3.4 Commit validity

Commit validation establishes whether a complete staged Nursery may become persisted MAP state.
It is a semantic acceptance decision for the local Commit, not peer consensus and not Runtime
Recognition. The Commit Validation Design Specification defines this guarantee, including its
descriptor-aware rule traversal and bounded relationship scope.

Acceptance requires applicable Always On checks and enabled Switchable obligations to complete
without findings. Disabled Switchable obligations are skipped without recording; acceptance
does not establish conformance to them. Enabled checks with unavailable required context block. Complete
subject discovery is infrastructure behavior, independent of evaluator activation; missing subjects
cannot be excused as disabled obligations. The implementation plan records unfinished shared
discovery and activation machinery separately from Switchable obligation evaluator delivery.

### 3.5 Runtime Recognition

Runtime Recognition establishes whether the current AgentSpace recognizes descriptors
and data committed by other agents under its current activation and governance state.

Recognition is:

- temporal;
- revocable;
- AgentSpace-specific; and
- governance-mediated.

It must not be conflated with Commit validity or immutable peer admissibility. Committed data may
remain structurally valid while becoming unrecognized in an AgentSpace; recognition may also need
to account for later cross-Space information or governance decisions.

### 3.6 Agreement and access validity

Agreement-layer validation establishes whether an access, projection, or behavior is permitted by
the applicable agreement, role, capability, and TrustChannel context. It belongs outside PVL and
does not alter the historical fact that a version passed Commit validation.

### 3.7 Social and attested validity

Social processes may establish that an agent or recognized process asserted, reviewed, approved,
disputed, or resolved a claim. These results are important evidence but are not deterministic peer
validation.

## 4. Validation layers

Validation layers answer **where** a concern executes and **what context is available**. They are
orthogonal to validation subjects, which answer **what** is being assessed.

Construction assistance is separate from these layers and establishes no prerequisite readiness
gate. Validation owns acceptance of the actual explicit state.

| Layer | Typical context | Primary guarantee |
|---|---|---|
| Peer Validation | DHT operation, Integrity context, fixed bounded dependencies | Peer admissibility |
| Commit | complete staged Nursery, local transaction services, bounded Commit-local state | Commit validity |
| Runtime Recognition | runtime reads, active descriptors, AgentSpace governance state | Current recognition |
| Application | workflow, form, command, or Dance context | Domain-specific decision support |
| Trust and Agreement | agreements, roles, capabilities, TrustChannels | Access and projection validity |
| Attestation and Social | agents, attestations, review and dispute processes | Social evidence and resolution |

### 4.1 Peer Validation

This layer executes the Peer Validation Language (PVL), the fixed deterministic validation
contract compiled into the Integrity Zome. PVL validates the native write envelope and bounded
integrity requirements. PVL does not resolve descriptors, execute descriptor-kernel semantics,
select `Constraints` or `ValidationBindings`, consult runtime activation, or query open-world
graph state. The PVL Design Specification is authoritative for its
rules, dependency model, and resource limits.

### 4.2 Commit

Commit is the target semantic persistence boundary for create, update and relationship-occurrence
mutation. Producers—including loader, API, Dance, migration and programmatic callers—may stage
content differently, but do not own separate semantic acceptance gates. Core Schema bootstrap uses
the ordinary loader and Commit. Report-only assessment reuses checking without installing outcomes
or persisting data. The Commit Validation Design Specification defines the complete-Nursery
algorithm and its failure/persistence semantics; the implementation plan records remaining bypasses.

`DeleteHolon` has a separate immediate-deletion path. Its semantic deletion policies and possible
future staging remain separately scoped. Operations outside Commit still have validation
obligations. PVL checks performed by storage or Integrity are distinct from those operations'
semantic requirements: a structurally valid Delete target does not establish `Allow` / `Block` /
`Cascade` policy conformance.

### 4.3 Runtime Recognition

Runtime Recognition applies activation, governance, diagnostic, and recognition policy when data
is read, navigated, projected, or used. A future focused specification must define its inputs,
outcomes, caching/revalidation policy, and treatment of later cross-Space inverse conflicts.
Its descriptor/type activation is separate from the persistent activation property on Rule and
configured Constraint holons used by Commit.

### 4.4 Application, agreement, and social layers

Applications may add workflow, form, command, publication, and domain-specific checks. Agreement
and TrustChannel layers may assess membership, roles, capabilities, disclosure permissions, and
projection policies. Social layers may incorporate human review, steward approval, attestations,
reputation, and dispute resolution. None of these should be presented as peer consensus merely
because they produce a validation-like outcome.

## 5. Validation subjects and scope

The validator hierarchy is a decomposition by subject, not a hierarchy of authority. A broad
orchestrator may delegate to narrower subject validators, but lower-level validators should not
need to navigate upward into their containing object.

| Subject level | Typical governing semantic surface |
|---|---|
| Holon | its governing HolonDescriptor |
| Property | the applicable PropertyType |
| Value | the selected ValueType |
| Array element | the exact selected ElementValueType, with indexed subject provenance |
| Declared relationship | the DeclaredRelationshipType |
| Relationship collection | an affected directional bucket, including an empty bucket or an inverse collection on an unstaged endpoint |
| Multi-hop pattern | a bounded occurrence/graph scope |

The Commit Validation Design Specification defines the exact inputs, dependency direction, rule
selection, and canonical traversal for these subjects. In particular, it keeps intrinsic value
validation independent of the property and holon that happen to contain that value.

The validation infrastructure determines subjects before Switchable obligation activation is applied. Relationship discovery
includes additions, removals, omitted successor memberships and affected inverse endpoints.
Features can add specialized prospective-membership inputs through shared preparation interfaces.
Those inputs are required for enabled consumers; discovering a subject does not require executing
its disabled evaluator. A supporting read alone does not schedule a holon or justify a whole-Space scan.

### 5.1 Reference identity and pending collections

The Commit reference contract preserves the version actually referenced. Staging a
successor does not replace the saved predecessor or alter references to it. An explicit staged
reference supplies that candidate's content; update ancestry does not merge definition identities.

Commit may separately prepare prospective relationship collections from actual pending changes,
including graph-only edits and required local inverses. Such collection preparation does not
substitute descriptor content or establish validity. The
[Commit reference contract](commit-validation-design-spec.md#33-exact-references-and-subject-identity)
states the detailed semantics. The
[closeout record](commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
preserves baseline enforcement and limits; the [implementation plan](commit-validation-impl-plan.md)
proposes infrastructure PRs; the [status register](validation-obligation-status.md) tracks obligation progress. Each check names its subject and required
supporting inputs; a supporting read neither schedules that holon's validation nor justifies a
whole-Schema scan. Schema cycles, subject-local cross-schema references, and local-Space key
uniqueness remain distinct obligations.

## 6. Rule applicability and implementations

`Constraints` communicates configured definitional invariants. `ValidationBindings` communicates
the remaining declarative rule applicability. Both effective collections may accumulate through
ordinary descriptor relationship semantics. Constraint applicability is declared by concrete
constraint types through `ApplicableToDescriptorTypes` and evaluated against the constrained
descriptor's `Extends` lineage. Malformed declarations remain independently blocking. Neither
effective collection enables enforcement by its mere presence.

| Policy and authored activation | Commit behavior |
| --- | --- |
| Always On | Enforce via registered or intrinsic route; Disabled on its schema holon is invalid |
| Switchable Rule or Constraint carrying Enabled | Locate compatible code, prepare required context and evaluate or block |
| Switchable Rule or Constraint carrying Disabled | Skip without lookup, evaluator-only preparation, evaluation or recording |
| Missing or invalid persistent state | Block as a declaration defect; never infer Disabled |
| Required registered execution without support | Block; implementation availability does not change authored activation |

The [Commit lookup contract](commit-validation-design-spec.md#5-read-activation-and-locate-implementations)
owns the detailed order. Rule keys select implementations; concrete Constraint type keys select
shared evaluators. Each configured Constraint carries its own state. All attachments to the same
exact obligation version share its state, but sharing an evaluator does not couple activation.

Above-PVL validation reuses shared effective-schema computation rather than
independently traversing inheritance per rule. The
[descriptor runtime](../core-runtime/descriptors/descriptors-design-spec.md#145-lightweight-provenance-and-validation)
provides the HolonType surface; candidate schema remains assessment-local and
preserves repeated declarations for diagnosis. Saved session projections do not
substitute for edited candidates. Construction itself is not a semantic
validation boundary, and minimal bootstrap/PVL prerequisites do not recursively
require the product they are preparing.

Implementation modes may include:

- built-in static Rust dispatch for the initial Commit capability;
- future Dance-mediated or WASM execution;
- diagnostic or advisory execution; and
- human or social review.

These modes describe the broader landscape. Commit currently specifies static release-defined
implementation lookup. Persistent Disabled on a Switchable Rule or Constraint skips enforcement
without advisory evaluation or result recording. Dynamic selection, caller
profiles and other engines are not introduced by that state.

An implementation mode must state its context requirements, determinism bounds, authority, and
evidence semantics. No mode may silently strengthen a result beyond what its available context
supports.

## 7. Dance and Promise Theory alignment

Validation aligns naturally with MAP's behavioral model without requiring every validation action
to be a Dance today.

- A `Constraint` describes and configures a definitional invariant.
- A `ValidationRule` describes a fixed or contextual condition to assess.
- A type's `Constraints` and `ValidationBindings` declare the corresponding commitments applicable
  to its governed subjects.
- A `ValidationImplementation` or future `Validate` Dance supplies a capability to enact that
  assessment in a particular layer.
- A durable validation-evidence holon, receipt, attestation, or governance decision can record evidence of the
  enactment.

This vocabulary clarifies the difference between a rule's semantic identity, an executor's
capability, and the evidence produced by execution. The Validation Extension Schema Specification
owns the corresponding schema model.

## 8. Results, evidence, and time

Commit validation uses transient runtime state and diagnostics to decide persistence. That state is
not automatically part of persisted holon content. Other layers may persist evidence when a
separate design establishes why it is useful and how it is interpreted.

Commit records findings for required assessments. Disabled Switchable obligations produce no
report or response records; query Rule and Constraint definitions to inspect their persistent
state. Acceptance does not certify an obligation that was skipped. Enabling a later definition
version does not retrospectively certify earlier data. Runtime implementation configuration and
exact authored activation versions remain distinct inputs, not a caller-controlled profile.

Possible durable evidence includes signed import reports, steward approvals, external audits,
publication certification, deferred-review completion, and dispute records. Receipt verification
can establish that an assertion was made over a particular input; it cannot establish semantic
correctness unless the receipt's acceptance rule is independently enforceable.

## 9. Evolution and focused follow-on designs

This architecture anticipates, but does not specify:

- Runtime Recognition design and implementation plans;
- dynamic `ValidationImplementation` activation and selection;
- Dance-based dispatch and multiple execution engines;
- reusable rule sets and future execution-selection policy;
- persisted validation evidence and receipts; and
- application, agreement, and social-validation integrations.

The architectural constraint is preservation of guarantee boundaries. A later design may reuse
rule identities or execution machinery, but it must not treat a Commit verdict as present-tense
recognition, treat recognition as a persistence gate, or treat social evidence as deterministic
peer admissibility.

## 10. Summary

MAP validation is layered and contextual. PVL establishes deterministic peer admissibility; Commit
Validation decides whether a staged Nursery may persist; Runtime Recognition decides whether a
current AgentSpace recognizes committed data; and agreement or social layers establish their own
distinct propositions.

`Constraint` identities and configuration, `ValidationRule` identities, `ValidationBindings`,
implementations, and results provide a common vocabulary across those layers. Focused
specifications—not this architecture document—define the algorithms and data contracts that
realize each guarantee.
