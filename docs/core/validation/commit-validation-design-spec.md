# MAP Commit Validation Design Specification

This specification defines how Commit Validation decides whether the holons staged in a
transaction may be persisted. It covers subject and obligation discovery, enforcement policy,
persistent activation, input preparation, evaluation and the final all-or-nothing Commit decision.
Checks assess each holon's data and permitted changes to the graph, including effects on related
holons; any finding rejects the complete workset before writes.

The [Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) define what
makes descriptors and holons valid; this document defines how Commit enforces those semantics.
DeleteHolon, storage/Integrity PVL and static schema verification retain their separate contracts;
section 2 explains their boundaries and how bootstrap and report-only assessment reuse Commit's
validation infrastructure.

> **Status:** Draft — target design
>
> This specification states intended semantics, not a claim of completed runtime delivery.
> The [closeout record](commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
> preserves the delivered baseline and its limits. The [implementation plan](commit-validation-impl-plan.md)
> proposes infrastructure PRs; the [status register](validation-obligation-status.md) tracks obligation progress.


## Contents

[Terminology](#terminology)

1. [Algorithm overview](#1-algorithm-overview)
2. [Validation triggers and scope](#2-validation-triggers-and-scope)
3. [Determine subjects and run Always On checks](#3-determine-subjects-and-run-always-on-checks)
4. [Discover obligations](#4-discover-obligations)
5. [Read activation and locate implementations](#5-read-activation-and-locate-implementations)
6. [Prepare evaluation inputs](#6-prepare-evaluation-inputs)
7. [Invoke implementations](#7-invoke-implementations)
8. [Collect results, decide and persist](#8-collect-results-decide-and-persist)
9. [Check catalogs](#9-check-catalogs)

Appendices: [implementation boundaries](#appendix-a-shared-implementation-boundaries),
[authority and invariants](#appendix-b-authority-and-invariants),
[conformance scenarios](#appendix-c-conformance-scenarios).

<a id="12-obligations-attachments-and-enforcement"></a>

<a id="foundation-checks-and-feature-obligations"></a>

<a id="12-foundation-checks-and-feature-obligations"></a>

## Terminology

The infographic shows how Rules and Constraints apply to subjects through attachments, how
policy and persistent activation determine which checks are required, and how implementations
are located. Read it from applicability through enforcement to assessment; the definitions below
explain each term.

![Validation terminology: obligations, attachments, enforcement policy, activation and implementation mechanisms](../media/validation-terminology-infographic.png)

Each check assesses a *subject*: a holon, property, value, array element, relationship occurrence
or directional relationship collection. Some obligations are **Always On**, because data cannot
be interpreted or safely changed without them. Others are **Switchable**: each is Enabled or
Disabled in its own Rule or configured Constraint definition, so enforcement can be delivered
feature by feature. A successful assessment establishes satisfaction only of applicable Always On
checks and Switchable obligations Enabled in the exact definitions used, within the assessed
scope. It makes no conformance claim about Disabled obligations.

**Obligation** is the collective term for a validation **Rule** or a configured **Constraint**:
both specify a requirement that a subject must satisfy. The term lets this specification discuss
both without repeating "Rule or Constraint". An obligation exists independently of whether its
enforcement is implemented or enabled. A Rule may be specified directly by the validation
algorithm with a stable diagnostic identifier; it need not have a `ValidationRule` schema holon.
A configured Constraint is an instance of a concrete `ConstraintType`, supplying configuration
where that family requires it.

**Attach** means to associate an obligation with a type through a schema relationship, declaring
that obligation applicable to subjects governed by the type. An **attachment** is that authored
relationship occurrence. A type attaches a Rule through `ValidationBindings` and a configured
Constraint through `Constraints`. Inheritance can make an attachment effective on descendant
types without authoring another occurrence. Attaching declares applicability; it neither
implements nor enables enforcement.

**Always On** and **Switchable** describe enforcement, for both Rules and Constraints:

| Enforcement | Meaning |
| --- | --- |
| Always On | Enforcement is required whenever the obligation applies. It cannot be disabled; implementation may use registered evaluation, an intrinsic check or a guarantee by construction. |
| Switchable | The persistent Enabled/Disabled property on the Rule or configured Constraint controls enforcement. An applicable obligation is evaluated when Enabled and skipped without recording when Disabled. |

A check is the execution that assesses an obligation. A declaration check on a configured
Constraint is distinct from evaluating that Constraint against a subject: the former can be
Always On while the latter is Switchable.

**Validation infrastructure** is the shared machinery for subject and obligation discovery,
input preparation, invocation and result collection. It executes Always On checks and manages
Switchable enforcement; infrastructure is not another enforcement category. A **consuming
feature** is a capability whose implementation plan drives delivery of the obligations it needs.

Obligation, Attach, attachment, Always On, Switchable, validation infrastructure and consuming
feature are explanatory architectural terms, not additional holon types, schema properties or
ontology-defined classifications. `ValidationRule`, configured `Constraint` holons,
`ConstraintType`, `ValidationBindings` and `Constraints` are the concrete schema concepts.
Enabled/Disabled is persistent enum data on Rule and configured Constraint holons. It is not a
registration field, a per-attachment override or a caller-selected runtime option. The exact
obligation version supplies its activation state. Enforcement policy, activation data and
implementation lookup are separate: a registration identifies code and its input requirements.
The Rule/Constraint distinction does not determine whether enforcement is Always On or Switchable.

**Implementation mechanism** describes how a requirement is satisfied, independently of its
enforcement policy. A registered evaluator is selected by lookup; an intrinsic check executes as
part of an algorithm; a guarantee by construction follows from the representation or reference
contract. None is a third enforcement policy. A construction guarantee needs no separate evaluator
call or placeholder registration: assessment relies on the supplying mechanism's contract.
DS-ENUM-003 is Always On and guaranteed by construction through exact-version interpretation.
If its historical Rule holon remains, it carries Enabled; absence of a dedicated handler does not
make the obligation unfinished, Disabled or unsupported.


Always On obligations represented by schema holons must carry Enabled. Disabled is invalid
configuration for them and blocks assessment; it never authorizes omission of the check. An
intrinsic Always On rule with no schema holon has no activation property to read. Always On
checks may use registered evaluation, an intrinsic check or a construction guarantee. Their
execution contracts specify the route, and assessment runs each check once. An applicable
Always On obligation requiring registered execution blocks if that implementation is unavailable.

**Always On obligations protect interpretation, operation legality, or invariants that other
supported operations rely upon unconditionally.** The catalog includes usable subject identity,
descriptor interpretation, lifecycle safeguards and acyclic Schema dependencies. Existing `DS-*` identifiers retain their diagnostic meaning. Historical bindings
can retain attribution without controlling whether an algorithm-required check is scheduled;
using a registration does not make its enforcement Switchable. Per-check policy assignments
remain explicit in the catalogs and interpretation guards, not inferred from the code's crate,
implementation route or presence of a schema attachment.

A Switchable obligation's attachment selects applicability. Its own activation property determines
whether to enforce it, and a registration locates its implementation when evaluation is required.

| Term | Meaning |
| --- | --- |
| Declared | The obligation has an identity, semantics and a subject scope. |
| Applicable | An effective attachment selects the Switchable obligation for the subject, or the validation algorithm requires the check. |
| Enabled | The Rule or configured Constraint carries the persistent Enabled value. Applicable Switchable enforcement is required; Always On enforcement cannot be switched off. |
| Evaluated | An assessment actually performed the check on a particular subject. |

Introducing a Switchable obligation requires its semantics, schema declaration, attachment and
an explicit persistent activation value, initially Disabled if enforcement is unfinished.
Registration and implementation can follow before activation. Activating it requires complete
subject discovery, a compatible implementation and required inputs, public-path acceptance and
rejection evidence, and an authored change to Enabled on the relevant Rule or configured
Constraint. Different configured Constraints of one concrete type can have different states;
sharing an evaluator does not couple their activation. Every effective attachment to the same
exact obligation version observes the same property value.

<a id="6-core-commit-validation-algorithm"></a>

## 1. Algorithm overview

![Commit validation algorithm](../media/commit-validation-algorithm.png)

[Scalable SVG version](../media/commit-validation-algorithm.svg)

Commit derives the live validation and node-persistence candidate set from the complete Nursery and
executes a fresh validation pass over every candidate. It prepares replacement validation state and
finding collections without altering operational errors and does not use prior `ValidationState`
to skip a candidate.

<a id="assessment-pass"></a>

### 1.1 Assessment algorithm

The pass proceeds in these stages. Subject order is deterministic, and this algorithm applies to
the complete live Nursery workset:

1. **Discover subjects and usable contracts.** Enumerate holons, properties, values, array elements,
   relevant aggregates, relationship occurrences and affected directional buckets, including empty
   buckets and inverse endpoints. Run Always On checks while resolving the exact identities,
   governing descriptors and lossless effective contracts. Supporting reads do not by themselves
   schedule unrelated subjects. Failure of required discovery or interpretation blocks assessment.
2. **Discover obligations and determine enforcement.** Read effective constraints and rule bindings
   for each subject, retaining exact obligation versions and provenance. Determine Always On or
   Switchable policy independently of implementation lookup, and read each schema obligation's
   persistent activation property. Missing or invalid activation data blocks; Disabled is not
   inferred from missing support. Skip explicitly Disabled Switchable obligations without recording them.
   For every obligation requiring evaluation, resolve its registered implementation, intrinsic
   route or construction guarantee; missing required support blocks. Discovery remains complete when obligations are Disabled.

3. **Prepare required evaluation inputs.** Prepare typed configuration, prospective selected
   relationship views and other bounded context consumed by enabled obligations. Staged
   descriptors, rules and configured constraints receive their own Always On checks and enabled Switchable checks.
   Do not substitute saved predecessors for staged definitions or impose whole-Schema scans.
   Missing required inputs block the affected enabled checks with explaining findings.
4. **Evaluate enabled obligations.** Check compatible placements and dispatch registered rules
   and constraint evaluators independently, with exact identities and contribution provenance.
   Disabled Switchable obligations are skipped without recording. Always On checks use their
   specified registered, intrinsic or construction mechanism and cannot be disabled by another obligation's state.
5. **Evaluate bounded aggregates.** Run enabled multi-subject checks over the prepared Commit-local
   view, including affected inverse buckets. Required unavailable authority produces a dependency
   or coordination finding. A deferred remote inverse does not by itself make local publication
   incomplete.
6. **Decide and persist.** Accept only when required Always On checks and enabled Switchable checks completed
   without findings. Any finding rejects the complete workset before writing. Ignore Disabled
   Switchable obligations without recording them. Replace validation state and
   findings together; a `Validated` observation means success under this assessment's activation
   configuration, not conformance to disabled obligations. Persist only this attempt's assessed
   workset. Entries committed by an earlier successful call are not revisited, and confirmed
   rollback leaves no committed prefix to resume.

Mutations may mark a prior observed result `ValidationRequired`. Commit does not use that state
to select or omit work. Aggregate checks may invalidate a previously `Validated` holon.

Resolving exactly one usable `DescribedBy` is an unconditional interpretation requirement.
Generic relationship-cardinality evaluation remains a separate Switchable obligation. Disabling
that evaluator cannot make an absent or ambiguous governing descriptor usable.

## 2. Validation triggers and scope

A trigger identifies the operation requesting validation and the workset it supplies. This spec
fully defines the Commit pipeline. Separate deletion, storage integrity and report-only assessment
contracts retain their existing boundaries; listing them does not route them through Commit.

| Trigger or execution path | Subjects and scope | Relationship to this algorithm |
| --- | --- | --- |
| Public Commit | Complete live Nursery, plus affected relationship and aggregate subjects | Runs the full pipeline before persistence; prior validation state never skips assessment |
| Core Schema bootstrap load | Designated first Space and manifest-selected Core graph in the bootstrap transaction | Uses the ordinary loader and Commit; bootstrap does not disable Always On checks |
| Report-only assessment | Caller-supplied candidate cohort and the affected subjects derived from it | Reuses assessment without installing validation state or persisting changes |
| `DeleteHolon` | Exact saved target under the separate immediate-deletion path | Not a Commit validation trigger; its semantic deletion design and possible future staging remain deferred |
| Storage/Integrity PVL and static schema verification | Their own storage operations or authored schema inputs | Independent checks; they neither dispatch Commit Switchable obligations nor replace this assessment |

Caller authorization is a separate Client Security concern. New triggers require an explicit
subject-selection and operation-result contract; they are not implied by a new evaluator.

<a id="52-validator-entry-points-and-verbs"></a>

### 2.1 Commit and report-only entry points

Function names in `holons_validation` use these verbs:

| Verb | Meaning |
|---|---|
| validate | Decide and install each candidate's `ValidationState` and findings. Only the Commit entry validates. |
| assess | Record findings and observations into a `ValidationCollector`. Never decides an outcome or mutates a subject. |
| evaluate | Apply one configured constraint to a subject ([Invocation contracts](#71-typed-invocation-and-implementation-routes)). |
| dispatch | Invoke the registered handler for an effective validation binding. |
| require | Reject invalid caller input with an operational error; records no findings. |
| prepare / construct | Build assessment-scoped inputs, such as DescriptorPackages. |

The public entry points share one assessment path:

```rust
/// Assesses the complete candidate set, then installs every candidate's outcome.
pub fn validate_commit_candidates(
    context: &Arc<TransactionContext>,
    candidates: &[StagedReference],
) -> Result<CommitValidationReport, HolonError>;

/// The same assessment without installation: report and observations only.
pub fn assess_commit_candidates(
    context: &Arc<TransactionContext>,
    candidates: &[StagedReference],
) -> Result<CommitAssessment, HolonError>;
```

An assessment reads only through ordinary bound references and its
[assessment-scoped DescriptorPackages](#61-assessment-scoped-descriptorpackages). It holds no mutable
staging state, binding catalog, or unbounded remote resolver.

Validation alone replaces `StagedHolon.validation_state` and `StagedHolon.validation_findings`.
After the whole assessment succeeds, it installs each candidate's new state and identity-only
finding set together through the controlled `holons_core` replacement operation. An operational
error abandons the assessment without installing anything; operational errors stay separate from
findings.

Within an assessment, `assess_holon`, `assess_property`, `assess_value`, and `assess_relationship`
each receive only the subject and bounded context stated in
[Subject contracts](#31-subjects-and-dependency-direction). Context flows downward: an assessment
appends findings to the collector and never navigates to or mutates its parent subject.

The aggregate phase, `assess_prospective_relationships`, receives a distinct, read-only
`ProspectiveLocalRelationshipView`. Commit constructs that view from Commit-local snapshots and
normalized staged deltas; relationship assessments do not construct it themselves.

<a id="14-non-goals-and-deferred-work"></a>

### 2.2 Scope exclusions and deferred triggers

This capability does not define:

- Runtime Recognition inputs, recognition outcomes, activation, or governance protocol;
- cross-Space inverse reconciliation, conflict resolution, or repair;
- dynamic or extension-loaded rule executors;
- persisted validation evidence, receipts, rule sets, or generic profiles; or
- descriptor-independent PVL and Integrity callback behavior.

Runtime Recognition remains distinct: it establishes whether a current AgentSpace recognizes data
under its current activation and governance state. It is temporal, revocable, AgentSpace-specific,
and does not reinterpret immutable Commit validity.

<a id="3-determine-subjects-and-run-foundation-checks"></a>

## 3. Determine subjects and run Always On checks

Subject determination is infrastructure behavior. It finds what may be affected before looking at
Switchable obligation activation. Intrinsic identity, structure and interpretation checks run as part of this
step. Later sections describe obligation lookup and evaluator-specific preparation.

<a id="4-validation-subjects-and-dependency-direction"></a>

### 3.1 Subjects and dependency direction

Architectural validator contracts use standard MAP reference or wrapper types at subsystem
boundaries. Rust implementations may borrow those wrappers internally, but raw `&Holon` and parent
pointers are not the validation contract. The precise staged-holon wrapper may be selected by the
Commit runtime; it is represented below as `StagedHolonHandle`.

| Validator | Subject | Required inputs | Must not depend on |
|---|---|---|---|
| Holon | `StagedHolonHandle` | `HolonDescriptorReference`, Commit context | property/value parent context |
| Property | one effective property and optional value | `PropertyTypeReference`, property subject | containing holon |
| Value | one populated value | `ValueTypeReference`, value subject | containing property or holon |
| Relationship | one declared occurrence | `DeclaredRelationshipTypeReference`, local occurrence scope | wider source-holon state |
| Relationship collection | one affected declared directional bucket, including an empty bucket | exact relationship identity and bounded source/bucket scope | a populated occurrence as a prerequisite for discovery |
| Multi-hop | bounded occurrence pattern | prospective Commit-local view | state outside the committing cell's authority |

<a id="foundation-subject-discovery"></a>

<a id="32-foundation-subject-discovery"></a>

### 3.2 Infrastructure subject discovery

The validation infrastructure enumerates live staged holons, effective properties (including absent values),
populated values and array elements, relevant Schema aggregates, relationship occurrences and
affected directional collections. Relationship discovery includes additions, removals, omitted
successor memberships and affected inverse endpoints, even when an endpoint holon is not staged.
It identifies subjects independently of whether their Switchable obligations are enabled. Empty
collections remain subjects; disabled cardinality does not excuse omitting their discovery.

Discovery also identifies saved types whose [navigation vocabulary](#prospective-navigation-vocabulary)
a pending `SourceOf` change affects, directly or through inheritance, even when neither the type nor its
instances are staged. Descendant discovery needs an explicit scope and completeness contract; it does
not imply an unbounded schema scan.

Discovery retains exact source, occurrence, descriptor and target identities, bucket scope,
change provenance and the reason an endpoint is affected. It supplies these through shared
preparation interfaces. Evaluator-specific construction of a prospective selected collection,
additional reads or aggregate context can arrive with a feature. Those inputs are required only
for enabled consumers and are prepared before evaluation. Discovery does not select arbitrary
versions, scan an entire Space or schedule unrelated holons simply because they were read as
evidence. Missing facts required for infrastructure discovery block assessment; unavailable
specialized context blocks an enabled consumer, not a disabled obligation.

The implementation plan records the unfinished relationship-discovery delivery. This design
requires the shared mechanism without requiring all relationship evaluators to be enabled.

The subject-specific contracts below describe the semantics of enabled Switchable obligations.
Always On identity, structural and interpretation checks remain unconditional. Reusing a shared
descriptor computation does not change which category owns a finding.

An opaque subject path may accompany a lower-level input for diagnostics. It conveys provenance; it
does not provide an upward navigation dependency.

Each executed configured constraint receives its constraint instance, concrete constraint type,
subject-specific input, and only the execution context it requires. Each executed non-constraint
rule receives its identity, selected binding occurrence, subject-specific input, and only the
execution context required for that rule. A representative conceptual shape is:

```text
RuleInvocation<Subject>
  rule: ValidationRuleReference
  binding: optional occurrence of ValidationBindings (absent for algorithm-selected Always On rules)
  subject: Subject
  execution_context: Subject-appropriate context

ConstraintInvocation<Subject>
  constraint: ConstraintReference
  constraint_type: ConstraintTypeReference
  subject: Subject
  execution_context: Subject-appropriate context
```

<a id="prospective-reference-semantics"></a>

### 3.3 Exact references and subject identity

Descriptor traversal uses ordinary bound references. A saved reference names its exact saved
version; an explicit staged reference names that staged candidate. Publishing a successor does not
replace the predecessor, redirect references to it, or change its effective descriptor contract.
No universal saved-source-to-staged-successor replacement index or descriptor content selector is
part of assessment.

For example, let `Book v1` be a saved HolonType descriptor and `Title v1` a saved PropertyType
descriptor, connected by `Book v1 -[InstanceProperties]-> Title v1`. This relationship is
definitional (`IsDefinitional: true`) and Version-bound (`target_binding: Version`). Staging or
committing `Title v2` leaves that occurrence targeting `Title v1`; assessment of Book's saved
contract continues to use `Title v1`. To adopt `Title v2`, the caller must explicitly change the
`InstanceProperties` occurrence to reference it. Because this membership change is definitional,
it publishes `Book v2`. If both successors are staged together, Book's staged successor must
explicitly reference staged `Title v2`; after Commit, the saved `Book v2` occurrence targets the
saved `Title v2` version.

Definitional status and target binding govern separate decisions. Changing a non-definitional
relationship's membership can instead be graph-only work against the existing source version.
A Version-bound occurrence still names its specific target until explicitly changed; publishing
the target's successor alone does not retarget it. The approved fixed-association inverses
Owns, IsInteriorOf, HasSpaceProfile and Instances are Lineage-bound; DescribedBy, declared Space associations and
VariantOf remain Version-bound. LineageReference never substitutes an unstated staged successor. See
[target binding](../type-system/relationship-constraints-design-spec.md#target-binding).
Descriptor traversal preserves the actual references for `DescribedBy`, `Extends`, ValueTypes,
constraints, validation bindings, rule-family descriptors, and ownership as well.

Four identities serve different purposes:

| Identity | Meaning |
| --- | --- |
| Candidate | One transaction-local staged candidate, identified by its own temporary ID, including no-op and graph-only candidates. |
| Definition/version | One exact saved version or version-producing staged candidate. No-op and graph-only candidates retain their saved source's definition identity. |
| Lineage | The logical holon across its versions and branches, established by staging constructors and saved lineage metadata. |
| Key | The complete semantic key, without the pool's version qualifier; equal keys do not establish definition or lineage identity. |

Contract products, visited sets, dependencies, and provenance preserve exact definition identities.
Candidate-associated findings and pending relationship inputs retain their candidate identities;
sharing an immutable saved-definition product must not install one candidate's pending snapshot as
another candidate's content. Mutable references remain compatible with the active transaction.
Contribution provenance retains the actual member and its declaring descriptor.

`stage_new_version` retains the source lineage even when the key changes. `stage_new_holon`
(`stage_new`) and `stage_new_from_clone` establish new lineages even when keys match. After cloning,
`stage_new_version` replaces the copied `Predecessor` with a reference to the exact saved source,
consistent with `versioned_source_id`. The latter records the saved baseline, not necessarily the
lineage root, and does not confer identity equivalence. Recording ancestry does not itself force
publication or add a new predecessor edge to a graph-only saved source.

Repeated candidate IDs reject without overwriting pool entries. Distinct candidates
remain enumerable for diagnostics, but two derived from the same Space-qualified
exact saved source violate the [one-candidate staging invariant](../transactions/transactions-design-spec.md#one-staged-candidate-per-exact-saved-source),
regardless of NoAction, graph-only or successor-producing disposition. Preserve the
original retained work; do not merge or hide its peer. Independent clones and
candidates from different exact saved versions remain distinct, even within one
lineage. Saved reads and immutable descriptor products do not consume staging slots.

A prerequisite exists only where an identified check consumes an input from an actual definition.
An unrelated finding on that definition does not create one. An invalid staged successor does not
become a prerequisite of a consumer referencing its saved predecessor solely because they share
ancestry. A saved governing definition is assumed to have been validated at publication; reading it
does not revalidate it. An explicitly referenced staged definition supplies its own products to its
consumers, and its own findings reject Commit independently. Each prerequisite needs a stated check
and reason, rather than being inferred from discovery alone. A Commit containing an invalid staged
candidate rejects as a whole without reinterpreting another candidate's saved contract. Blocking
follows the [readiness and blocking](#36-interpretation-guards-and-blocking) rules.

<a id="candidate-conflicts-and-preparation-failures"></a>

### 3.4 Candidate conflicts and preparation failures

Commit enforces the [one-candidate staging invariant](../transactions/transactions-design-spec.md#one-staged-candidate-per-exact-saved-source)
independently of caller construction. Group update candidates by Space-qualified exact saved
source identity, not by key or common lineage root. Distinct candidates from the same exact
source within this transaction produce blocking candidate findings before any node/link write.
Reject even apparently compatible/disjoint edits, empty deltas, NoAction candidates and mixed
graph-only/successor dispositions; retained host work or reconstructed inputs do not bypass it.
Repeated appearances of the same candidate identity do not create a second distinct candidate.

Common ancestry alone does not make candidates from different exact saved sources conflicting
replacements. Different transactions may independently stage the same source; this local check
neither prevents cross-transaction branches nor reconciles them. Other constraints, including
prospective affected-bucket conflicts, continue to apply to otherwise permitted candidates.
Findings remain deterministic and identify the involved candidates; no multi-snapshot composition
or independent staging-conflict protocol is introduced.

A required input that cannot be read remains an operational assessment failure, preserving prior
outcomes. Missing semantic prerequisites encountered through bound references produce the
applicable blocking findings. Assessment performs no independent Core-anchor discovery and has no
assessment-wide missing-anchor or same-key-anchor-ambiguity error. Independent lookup APIs retain
their own specified behavior; this does not authorize choosing arbitrary content for them.
Split bootstrap uses saved references and explicitly staged definitions without source/successor
identity equivalence. The source/successor distinction remains exact: the single staged candidate is not an implicit
replacement for reads of its saved source. This does not permit duplicate candidates from that
same source within one transaction.

<a id="core-role-recognition"></a>

### 3.5 Core role recognition

**Keys identify roles and select implementation handlers. Relationships supply the definitions
that are interpreted.** Assessment recognizes Core roles on definitions reached through bound
references, without resolving a catalog of Core definitions ahead of subject preparation.

Version-bound relationships supply exact immutable definitions. A staged successor never
substitutes for a saved predecessor. Lineage identity is derived from exact references; recognizing
that identity does not select a version to interpret. Existing references retain their
definitions. Explicitly referenced successors are assessed using their own content, under the
supported implementation semantics. Versioning a Core definition alone is not a rejection reason.

Role recognition reads a definition's **record key**, through its bound reference. For a saved
reference this explicitly bypasses the cached `smart_property_values` key; staged and transient
references read their own records. A cached link key is not an interchangeable source without a
separately established construction invariant. Malformed required keys and failed record reads
retain their operational errors.

Structural diagnosis records each lineage member's key alongside its exact reference, once per
diagnosis. Small predicates over that diagnosed, ordered lineage answer whether it contains a Core
role and return the actual member with that role. The subject's own key answers whether it *is*
that role. These propositions remain distinct: a descendant whose lineage contains
`TypeDescriptor` is a descriptor, but is not itself the `TypeDescriptor` root. This adds no parallel
inheritance implementation or closure cache. Exact definition identity remains authoritative for
products, caches, cycle detection, findings, provenance, and ordinary definition comparisons;
key equivalence is confined to these Core-role and handler-selection decisions.

The following consumer/input matrix replaces independently discovered readiness identities while
retaining the products and checks they serve. The former names identify migration inputs, not
additional runtime services. The `ReadinessContext.kinds`, `.contracts`, and `.constraints` fields
are expanded into their constituent roots below.

| Former input or consumer | Check served | Input reached through bound references |
| --- | --- | --- |
| `DescriptorKindRoots.type_descriptor` | DS-STRUCT-004/005; descriptor classification; DS-KIND-003 root exception | Diagnose the subject lineage once. For a completed parented lineage (`len > 1`), require a terminal member keyed `TypeDescriptor`; an ordinary unparented holon remains structurally valid. Separately reject a `TypeDescriptor`-role member with local parents. Classify by lineage containment; apply the root exception only to the subject's own key. |
| `DescriptorKindRoots.holon_type` | DS-KIND-004 default category | When no instance-kind anchor applies, require the fixed `HolonType.TypeDescriptor` role in the governing lineage. |
| `DescriptorKindRoots.meta_type` | Meta-type classification; DS-KIND-005 | Recognize `MetaTypeDescriptor.HolonType` in the governing lineage. |
| `DescriptorKindRoots.meta_holon_type` | DS-KIND-004 root category | Independently require `MetaHolonType.MetaTypeDescriptor` in the root subject's governing lineage. Never derive this expectation from the describer the root already selects. |
| Nearest instance-kind anchor and its describer | DS-KIND-001/002/004 | Keep the ordered lineage walk, local `DefinesInstanceTypeKind`, and the anchor's actual describer reference. Category compatibility here uses exact definition identity. |
| `ContractKindRoots.property`, `.relationship`, `.value` | DS-CONTRACT-004 | Recognize `PropertyType.TypeDescriptor`, `DeclaredRelationshipType.RelationshipType`, or `ValueType.TypeDescriptor` in each member's lineage after its kind anchor, retaining member identity. |
| `ConstraintDeclarationRoots.type_descriptor`, `.constraint_type` | Structural diagnosis of constraint types; concrete constraint-type classification | Diagnose the actual constraint type's lineage with the `TypeDescriptor` termination/root roles and require the `ConstraintType.HolonType` role. Concreteness still requires `IsAbstractType` false. |
| `ConstraintDeclarationRoots.bounded`, `.cardinality`, `.unique_items` | Constraint-family classification | Recognize the four bounded families (`StringLengthConstraint.ConstraintType`, `BytesLengthConstraint.ConstraintType`, `NumericRangeConstraint.ConstraintType`, `ItemCountConstraint.ConstraintType`), `CardinalityConstraint.ConstraintType`, and `UniqueItemsConstraint.ConstraintType` in the actual constraint type's lineage. Configuration checks are unchanged. |
| `ReadinessContext.schema`, `.rule` | Schema and Rule subject classification; Schema ownership | Recognize `Schema.HolonType` or `Rule.HolonType` in governing lineages. Check an actual owner's describing lineage for the Schema role. Constraint instances also require Rule ownership through their `ConstraintType.HolonType` classification. |
| `ReadinessContext.universal` | Abstract-descriptor exemption in `MinimumApplies` | Use the actual `MetaTypeDescriptor.HolonType` member in the subject's governing lineage and its effective contract, retaining exact member identities and provenance. Prepare only for descriptor subjects and reuse by exact meta-type definition identity. |
| `ReadinessContext.values`; `BindingRoots` rule, family, declaring-descriptor, level, and route entries | Binding compatibility, native-kind checks, and dispatch | Keep the transaction context; select static registration metadata by the encountered rule's key. Check the actual rule describer, declaring descriptor, level, and native kind. No independently resolved rule-identity comparison remains. |
| Required-anchor inventory and anchor-lineage evidence | Interim successor prohibition | No replacement input: there is no anchor-inventory scan or prohibition. Retain exact predecessor/successor interpretation. |
| Cross-schema dependency binding (DS-SCHEMA-002) | Component/Rule subject applicability and dependency declaration | Classify Components by `TypeDescriptor` in their subject lineage and Rules by `Rule.HolonType` or `ConstraintType.HolonType` in their governing lineage. Read exact ownership and dependency evidence only for applicable subjects, as described below. |

For the universal contract, construction prepares the actual meta-type ancestor's effective
property and relationship member inputs. If multiple governing-lineage members carry the
`MetaTypeDescriptor.HolonType` role, the nearest member in self-first order supplies this contract.
Identity-set assembly may be deferred only if it uses those prepared inputs and adds no schema-side backend reads. Minimum enforcement consumes the
prepared descriptor-classification flag; it does not rewalk classification. `IsAbstractType` is
read lazily, at most once per subject, and only when it decides whether a minimum applies. A missing
or malformed value then leaves applicability unestablished: grant no exemption, report a finding if a
required member's minimum depends on it, and continue independent checks. A failed read remains operational. An ordinary holon
carrying that property gains no exemption. A universal member remains required by exact identity;
a distinct category-specific member with the same name remains category-specific. Without a
meta-type-role member, no abstract exemption applies: minimum enforcement fails closed.

DS-SCHEMA-002 applicability is established by subject classification, independently of successful
ownership resolution. Components supply `ComponentOf`; Rules supply `RuleOf`. Each requires
exactly one valid Schema owner, whose governing lineage contains `Schema.HolonType`. Missing,
multiple, invalid, or malformed ownership retains the `SchemaOwnership` finding; it never turns
a Component or Rule into a non-applicable subject. Other subjects are non-applicable. Dependency
evidence consists of the subject's authored references, the exact owners of the source and reached
definitions, and the source Schema's direct declared dependency on each foreign owning Schema.
Owning Schemas and referenced definitions supply evidence, not additional validation subjects.
No whole-Schema membership scan or lineage-head discovery is implied. How declared dependencies
are represented remains an open design question tracked in
[map-holons #836](https://github.com/evomimic/map-holons/issues/836). The Rule's persistent activation
status and priority remain in the
[implementation plan](commit-validation-closeout.md#c3-source-binding-and-dependencies).

<a id="diagnostic-consequences"></a>

#### 3.5.1 Diagnostic consequences

- An absent Core no longer causes an assessment-wide “bootstrap or upgrade the Core Schema”
  error. An encountered missing `DescribedBy` produces `NoDescriptor` / `MissingDescribedBy`;
  a parented lineage that lacks the required terminal role produces DS-STRUCT-004. An unrelated
  missing Core rule does not prevent validation.
- Assessment has no same-key-anchor ambiguity because it never selects an anchor by key. This
  does not merge same-key definitions or change independent Query/loader lookup contracts.
- An unknown bound rule, or an enabled one without implementation, reports
  `UnsupportedValidationRule` even when its describer is missing or ambiguous, because dispatch
  eligibility is checked first.
- An abstract descriptor with a valid governing lineage that lacks the meta-type role receives
  DS-KIND-005 and may also receive DS-PROP-001 for missing category members: the abstract minimum
  exemption is unavailable. Defective or missing governing lineages still block dependent checks.
- Required reads retain operational failures, including unreadable referenced definitions,
  malformed commitment keys, and failed backend reads. These failures preserve prior outcomes;
  they are not converted into semantic findings.

<a id="recognition-boundaries"></a>

#### 3.5.2 Recognition boundaries

1. **Impersonation and Core corruption.** An authored definition with a Core role key is recognized
   as that role. Schema-authority defenses are outside this contract; shared schemas and rules are
   expected to be established through future TrustChannel agreements.
2. **Core upgrade compatibility.** Mixed Core versions are interpreted exactly. There is no check
   for a single consistent Core version in a Space or for a successor's content remaining within
   supported handler semantics. Recognition alone does not make an arbitrary Core upgrade supported.
3. **Stable role keys.** Core role keys are stable vocabulary. Renaming one requires an upgrade
   protocol, which is not defined here.
4. **Multi-Space recognition.** Recognition through another Space's `ExternalId` and authority to
   version those definitions remain outside this contract until multi-Space design is settled.
5. **Dependency-check coverage.** DS-SCHEMA-002 remains part of the target design; its delivery
   and persistent-activation evidence are recorded in the implementation plan linked above.
6. **Effective-specification representation.** The planned EffectiveDescriptor representation
   requires reconciliation with [descriptor semantics §4.2](../type-system/descriptor-semantics-rules.md#42-effective-specification).
   It must represent the existing computed semantics without changing them implicitly. That
   representation reconciliation is separate from role recognition.

<a id="readiness-and-blocking"></a>

### 3.6 Interpretation guards and blocking

**A check proceeds when its required inputs have a defined, usable interpretation. An unrelated
finding does not block it. An applicable Always On or enabled Switchable assessment that cannot complete
is accounted for by a finding on the affected candidate or by an explicitly scoped aggregate finding.**

Examples involving Switchable rule findings below assume those Rule holons carry Enabled.

Commit decides atomically: any finding rejects the complete assessed candidate set before any write
([Assessment algorithm](#11-assessment-algorithm), step 6). A staged governing definition's own finding
therefore prevents persistence of every holon it describes without blocking those holons' checks.
Blocking an otherwise assessable consumer does not strengthen that rejection; it only replaces the
consumer's own findings with a less specific one. Atomic rejection is the final safeguard, not a
substitute for complete coverage. It cannot compensate for an omitted obligation, a lost aggregate
finding, or an ambiguous contract interpreted arbitrarily.

**Usability is decided by explicit interpretation guards.** Effective products are lossless and
retain invalid declarations, so successful construction does not establish usability. Guards are
ordinary conditions over prepared facts, not a dependency scheduler:

- An unresolvable or ambiguous governing contract blocks the subject's contract-dependent checks.
  Examples are a missing or multiple `DescribedBy`, a malformed `Extends` lineage, and a
  contract-wide ambiguity such as conflicting declarations of one member name.
- An unusable member contract blocks that member's operations. For example, a property without
  exactly one usable `ValueType` blocks that property's value assessment; other properties
  continue.
- An unusable binding or constraint declaration is checked independently of evaluator activation.
  Disabling subject evaluation does not excuse an invalid declaration. Discovery and remaining
  enabled evaluations continue where their required interpretation is usable.

A guard never resolves a conflict by choosing one contribution, such as the first matching name.
Where recovering further diagnostics would require substantial machinery, conservative local
blocking is acceptable, provided it is accounted for.

**Ownership alone does not block assessment.** A Schema's own failure, such as a DS-SCHEMA-001
dependency cycle, is reported on that Schema and rejects Commit; its staged Components and Rules
continue their own checks. A `SchemaOwnership` defect belongs to the member's own ownership
declaration: it is reported on that member, whose other checks continue. A check that consumes
Schema evidence states the condition it requires. A dependency cycle and an unreadable or ambiguous
dependency set are distinct conditions.

**Mutual description needs no readiness order.** Checks consume products and usable facts, not
other definitions' validation results. A peer's later finding does not invalidate an earlier check
that consumed the peer's usable product, and no post-hoc dependent blocker is added. A check that
genuinely requires another check's result is recorded as an explicit prerequisite with its reason.

**Saved supporting definitions are trusted, not revalidated.** A consumer applies the guards it
needs to interpret a saved definition. Independently required supporting-contract checks may also
report semantic defects without making the saved definition a full validation subject. Those
findings reject Commit even when consumers can continue; interpretation guards determine which
consumer operations are blocked. Reached constraints and bindings still follow the fail-closed
rules of [Invocation contracts](#71-typed-invocation-and-implementation-routes) and
[Obligation discovery](#4-discover-obligations). Commit does not
establish that a saved definition satisfies rules introduced after its publication; retroactive
assessment of saved data is outside Commit.

Retrying unchanged inputs cannot repair an immutable saved contract. Recovery requires a corrected
successor and explicit reference changes along the governing path that needs the correction.
Publishing a successor alone does not retarget existing references.

**Accounting.** Every applicable Always On or Enabled Switchable assessment completes or has
a finding. Disabled Switchable obligations are skipped without recording:

- One finding may explain several checks blocked by the same unusable input.
- An existing finding on the same candidate that already accounts for the failure is sufficient.
  For example, `NoDescriptor` explains why descriptor-dependent checks did not run.
- When the cause is reported only on another definition, the affected candidate receives its own
  blocking finding naming that cause. Otherwise an incompletely assessed candidate could be marked
  `Validated`.
- An inapplicable check is not blocked. An absent optional value requires no finding because
  value evaluation does not apply.
- Disabled Switchable obligations require no result or record. Missing activation, unusable
  infrastructure inputs and unavailable implementation/context for required checks still block.

**Errors are classified by condition, not by where they arise.** Malformed authored data produces
a finding. A missing prepared fact that preparation should have supplied is an implementation
error. A failed required read is an operational failure that preserves prior outcomes. None of
these is converted into another category merely because of the code path that raised it.

<a id="interpretation-guard-inventory"></a>

#### 3.6.1 Interpretation-guard inventory

This inventory defines the check/prerequisite contract. Each guard names the usable fact a
consumer needs, the scope it blocks, and the finding that accounts for it. The following
classifications apply to conditions diagnosed during governing-contract and effective-schema
preparation. Classify by defect, not diagnostic code: one code can describe both contract-wide
and member-local defects.

| Defect condition | Classification and consumer behavior |
| --- | --- |
| Distinct property or relationship definitions claim the same effective name; a member lacks a usable name | Direct Always On contract-vocabulary guard. Block dependent traversal; never select a contribution. Attribute one `DS-BIND-001` finding per populated colliding property name to the historical `UniquePropertyMemberBinding` identity, naming descriptors and owners, without requiring a binding or dispatch for Switchable obligations. If the subject populates no colliding name or another vocabulary defect prevents interpretation, retain the generic blocker. Historical bindings never gate rejection or cause duplicate checking. Independent checks continue. |
| A concrete property has zero or multiple authored `ValueType` targets, or its target cannot be interpreted as a ValueType | Member-value guard. Block only that property's value checks; requiredness and sibling checks continue when their own inputs are usable. |
| A property or declared relationship member has an incompatible descriptor category | Member guard. Do not interpret that member as the expected category. Other members continue if the vocabulary remains unambiguous. |
| A declared relationship member lacks exactly one usable `SourceType` or `TargetType` | Relationship-member guard. Report DS-CONTRACT-003 for each defective endpoint. Block checks consuming that endpoint; independent checks continue. |
| A navigation-only relationship member's applicability cannot be determined from its `SourceType` | Vocabulary guard. Block the vocabulary checks that need it. It is not a DS-CONTRACT-003 finding, because the member is not part of the effective contract. |
| Repeated exact contributions or inherited redeclaration, with otherwise unambiguous interpretation | Semantic guarantee. Preserve every contribution and report the violation without blanket consumer blocking. Any resulting name ambiguity is handled by the vocabulary guard. |
| Duplicate, unnamed, or wrong-category Dance/Command/navigation entries | Preserve the existing vocabulary violation. Block only consumers needing the affected lookup or category; property/value checks do not depend on that vocabulary. |
| Unusable kind designation, requiredness, or universal-member identity | Interpretation guard for the checks requiring that fact. Do not invent defaults or broaden abstract-member exemptions; retain independent checks. |

Preserve the existing effective-contract checks for saved governors as assessment-scoped
supporting-contract checks, including semantic guarantees that do not block consumers. When these
checks find defects in a saved governor that is not itself a staged assessment subject, retain the
single generic aggregate finding, "Saved governing contract has invalid effective member
definitions", once per exact saved governing definition per assessment. Do not expand it into the
detailed DS-CONTRACT findings. This preserves the existing rejection guarantee without scheduling
full revalidation of the saved definition.

Retain the prepared defect facts internally to determine which consumer operations remain usable;
the generic aggregate finding itself does not block consumers. If a candidate's assessment is
incomplete, also supply its explaining finding unless one already accounts for it. Candidates whose
required inputs remain usable receive no additional blocker. Staged-definition diagnostics retain
their candidate/contribution attribution. Removing broad propagation does not remove these delivered
rejection guarantees; changes to these guarantees require an explicit design amendment.

| Guard | Required usable fact | Scope blocked | Accounted for by |
| --- | --- | --- | --- |
| Governing descriptor | Exactly one `DescribedBy` | The subject's descriptor-dependent checks | `NoDescriptor` on the candidate |
| Governing lineage | Valid `Extends` lineage of the governor | The subject's contract-dependent checks | One blocking finding on the candidate naming the governor |
| Contract ambiguity | No contract-wide conflict, such as conflicting declarations of one member name | The subject's contract-dependent checks | One blocking finding on the candidate naming the governor; the defect classification above determines scope |
| Member value contract | Exactly one usable `ValueType` for a consumed property | That property's value checks | The existing per-property finding |
| Rule implementation lookup | Required execution has a compatible registered or intrinsic route | That obligation | Missing required support: `UnsupportedValidationRule`; incompatible required dispatch: `IncompatibleValidationBinding`. Disabled Switchable obligations skip lookup and evaluation. |
| Constraint declaration | One usable concrete ConstraintType, applicable attachment, valid configuration and explicit persistent activation | The defective contribution and dependent checks | Always On declaration findings apply regardless of subject-evaluator state; Disabled does not excuse malformed data. |
| Constraint subject evaluation | Always On or Enabled configured Constraint has compatible support and required context | That obligation | Missing required support: `UnsupportedConstraintType`; unavailable context: dependency/coordination finding. Disabled Switchable Constraints skip without recording. |
| Schema ownership | None for member checks | Nothing beyond membership grouping | `SchemaOwnership` on the member |

An undescribed constraint attachment is an authored defect, not an operational read failure.
Record a subject-side `UnresolvedLocalDependency` naming its declaring descriptor and continue
independent assessment. The constraint declaration's own finding does not replace that blocker.
Backend acquisition failures still abort assessment.

### 3.6.2 Structural validity and minimum applicability

**DS-CONTRACT-003 requires structural usability only.** The
[kernel definition](../type-system/descriptor-semantics-rules.md#ds-contract-003-structural-usability-of-effective-member-definitions)
requires usable, unambiguous interpretation fields and references in an effective member view.
Category compatibility (DS-CONTRACT-004) and Constraint applicability/configuration
(DS-CONSTRAINT-002/003) have separate checks; reuse their results without duplicate evaluation
or findings. DS-STRUCT-006 and DS-KIND-001–005 likewise remain separate Always On requirements.

A relationship endpoint is usable when it selects exactly one type descriptor whose own `Extends`
lineage is structurally valid. An abstract type descriptor is an admissible endpoint. An ordinary
holon, or a descriptor with an invalid lineage, is a DS-CONTRACT-003 violation. Whether an occurrence's
actual source and target conform to those endpoints is DS-OCC-002, a separate Switchable obligation.

Broader [member-definition conformance](../type-system/descriptor-semantics-rules.md#511-member-definition-conformance)
is not part of DS-CONTRACT-003. A property or relationship descriptor is assessed as a holon
under its own describing meta-type. The normal orchestrator discovers and selects its value,
endpoint, collection and Constraint obligations using their respective policy and activation.
DS-CONTRACT-003 neither invokes that conformance process as an unconditional subcheck nor
substitutes a catch-all finding for an obligation's actual attribution.

For example, a member definition selecting a usable string ValueType and a well-formed Disabled
length Constraint can pass structural usability even if the actual string violates that bound.
Commit skips the length evaluation without recording. It still rejects missing interpretation
facts or malformed Constraint configuration through the applicable Always On checks. Structural
usability is not a claim of full conformance.

**DS-CONFORM-002 computes Always On `MinimumApplies(H, M)`.** Use the
[kernel predicate](../type-system/descriptor-semantics-rules.md#ds-conform-002-member-specific-minimum-applicability)
for ordinary holons, concrete descriptors and abstract descriptors, using exact member identities. An ordinary holon cannot gain an
abstract exemption by carrying `IsAbstractType`. The result determines whether a member minimum
applies; it does not independently compare values or count targets, and it does not activate
another obligation. True does not make an optional member required; false exempts only a
presence/lower-bound test, not upper bounds or other conformance checks. Missing classification
facts block dependent work rather than supplying an exemption.

Actual required-property presence and relationship minimum evaluation follow the underlying
Rule or configured Constraint's policy and state. A Disabled Switchable obligation remains skipped
even when the applicability predicate is true. Always On structural requirements such as a usable
`DescribedBy` remain mandatory through their own checks. An abstract exemption cannot suppress
those requirements, and a missing exemption cannot reactivate a Disabled minimum obligation.
Disabling `RequiredPropertyPresence` therefore stops presence findings but keeps the DS-CONFORM-002
finding for an `IsAbstractType` value that leaves a required member's applicability undecidable.

Shared value and array execution paths have no single enforcement policy. Prepare Always On
interpretation facts, then select each actual value, kind, element or constraint check by its own
obligation. Sharing code, descriptor products or a diagnostic prefix cannot change that policy.

<a id="fixed-authored-relationship-preparation-invariant"></a>

### 3.7 Authored relationship declaredness

Independently authored relationship occurrences must belong to the source's effective declared
contract. Before candidate persistence, Commit checks every nonempty authored relationship
collection on every live candidate, independently of touched-name persistence scope. Names absent
from that contract, including inverse names, produce blocking
`RuleViolation { code: "UndeclaredRelationship" }` findings with a relationship subject identifying
source, name, and target. This check requires no target-contract or materialized inverse-index
inference and is not controlled by `ValidationBindings`.

The source descriptor is resolved for both this check and ordinary conformance assessment. Missing
or ambiguous descriptors retain `NoDescriptor`; other assessment errors preserve prior outcomes.
Preparation and conformance findings are accumulated before replacement outcomes are installed.
Loader assembly may preserve invalid input until this common boundary. A rejected invocation
writes no candidate nodes or relationships, and sources retain actionable findings for correction.
Required inverse persistence is derived internally from declared occurrences, never independently
authorized by this check. See [transaction semantics](../transactions/transactions-design-spec.md#8-semantic-cloning-and-staging).

<a id="8-holon-validation"></a>

### 3.8 Holon subjects

Holon Validation is governed by `D(H)`, the staged holon's governing descriptor. It evaluates
whole-holon rules and orchestrates downward delegation; it does not make property or value rules
depend on the holon itself.

Its Switchable rules include, when applicable and enabled:

- instantiability of the governing type;
- rejection of populated properties not represented by the effective instance contract; and
- other whole-holon commitments of `D(H)`.

After its own rules, the Holon Validator enumerates the effective property contract, including
absent properties, and separately enumerates declared relationship occurrences.

<a id="9-property-validation"></a>

### 3.9 Property subjects and contextual value selection

Property subjects use the kernel's [property declaration semantics](../type-system/descriptor-semantics-rules.md#23-relationship-specific-cycle-policy),
[property conformance](../type-system/descriptor-semantics-rules.md#55-property-conformance), and
[contextual ValueType resolution](../type-system/descriptor-semantics-rules.md#contextual-valuetype-resolution).
Those sections own concrete-property leaf restrictions, requiredness and default typing.

Commit prepares a property identity, its concrete PropertyType descriptor and an optional value.
Shared core resolves the contextual ValueType using the bound holder before constructing this
narrower subject; the property evaluator receives no containing holon. For a present value,
Commit creates the narrower Value Validation input using that resolved type. An absent optional
property enters no value evaluation.

Prepared packages supply the facts to shared resolution without successful EHD construction or
a read of the field's actual value. `DefaultValueConformance` consumes the same shared target
and delegates to ordinary value assessment. Missing, ambiguous or unusable dependencies retain
their attributed findings and operational failure distinctions; Commit cannot fall back to
BaseValue's broad contract.

When enabled, `PropertyValueConformance` (`DS-PROP-002`) dispatches for execution evidence and
binding-compatibility proof. It records no independent findings in scalar value validation.
The fixed property traversal records `UnresolvedLocalDependency` for a populated property without
exactly one usable authored `ValueType` or usable contextual resolution. The contextual value
descriptor governs the value. This selection is distinct from inherited property-member
contributions in a HolonType contract, whose repetitions and conflicts retain their evidence.
Enabled native-kind rules own representation mismatch findings; the shared attachment traversal
evaluates configured Constraints carrying Enabled through compatible registrations. The property
handler repeats neither. Value-constraint findings use the canonical
`PropertyValueConformance` identity as `rule_key` whether or not its handler is bound; binding
neither activates nor suppresses evaluation.

<a id="10-value-validation"></a>

### 3.10 Values and array elements

Value Validation is governed by the contextual ValueType supplied by shared core resolution.
It receives the resolved ValueDescriptor and value, not authority to rediscover the holder or
reinterpret DefaultValue semantics. It assesses intrinsic validity of the value for that type,
including native `BaseValue`/`ValueType` kind compatibility and configured value constraints
whose configured Constraint holons carry Enabled. Enum membership and other fixed type semantics remain rules or descriptor-kernel
algorithms where they are not configured constraints.

Native-kind handlers own kind compatibility; the fixed attachment traversal owns configured
constraint evaluation over the actual `BaseValue`. Ordinary instance fields and descriptor fields
use this same path. A value-kind mismatch produces a result and prevents type-specific evaluation
for that value, as described in [Invocation contracts](#71-typed-invocation-and-implementation-routes).

Array values follow the [Value Array contract](../type-system/value-array-design-spec.md#descriptors-and-validation).
A populated array is flat, homogeneous and non-empty. Its exact selected ElementValueType governs
each scalar element; shared preparation retains that descriptor, effective element constraints
and enum membership without per-element schema derivation. The shared value path discovers array and element obligations and evaluates those with enabled
registrations, including native kind, ItemCountConstraint and UniqueItemsConstraint checks. It
preserves order and duplicates unless an enabled constraint rejects them. Element findings retain their indexed
ArrayElement paths and contribution provenance. Absent optional arrays enter no value evaluation;
array defaults use ordinary contextual ValueType resolution and the same checks.

Validation never converts a string to an enum, an integer list to bytes, or an incompatible array
to another native kind. Source parsing supplies explicit native representations before descriptor
attachment; descriptors assess their conformance. Evaluation performs no backend acquisition or
new schema derivation. A required native-kind failure or unsupported enabled constraint remains blocking;
array support does not imply array key interpolation or general array query operators.

Array representation and non-emptiness are checked whether `PropertyValueConformance` is unbound,
Enabled or Disabled. Its identity on those findings is attribution only. Populated values and elements
are always traversed, because that is how independently Enabled native-kind Rules, enum membership
and Constraints are discovered.

If a native-kind Rule is Disabled and the value has the wrong kind, a required `EnumTokenMembership`
or Constraint has nothing it can evaluate. That check blocks with `UnresolvedLocalDependency` rather
than passing silently.

**Open question:** whether array representation and non-emptiness should be cataloged as Always On
obligations with their own identity, or remain intrinsic safeguards attributed to
`PropertyValueConformance`. Their behavior does not depend on the answer.

A Value Validator does not know which property holds the value or which holon owns that property.

<a id="11-relationship-validation"></a>

### 3.11 Relationship occurrences

Relationship Validation is governed by the resolved `DeclaredRelationshipType`. Its subject is one
declared occurrence plus the bounded local occurrence context required by its rule. It evaluates
declaredness unconditionally; endpoint compatibility, ordering, duplicate policy, configured
constraints and other Switchable commitments follow persistent activation.

It does not assume that inverse occurrences have already been persisted. Rules that need more than
one occurrence use the Multi-hop Relationship Validation scope.

Cardinality consumers follow [effective cardinality constraint consumption](../type-system/relationship-constraints-design-spec.md#effective-cardinality-constraint-consumption).

<a id="selected-post-commit-target-and-candidate-validation"></a>

### 3.12 Affected targets and candidate validation

Assess prospective inverse cardinality on the target version selected for its lineage after the
proposed Commit. Superseded versions keep historical evidence but are not independently assessed
for effective inverse cardinality; a lineage selecting no target has no selected target subject
for that assessment. Preserve affected targets in scheduling so selection is established rather
than assumed. Existing sibling branches can leave an ancestor selected or produce no applicable
target under the shared resolution rules.

Every staged candidate still receives applicable content and structural validation, even if it
will not be selected. This is a scope rule for effective inverse cardinality, not a general
permission to skip candidate validation or violate declared content/structural commitments.

<a id="binding-aware-inverse-anchor-scope"></a>

### 3.13 Binding-aware inverse anchor scope

Use the same applicability rule as ordinary combined exact-version/root navigation. A forward
Version occurrence contributes its inverse at the exact target; a forward Lineage occurrence
contributes at the normalized target root. The latter's inverse cardinality is assessed over
root-addressed effective membership, not independently against empty successor buckets.
Descriptor contracts provide the constraints and validate actual metadata agreement; navigation
need not acquire descriptors to classify retrieved evidence.

Construct the prospective view with committed occurrences, proposed additions/removals and
derived inverses, including copied declared relationships on successors. Determine applicable
source-lineage selection for the proposed publication, including existing branches; then apply
exact participation filtering or the approved fixed-association invariant before counting.
Preserve genuine occurrence multiplicity and assess coincident root/exact anchors once. Do not
use a saved-only registry determination in place of prospective inputs. Required evidence or
coordination failures remain failures, not absence.

For Lineage-bound Orders / Version-bound OrderedBy, a new Order successor inherits the same
root-addressed assessment scope without copying inverse links or requiring a Person successor.
Its empty exact bucket alone is not an ExactlyOne violation. Two effective participating Person
lineages, or none where one is required, still violate that constraint. Version-forward inverse
constraints retain exact-target scope.

<a id="omitted-successor-membership-and-inverse-minima"></a>

### 3.14 Removed predecessor targets remain affected

For declared Variants and inverse VariantOf, staging E3 from E2 initially copies its V1 target.
Removing V1 explicitly leaves V1 in the affected inverse assessment even though E3's final
collection omits it. If V1 remains the selected target, prospective selection chooses E3, and
V1's exact inverse evidence contains
only E1/E2, its effective VariantOf is empty. ExactlyOne rejects that proposed publication before
writes. Scheduling must preserve removed predecessor targets; no physical E3 inverse addition
is necessary to identify that obligation. Historical inverse evidence remains intact. This is
the same general prospective mechanism used for inverse maxima, with no enum-specific evaluator.

<a id="retraction-aware-affected-relationship-discovery"></a>

### 3.15 Retraction boundary and stored occurrence evidence

Supported relationship removals must satisfy the Always On
[removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety):
identify the exact effect, establish saved evidence and authority, preserve lifecycle legality,
prepare paired effects and retain atomic retry semantics. Reuse the separately attributed
lifecycle checks rather than report duplicate findings. Unsupported or ambiguous removals refuse
before writes. This is distinct from evaluating endpoint, collection and cardinality obligations
against the prospective result, each under its own policy and persistent activation. Removing the
last member can be physically unambiguous yet violate an Enabled minimum Constraint; disabling
that Constraint never permits a forbidden fixed-membership change or an ambiguous deletion.

**Deferred proposal.** Staged retraction through Commit and its bounded discovery/assessment
adapter are not accepted validation requirements. The [investigation draft](../transactions/issues/staged-retraction-through-commit-draft.md)
needs further review. Existing DeleteHolon remains outside this gate as stated in section 2; no new
retraction candidate, coupled-write protocol or activation prerequisite is introduced here.
Selected-target inverse assessment for the supported create/update/relationship-occurrence
workset remains distinct from that future deletion design. Valid observed Delete evidence still
affects saved resolution; that does not imply staged deletion is implemented or required now.

Prospective input preparation uses stored_related_holons / all_stored_related_holons for the
underlying exact graph, together with explicit staged deltas and derived effects. It does not
substitute related_holons navigation results for authored or historical occurrence evidence.
Preserve relationship properties, physical anchors and occurrence provenance through preparation;
the shared prospective assessment owns subsequent selection/counting and required errors.

For saved input acquisition, validation consumes the internal stored-evidence form of the runtime
fetch path: extended FetchedRelationship supplies stored members, aligned direction/own-binding/
paired-forward-binding/target-root facts and physical bucket context. This is the same retained
evidence on cold fetch and cache hit, not access to private cache implementation state. Public
stored-read collections remain unchanged. Required saved navigation metadata failures propagate;
do not recover every candidate's root through record hydration merely because the public
collection omits internal facts. Other validation may still require exact records. Combine these
facts with authored staged state and prepared derived effects before prospective selection/counting;
never substitute ordinary resolved navigation or fabricate staged LinkTags. The
[runtime handoff contract](../core-runtime/runtime-shared-types.md#relationship-read-apis-and-occurrence-metadata)
owns the internal evidence boundary.

<a id="7-obligation-discovery-activation-and-evaluation"></a>

<a id="7-mandatory-constraint-evaluation-and-validation-binding-dispatch"></a>

## 4. Discover obligations

For each subject, discover the effective attachments through the shared descriptor runtime.
Preserve inherited contributions, exact identities and declaring provenance. Attachments establish
applicability, not enabled state. Known historical Always On identities are recognized without
requiring Switchable obligation registrations or running Always On checks twice.

<a id="3-terms-and-relationship-model"></a>

### 4.1 Schema relationships and effective contributions

`Constraints` is the additive declared relationship from an applicable type to configured
constraint holons. `ValidationBindings` is the additive declared relationship from an applicable
type to compatible non-constraint `ValidationRule` holons.

```text
Applicable Type —Constraints→ Constraint
Applicable Type —ValidationBindings→ ValidationRule
```

The generic relationship contracts are Core-owned. An attachment is declared on the actual
applicable type, not generically on `TypeDescriptor`. Its ordinary effective relationship surface
carries inherited commitments. Constraint applicability is validated from the concrete constraint
type's `ApplicableToDescriptorTypes` targets and the constrained descriptor's `Extends` lineage;
malformed attachment remains a descriptor/schema self-conformance invariant.

Semantic validation consumes shared descriptor-runtime effective products. For
HolonType instance schemas, EffectiveHolonDescriptor supplies the inherited
collections and lookup surface; candidate projections remain assessment-local.
Constraint and binding access must not create a separate lineage walk per rule.
Their lightweight declaring-origin evidence comes from the same accumulation.
Repeated candidate targets remain repeated so validators can reject local
duplication and ancestor redeclaration. Validated schema is trusted to be unique;
construction and reads do not deduplicate or rerun semantic validation.

The internal kernel primitives continue to serve non-Holon descriptor categories
and minimal construction/bootstrap prerequisites. This does not widen
EffectiveHolonDescriptor to represent effective PropertyType or RelationshipType
specifications. All such consumers reuse prepared lineages/products as applicable.
The [descriptor runtime contract](../core-runtime/descriptors/descriptors-design-spec.md#145-lightweight-provenance-and-validation)
owns acquisition and evidence reuse; descriptor-independent PVL remains separate.
Navigation vocabulary reports permitted outbound schema references, not populated
constraint or binding targets and not an authorization grant.

The **governing descriptor** is the descriptor whose effective commitments govern a particular
validation subject. The **prospective Commit-local occurrence collection** is the bounded
relationship view for buckets whose writes are owned by the cell and source chain executing
Commit. The relationship-persistence specification owns this authority boundary.

The validation infrastructure discovers effective `Constraints` and `ValidationBindings` for every affected
subject independently of activation. Attachments make Switchable obligations applicable;
their own persistent activation controls Switchable enforcement. Always On checks remain
mandatory through their specified registered, intrinsic or construction mechanisms. A rule binding is never required to discover a constraint.

### 4.2 Non-constraint validation rules

A rule is a schema holon with a stable identity, a describing rule-family type and defined
semantics. The applicable type authors `ValidationBindings` to that rule at the intended family
root. Effective relationship accumulation supplies inherited bindings. An unbound Switchable rule
is not applicable. The binding carries no constraint-parameter overrides.

The encountered rule key selects its Switchable obligation registration. The schema declaration and attachment
remain ordinary exact-bound holons and relationships; a matching key does not prove definition
identity, authority or version equivalence.

### 4.3 Configured constraints

A concrete constraint type defines a parameterized invariant. A configured constraint is an
instance described by that type and supplies the configuration, such as a length bound. An
applicable value or relationship type attaches the configured instance through `Constraints`.
The configured instance, its concrete type and the declaring descriptor all remain identifiable.
Inherited constraints retain their contributions; no validation-rule binding is required to
discover them. The concrete type key, rather than the configured instance's name, selects the
evaluator registration.

<a id="74-constraint-declaration-assessment"></a>

### 4.4 Validate declarations independently of activation

Declaration assessment checks whether constraint declarations are well formed. It is separate
from subject constraint evaluation and never requires an evaluator: a well-formed attachment whose
constraint type has no subject evaluator passes declaration assessment.
Explicit Disabled on a Switchable configured Constraint skips its subject evaluation without recording.
`UnsupportedConstraintType` is reserved for missing required implementation support
for an Always On or Enabled subject evaluation. Declaration checks themselves remain Always On checks.

| Check | Route | Subject |
| --- | --- | --- |
| `DS-CONSTRAINT-001` inherited-obligation preservation | Always On declaration check; retains the historical `InheritedValueConstraintNonRelaxation` identity for attribution | Constrained descriptor |
| `DS-CONSTRAINT-002` attachment applicability | Always On declaration check; registered or intrinsic route as specified | Constrained descriptor |
| `DS-CONSTRAINT-003` configuration validity | Always On declaration check; registered or intrinsic route as specified | Configured constraint holon |

Assessment consumes prepared package contributions through exact bound references, without
saved-source substitution. It covers configured constraints reached through descriptor
attachments and staged constraints owned by a Schema without an attachment. Schema scope organizes
the results; it does not enumerate every Schema member or revalidate unstaged saved definitions.
A reusable dependency-owned constraint is checked once in each relevant Schema scope, and
declaration assessment never changes `RuleOf` or `ComponentOf` ownership.

Preservation compares selected constraint identities and their original declaring descriptors,
not local intervals. A broader local contribution is valid when the inherited obligation is
retained. Configuration checks cover declared parameter membership, the family-specific
non-negative bounds and conditional inclusivity defined by `DS-CONSTRAINT-003`, the cardinality
exception, and presence-only uniqueness. Requiredness and native-kind checks of the constraint's
own contract remain with ordinary subject validation.

Findings use one Schema-scoped collector, never a candidate's collector. The first encounter of a
configured constraint emits findings against that constraint, even when it is reached through
another descriptor; later encounters reuse the result. Before outcomes are installed, findings are
routed by structured subject identity to the corresponding live staged candidate. Findings without
a staged subject go to the response carrier. Attribution does not depend on candidate order, and
the whole Schema collector is never installed on the candidate that encountered a constraint first.

`DS-CONSTRAINT-003` parameter membership and `DS-PROP-003` may both report the same populated
undeclared parameter. Both findings are retained without cross-rule deduplication; neither check
executes twice.

A malformed but readable declaration produces findings, and dependent attachment checks report
blocking findings where needed. An operational read failure invalidates the whole assessment. A
corrected retry builds a fresh scope from the referenced saved versions and explicit staged
candidates.

Declaration observations count effective attachments visited (`constraint_attachment_count`) and
distinct configured constraints checked (`constraint_declaration_count`). Neither increments
`effective_constraint_count`, which counts subject evaluation only.

### 4.5 Resolved obligation references

An effective constraint is represented as its typed occurrence, rather than as reconstructed
descriptor-property parameters. It retains the configured instance and contribution provenance
needed for diagnostics. An effective rule binding is represented as a typed occurrence rather than
as an unqualified rule reference. It retains rule identity and binding provenance; it does not
carry constraint parameter overrides.

```rust
pub struct ResolvedValidationBinding {
    pub rule: ValidationRuleReference,
    pub declaring_descriptor: HolonDescriptorReference,
}

pub struct ResolvedConstraint {
    pub constraint: ConstraintReference,
    pub constraint_type: ConstraintTypeReference,
    pub declaring_descriptor: HolonDescriptorReference,
}
```

Activation belongs to the exact Rule or Constraint version, not to an occurrence. Assessment reads
it once per exact definition and shares it with every occurrence that references that version. The
prepared evidence retains a missing or malformed value as a defect, because an Always On obligation
is still enforced when its authored value is defective.

<a id="5-resolve-feature-registrations"></a>

<a id="5-resolve-switchable-obligation-registrations"></a>

## 5. Read activation and locate implementations

Applicability, enforcement policy, activation data and implementation lookup answer different
questions. Attachments or the algorithm select applicable obligations. The policy says whether
an obligation is Always On or Switchable: the runtime names its Always On Rules, and every other
Rule, configured Constraint and configured KeyRule is Switchable. Its schema holon's persistent activation property
supplies Enabled/Disabled. A registration identifies an implementation and its compatibility
and preparation requirements; it does not enable or disable anything.

Read policy and required activation data before evaluator-only preparation. Missing
or malformed activation is a declaration defect that blocks acceptance, and an operational failure
while reading it aborts assessment. Neither defaults to a value. A Disabled
Always On obligation is invalid configuration. A well-formed Disabled Switchable obligation
is skipped without recording, implementation lookup or evaluator-only inputs.
For an Always On or Enabled Switchable obligation, resolve the implementation mechanism and block
if required support is absent. A declared construction guarantee requires no separate lookup or call. Missing implementation never implies Disabled.

A registry is a static Rust mapping, populated in source and compiled into the runtime release.
It is not a schema catalog, activation store or alternate definition resolver. Adding a holon
or a function does not automatically populate it. An Always On obligation can use either registry
when its execution contract calls for registered dispatch; intrinsic checks may execute directly.

| Registry | Lookup key | Entry | Implementation selection |
| --- | --- | --- | --- |
| Rule implementation registry, exposed by `registration` | Encountered rule key | `RuleRegistration` | Typed handler, descriptor-product route or Schema aggregate handler |
| Constraint evaluator registry, `StaticConstraintRegistry` | Configured Constraint's concrete type key | `ConstraintRegistration` | Subject-compatible typed evaluator shared by configured instances |

### 5.1 Registration types and static population

```rust
/// Runtime representation of the persistent enum property on a Rule or Constraint.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ObligationActivation {
    Enabled,
    Disabled,
}

pub struct RuleRegistration {
    pub implementation: Option<RuleImplementation>,
    pub level: SubjectLevel,
    pub family: CoreDefinitionRole,
    pub declaring: Option<CoreDefinitionRole>, // when attachment provenance is required
    pub native_kind: Option<BaseValueKind>,
    pub code: &'static str,
    pub applicability: SubjectApplicability,
}

pub struct ConstraintRegistration {
    pub implementation: Option<StaticConstraintEvaluator>,
    // Subject/context compatibility and preparation requirements accompany this entry.
}

/// Implementation metadata only; policy and persistent activation are read separately.
fn registration(name: CoreValidationRuleName) -> Option<RuleRegistration>;

impl StaticConstraintRegistry {
    pub fn lookup(
        type_key: &ConstraintTypeKey,
    ) -> Option<ConstraintRegistration>;
}
```

Registrations can serve Always On and Switchable obligations. They contain implementation routes,
subject/family compatibility and preparation demand, not activation state. An entry without a
compatible implementation cannot satisfy an obligation requiring evaluation. Disabled obligation
definitions can exist before entries are authored; the explicit schema value supplies the skip
decision, not the absence of an entry. A registration can also record `GuaranteedByConstruction`.
That entry describes the guarantee and is not required to establish it. An `implementation` of
`None` means only that no implementation is available.

Exact bound references establish which Rule or Constraint version is being assessed. A matching
key selects code only; it proves neither definition identity nor authority. The concrete type
selects a shared Constraint evaluator, while each configured instance supplies its own activation
and parameters. The shared pure literal evaluators remain independently usable by QueryCore;
Commit's treatment of an obligation does not change another consumer's validation contract.

<a id="73-introduction-activation-and-acceptance"></a>

<a id="73-coverage-and-staged-delivery"></a>

### 5.2 Activation and introduction contract

**Introducing a Switchable obligation** requires defined semantics, subject scope, a Rule or
configured Constraint holon with an explicit persistent activation value, and its intended
attachments. An unfinished implementation is represented by Disabled on that holon. Do not remove
intended attachments or use missing state or implementation to represent Disabled.

**Activating a Switchable obligation** requires:

- Complete affected-subject discovery within its supported scope.
- A compatible registered implementation and complete preparation of its required inputs.
- Public-path evidence of valid acceptance, invalid rejection and blocking on unavailable inputs.
- An authored change to Enabled on the relevant Rule or configured Constraint, adopted through
  ordinary schema/reference versioning. All effective attachments to that exact obligation
  version use the same state. Other Constraints sharing its concrete type retain their own state.

**Acceptance** requires every applicable Always On and Enabled Switchable obligation to complete
without findings. Disabled Switchable obligations are ignored during subject evaluation: no
observation, finding, count or response item is created for skipping them.
Missing discovery, invalid activation data or unavailable support for required evaluation blocks.
An explicitly Disabled Switchable obligation may defer implementation lookup; this is an authored
decision, never an inference from a missing registration.

An assessment uses activation from the same exact Rule or Constraint versions as its semantic
inputs, including an explicitly referenced staged definition. It must not substitute a latest
saved activation value, a process-local registry flag or a per-request override. Changes to
activation are ordinary persistent schema-data changes governed by existing authoring and
versioning contracts. Merely changing implementation availability does not alter those values.
Enabling an obligation does not retrospectively certify or migrate earlier data.

**Existing lineages retain their versioned activation.** A successful Commit establishes
satisfaction of applicable Always On checks and the Switchable obligations Enabled in the exact
definitions used, within its assessed scope. Under
[governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity),
a holon's successors retain its first-published exact descriptor version. They therefore retain
the activation values reached through that descriptor's unchanged exact obligation references.
Publishing an Enabled successor of a Rule or Constraint does not make existing references select
it, and publishing a new descriptor does not retype existing holon lineages.

For example, descriptor D0 references Disabled Constraint C0, and H0 is first published under D0.
Publishing Enabled C1 and descriptor D1 referencing C1 does not change H0's governor. A successor
H1 still uses D0/C0 and skips C0. A new lineage first published under D1 uses C1. No migration or
retyping mechanism is defined here; enabling a new schema release is not a global switch for
existing lineages. The [persistent-space readiness decision](validation-obligation-status.md#7-long-running-persistent-space-readiness)
tracks which obligations must already be Enabled before production lineages are established.

Always On requirements remain mandatory independently of those data changes. A schema holon
representing one must carry Enabled; Disabled produces an invalid-declaration finding. This does
not decide whether its implementation is intrinsic or registered, or change their policy assignments. A guarantee by construction, such as DS-ENUM-003, requires
no separate evaluator or lookup.

<a id="activation-diagnostics"></a>

**Activation diagnostics.** A missing or malformed value, or Disabled on an Always On Rule, is a
defect of the obligation. Two findings cover it, one for each assessment scope. Declaration assessment
reports the defect on the obligation itself; subject assessment reports it on each subject that relies
on the obligation. An Always On Rule is still evaluated for that subject; a Switchable obligation is not. Either can occur without the other: an unattached obligation blocks no subject, and a subject
that reaches a defective saved Rule is blocked without that Rule being assessed as a candidate.

| Finding | Scope | Reported on | Once per |
| --- | --- | --- | --- |
| `RuleViolation` with code `InvalidObligationActivation` | Declaration | A staged Rule, Constraint or KeyRule, attached or not, and any other Constraint whose declaration is assessed | Exact definition per assessment, then copied to each candidate that represents that same exact definition |
| `UnresolvedLocalDependency`, naming the obligation and its declaring descriptor | Subject | A subject that reaches the defective obligation | Candidate and exact obligation version, not each property, value, array element or duplicate binding |

Candidates that only depend on the definition never receive a copy of its declaration finding.
Versions that share a semantic key are reported separately. Other findings on the same holon, such
as a missing required property or an invalid configuration, are kept. When a Constraint's declaration
defect already explains why a subject's check is blocked, no activation blocker is added for that
Constraint. A failed read remains an operational error and is never reported as a defect.

**Configured KeyRules** carry activation through the Rule contract. It governs Commit enforcement
only: KeyRule selection, strategy recognition, key composition and `DS-KEY-006` uniqueness do not
depend on it. An Enabled effective KeyRule is necessary for
[`DS-KEY-005`](../type-system/descriptor-semantics-rules.md#ds-key-005-key-presence-and-value) to apply, but it does
not by itself make that obligation applicable or supply an implementation.

Declaration validity and subject discovery remain required even when Switchable enforcement is
Disabled. The infrastructure plan and status register record delivery of this target model.

<a id="72-effective-validation-bindings"></a>

### 5.3 Lookup for rule bindings

Discover the exact Rule and binding provenance. Read its activation as required schema data and
resolve enforcement policy independently of implementation lookup. A well-formed Switchable Rule
with Disabled is skipped without recording or evaluator-only role preparation. A missing state is an invalid declaration, not Disabled.

A Switchable rule evaluated from an existing descriptor product still needs an Enabled binding. For
example, `ConcreteDescribingType` (`DS-CONFORM-001`) reports nothing for a subject whose governor does
not bind it, although the product that would reveal the violation is available.

For an Enabled Switchable Rule or an Always On rule requiring registered execution, use its key
to find the implementation. Missing registration or implementation produces
`UnsupportedValidationRule`. Verify required family, subject level, native kind and declaring
provenance before dispatch; incompatibility produces `IncompatibleValidationBinding`. These
checks happen after state discovery, before evaluator-only reads or invocation.

Always On rules can be scheduled intrinsically without an attachment. Their registered invocation
must support algorithm-selected identity and an optional binding, rather than fabricate an
attachment. Historical bindings and reused descriptor products never cause a second evaluation.
If a rule has an intrinsic route, the absence of an unused registry entry is not a failure.

<a id="71-effective-constraints"></a>

### 5.4 Lookup for constraint attachments

Discover each configured Constraint's exact identity, concrete type, activation, subject and
declaring provenance. Assess readable declaration structure, applicability and configuration
independently of subject-evaluator activation. Then:

1. A well-formed Switchable Constraint carrying Disabled is skipped without recording, evaluator
   lookup or evaluator-only preparation. Its declaration and discovery checks remain mandatory.
2. An Enabled Switchable or Always On Constraint selects an implementation by concrete type.
   Missing required registration or compatible evaluator produces `UnsupportedConstraintType`,
   retaining both configured-instance and concrete-type identities.
3. Prepare complete bounded inputs and evaluate. Missing context or an authoritative inability to
   complete required assessment blocks; a violation rejects Commit.

Two Constraints of the same concrete type can use the same evaluator with different persistent
activation values. All effective attachments to one exact configured Constraint share its value;
no attachment overrides it. Configured-instance activation is distinct from evaluator availability
and does not change intrinsic declaration safeguards or the evaluator's other consumers.

### 5.5 Compatibility and missing registrations

The sequence is discovery and declaration checks, policy and persistent state, then required
implementation lookup and compatibility, followed by preparation and invocation. Unknown state
never falls back to Disabled. Missing support blocks Always On or Enabled evaluation. An explicitly
Disabled Switchable obligation is skipped without implementation lookup, evaluation or recording.

Required rule compatibility failures retain `IncompatibleValidationBinding`; unavailable rule
and Constraint implementations retain `UnsupportedValidationRule` and `UnsupportedConstraintType`.
An intrinsic Always On path needs no registry entry unless its own execution contract requires one.
Always On obligations using registration follow the same lookup guarantees as other required
execution. Policy never selects code, and registration never overrides persistent activation.

## 6. Prepare evaluation inputs

Discovery prepares the identities, contracts and usable facts required by the validation infrastructure.
After policy and activation are read and required implementations resolved, consumers declare
any specialized input demand. Only a required binding that is also compatible with its placement
creates demand; Disabled obligations and incompatible bindings do not. The following contracts govern reuse, retention
and prospective relationship context without introducing another resolver or descriptor cache.

<a id="assessment-scoped-descriptorpackages"></a>

### 6.1 Assessment-scoped DescriptorPackages

A DescriptorPackage is a prepared runtime contract rooted in one HolonType descriptor.
It owns the organization of that type's effective validation contract, with bound
HolonReferences as its domain leaves. Supporting definitions and semantic products
are shared within one assessment. Package closure, Commit candidate membership, and
Module membership are independent boundaries.

Assessment proceeds through construction, package validation, and instance validation.
Preparation exercises ordinary descriptor accessors for the facts required by active consumers.
Descriptor-runtime acquisition owns inheritance resolution and reuse. Acquiring a descriptor
constructs its complete supported payload; consumer demand selects descriptors and additional
validation facts, not partial public payloads. Packages retain bound references, structural
diagnoses, interpretation facts, parsed evaluator parameters, and validation-specific projections.
They do not provide a second acquisition authority or inheritance implementation. Contribution
provenance and required schema inputs remain available through preparation. Each prepared input
has a named consumer; reaching a definition does not by itself make it a preparation target. Discovering a constituent's governing definition does not
itself schedule that constituent's validation. Construction retains malformed inputs for diagnosis
rather than treating construction as acceptance: effective products are lossless and may contain
invalid declarations, so a successfully constructed product does not establish that a consumer can
use it (see [Readiness and blocking](#36-interpretation-guards-and-blocking)). Construction follows actual saved
or staged references; common update ancestry does not select different descriptor content.
Ordinary instance relationship targets do not recursively become package members.

Structural lineage diagnosis precedes acquisition for candidate definitions. Cycles and multiple
inheritance parents found by that diagnosis produce attributed findings and scoped guard facts;
acquisition does not proceed through the unusable lineage. This guarantee does not convert other
descriptor construction errors into findings. Required backend failures remain operational errors. Bootstrap recursion breaks and reuse of diagnosed lineages remain supported by the shared
kernel; validation does not implement an alternative derivation path.

An assessment-owned index organizes packages by the identity of the referenced root. This index is
separate from the shared descriptor registry. Saved versions and version-producing staged
successors remain distinct, even when they share a semantic key or
ancestry. Discovery registers in-progress entries before visiting dependencies; in-progress and
constructed entries remain distinct. Construction state is not a readiness or acceptance state.
Whether the assessment organizes products as per-definition packages or as one aggregate is an
implementation choice. Shared products never establish validity outside their assessment. A
corrected retry constructs fresh assessment state and recomputes required pending relationship
collections. TransactionContext owns candidate-product reuse and retirement under the descriptor
specification's [frozen validation scope](https://github.com/memetic-activation-platform/map-dev-docs/blob/e97e31a/docs/core/core-runtime/descriptors/descriptors-design-spec.md#1481-frozen-validation-scope).
Preparation begins inside that scope. Eligible saved Session products remain reusable under their
own registry contract. Reuse is decided per reference: saved identities may restore registered
products, and staged candidates always compute candidate-local products, whether or not the
assessment affects a Schema (see the descriptor runtime
[reuse contract](../core-runtime/descriptors/descriptors-design-spec.md#148-commit-registry-transport-and-guest-acquisition)).
Queries need no package or prior Commit and retain ordinary reference behavior.

Construction retains resolved names and exposes local effective-contract lookup so
validation does not rediscover schema structure through general relationship enumeration.
Staged authored relationships remain inspectable, including undeclared names.

Required saved relationship sets are prepared through the existing reference/cache
architecture. Completeness is per requested name, including known-empty collections;
unrequested names are not implicitly complete. Matching malformed links fail as on a
narrow read; unrelated malformed links must not introduce additional failures. Membership
retrieval remains separate from target hydration. The service's fetch/freshness policy is
preserved. Required content stays resident and schema inputs stay stable throughout the
assessment. This guarantee belongs to preparation/cache ownership, not to a change in
HolonReference lazy resolution. Packages are semantic products, not another raw cache.

After construction, package validation and instance validation require no schema-side
backend relationship queries. Reads of ordinary instance data remain separate. This
contract includes descriptor holons assessed as validation subjects.

Discovery edges are not validation prerequisites, and membership in a Schema does not create a
prerequisite by itself. Checks consume prepared products and usable facts rather than other
definitions' validation results, under the [readiness and blocking](#36-interpretation-guards-and-blocking)
rules. Mutually describing definitions therefore need no group-readiness order or provisional
acceptance of peers: a peer's later finding rejects Commit without invalidating a check that
consumed the peer's usable product. A check that genuinely requires another check's result must be
identified as an explicit prerequisite. Assessment order is deterministic. Semantic inheritance and
Schema dependency cycle rules remain independently enforced.

Validation outcomes cover only the delivered validation cohort. They establish neither durable Module
acceptance nor a promise that deferred policy families have been checked. Operational
failure preserves prior outcomes; only the completed assessment installs outcomes.

HolonType acquisition uses the shared runtime's
[unmaterialized validation computation](../core-runtime/descriptors/descriptors-design-spec.md#per-reference-reuse-and-validation-acquisition).
Prepare requiredness defaults once per governing meta-type and native value kind once per selected
ValueType. Reuse one structural diagnosis per exact definition for kind, role, and contract
interpretation; universal contracts retain the exact governing meta-type's member identities.
Candidate-uniqueness preparation uses exact Space-qualified saved source identities
before relationship assessment. Reject distinct duplicate-source candidates without
using their deltas to license coexistence or hydrating unrelated endpoint graphs.
Infrastructure discovery retains relationship identities, target binding, affected bucket scope and
change provenance even when evaluators are disabled. Additional membership and target content is
prepared only for named Always On or Enabled Switchable consumers. Schema dependency
cycle assessment declares `DependsOn` demand; discovery does not independently justify it.
Constraint declaration assessment consumes prepared contributions, retains configuration and
provenance for findings, and preserves inherited obligations. DS-KEY-006 service evidence remains
separate from schema-side demand.

<a id="demand-and-retention-guarantees"></a>

#### 6.1.1 Demand and retention guarantees

Requesting the same definition first for governing-contract use and then for subject
conformance, or in reverse order, must acquire its complete supported payload once within the
applicable reuse scope. Later consumers may add retained inputs or validation projections
without a second build. Attempts, completions, restoration, and diagnosed unusability are
distinct observations.

Acquire fewer descriptors rather than selectively omitting fields from their public payloads.
Validation-specific name indexes may be demanded separately only where they are outside that
payload contract. PropertyType/ValueType acquisition does not require HolonType vocabulary
indexes. Retain member content needed for demanded indexes, including names and categories.
Prepare required source collections through the shared kernel's collection inventory rather than
duplicating it. Navigation inputs fall outside that inventory: the Relationships index also
reads each saved lineage member's exact stored `SourceOf`, as a
[stored-read caller](../architecture/holon-evolution-design-spec.md#70-stored-occurrences-and-resolved-navigation).
`SourceOf` is the materialized inverse of `SourceType`, so a member found there needs no
`SourceType` read for navigation; read `SourceType` only for navigation members not found that way.
Staged definitions supply their authored `SourceType`. This evidence settles navigation only: declared
members still resolve both authored endpoints for DS-CONTRACT-003, sharing one resolution with
navigation. A stored `SourceOf` that disagrees with a navigation-only member's `SourceType` is
therefore not detected; valid Commits cannot publish that state. A governing type restored from a registered product
supplies its prepared navigation members and needs none of these reads.
Prepare these as named demand of the consumers that need navigation vocabulary. Consumers that
need only authored members do not require them. Index construction performs no backend reads
after its inputs are prepared. Retention and requested-empty completeness do not depend on a
particular cache capacity.

A product restored from the registry and the same product computed from the candidate graph are
interchangeable. Both yield the same definition identities, provenance, guard facts and check
behavior. This parity does not establish that a saved type's navigation vocabulary is complete for the
prospective state: ordinary descriptor construction reads stored `SourceOf` and omits pending inverses.

<a id="prospective-navigation-vocabulary"></a>

**Prospective navigation vocabulary.** Under the Extensible Vocabulary model, inverse relationships are
non-definitional: `SourceOf` can expand a saved type's navigation vocabulary without a new version of
that type. Navigation availability grants no authoring permission; `InstanceRelationships` still governs
independently authored relationships.

Commit must reject new relationship definitions that would introduce ambiguous names on an affected
navigation surface, including through inheritance. It assesses the prospective vocabulary of affected
types from their existing effective products plus pending `SourceOf` additions and removals. Ordinary
descriptor construction and registry semantics do not change. [Subject discovery](#32-infrastructure-subject-discovery)
supplies the affected types.

### 6.2 Prepared evaluator parameters

`ValueConstraintParameters` contains typed, owned scalar or array parameters parsed once per exact
constraint identity during preparation. The single registry checks both concrete constraint type
and evaluation-subject compatibility; registration for another subject level is not support.
Evaluation depends only on those parameters and the actual `BaseValue`.
The evaluator receives neither live references nor a findings collector. Subject traversal reads
the prepared constraint outcome, which can retain an authored defect instead of a resolved type.
The `ResolvedConstraint` schematic above represents only a successfully resolved contribution;
it is not the outcome type for every reached attachment. The orchestrator retains the prepared
constraint identity and type outcome, subject path, and contribution provenance, and translates
evaluation results into attributed findings.

Typed constraint parameters, the common configuration parser, and pure value evaluators belong
in `holons_core`, next to the descriptor runtime; evaluators take only prepared parameters and a
value, with no live references, schema navigation, or findings. `holons_validation` owns Commit
preparation, dispatch, subject compatibility, and finding attribution, while QueryCore reaches
the same semantics through
`ValueDescriptor::validate_literal(&BaseValue) -> Result<(), HolonError>`.

`ConstraintEvaluationOutcome` distinguishes satisfaction, violation details without provenance,
and incompatible native representation. A decline is not a passed constraint. Every declined or
skipped enabled evaluation requires an explaining finding: a native-kind finding where one
exists, otherwise an `UnresolvedLocalDependency` blocker. Relationship and aggregate evaluators
extend the same registry with their own bounded, prepared inputs; a relationship bucket is not a
property value.

An explicitly Disabled Switchable obligation is ignored during subject evaluation. It produces
no finding, observation or response item, and does not invoke an evaluator or demand evaluator-only inputs. This does not suppress Always On or
declaration checks, nor excuse missing obligation identity, invalid activation or unreadable required discovery data.

<a id="pending-relationship-collections"></a>

### 6.3 Pending relationship collections

Prospective collection preparation describes actual pending operations, rather than substituted
definitions. Property or definitional changes publish a distinct version. Graph-only changes can
modify a non-definitional occurrence collection against the existing saved source anchor without
publishing a new node. Candidate identity and affected persistence-bucket identity are separate.

Where an applicable check requires a collection, prepare its saved occurrences plus actual staged
additions, removals, supersessions, and required local inverse effects under the relationship
persistence contract. Preserve binding-governed identity: mutable/structural Version-bound
inverses retain exact evidence, including Components and Rules; approved fixed Lineage-bound
inverses retain supported shared root membership. Ordinary effective counts follow the applicable
hybrid projection; structural/historical reads and candidate assessment retain their actual
occurrences. Publishing a successor neither deletes historical ownership/key evidence nor
implicitly replaces exact Schema membership.
A new Schema version does not automatically inherit the predecessor's materialized inverse
memberships; membership follows the authored occurrences and the directional binding contract.
Identify affected directional collections from actual relationship changes. Prepare or assess an
unstaged owner's collection only when an applicable delivered check requires that collection;
Schema membership alone does not require reading every member's authored references.

The [relationship persistence specification](../transactions/relationship-persistence-design-spec.md)
owns directional target binding, Commit-local bucket authority, and retry behavior. `Lineage`
binding anchors an occurrence to a lineage; it does not imply selection of an uncommitted successor.
Pending collection preparation does not rewrite stored references or stage additional definitions.
Each assessment attempt prepares fresh inputs before evaluation and permits no intervening mutation.

Distinct non-abandoned candidates derived from one exact saved source reject before persistence,
even if their edits are disjoint or cancel to empty deltas. A graph-only candidate
and a version-producing candidate from that source are not a supported sibling
pair. Multiple edits and retained retries use the one registered candidate; do not
compose competing snapshots or choose an effect by processing order.

Within that candidate, prepare actual accepted removals under effective binding,
duplicate, ordering and idempotence semantics. Retain multiplicity evidence until
identity, authority and paired effects are established or the operation rejects.
A target-only request is not implicit permission for arbitrary occurrence editing.
Different permitted saved sources still require combined affected-bucket assessment
under their bindings. Approved fixed Lineage inverses retain historical root membership;
forbidden declared membership changes reject without historical support scans. Version
inverses preserve exact paired effects. Source uniqueness alone neither establishes safe
physical deletion nor removes any required current-Commit inverse effect.

<a id="fixed-membership-and-governing-contract-admission"></a>

### 6.4 Fixed-membership and governing-contract admission

Apply the authoritative [fixed-membership policy](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit)
and [governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity)
against saved-source evidence before writes, including reconstructed worksets.
Forbidden ownership removal/reassignment cannot enter cleanup; a proposed retype
cannot weaken the policy authorizing its own admission. Preserve initial creation,
binding-equivalent no-ops and retained retry. Other supported paths must still
retain initial Owns/key discovery and historical reservations. Delivery of
particular removal forms remains an implementation-plan concern.

<a id="key-composition-evidence"></a>

### 6.5 Key composition evidence

For `ForCreate` and `ForUpdateNewVersion`, assess the subject's authored key
with the [shared composition contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract).
Collect required declaring-owner evidence from final authored forward occurrences
of live candidates in the assessment. Match the exact subject candidate and
retain the declaring candidate's lineage, stored key, and occurrence provenance.
Map missing or conflicting required evidence to a `DS-KEY-005` finding on the
subject. Incomplete preparation leaves the check unevaluable and must block the affected candidate under the
readiness and blocking rules. Operational read failures remain errors.

<a id="key-uniqueness-evidence"></a>

### 6.6 Key uniqueness evidence

`DS-KEY-006` is a Holon-level, Contextual check in the local HolonSpace. A create or
version-producing candidate's complete semantic key must not be associated with a different
lineage in saved data or among live Commit candidates. Same-lineage versions and branches do not
conflict solely because their keys match. A committed key remains associated with its lineage
after rekeying; uncommitted intermediate keys and abandoned candidates reserve nothing. Key release
or reassignment requires a separately defined operation.

The check uses the completed candidate's key, excluding only the pool version qualifier. Key
composition and checking agreement with generating inputs are separate obligations. No-op and
graph-only candidates do not trigger uniqueness checking or retrospective recomposition: a key
change, including changes to key-producing relationship inputs, is definitional.

Evidence consists of bounded saved key-to-lineage associations and relevant live candidate claims,
reused per distinct key within assessment. A saved lookup is needed only when a claimant of that key has
a required uniqueness obligation. Live claims include every candidate, even one whose own uniqueness
check is Disabled, because it can still conflict with an enforced claimant. Already committed candidates cease to be live claims,
but associations from earlier successful calls remain evidence. A confirmed abort adds no saved
claims; retained host candidates are assessed again. Unknown publication is not a retry path. Historical
keyed `Owns` entries expose saved lineage associations through the Reference Layer; version/head
selection is not a uniqueness predicate. Multiple heads of one lineage are not a collision.
Neither Space enumeration nor validation of supporting holons is required. The result is limited
to locally visible evidence, not globally serialized uniqueness.

<a id="121-prospective-commit-local-occurrence-collection"></a>

### 6.7 Prospective Commit-local occurrence collections

The scope is each affected Commit-local occurrence bucket:

```text
committed occurrences in the Commit-local bucket
− removed or superseded occurrences in this Commit
+ staged declared occurrences
+ derived inverse occurrences whose source is Commit-local
```

This view supports source- and inverse-side local cardinality, duplicates, ordering, endpoint
compatibility, and bounded cross-relationship obligations. Each Enabled configured CardinalityConstraint is evaluated against the relevant directional
bucket with DS-CARD-001 attribution. All required contributions must pass. The
declared update is the event Commit accepts or rejects, so applicable local inverse constraints are
included before acceptance.

Commit does not rebuild the entire Space graph. It evaluates only the directional occurrence
buckets affected by the staged relationship deltas. A bucket is conceptually identified by:

```text
(source_holon_identity, relationship_descriptor_identity)
```

For `A —R→ B`, the affected buckets are `(A, R)` and, when `B` is Commit-local, `(B, R⁻¹)`.
If `B` belongs to the committing Space but its bucket is owned by another cell, Commit rejects
with `RelationshipCoordinationRequired` rather than treating the inverse as deferred.

<a id="1211-resolution-and-prospective-cardinality"></a>

### 6.8 Version selection and prospective cardinality

The [Holon Evolution design](../architecture/holon-evolution-design-spec.md) governs ordinary
saved navigation of known-unaffiliated lineages. Saved cardinality consumes resolved exact
membership: omit only successful absence and propagate errors. Effective Version-bound inverse
results select the whole source lineage before filtering applicable materialized occurrences.
Branching is settled to common ancestry, not counted as an unresolved reference.
For approved Lineage-bound fixed inverses, resolve distinct root memberships directly; required
cross-version fixed association establishes participation. Enforce that association through generic
descriptor-level validation before publication. Reject removal/transfer; do not use historical
support scans to permit it. Shared inverse history remains after retraction. Additional Owns key
rows never increase cardinality. Profile replacement/revival uses prospective resolved counts;
sovereign effective absence never authorizes reacquisition.

This saved-read contract does not replace the prospective Commit-local collection above. Retain
bound staged/transient references, explicitly staged successors and required derived inverse
effects. Do not resolve uncommitted candidates through a saved-only registry or add a staged
overlay to saved navigation. Evaluate every applicable cardinality whose configured Constraint is Enabled against the appropriate
prospective/effective input, preserving binding, duplicates, occurrence provenance and semantic
inheritance. Raw history remains available to assessment/persistence requiring historical facts.

Commit accepts observations permitted by existing cache policy and does not add a separate
active-target availability evaluator or force RequireFresh. A later retraction does not
retroactively invalidate prior Commit results. Unknown affiliation or unsupported EU
configuration selection cannot silently use independent resolution.

Publication must establish that every authored Predecessor and required materialized Successor
stays in the native lineage. The read resolver trusts this membership invariant, while actual
required reads and malformed evidence retain their errors. Persistence follows the atomic Commit outcome contract: Complete or Rejected responses,
confirmed rollback with retained host work, and separately classified unknown outcomes.

Cardinality refers to the number of holons after shared version selection has narrowed each
lineage to zero or one selected version. Ordinary saved related-holon retrieval performs that
resolution before returning its HolonCollection. Neither historical versions nor unresolved
lineage entries inflate the count. Prospective assessment must account for a proposed publication
that restores an earlier lineage while another applicable lineage occupies a maximum-one
relationship. This remains a general affected-inverse assessment, not a SpaceProfile exception.

Navigation and constraint enforcement are distinct. The shared validator assesses cardinality
against correctly scoped occurrence inputs; ordinary navigation does not manufacture a member
to satisfy a minimum or itself constitute an accepted conformance report. Metadata/position
validity and required persistence safety remain independent obligations. An optional profile
workflow must not claim safe creation/replacement without its required prospective enforcement.

<a id="122-normalize-declared-relationship-deltas"></a>

### 6.9 Normalize declared relationship deltas

Before evaluating constraints, Commit normalizes staged relationship mutations into logical deltas
over semantic relationship occurrences:

```text
Add(occurrence)
Remove(semantic_occurrence_identity)
Replace(old_occurrence, new_occurrence)
```

`Replace` normalizes to removal plus addition. Multiple mutations to the same semantic occurrence
within one Commit must collapse to their net effect; for example, add followed by remove produces
no net delta. An occurrence carries the semantic information required for validation and paired
materialization: its identity, directional descriptor, source, target, ordering/properties where
applicable, and whether it is declared or locally derived inverse state.

<a id="123-derive-and-validate-local-inverse-deltas"></a>

### 6.10 Derive and validate local inverse deltas

For every normalized declared delta, Commit resolves the inverse descriptor through `HasInverse`.
When the target is Commit-local, Commit derives the corresponding inverse delta with the same
semantic occurrence identity and reversed endpoints:

| Declared delta | Derived local inverse delta |
|---|---|
| Add `A —R→ B` | Add `B —R⁻¹→ A` |
| Remove `A —R→ B` | Remove `B —R⁻¹→ A` |
| Replace target `B₁` with `B₂` | Remove `B₁ —R⁻¹→ A`; add `B₂ —R⁻¹→ A` |

Commit applies the ordinary relationship validation rules independently to every affected
directional occurrence and bucket. This includes occurrence shape, declaredness, endpoint
compatibility, duplicate policy, ordering, and cardinality. Inverse validation is not a special
inverse-cardinality rule; it is ordinary relationship validation applied to a derived occurrence
under the inverse descriptor.

An unavailable target or descriptor needed for an applicable local rule is a normal unresolved
validation dependency and must not be treated as evidence that the rule passed.

## 7. Invoke implementations

For each applicable obligation, use its policy and authored activation to decide enforcement.
Always On and Enabled Switchable obligations use their resolved implementation and prepared inputs;
Disabled Switchable obligations are skipped without recording. Registered implementations and intrinsic
routes share the same finding aggregation. Evaluate each obligation once, without mutating subjects.
A guarantee by construction needs no evaluator invocation. Schedule aggregate implementations
after their bounded inputs are prepared. Static implementation
lookup does not imply dynamic module loading or runtime-owned activation.

<a id="53-rule-invocation-and-internal-constraint-evaluation"></a>

### 7.1 Typed invocation and implementation routes

Handlers receive inputs that the assessment prepared through ordinary bound references and
assessment preparation. They never receive a reference from which to navigate to a containing
subject or read schema state:

```rust
pub enum ValidationInvocation<'a> {
    /// Holon, property, or value facts selected for one subject.
    Prepared {
        binding: Option<&'a ResolvedValidationBinding>, // Always On invocation may be intrinsic
        code: &'static str,
        path: &'a ValidationSubjectPath,
        subject: &'a PreparedRuleSubject,
    },
    /// Aggregate products computed once per affected Schema.
    Schema {
        binding: Option<&'a ResolvedValidationBinding>, // Always On invocation may be intrinsic
        code: &'static str,
        path: &'a ValidationSubjectPath,
        products: &'a SchemaRuleProducts,
    },
}

pub enum RuleOutcome {
    Continue,
    /// A native-kind mismatch makes type-specific evaluation of this value meaningless.
    StopValueEvaluation,
}

pub type StaticRuleHandler =
    fn(ValidationInvocation<'_>, &mut ValidationCollector) -> Result<RuleOutcome, HolonError>;

/// Evaluates typed, owned scalar or array parameters without schema access.
pub type StaticValueConstraintEvaluator =
    fn(&ValueConstraintParameters, &BaseValue) -> ConstraintEvaluationOutcome;

pub enum StaticConstraintEvaluator {
    Value(StaticValueConstraintEvaluator),
}

pub enum ConstraintEvaluationOutcome {
    Satisfied,
    Violated(ConstraintViolationDetail),
    IncompatibleValueKind,
}

pub enum RuleImplementation {
    /// Satisfied by construction; no evaluator or dispatch.
    GuaranteedByConstruction,
    Subject(StaticRuleHandler),
    DescriptorProduct,
    /// Attributes populated property-name collisions found by the contract vocabulary guard.
    ContractGuard,
    SchemaAggregate(StaticRuleHandler),
}
```

<a id="12-multi-hop-relationship-validation"></a>

### 7.2 Bounded aggregate and inverse evaluation

Multi-hop Relationship Validation evaluates bounded patterns and aggregate commitments after the
per-holon traversal. It includes local pre-commit inverse validation: before accepting a declared
relationship update, Commit evaluates every required Commit-local inverse occurrence as though it
were already materialized. A required same-Space inverse owned by another cell cannot be assessed
or persisted atomically and produces `RelationshipCoordinationRequired`. Commit does not persist
either direction until this evaluation has passed.

For a declared occurrence:

```text
A —R→ B
```

whose inverse descriptor is `R⁻¹`, the prospective local view also contains:

```text
B —R⁻¹→ A
```

when `B`, the source of the inverse occurrence, is Commit-local. `R` and `R⁻¹`
are distinct directional descriptors and may carry different cardinality, duplicate, ordering,
endpoint, or other constraints. Validating only the declared direction is therefore insufficient.

<a id="lifecycle-policy-assessment"></a>

### 7.3 Lifecycle policy assessment

The versioning-permission, fixed-membership and governing-descriptor-continuity checks are
Always On. They enforce the applicable schema-defined policy; they do not force versioning to be
denied or every relationship to be fixed. Optional obligation state, attachment presence and
implementation registration cannot waive these lifecycle requirements. Their execution route
may be intrinsic or registered, and unavailable evidence required for assessment blocks.

Before persistence, validate [instance versioning permission](../type-system/descriptor-semantics-rules.md#instance-versioning-policy),
[fixed declared membership](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit),
and [exact governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity).
Prepare authoritative saved-source and descriptor-ancestry evidence through the existing shared
assessment path. Versioning uses restrictive AND with local default true; fixed membership uses
restrictive OR with local default false. Neither changes the kernel's Local rule. Defaults do
not conceal missing/unreadable evidence. A candidate's proposed weaker governor cannot select
the policy used to assess its own continuity. Reconstructed inputs and retained host work
receive the same checks; permitted no-op, graph-only and first-create paths retain their semantics.

Fixed membership and exact governor become durable with successful atomic publication of the
whole local Commit write set. If persistence fails, propagate a real outer zome error and retain
host pre-attempt work. Retry validates that editable workset again; do not require a new admission
record, trust an adopted provisional saved ID, or invent relationship-only continuation for a
rolled-back candidate. Existing governor continuity checks against saved sources remain required.
A missing response does not prove rollback or establish permission to choose another association.

Violations are blocking descriptor-level candidate findings, not new PVL rules or a
relationship-name-specific validator. Shared Lineage-bound fixed inverses rely on this enforcement,
not on historical support scans to permit forbidden membership changes.

### 7.4 Evaluation outcomes and prepared diagnostics

A native-kind mismatch blocks required dependent evaluation without suppressing obligation
discovery. Required evaluations that cannot run have explaining findings; Disabled Switchable
obligations are skipped without recording, never reported as successful. Each applicable enabled contribution is evaluated
once per subject. Constraint findings identify the subject, configured constraint, concrete type
and declaring provenance. Diagnostic attribution may retain a governing rule identity without
requiring that rule's binding.

Descriptor products may compute Always On diagnostics before binding discovery. Reporting those
defects is unconditional; disabling a Switchable obligation holon cannot hide them or turn them into a
different optional rule. Reused semantic results belonging to Switchable obligations are reported
according to those obligations' activation states. The validation infrastructure must separate usable-fact
construction, unconditional interpretation guards and optional Switchable obligation evaluation, rather than
letting preparation enforce a disabled obligation indirectly.

<a id="persisted-smartlink-navigation-metadata"></a>

### 7.5 Validate actual SmartLink navigation metadata

Relationship validation and Commit preparation derive each directional SmartLink's declared/inverse
role and target binding from the applicable exact relationship descriptor. Descriptor-level
validation MUST validate the links themselves, not merely the intended values used to construct
them: check the actual link name, direction, target binding, inverse paired-forward target binding, endpoint compatibility and paired
inverse agreement against that contract. Validate supplied persisted-link metadata as well as
proposed link evidence when it is part of the assessment; correctly populated writer output is
not a substitute for this check. Mismatches fail descriptor-level validation. Callers cannot
override these facts through tag flags. This does not require descriptor lookup on every ordinary
saved traversal or an unbounded scan of unrelated persisted links.
The compact representation is owned by the [storage specification](../guest/storage-layer-services/storage-layer-design-spec.md):
direction, own binding, conditional root presence and inverse paired-forward binding share
the post-prefix flags byte. Bit 5 records the declared descriptor's binding on inverse links;
declared links canonically clear it. Validate inverse placement at the normalized forward target
(exact target for Version, root for Lineage), not the originally supplied pre-normalized version.
No additional source-record lookup is implied for descriptor-independent PVL by this obligation. Commit reuses
publication VersionMetadata and existing saved metadata to establish the decoded target root.

PVL independently verifies intrinsic encoding and local target-root consistency, including that a
Lineage-bound target is a root. Descriptor-level validation enforces link agreement through the existing
validation/Commit boundary; descriptor-aware peer validation is not part of the design. PVL structural
acceptance alone does not certify arbitrary peer-authored metadata against the descriptor graph.
Transient navigation and staged stored reads retain authored references. Ordinary staged reads
resolve saved Lineage-bound targets through committed selection while preserving authored anchors;
Version-bound and unsaved targets remain authored. Local reads use existing relationship semantics,
not fabricated tags or prospective graph selection. No new in-memory collection is required.

## 8. Collect results, decide and persist

The orchestrator separates semantic findings and operational
errors. Only a completed assessment installs replacement validation outcomes. Acceptance permits
persistence; the transaction contract separately determines atomic publication and recovery.

<a id="51-violation-and-report-types"></a>

<a id="81-findings-and-assessment-metadata"></a>

### 8.1 Findings and assessment results

Commit uses four distinct outcome types:

1. dependency-light `CommitValidationViolation` for one identity-only semantic finding;
2. in-memory `CommitValidationReport` for findings and a derived
   acceptance decision;
3. `HolonError` only for operational failures that prevent reliable assessment; and
4. `ValidationResult` only for separately designed durable evidence.

Of the finding and report types, only `CommitValidationViolation` crosses a boundary. It is stored
on `StagedHolon` and carried
outward in the staged-holon wire projection, so it must be serializable and must live below
`holons_core`. `CommitValidationReport` is the guest-internal return value of one assessment; it is
never serialized, never projected into the Commit response, and never read by a host or client.

The report stays internal and contains no per-subject records for Disabled obligations. Query
Rule and configured Constraint definitions to inspect their persistent activation; the Commit
response is not an activation inventory. Representative internal and finding shapes are:

```rust
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct CommitValidationViolation {
    pub kind: CommitValidationViolationKind,
    pub rule_key: Option<String>,
    pub severity: ValidationSeverity,
    pub subject: ValidationSubjectPath,
    pub descriptor_identity: Option<String>,
    pub message: String,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum CommitValidationViolationKind {
    NoDescriptor,
    UnsupportedValidationRule,
    UnsupportedConstraintType {
        constraint_identity: String,
        constraint_type_identity: String,
    },
    ConstraintViolation {
        code: String,
        constraint_identity: String,
        constraint_type_identity: String,
    },
    RuleViolation { code: String },
    UnresolvedLocalDependency,
    RelationshipCoordinationRequired,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum ValidationSubjectPath {
    Holon { holon_identity: String },
    Property { holon_identity: String, name: String },
    Value { holon_identity: String, property: String },
    Relationship {
        source_identity: String,
        name: String,
        target_identity: String,
    },
    RelationshipCollection {
        source_identity: String,
        relationship_descriptor_identity: String,
        name: String,
        bucket_scope: String,
    },
    Transaction,
}

#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct CommitValidationReport {
    pub violations: Vec<CommitValidationViolation>,
}

impl CommitValidationReport {
    pub fn is_accepted(&self) -> bool;
    pub fn violation_count(&self) -> usize;
}
```

The strings above denote dependency-safe serialized identity and path values; the implementation
may use existing lower-level newtypes when doing so preserves the dependency direction. Findings
must not store bound runtime references. The validator uses ordinary bound references internally
and projects identity-only paths into the report.

Because findings are identity-only, they cross the boundary unchanged: `StagedHolonWire` in
`holons_boundary` carries the staged holon's findings collection beside its existing
`validation_state`, separate from its operational `errors`.

`message` is actionable local diagnostic text, not a consensus-visible canonical message. Stable
machine interpretation uses `kind`, `rule_key`, and the rule-specific `code`.

A failed configured constraint is a `ConstraintViolation`, never a `RuleViolation`, so its
provenance stays machine-readable. `code` is the constraint family's stable semantic code. The
kind identifies the configured instance and its concrete type; `subject` identifies the
constrained subject's location; and `descriptor_identity` identifies the descriptor that
contributed the constraint. For a property value, `subject` is the existing
`ValidationSubjectPath::Value { holon_identity, property }` path, which carries both the containing
holon and the property. Holon, constraint, and declaring-descriptor identities alone cannot
distinguish two properties of one holon that fail the same shared constraint; the property location
keeps those findings independently attributable. `rule_key` may
attribute the governing rule, such as `PropertyValueConformance`, whether or not that rule is
bound. One finding is recorded per failed subject and contribution
([Invocation contracts](#71-typed-invocation-and-implementation-routes)).

Every current violation has `Error` severity and derives a rejected decision; severity is retained
for diagnostics and future evidence compatibility, not current blocking policy. The validation
orchestrator returns a complete `CommitValidationReport` for semantic outcomes. It does not use
`Result` for an ordinary rejection. `Result<_, HolonError>` remains appropriate only for an
operational failure that prevents construction of a reliable report.

After a pass, Commit installs each finding whose primary subject is a live staged candidate in that
candidate's `StagedHolon.validation_findings`. Findings without a staged carrier remain in the flat
report and are projected into transient `CommitValidationFinding.Projection` holons under the
response's `HasValidationFinding` relationship. They do not become operational errors. The
report's violation count includes both destinations.

<a id="54-state-transition-ownership"></a>

### 8.2 State transition ownership

`ValidationState` remains the existing runtime enum on `StagedHolon`:

```rust
pub enum ValidationState {
    NoDescriptor,
    ValidationRequired,
    Validated,
    Invalid,
}
```

The state records the most recent relevant outcome; it does not authorize persistence and is never
read to decide whether a holon receives Commit validation. Every mutation that can change
descriptor selection, effective properties, populated values, declared relationships, or binding
applicability may mark a prior result stale by setting `NoDescriptor`, `Validated`, or `Invalid` to
`ValidationRequired`. Missing such an invalidation is a UI/status defect, not a route around Commit
validation.

The Commit orchestrator makes the only result transitions: descriptor resolution failure produces
`NoDescriptor`; a blocking local or aggregate finding produces `Invalid`; a holon whose applicable
Always On checks and enabled Switchable checks pass becomes `Validated`. Every Commit discovers affected
relationship subjects and runs their enabled aggregate checks, including for holons whose prior
state was `Validated`. Disabled Switchable aggregates are skipped without recording or invocation.

`holons_core` exposes only the descriptor/validation facade required by this orchestration:
effective targets with provenance, constraint and binding convenience accessors, subtype
compatibility, property snapshots, native value-kind checking, and controlled staged-outcome
replacement and readback. Candidate classification belongs on the reference facade rather than in
callers. Commit and `holons_validation` must not bypass references or add parallel mutation, lookup,
or persistence operations.

<a id="13-results-state-and-persistence-decision"></a>

### 8.3 Results and Commit response

Validation accumulates stable, actionable findings with rule identity, severity, and a subject
path. The parent orchestrator may attach broader provenance to a finding returned by a
lower-level validator; lower-level validators do not retrieve that provenance themselves.

`StagedHolon.validation_state` uses:

- `NoDescriptor` when governing-descriptor resolution failed;
- `ValidationRequired` when no current observed outcome is available, including after a mutation
  marked the prior result stale;
- `Validated` after the most recent local validation completed applicable Always On and enabled Switchable
  assessments without findings, using those exact authored activation values; and
- `Invalid` after the most recent pass found a blocking result.

No rejected report may be persisted. After a completed assessment, Commit replaces—not indefinitely
accumulates—each staged holon's validation state and identity-only findings together, while
preserving operational errors separately. Assessment failure must not install a partial outcome;
validation alone does not implement persistence atomicity; the transaction contract separately
requires outer-call rollback for persistence errors. The validation state and findings
remain transient Commit runtime state, separate from immutable holon content.

Disabled Switchable obligations are ignored during subject evaluation. Neither the internal
report nor accepted/rejected responses contain disabled observations, counts, samples or transient
response holons. Query the Rule and configured Constraint definitions for activation state. For a
historical question, use the exact referenced definition versions, not a later saved version.

This skip does not excuse missing subject discovery, malformed declaration data or failure of
an Always On check. It does not establish conformance to an obligation that was not evaluated.
No durable activation receipt, inventory response or caller-controlled skip profile is introduced.

The public Commit path distinguishes semantic rejection, successful atomic persistence,
confirmed rollback and unknown transport outcome. Rejected/Complete use normal responses;
persistence failure escapes the outer extern rather than returning a successful Incomplete
payload. Rejected's wire projection includes:

- `Rejected` when assessment completed and the report decision is rejection;
- `RejectedHolons`, containing the staged holon identities associated with findings;
- a violation count derived from the report rather than maintained as independent state; and
- `HasValidationFinding`, containing one transient projection per report finding without a staged
  subject carrier, such as findings against a Commit-local relationship bucket or other aggregate.

Per-holon findings travel with the staged pool exported by a normal validation-rejection response.
A client reads them from the rejected staged holon. Unattached findings travel in the response
carrier. Each carrier preserves the existing violation kind, optional rule identity and rule code,
optional constraint and constraint-type identities, severity, subject kind and identities, message,
and optional descriptor identity as string properties. The carrier is typed when its descriptor is
available during bootstrap and otherwise remains an untyped transient holon; failure to create or
populate it is operational. Clients use structured subject and rule fields for identification and
can display the complete message without parsing it.

`Abandoned` remains an explicit caller/runtime lifecycle choice represented by
`StagedHolon.staged_state`, not a Commit outcome. Abandoned entries are excluded from validation,
persistence, `CommitsAttempted`, and Commit-response relationships; `AbandonedHolons` /
`AbandonedByCommit` are therefore not part of the response schema. Operationally failed holons
remain live staged candidates with errors and are never reclassified as abandoned. A `HolonError`
means assessment or persistence could not complete reliably; neither abandonment nor an operational
error is projected as `Rejected`.

Already Committed entries from successful publication remain excluded from validation and node
persistence. Provisional guest Committed entries from an aborted call are discarded; the host's
pre-attempt candidates remain available for validation and retry. Idempotent identical SmartLink
insertion and exact deletion stay useful within successful operations, but are not a requirement
to resume a persisted prefix after confirmed rollback. A genuine zome abort is distinct from a
network timeout or undecodable response; only confirmed rollback establishes that no attempt
writes survived.

<a id="124-relationship-persistence-and-concurrency"></a>

### 8.4 Relationship persistence and concurrency

Publication integrity is Always On. Before each node or SmartLink write, the coordinator applies
the [PVL rules](pvl-design-spec.md) to the canonical HolonNode model or the exact encoded tag
and endpoints. Integrity independently validates the resulting actions. A coordinator PVL
failure must escape the enclosing zome call with its structured error and candidate attribution.
No provisional writes survive a confirmed abort. Preserve the existing distinction between
confirmed rollback and unknown outcomes. Commit may preflight the entire workset earlier as
an optimization.

The
[Relationship Occurrence Persistence Design Specification](../transactions/relationship-persistence-design-spec.md)
owns authoritative Commit-local buckets, declared/inverse preparation, normal-order zome-call
persistence, source-chain conflict reload/revalidation, and retry/failure behavior. Commit
Validation supplies the assessed prospective deltas and accepted report; it does not redefine
concurrency or the SmartLink persistence protocol.

Each candidate carries the relationship persistence scope that Pass 1 selects for it. `Full`
applies to creates and version-producing updates: Pass 2 persists every commit-eligible
relationship collection. `TouchedOnly` applies to graph-only updates: Pass 2 applies net deltas
within the touched collections only. The scope and the touched relationship names survive wire
projection, binding and rebinding without broadening, so a corrected retry after rejection persists
the same relationship set an unrejected attempt would have. The staged wire form
requires the scope, so graph-only work cannot default to `Full`, and the SDK guard rejects
unknown values. Empty collections perform no descriptor resolution or persistence work under
either scope.

<a id="125-cross-space-boundary"></a>

### 8.5 Cross-Space boundary

An inverse whose source belongs to another MAP Space may be materialized later through MAP's pull
model. Commit neither waits for that work, pushes it, reserves remote capacity, nor reports a
successful local forward Commit as provisional. A later remote conflict is a future Runtime
Recognition, governance, reconciliation, or repair concern; it does not retroactively invalidate
the immutable version accepted by the declaring Commit.

That ordinary inverse deferral does not permit an incomplete observation to satisfy a rule that
actually requires multi-cell aggregate authority. When an applicable rule cannot be assessed from
the Commit-local buckets and explicitly requires such coordination, Commit emits the
`RelationshipCoordinationRequired` `Error`-severity finding and rejects the Commit. Cross-cell DHT
reads are not treated as a serializable snapshot. Multi-cell relationship coordination is deferred
to a future Relationship Coordination capability.

## 9. Check catalogs

These tables index the intended check families and their execution contracts. They do not
report delivered implementation or enabled status. The
[closeout inventory](commit-validation-closeout.md#3-full-baseline-enforcement-inventory) owns the
dated baseline; the [status register](validation-obligation-status.md) owns current delivery progress.
Persistent activation is read from the exact Rule or Constraint definitions, not inferred from
either inventory. Stable identifiers name the invariants and do not encode activation classification.
A historical schema rule name can attribute an Always On finding without making that check
a registered Switchable obligation.

<a id="91-foundation-checks"></a>

### 9.1 Always On checks

| Check or identity | Always On requirement | Contract |
| --- | --- | --- |
| `NoDescriptor` | Resolve one usable governing descriptor; do not assess a contract chosen arbitrarily | [Subject identity](#33-exact-references-and-subject-identity) and [interpretation guards](#36-interpretation-guards-and-blocking) |
| DS-STRUCT-002–006 | Diagnose parent multiplicity, cycles, root structure and concrete-property leaf restrictions | [Role recognition](#35-core-role-recognition) and [guards](#361-interpretation-guard-inventory) |
| DS-CONTRACT-001/002; historical `UniquePropertyMemberBinding` attribution | Preserve inherited declarations and unambiguous effective names; never select one conflicting contribution | [Enforcement classification](#12-obligations-attachments-and-enforcement) and [guards](#361-interpretation-guard-inventory) |
| DS-KIND-001–005 | Require local anchor designation, abstract anchors, the explicit root exception and valid describing-category/meta-type correspondence | [Role recognition](#35-core-role-recognition) and [kernel kind rules](../type-system/descriptor-semantics-rules.md#24-describing-type-compatibility) |
| DS-CONTRACT-003; DS-CONTRACT-004 | Require usable member interpretation facts and, separately, compatible member descriptor kinds; full member-definition conformance is outside DS-CONTRACT-003 | [Structural/enforcement boundary](#362-structural-validity-and-minimum-applicability) |
| `AbstractMemberMinimumEnforcement` (DS-CONFORM-002) | Compute `MinimumApplies`; presence/count obligations own enforcement and activation | [Applicability/enforcement boundary](#362-structural-validity-and-minimum-applicability) |
| DS-CONSTRAINT-001–003 | Preserve inherited obligations and validate attachment applicability and configuration independently of evaluator activation | [Declaration assessment](#44-validate-declarations-independently-of-activation) |
| `UndeclaredRelationship` | Independently authored relationships belong to the source's effective declared contract | [Authored declaredness](#37-authored-relationship-declaredness) |
| `DuplicateSavedSource` and candidate identity checks | Preserve one live candidate per exact saved source; reject ambiguity before writes | [Candidate conflicts](#34-candidate-conflicts-and-preparation-failures) |
| `InstanceVersioningDenied` (DS-LIFECYCLE-002) | Always honor the applicable type's permission to create a successor | [Lifecycle policy assessment](#73-lifecycle-policy-assessment) |
| `FixedMembershipChanged` / `FixedMembershipPolicyUnavailable` | Preserve membership fixed at first publication; missing required policy evidence blocks | [Lifecycle policy assessment](#73-lifecycle-policy-assessment) |
| `GoverningDescriptorContinuity` | Preserve the authoritative governing descriptor across versions | [Lifecycle policy assessment](#73-lifecycle-policy-assessment) |
| `SchemaDependenciesAcyclic` (DS-SCHEMA-001) | Keep the assessed Schema's versioned DependsOn graph acyclic | [Schema scope and independent diagnostics](#36-interpretation-guards-and-blocking) |
| `EnumTokenNonRetroactivity` (DS-ENUM-003) | Always On, guaranteed by construction: exact-version references preserve the original enum meaning | [Exact references](#33-exact-references-and-subject-identity) and [enum non-retroactivity](../type-system/descriptor-semantics-rules.md#ds-enum-003-enum-token-non-retroactivity) |
| Supported relationship-removal safety | Establish a supported, exact persistence effect or refuse; this does not activate relationship conformance obligations | [Removal-safety requirements](../transactions/relationship-persistence-design-spec.md#always-on-removal-safety) |
| Publication integrity | Apply PVL before each node or SmartLink write regardless of Switchable activation | [PVL rules and limits](pvl-design-spec.md) and [persistence boundary](#84-relationship-persistence-and-concurrency) |

DS-SCHEMA-001 is Always On when a Schema dependency graph is in the assessment scope. It uses
bounded dependency evidence, not a scan of every Schema in the Space. A cycle finding rejects the
Commit but does not prevent independently assessable Components and Rules from producing their
own diagnostics. This is distinct from unusable dependency evidence blocking a check that needs it.

Removal safety is Always On for deciding whether the requested mutation has an unambiguous,
supported persistence effect. Endpoint, occurrence and cardinality conformance remain separately
classified obligations. PVL refusals retain their publication error attribution without a new
semantic DS-* finding. These boundaries do not expand discovery to unrelated subjects.

The interpretation-guard inventory specifies the remaining usable-input conditions. Each check
runs whenever applicable; Always On policy cannot be disabled. Each execution contract specifies
whether discovery is intrinsic or attachment-selected and whether implementation lookup is registered
or intrinsic, or satisfied by construction. A schema holon representing an Always On obligation
must carry Enabled.

<a id="92-feature-validation-rules"></a>

### 9.2 Switchable validation rules

| Rule family or identities | Subjects and contract | Registration route |
| --- | --- | --- |
| `RequiredPropertyPresence`, `NoUndescribedProperties` | Holon/property contract conformance | Typed subject handler |
| `PropertyValueConformance` | Property execution evidence; value findings retain the actual constraint/native-kind semantics | Subject route with shared value assessment |
| `BaseValueKindMatches*`, `EnumTokenMembership`, `EnumMemberNamesUnique` | Native value kind and exact enum definitions/membership | Typed value or definition handler |
| `DefaultsRequireRequiredProperties`, `DefaultValueConformance` | Default declarations and shared contextual ValueType resolution | Definition handler with shared value assessment |
| DS-KEY-001–006 | Rule selection, explicit keylessness, composed-key conformance and locally visible uniqueness | Shared key semantics with prepared subject/context |
| DS-SCHEMA-002 | Direct source-local cross-schema dependency declarations | Component/Rule subject handler |
| DS-OCC, DS-REL and the portion with Switchable enforcement of DS-BIND-002 | Endpoint, occurrence, collection and paired directional policies | Relationship subject or bounded aggregate handler |

These are reference groups, not new registrations or an exhaustive replacement for the schema
rule vocabulary. Always On checks and historical attribution are distinguished above.
DS-ENUM-003 is in the Always On catalog: its mechanism is guaranteed by construction. It is not
a Switchable evaluator backlog item merely because no separate handler exists.
Rule and configured Constraint holons carry persistent Enabled/Disabled values; this catalog does
not choose their authored state. Registrations identify implementations for either enforcement policy.

### 9.3 Constraint types and evaluators

| Concrete constraint type | Configuration and subject | Evaluator contract |
| --- | --- | --- |
| `StringLengthConstraint` | Configured string-length bounds and inclusivity | Prepared value parameters and actual string |
| `BytesLengthConstraint` | Configured byte-length bounds and inclusivity | Prepared value parameters and actual bytes |
| `NumericRangeConstraint` | Configured integer bounds and inclusivity | Prepared value parameters and actual integer |
| `ItemCountConstraint` | Configured array-size bounds and inclusivity | Prepared value parameters and actual array |
| `UniqueItemsConstraint` | Presence-only uniqueness obligation on a value array | Prepared value parameters and actual array |
| `PositionalStringTemplateSyntaxConstraint` | Presence-only template grammar obligation | Prepared value parameters and actual string |
| `CardinalityConstraint` | Configured directional relationship count | Prepared configuration and prospective selected collection; DS-CARD-001 attribution |

The concrete type selects the implementation; a configured instance supplies activation and
parameters. All applicable contributions requiring evaluation remain distinct and conjunctive. Declaration validity is checked
independently of whether that type's subject evaluator is enabled. Non-Commit literal consumers
retain their own contracts; a Disabled configured Constraint in Commit does not disable the shared pure evaluator.

<a id="5-rust-validation-contracts"></a>

## Appendix A: Shared implementation boundaries

The first implementation defines orchestration contracts in the separate WASM-safe
`holons_validation` crate. Dependency-safe finding primitives live in `core_types` so
`StagedHolon` can store findings without depending upward on validator contexts or registries.
`core_types` is the correct home because it already sits below `holons_core` and above
`integrity_core_types`. Commit finding contracts stay in `core_types`. Dependency-safe domain
error contracts may live in `integrity_core_types` when they use only dependency-safe payloads,
such as strings for descriptor identities and semantic codes. They must not depend on
descriptor-runtime types, bound references, validator contexts, or registries. These contracts
do not introduce schema navigation or validation logic; their presence does not authorize
descriptor-aware execution in Integrity/PVL.
`holons_validation` consumes standard shared-object and descriptor-runtime wrappers; it must not
introduce a parallel graph model, raw-holon public API, or validation-specific descriptor cache.

`ValidationResult` is a future schema/evidence holon. It is not the transient Rust result type for
Commit. The [invocation contracts](#71-typed-invocation-and-implementation-routes) and
[finding contracts](#81-findings-and-assessment-metadata) describe only the in-memory decision
and diagnostics of one Commit attempt.

<a id="crate-organization"></a>

### A.1 Crate organization

`shared_crates/holons_validation/src/` groups Commit assessment, bound rules, and
constraint assessment. The target layout includes settled scalar and relationship modules;
delivery status belongs in the implementation plan:

```text
src/
  lib.rs
  commitments.rs
  dispatch.rs
  diagnostics.rs
  transient_contract.rs
  assessment/
    mod.rs
    commit.rs
    phases.rs
    subjects.rs
    descriptor_package.rs
    schema_view.rs
    structural_diagnoses.rs
    key_evidence.rs
    graph_only_deltas.rs
    support.rs
    outcomes.rs
    relationships.rs
  rules/
    mod.rs
    conformance.rs
    descriptor.rs
    schema.rs
    relationships.rs
  constraints/
    mod.rs
    declarations.rs
    values.rs
    relationships.rs
  tests/
    mod.rs
    support.rs
    subjects.rs
    schema.rs
    constraint_declarations.rs
    key_uniqueness.rs
    graph_only_deltas.rs
    core_successors.rs
    preparation_characterization.rs
```

- `assessment/` prepares inputs and sealed structural diagnoses, assesses subjects in
  deterministic order behind scoped interpretation guards, and installs completed outcomes.
  Read-only assessment and controlled outcome installation remain distinct;
  `PreparedAssessment` and staged-subject mutation stay in `assessment/outcomes.rs`.
  Phase events, preparation metrics, and scoped observation helpers stay together in
  `assessment/phases.rs`.
- `rules/` implements non-constraint judgments selected through effective `ValidationBindings`.
  `rules/descriptor.rs` also holds `ContractInterpretation`, built during construction and
  consumed during assessment.
- `constraints/` assesses constraint declarations and owns Commit-side constraint dispatch and
  finding attribution. Declaration validity remains distinct from
  subject evaluation support.
- `dispatch.rs` owns invocation contracts, handler types, dispatch keys, subject compatibility
  metadata, and per-rule registrations. A registration selects implementation logic; it does not
  establish descriptor identity, authority, or validity.
- `commitments.rs` holds prepared contributions (`ResolvedValidationBinding` and
  `ResolvedConstraint`), not dispatch metadata.
- `diagnostics.rs` owns finding construction, collection, observations, and completed reports;
  it does not mutate staged subjects.
- `transient_contract.rs` validates transient Dance inputs and derived graphs without installing
  Commit outcomes.
- `tests/` uses ordinary test-only module wiring and explicit imports, with shared fixtures in
  `tests/support.rs`. Inline unit tests remain with their implementations.

`lib.rs` and each `mod.rs` contain only wiring and re-exports. Descriptor acquisition,
inheritance, and reuse remain in the shared descriptor runtime. Dispatch stays focused on
execution contracts and lookup; substantial relationship-specific prepared products belong
alongside relationship assessment.

The following locations define responsibility boundaries for scalar and relationship capabilities.

| Capability | Location |
| --- | --- |
| Scalar evaluators, typed parameters, and common configuration parser | `holons_core`, next to the descriptor runtime |
| Commit-side scalar dispatch and finding attribution | `constraints/values.rs` |
| Enum membership and property conformance | `rules/conformance.rs` |
| Enum/default definition checks | `rules/descriptor.rs` |
| Relationship traversal and bounded aggregate assessment | `assessment/relationships.rs` |
| Occurrence and relationship rules | `rules/relationships.rs` |
| Configured cardinality dispatch and assessment | `constraints/relationships.rs`, using shared configuration parsing in `holons_core` |
| DS-SCHEMA-002 applicability and implementation | Registration in `dispatch.rs`; `rules/schema.rs` |
| Additional evaluator variants and compatible invocation routes | `dispatch.rs` |

<a id="1-purpose-and-authority"></a>

## Appendix B: Authority and invariants

This specification owns descriptor-aware validation orchestration, subject boundaries, effective
constraint and binding discovery, static dispatch, result aggregation, and the Commit acceptance
decision.

It relies on:

- the [Validation Architecture](validation-arch.md) for MAP's broader validation landscape,
  execution layers, and Runtime Recognition position;
- Core Schema, the type-system constraint model, and the
  [Validation Extension Schema Design Specification](validation-schema-design-spec.md) for
  constraint/rule vocabulary and the one-way extension's implementation/result vocabulary;
- the [Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) and
  descriptor runtime for effective contracts and descriptor semantics. Those documents own the
  predicates; summaries here identify their Commit consumers and must not redefine them; and
- the [Relationship Occurrence Persistence Design Specification](../transactions/relationship-persistence-design-spec.md)
  for relationship occurrence persistence and cross-Space inverse materialization.

The [Commit Validation Implementation Plan](commit-validation-impl-plan.md)
defines candidate PRs for completing the shared validation infrastructure. Feature plans deliver obligation-specific
enforcement; the [status register](validation-obligation-status.md) tracks progress.

This specification does not define descriptor-independent PVL, dynamic rule implementation
loading, persisted validation evidence, Runtime Recognition protocol, or cross-Space inverse
reconciliation.

<a id="shared-dependency-and-reference-authority"></a>

### B.1 Shared dependency and reference authority

Knowledge artifacts, including schemas, use the shared
[Knowledge Evolution dependency and adoption architecture](../architecture/knowledge-evolution-architecture.md#14-dependency-and-adoption-architecture).
Commit consumes exact bound references and the applicable shared dependency/configuration
context; validation does not define a schema-only package resolver, alternate version-selection
policy, or adoption mechanism. Source conversion and binding retain the provenance required to
verify authored references against that context. A combined successful load or ordinary saved-key
lookup does not establish source-scope consistency.

[Holon Evolution](../architecture/holon-evolution-design-spec.md#21-standalone-lineagereference)
separates exact pinned references from utilization-context selection. Affiliated lineages require
the applicable adopted EU configuration; missing required configuration cannot fall back to
independent resolution. Detailed dependency/configuration representation remains with its shared
design authority. These boundaries do not remove source-binding or direct-dependency invariants.

<a id="domain-declarations-and-shared-security"></a>

### B.2 Domain declarations and shared security

Consumers such as Agent Spaces own their declarative domain commitments, including historical sovereign continuity. Reusable relationship/historical assessment, evidence inputs, extension dispatch and affected-endpoint scheduling remain shared validation/relationship/persistence concerns, not consumer-specific validators. Any missing evaluator contract remains an explicit shared prerequisite, not implied implementation. [Client Security](../security/map-client-security-design-spec.md) separately owns caller authorization; successful semantic assessment grants no authority and supplies no physical commitment guarantee.

<a id="2-design-invariants"></a>

### B.3 Design invariants

- Commit is the target sole public production persistence gate for creation, update, and
  relationship-occurrence mutation. Every public producer of those mutations ultimately reaches
  this boundary. Internal node/entry persistence and SmartLink creation or removal are not
  independently callable persistence paths.
- The Nursery and its `StagedHolon` states are the authoritative Commit workset. Commit may derive
  ephemeral inputs from that workset as needed; no separate Commit-plan representation is
  required. `Abandoned` and already `Committed` entries remain observable lifecycle records in the
  Nursery and are not live validation or node-persistence candidates. After confirmed rollback,
  retry uses the host's pre-attempt editable candidates rather than guest Committed state.
- [Core Schema bootstrap](../core-schema-bootstrap/core-schema-bootstrap-design-spec.md#first-space-bootstrap)
  stages one keyless HolonSpace, designates it for the load, and stages the Core Schema graph
  through the ordinary loader, as the
  [loader provisioning contract](../holon-data-loader-design-spec.md#contextual-target-loading_space)
  defines. Commit validates and persists the Space and graph together. The
  [internal provisioning mode](../core-schema-bootstrap/core-schema-bootstrap-design-spec.md#bootstrap-authorization-boundary)
  begins without a saved current Space and authorizes the fixed `LocalHolonSpace` infrastructure
  locator write after the graph commits, within the same outer call.
- Holon deletion is outside this specification. Current `DeleteHolon` paths perform immediate
  deletion without Commit, while descriptor-independent PVL validates the structural deletion
  target. A future deletion-semantics design must define `Allow` / `Block` / `Cascade` behavior
  and decide whether deletion is staged and routed through Commit. Deletion convergence is not an
  activation prerequisite for the create, update, and relationship-occurrence gate defined here.
- Commit derives and validates every live validation and node-persistence candidate from the
  complete Nursery before any persistence write.
- Every Commit runs descriptor-aware validation for every such candidate.
  `ValidationState` is an observation from an earlier or current pass, never a scheduling cache
  that permits Commit to skip a holon.
- Always On obligations protect interpretation, operation legality and invariants relied on
  unconditionally by supported operations, including lifecycle policies and Schema acyclicity.
  Their required enforcement may use registered or intrinsic execution and cannot be disabled.
  A schema holon representing one carries Enabled; Disabled is invalid configuration.
- Effective `Constraints` and `ValidationBindings` establish schema-declared applicability.
  The Rule or configured Constraint carries persistent activation. Attachments never override it.
- Applicable Enabled Switchable obligations must evaluate or block. Explicitly Disabled Switchable
  obligations are skipped without recording and create no evaluator-only demand. Missing/invalid activation is
  not Disabled; missing implementation blocks whenever evaluation is required.
- Activation is separate from implementation lookup and request options. Shared Constraint
  evaluators do not impose a shared activation state on their configured instances.
- Findings retain Error severity. Disabled is not advisory evaluation or conformance. Acceptance
  proves Always On and applicable Enabled checks passed, not that Disabled obligations conform.
- Rule and Constraint holons remain ordinary subjects assessed under their own governing contracts.
  Disabled does not excuse malformed declarations; exact referenced versions supply activation.
- A required registered rule without support blocks with `UnsupportedValidationRule`; incompatible
  required dispatch blocks with `IncompatibleValidationBinding`. Explicit Disabled state can defer
  implementation lookup. Always On checks are never suppressed by another obligation's state.

- Validation uses ordinary descriptor-runtime effective-member products. It has no binding
  catalog or separate lineage walk.
- Lower-level validators receive only the dependencies needed to validate their own subjects. They
  do not traverse upward to a containing property, holon, or Nursery.
- Validation state and diagnostics are transient `StagedHolon` Commit state. They are not persisted
  content of the holon under assessment.
- Each check identifies its validation subject, supporting inputs, and required traversal. Reading
  another holon as evidence does not make that holon a validation subject or prerequisite.
  Staging a descriptor does not by itself schedule reassessment of all members of its Schema.

<a id="15-conformance-scenarios"></a>

## Appendix C: Conformance scenarios

The implementation and its tests must demonstrate at least:

- a missing governing descriptor produces `NoDescriptor` and blocks Commit;
- a holon marked `Validated` by an earlier pass is still validated again by the next Commit;
- a corrected staged holon has its prior validation findings and state replaced together by the
  new pass's outcome, while operational errors remain separate;
- Schema dependency-cycle checks traverse only `DependsOn`; reading ownership or referenced
  definitions does not schedule their validation or a whole-Schema member scan;
- an owning Schema's dependency cycle is reported on that Schema and rejects Commit, while its
  staged Component's own checks still run without an ownership blocker;
- an unusable governing contract blocks its subject's contract-dependent checks with one
  explaining finding, while an unusable property contract blocks only that property and an
  independently invalid sibling property is still reported;
- a staged definition's unrelated finding rejects Commit without blocking a consumer whose required
  inputs remain usable, and a mutually describing peer's later finding adds no post-hoc blocker;
- a candidate whose assessment is blocked only by a cause reported on another definition receives
  its own explaining finding and is not marked `Validated`;
- a failed required read aborts the assessment and preserves prior outcomes;
- exact saved references and staged ancestry retain identity; duplicate exact-source
  candidates reject before writes in either order, including disjoint/net-empty edits,
  while different-source candidates, independent clones and retained retries preserve
  their permitted effects and required inverse-support assessment;
- an inherited binding is discovered through ordinary effective relationships whether its Rule carries Enabled or Disabled;
- an unbound Switchable rule is not discovered through attachments; unconditional Always On checks
  still run regardless of whether their historical rule identities are bound;
- an obligation requiring registered rule execution with no compatible implementation produces
  `UnsupportedValidationRule` after reading required activation data and blocks Commit;
- an Enabled Rule with an implementation and a binding with an incompatible level, family, declaring role, or native kind
  produces `IncompatibleValidationBinding` and dispatches no handler;
- an applicable Constraint requiring evaluation with missing registration or compatible support produces
  `UnsupportedConstraintType`, identifies both the constraint instance and concrete constraint
  type, and blocks Commit;
- the expected attachment inventory is checked from TDL independently of registration metadata;
  every Rule and configured Constraint has explicit persistent activation, and
  every obligation requiring registered evaluation selects a compatible implementation;
- a well-formed attached Switchable obligation carrying Disabled passes declaration assessment
  and is skipped without lookup, evaluation or a report/response record;
- an enabled constraint without a compatible evaluator rejects with `UnsupportedConstraintType`;
- malformed declarations still block while their subject evaluators are disabled;
- Always On checks detect cyclic inheritance, invalid inherited-member redeclarations and
  ambiguous effective names independently of optional bindings, through intrinsic or registered routes, and run exactly once;
- discovery includes relationship occurrences, empty directional buckets, additions, removals,
  omitted successor memberships and affected inverse endpoints on unstaged holons, even when all
  discovered relationship obligations are disabled;
- disabled checks demand no evaluator-only inputs; enabled checks with missing required inputs
  produce blocking dependency or coordination findings;
- two configured Constraints sharing an evaluator can have different activation values; all
  attachments to the same exact Constraint version share its value, without a caller override;
- DS-ENUM-003 remains Always On through exact-version interpretation, with no evaluator call,
  Disabled placeholder or unsupported-implementation finding for absence of a dedicated handler;
- Disabled Switchable obligations produce no findings, observations, counters or response holons;
  activation state is queried from Rule and configured Constraint definitions;
- findings for a shared invalid constraint keep their subject in either candidate order, including
  when the constraint itself is not staged;
- a staged definition whose malformed lineage prevents acquisition receives structural findings,
  and affected candidates receive explaining guard findings, without an operational abort;
- a saved governor with an unusable inherited member contributes one aggregate finding per
  assessment, and the consuming candidate receives a property-specific explaining finding;
- restored and computed products of the same definition produce identical identities,
  provenance, guard facts and findings;
- the relationship persistence scope and touched relationship names survive wire projection and
  rebinding;
- a persistence failure aborts the outer call: fresh reads show none of the attempt's writes, and
  resubmitting the host's retained work validates it again;
- a missing required property is assessed even when absent from the property map;
- a value-kind mismatch prevents value-type-specific rule execution;
- an enabled local inverse cardinality violation blocks Commit; and
- an enabled rule requiring unavailable multi-cell aggregate authority emits
  `RelationshipCoordinationRequired` and rejects Commit;
- a deferred cross-Space inverse does not make a successful forward Commit pending or provisional;
  and
- response fixtures distinguish rejection from operational failure, derive the violation count
  from the report, prove that a rejected holon's identity-only findings arrive with the returned
  staged pool, and prove that abandonment remains visible only through staged state.
