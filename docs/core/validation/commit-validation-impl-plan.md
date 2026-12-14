# Commit Validation Implementation Plan v4.0
## Foundation Closeout and Functional Capability Handoffs

> **Replan baseline: December 14, 2026. Foundation closeout pending verification.**
> The validation foundation is delivered. Original C3 key enforcement, C4 relationship
> conformance, and final persistence convergence are not complete. This revision replaces
> their validation-led delivery sequence with functional capability ownership. It does not
> mark transferred acceptance criteria as satisfied or change target semantic guarantees.

## Closeout scope and authority

Close this foundation phase after reconciling delivery evidence, recording enforcement limits,
assigning unfinished obligations, and verifying the selected runtime baseline. Do not make
new key APIs, general relationship cardinality, or a new dependency mechanism prerequisites
for foundation closeout. Demonstrated regressions in delivered behavior still require repair.

The closeout claim is:

> The Commit Validation foundation is delivered and verified for its recorded enforcement
> scope. Remaining semantic coverage and persistence convergence are delivered with their
> owning functional capabilities.

This claim becomes available only after the [closeout checklist](#foundation-closeout-checklist)
is satisfied. It does not claim complete C3/C4 coverage, enforcement of all TDL semantics,
or Commit as the sole public production persistence gate.

The [design specification](commit-validation-design-spec.md) remains the target authority.
Its guarantees are not reduced to match current delivery. This plan owns dated status,
temporary enforcement limits, acceptance evidence, and handoffs. The detailed C1–C4 sections
below retain delivery history and requirements; this closeout and its handoff inventory
supersede their old sequencing and milestone ownership. Original C3/C4 completion criteria
remain outstanding wherever transferred.

## Delivered baseline and evidence

The candidate closeout revision is map-holons
[`919a24e`](https://github.com/evomimic/map-holons/commit/919a24ebe5f688a53a75ec6aad9757d503906932),
the merge of PR #910. Verify that revision or record a later exact revision and its changes.
Merged PR evidence below records delivery; it is not a new test run on the combined baseline.

| Delivered area | Evidence | Enforcement boundary |
| --- | --- | --- |
| Construction/outcome precursor and Core vocabulary | Closed issues [#678](https://github.com/evomimic/map-holons/issues/678), [#628](https://github.com/evomimic/map-holons/issues/628), [#656](https://github.com/evomimic/map-holons/issues/656), and [#677](https://github.com/evomimic/map-holons/issues/677) | Shared construction, diagnostic contracts, and schema vocabulary; vocabulary alone does not activate a check. |
| C1 validator and public Commit integration | Closed [#651](https://github.com/evomimic/map-holons/issues/651) and [#681](https://github.com/evomimic/map-holons/issues/681) | Complete live-Nursery assessment, basic holon/property/native-kind checks, semantic rejection, and findings transport. |
| C2 descriptor self-conformance | Closed [#721](https://github.com/evomimic/map-holons/issues/721); correction [PR #837](https://github.com/evomimic/map-holons/pull/837) | Structural/effective-definition and constraint-declaration checks; DS-SCHEMA-002 was deactivated, not completed by the correction. DS-CONTRACT-003 coverage remains partial. |
| Reference and assessment foundations | [PR #837](https://github.com/evomimic/map-holons/pull/837) (#829), [PR #845](https://github.com/evomimic/map-holons/pull/845) (#831), [PR #854](https://github.com/evomimic/map-holons/pull/854) (#822), and [PR #857](https://github.com/evomimic/map-holons/pull/857) (#856) | Exact references, subject-local evidence, prepared inputs and interpretation guards, and crate organization. Includes DS-KEY-006 local historical key-to-lineage uniqueness; not composed-key conformance. |
| C3a/b scalar, enum, default, and property checks | [PR #869](https://github.com/evomimic/map-holons/pull/869) (#811/#812) | Activated scalar constraints, enum definition/token and default-declaration checks, and remaining delivered property conformance. |
| Positional templates | [PR #883](https://github.com/evomimic/map-holons/pull/883) (#868) | Shared parser/renderer and mandatory template syntax constraint; not general key configuration enforcement. |
| C3c-2 key runtime | [PR #891](https://github.com/evomimic/map-holons/pull/891) (#888) | Canonical instances, instance-only selection, resolver, read-only composer, configuration checker, and declaring-owner preparation. Key conformance is not activated in Commit. |
| Scalar arrays and explicit enum/bytes source literals | [PR #906](https://github.com/evomimic/map-holons/pull/906) (#866) | All five scalar array kinds, element checks, item-count/uniqueness constraints, native loading and readback. Supersedes the earlier array deferrals. |
| Atomic outcomes, lifecycle, supported removals, and stable keyless Space | [PR #910](https://github.com/evomimic/map-holons/pull/910) (#834) | Outer-call rollback, unknown-outcome safety, fixed membership/governor and versioning admission, exact-source candidate uniqueness, bounded removals, loading_space, and keyless HolonSpace. Not general cardinality, arbitrary keyless imports, or production profile enablement. |

## Enforcement gaps and functional destinations

A seeded identity, configuration checker, saved-navigation result, or declaration check does
not establish activated Commit enforcement. Every reached mandatory constraint and active
binding retains existing fail-closed behavior. Untraversed relationship subjects and inactive
bindings remain coverage gaps; no success report claims their enforcement.

The capability names below are the delivery owners adopted by this replan. Where no issue
exists, the named handoff section is the requirement destination until its owner publishes a
functional implementation issue. Foundation closeout requires explicit ownership/tracking,
not completion of those capabilities. This edit does not update GitHub issues or other plans.

| Outstanding obligation / current limit | Functional owner and requirement destination | Acceptance retained |
| --- | --- | --- |
| C3d–f: corpus policy/alignment, producer compose-and-set APIs, staged key lookup, general keyless read paths, DS-KEY-001–005, configured key-rule validity and DS-KEY-003 execution route | [Semantic key authoring and persistence](#semantic-key-authoring-and-persistence-handoff); retain [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87) for unresolved decisions | One usable producer/import-to-Commit path, coherent lookup after key edits, standalone unused-rule rejection, explicit root baseline, keyed/keyless conformance and clean manifest-selected imports. C3 is not complete. |
| Package/source binding and DS-SCHEMA-002 dependency coverage remain unproved/unenforced | [Shared dependency and adoption](#shared-dependency-and-adoption-handoff); reassess draft [#836](https://github.com/evomimic/map-holons/issues/836) under KEA before implementation | References agree with adopted dependency selections; exact source binding and direct dependency declarations remain distinct obligations. No schema-specific resolution authority. |
| DS-OCC-002 endpoint compatibility and affected schema/consumer repair | Typed relationship authoring: [#839](https://github.com/evomimic/map-holons/issues/839), plus [C4 retained requirements](#capability-4--relationship-conformance) | Uniform describing-type compatibility, corrected declarations/keys/inverses, and public pre-write rejection. |
| Remaining DS-REL/DS-OCC collection policies, cardinality and relationship portion of DS-CONTRACT-003 | [Relationship mutation consistency](#relationship-mutation-consistency-handoff); consume [Holon Evolution implementation](../architecture/holon-evolution-impl-plan.md#capability-4-internal-evidence-handoff) and RC2/RC3 without duplicating their engines | Prospective selected-post-Commit membership, conjunctive cardinality, affected endpoints, additions/removals/derived inverses and reject-before-write evidence. |
| Direct production storage externs bypass Commit; whole-workset PVL preflight is outstanding | [Persistence-boundary hardening](#persistence-boundary-hardening-handoff); retain the [convergence inventory](#final-coverage-and-convergence-milestone) | Internalize/restrict bypasses, preflight exact nodes/tags, preserve atomic publication, and prove sole-gate convergence before making that claim. |
| Validation preparation/performance work remains separately tracked | [#816](https://github.com/evomimic/map-holons/issues/816), [#903](https://github.com/evomimic/map-holons/issues/903), and descriptor-runtime owners | Measured improvements with preserved findings and semantics. New optimization is not a foundation closeout gate. |

### Semantic key authoring and persistence handoff

Deliver original C3d/e/f as functional behavior and its enforcement together. Reuse the delivered
resolver, composer and configuration checker; keep Commit read-only with respect to authored
keys. Preserve exact Version-bound inputs and declaring-owner evidence. Reconcile #834's
keyless Space delivery before implementing remaining keyless paths; do not duplicate it.

Generate the corpus inventory through shared runtime semantics rather than a second composer.
Retain reviewed intended policies, deliberate rekeys and consumer changes: consistency with an
accidentally inherited NoneRule is not proof of intended policy. Keep key-based import targets
usable. Moving a referenced population to keylessness requires an explicit policy and supported
reference mechanism; general keyless imports remain outside the former C3e scope. Preserve
approved HolonSpace and PersonAgent keyless contracts and their producer integrations.

Configured-rule findings must cover unused staged instances. Settle diagnostic identity,
syntax-reporting ownership and the runtime/kernel split of DS-KEY-003 in the functional issue;
the suggested DS-KEY-007 identity is a proposal, not seeded or activated by this replan.
Do not make completion of the general dependency capability a blanket gate for key work;
record the supported import scope and its source-binding enforcement limit explicitly.

### Shared dependency and adoption handoff

[KEA](../architecture/knowledge-evolution-architecture.md#14-dependency-and-adoption-architecture)
owns general dependency/adoption semantics across knowledge artifacts. The
[Holon Evolution boundary](../architecture/holon-evolution-design-spec.md#21-standalone-lineagereference)
separates exact references, independent selection and adopted EU configuration selection;
it does not yet supply detailed coordinated dependency schemas. Missing shared contracts remain
explicit prerequisites, not permission for schema tooling to invent its own version selection.

Reassess #836's SchemaDependency proposal and the old source-binding gate against that shared
model. Schema tooling may verify the shared contract while retaining authored provenance;
manifest membership is source provenance, not a new semantic ownership or dependency authority.
Retire load_with through shared integration rather than replacing it with a schema-only resolver.
A combined successful load and ordinary saved-key selection prove neither scoped source uniqueness
nor consistency through dependencies. Preserve direct-declaration requirements pending explicit
shared design reconciliation. Until delivery, record the supported fresh-import scope and gaps;
fresh loading alone does not prevent scope leakage. Update #836 and #87 before claiming their
handoffs accepted; their current published text is not changed here.

### Relationship mutation consistency handoff

Carry the remaining C4 requirements into functional relationship authoring/mutation delivery.
Use shared Holon Evolution selection and saved evidence; Commit owns the prospective overlay
and affected buckets, not another independent resolver. Saved empty/count results do not prove
that Commit rejects a mutation producing invalid cardinality. Preserve #834's supported removal,
fixed-membership and atomic-outcome guarantees. RC2/RC3 own their occurrence/order engines.

The production SpaceProfile creation/replacement/revival gate remains effective selection plus
prospective inverse-cardinality enforcement. Basic profile schema/persistence fixtures do not
satisfy it. Endpoint, cardinality and extension-rule dispatch work require explicit implementation
ownership; the retained C4 section supplies requirements, not a new mandatory C3→C4 sequence.

### Persistence-boundary hardening handoff

Retain the sole-public-gate target and complete-workset pre-write PVL requirements. The current
inventory identifies holon_storage_persist, smartlink_put and smartlink_delete as production
bypasses. Give their restriction/internalization and exact node/tag preflight a bounded functional
issue. Atomic rollback from #834 does not establish that deterministic PVL failures are caught
before the first write, and does not remove a bypass. Holon deletion and general unknown-outcome
recovery retain their separately deferred contracts; do not expand this handoff to deliver them.

## Foundation closeout checklist

All items remain pending until evidence is recorded. Documentation reconciliation alone does
not certify runtime acceptance or automatically close any original issue/milestone.

- [ ] Record the exact closeout runtime revision, schema/artifact revisions and environment;
  reconcile the delivered table against merged evidence and subsequent baseline changes.
- [ ] Verify the enforcement inventory: seeded identities, active bindings, fixed declaration/
  kernel checks, implemented handlers/evaluators, and untraversed subjects separately. Record
  detached/restored attachments and reconcile snapshot counts without making old counts targets.
- [ ] Reuse existing root/build/WASM, formatting, schema verification, validator unit and relevant
  Sweettest checks on the selected baseline. Cover bootstrap; semantic rejection/findings and
  corrected retry; scalar/enum/default/array conformance; supported keyless Space/removals;
  actual atomic rollback and unknown-outcome safety. Record unavailable checks; do not treat
  missing evidence as passing. Repair demonstrated baseline regressions before closeout.
- [ ] Assign each functional handoff an accountable owner and tracking issue or owning plan;
  reconcile #87 and #836 and affected cross-track references. Preserve original C3/C4 acceptance
  as transferred outstanding work, not completed work. No external handoff is claimed by this edit.
- [ ] Record a dated closeout decision and evidence links using the scoped claim above. Explicitly
  retain key/dependency/relationship enforcement limits, production profile gate, and public
  persistence bypasses. Only then mark the foundation phase closed; final convergence stays open.

## Populated scalar arrays (#866)

[Issue #866](https://github.com/evomimic/map-holons/issues/866) owns end-to-end delivery
of the [Value Array contract](../type-system/value-array-design-spec.md). The December
10, 2026 explicit-literal decision supersedes the December 9 descriptor-dependent source
conversion decisions published in DevDocs PR #115. End-to-end implementation was delivered
in [PR #906](https://github.com/evomimic/map-holons/pull/906), merged December 11, 2026.
The requirements below retain its delivery contract; earlier array deferrals are superseded.
#811/#812 were delivered by PR #869; existing preparation and descriptor-product foundations
are reused.

Retain PropertyValue = BaseValue, append ArrayValue(ValueArray), and preserve the
settled five typed vectors, runtime wire encoding, native scalar bytes/hashes, equality,
non-empty presence, and ArrayElement diagnostic paths. Source representation now follows
explicit syntax: enum("Version") -> {"EnumValue":"Version"}, bytes([0,255]) ->
{"BytesValue":[0,255]}. Arrays remain ordinary lists of scalar forms; enum/bytes arrays
contain these explicit scalar objects in source JSON, not native ArrayValue envelopes.

The host parser/builder must construct native values, including DefaultValue, directly
in LoaderHolon's existing property map before staging or descriptor attachment. The
TDL compiler/decompiler preserve those forms mechanically without descriptor lookup.
Remove scalar and array enum materializers, string-to-enum/default repairs, and
integer-list-to-bytes conversion. Normal default-population retries may remain after
reference resolution, but they copy native values and use no import-origin exception
to choose representation. Descriptors validate kinds, membership, contextual defaults,
and constraints rather than converting values.

Migration belongs to this delivery, including the pre-existing scalar source cases:

- Audit canonical Core/extension TDL, defaults, dedicated enum clauses such as
  deletion_semantic, test fixtures, hand-authored JSON, and source generators.
- Reauthor enum tokens explicitly, including array elements; use bytes(...) / BytesValue
  for bytes scalars and every bytes-array element. Migrate bare deletion_semantic tokens
  to explicit enum literals. Variant declarations and reference positions keep their rules.
- Regenerate canonical imports, bootstrap resources/manifests, and other derived source
  artifacts through existing tooling. Never hand-edit generated JSON.
- Remove descriptor-dependent compatibility fallbacks. Plain strings and integer arrays
  retain their own kind and fail incompatible contracts. Arbitrary nested source lists
  do not imply bytes arrays. No automatic persisted-data or historical-string migration.

Extend existing preparation to exact scalar elements, constraints and enum members,
with zero backend acquisition/derivation during evaluation. Activate ItemCountConstraint
and UniqueItemsConstraint through shared semantics and update PVL/canonical codecs.

Acceptance requires all five native kinds, scalar binary/wire compatibility, explicit
TDL -> JSON -> LoaderHolon -> staged/committed/fresh-readback evidence, mechanical
round trips, and native-typed enum/bytes defaults before any population attempt. Prove
parsing without descriptors, exact token spelling, mixed/nested/malformed rejection,
empty-array rejection versus empty bytes acceptance, descriptor mismatch findings
without retyping, ordinary default retries, indexed provenance and prepared-read bounds.
Use existing dance fixtures for client-visible behavior and isolated Integrity/conductor
evidence for substrate rejection. Source migration and converter removal must land
with the new parser behavior; a representation-only change is incomplete.

General array query operators, key interpolation, automatic stored-data migration,
Examples and Dance transport declarations remain separate. DevDocs #87 continues to
defer Examples. C3a/C3b array deferrals below describe their delivered baseline; #866
superseded those deferrals with PR #906. This does not activate the separately listed features.

## Purpose

This plan records the delivered descriptor-aware Commit Validation foundation, its bounded
closeout, and outstanding enforcement obligations assigned to functional capabilities. Each
functional capability delivers supported runtime behavior and the validation needed to enforce
its contract through real consumer paths. Validation coverage no longer determines a single
cross-subsystem implementation sequence.

The shared validator continues to own assessment contexts, orchestration, findings, constraint
and binding applicability, and reusable entry points above descriptor-independent PVL. Descriptor
retrieval/effective products, dependency adoption, key production, relationship persistence,
default population, Runtime Recognition and Integrity retain their owning designs. New functional
work consumes and extends the existing validator rather than building parallel evaluators.

Corpus counts in this plan, such as attachment, rule, and finding totals, are snapshots of an
evolving schema. Re-check them before implementing each capability rather than treating them as
fixed targets.

The [Commit Validation Design Specification](commit-validation-design-spec.md)
defines the target design delivered by this plan. The [Validation Architecture](validation-arch.md)
defines validation layers and execution boundaries. The
[Validation Extension Schema Design Spec](validation-schema-design-spec.md) defines the one-way
Validation Schema extension and its holonic object model. The
[Descriptor-Kernel Semantic Rules](../type-system/descriptor-semantics-rules.md) define the
meaning of Schema 2.0 `DS-*` rules. This plan wires those meanings into executable validation; it
must not reimplement descriptor inheritance, effective-contract, endpoint-compatibility, or
conformance algorithms.

## Delivery Principles

- A delivery unit is complete only when it demonstrates an observable accept/reject outcome for a
  real holon through a real consumer path.
- A `Constraint` holon carries configured definitional semantics. An effective occurrence of
  `Constraints` makes it applicable. A `ValidationRule` holon names a remaining fixed or
  contextual commitment, and an effective `ValidationBindings` occurrence makes it applicable.
  Commit discovers rule commitments. Subject traversal evaluates every reached effective
  constraint through an internal typed evaluator, independently of any binding. A capability must
  prove every path it activates.
- Rules execute only where the caller supplies the bounded context they require.
- Every capability integrates with production Commit. A capability may span ordered issues when
  the earlier issue delivers independently testable scaffolding and the final issue completes the
  vertical slice. The rules and constraint evaluators it delivers run on the real public Commit
  path by the capability's completion, and its exit demonstration is an observable accept/reject
  outcome through that path. The Final Coverage and Convergence Milestone verifies complete
  coverage and remaining ingress convergence; it is not the first point at which descriptor-aware
  validation reaches Commit.
- Every public Commit validates every live validation and node-persistence candidate derived from
  the complete Nursery. `Abandoned` and already `Committed` entries are not candidates.
  Confirmed rollback discards provisional guest progress; explicit retry reassesses the host
  pre-attempt editable candidates. Already committed entries from a successful attempt are not
  failed-prefix recovery candidates.
  `ValidationState` and prior findings are outputs of an earlier pass, never a cache used to select
  or skip candidate work; each pass replaces validation state and findings together while keeping
  operational errors separate.
- The descriptor-aware crate consumes caller-supplied descriptor-runtime products. It never pulls
  descriptor-runtime dependencies into descriptor-independent PVL or the Integrity Zome.
- Initial execution uses static function or enum dispatch selected by the encountered rule key, with
  an internal evaluator keyed by concrete constraint type. Do not introduce per-family trait
  hierarchies or boxed factories until multiple execution engines or extension-authored
  implementations require them.
- A `ValidationRule` may exist before it is implemented. It becomes active only when an applicable
  type declares an occurrence of `ValidationBindings` in the same delivered capability as a
  compatible handler.
  A coverage test requires every active binding to select an implemented registration.
  An unregistered or unimplemented key fails closed with `UnsupportedValidationRule` before
  rule-describer reads; incompatible placement of an implemented rule produces
  `IncompatibleValidationBinding` and dispatches nothing.
- Bind each rule exactly once, at the descriptor family root named by the binding-placement
  convention in the
  [Validation Extension Schema Design Spec](validation-schema-design-spec.md). `ValidationBindings`
  is additive through `Extends`, so one occurrence on a family root activates the rule for every
  descriptor in that family. A capability does not author the same rule on individual member
  descriptors, and never binds on bare `TypeDescriptor`.
- Each capability adds to the existing validator, rule registry, fixtures, and diagnostics. No
  capability replaces earlier rule selection or result semantics.
- Detach a canonical `Constraints` occurrence only when a delivered validator's subject traversal
  would reach it without a compatible evaluator. Reachability, not presence, is what triggers
  fail-closed handling: an occurrence is discovered when a subject validator reads the governing
  descriptor of a subject it actually traverses. An attachment no delivered traversal reaches costs
  nothing to leave in place, and leaving it preserves the declaration for schema readers, authoring
  tools, and later capabilities.
- Where a detachment is required, the capability that delivers the evaluator restores it, in the
  same delivery as the evaluator, Commit integration, and accept/reject tests. This mirrors the
  `ValidationBindings` policy above.
- This is an intentional rollout model, not a restatement of fail-closed deferral. It does not
  weaken the invariant that **every effective attachment a delivered traversal reaches must resolve
  to a compatible handler or reject Commit**: a detached attachment is genuinely absent from the
  schema rather than present and excused, and an attachment outside the delivered traversal is
  outside the coverage that Commit currently claims. A successful Commit therefore proves
  conformance to the schema as it currently stands, over the subject levels the delivered validator
  traverses, and every reachable attachment still fails closed when unsupported.
- Detaching a constraint weakens the schema; reattaching it later tightens the accepted state.
  Pre-production holons admitted under the weaker schema may become nonconforming when the owning
  capability restores the attachment. The same tightening occurs when a capability first traverses a
  subject level whose attachments were left in place. That is an accepted pre-production rollout
  assumption here; the same move after production would require explicit schema versioning,
  migration, or reset.
- A multi-issue capability is complete only when its final issue closes the vertical slice —
  attachments, handlers, Commit integration, and tests. The Final Coverage and Convergence
  Milestone then verifies coverage and ingress convergence over the accumulated result.

## Precursor — VAL-PRE: Shared Construction and Dependency-Safe Outcomes

Before schema rule execution begins:

- retain shared best-effort `WritableHolon::populate_defaults()` attempts in construction,
  staging, and clone paths; descriptor attachment through `with_descriptor()` also attempts defaults;
- retain ordinary loader default-population retries after assembly. The delivered
  enum-materialization path is retired by #866 in favor of explicit native literals.
  Commit assesses actual explicit state and never injects defaults; use the current
  [construction contract](../descriptors/layered-desc-arch.md#6-best-effort-default-population);
- define dependency-light, serializable `CommitValidationViolation` primitives in `core_types`,
  below `holons_core` and above descriptor-independent `integrity_core_types`, without bound
  references;
- add staged identity-only validation findings separate from operational errors and a controlled
  operation that replaces state and findings together; and
- reserve `HolonError` for assessment that cannot complete reliably and `ValidationResult` for
  durable evidence. `CommitValidationReport` is not defined here: it never crosses a boundary, so
  it needs no serialization and no home below `holons_core`, and arrives with the validator in
  Capability 1.

**Superseded construction proposal:** the former `DefaultsDeferredNoDescriptor` outcome,
state-driven retries, and requirement that every producer complete defaults before Commit are
historical only. Best-effort attempts create no preparation state or separate acceptance gate.

Clone coverage must prove that population fills only omissions in the newly created independent
staged clone and never retroactively changes persisted historical state.

This precursor also delivers the controlled staged-outcome replacement used by validation.
Capability 1 completes the remaining narrow `holons_core` facade: effective targets with
provenance, constraint/binding accessors, subtype compatibility, semantic undescribed-property
detection, `EnforceMinimum`, and native value-kind classification.

## Precursor — VAL0: Core Schema/TDL Vocabulary and Non-Strict Load

`VAL0` delivers the source/schema foundation, not runtime enforcement or strict Commit/bootstrap
acceptance. It proves that the target Core and Validation Schema source corpora parse, lower,
round-trip, and load through the available non-strict schema-loading path. An attached constraint
is not silently treated as executable merely because VAL0 can represent it.

- Core TDL and generated JSON for generic `Constraint` / `ConstraintType` /
  `MetaConstraintType`, abstract `Rule`, `RuleOf` / materialized `Rules`, `Constraints`, and the
  authored `ConstraintType -[ApplicableToDescriptorTypes]-> TypeDescriptor` / materialized
  `TypeDescriptor -[HasApplicableConstraintTypes]-> ConstraintType` applicability pair; plus
  the `rule_of "<SchemaKey>"` TDL surface; and
  the initial Core constraint types: `StringLengthConstraint.ConstraintType`,
  `BytesLengthConstraint.ConstraintType`,
  `NumericRangeConstraint.ConstraintType`,
  `ItemCountConstraint.ConstraintType`, `UniqueItemsConstraint.ConstraintType`, and
  `CardinalityConstraint.ConstraintType`; plus `ValidationRule`, Commit rule families, rule
  metadata, and the `ValidationBindings` relationship-contract definition;
- the reusable Core `ZeroOrMore.CardinalityConstraint`, `ExactlyOne.CardinalityConstraint`,
  `ZeroOrOne.CardinalityConstraint`, and `OneOrMore.CardinalityConstraint` instances, without an
  authoring policy that requires their reuse;
- the normalized Core constraint configuration contracts: optional paired `Minimum` / `Maximum`
  with associated inclusivity properties for length, integer-range, and item-count constraints;
  presence-only uniqueness; and inclusive required `Minimum` plus optional `Maximum` for
  cardinality;
- removal of the legacy one-bound Core constraint types and their `ConstraintLength`,
  `ConstraintIntegerValue`, `ConstraintItemCount`, `ConstraintIsInclusive`, and
  `ConstraintEnabled` configuration model, with no legacy descriptor-property fallback;
- source fixtures proving explicit `ConstraintName`, `rule_of`, explicit `Constraints`
  attachment, direct applicability, inherited effective cardinality, incompatible attachment
  rejection, and extension-schema attachment/reuse; and
- Core configured constraints and classified MAP-seeded `ValidationRule` identities, with no active
  rule binding occurrences until their handlers are delivered. The complete current-rule
  disposition table in `validation-schema-design-spec.md` is the migration authority;
- the re-scoped one-way Validation Schema extension for implementations, rule sets, results,
  `Validate`, and non-Commit rule families; and
- normal Validation-extension source/loading acceptance against Core.

After VAL0, a schema may contain configured constraints and rule identities. From Capability 1
onward, production Commit must reject an effective attached constraint for which no compatible
handler is registered.
Constraints apply through their ordinary effective `Constraints` occurrences whenever subject
traversal reaches them, independently of bindings; a rule becomes active only when a capability
supplies a compatible handler and the corresponding occurrence of `ValidationBindings`. The
capabilities below make those paths operational.

### VAL0 follow-up — superseded rule metadata and inventory removals

VAL0 has landed. The following canonical-corpus edits it implies are outstanding and are tracked
here as VAL0 follow-up work. They are source-and-regeneration changes, not new capability scope.
The metadata and inventory removals must land before the Final Coverage and Convergence Milestone
checklist can be evaluated. The `Constraints` detachment must land before Capability 1, because
Capability 1 gates production Commit and the corpus must not carry an attachment that Capability 1's
subject traversal reaches without a compatible evaluator:

- remove the superseded `DefaultSeverity` and `MinimumBlockingBehavior` property descriptors, the
  `ValidationBlockingBehavior` enum value type and its variants, their declarations on the Commit
  rule-family type, and their per-instance values from `schema-src/core/validation.tdl`, leaving
  the four-property metadata closure defined by the
  [Validation Schema Design Specification](validation-schema-design-spec.md);
- remove the five rule instances marked “Remove” in that document's disposition table
  (`CoreAccumulatorsAreAdditive`, `StringLength`, `IntegerRange`, `BytesLength`, and
  `RelationshipCardinality`), taking the seeded inventory from 50 to the target 45;
- detach every canonical `Constraints` occurrence that a delivered validator's subject traversal
  would reach without a compatible evaluator, so the corpus asserts only the invariants the current
  implementation enforces. **The detached set is exactly one occurrence:
  `MapStringValueType.StringValueType -[Constraints]-> Length16k.StringLengthConstraint` in
  `schema-src/core/concrete-value-types.tdl`, restored by Capability 3.** Record it so Capability 3
  reattaches precisely what was removed.

  The scope is this narrow because reachability, not mere presence, is what triggers fail-closed
  handling. An effective `Constraints` occurrence is discovered when a subject validator reads the
  governing descriptor of a subject it actually traverses. At VAL0, the canonical corpus's
  `Constraints` occurrences separated cleanly by reach (counts are a VAL0 snapshot):

  | Occurrences | Attached to | Reached by | Disposition |
  | --- | --- | --- | --- |
  | 1 `StringLengthConstraint` | `MapStringValueType.StringValueType` | Value Validation, delivered by Capability 1 | Detach now; Capability 3 restores |
  | 158 `CardinalityConstraint` | declared and inverse relationship descriptors | Relationship Validation, delivered by Capability 4 | Leave attached |

  The 158 cardinality occurrences are unreachable from the Capability 1 cohort, which traverses
  holon, property, and value subjects only. Capability 2 validates a relationship descriptor holon
  through its own governing meta-type, whose effective `Constraints` are the meta-type's own, not
  the cardinality the descriptor declares about its instances. Nothing before Capability 4 evaluates
  them, so nothing before Capability 4 can fail closed on them.

  Leaving them attached preserves relationship cardinality as schema *declaration* throughout the
  sequence. That matters because cardinality has no other expression in the corpus — the
  `MinCardinality` / `MaxCardinality` properties were retired when the occurrences were mechanically
  migrated from the former TDL `cardinality` syntax — so detaching them would delete the declaration
  itself from 14 files and require restoring it byte-for-byte later, with no enforcement gained in
  return; and
- regenerate every affected projection under `generated/json-imports/` from TDL through
  `map-schema` — `core/validation.json` for the metadata and rule-inventory removals, and
  `core/concrete-value-types.json` for the detachment — and update the affected loader metrics
  fixtures. Do not hand-edit generated JSON.

---

# Capability 1 — Basic Descriptor-Aware Holon Conformance

## Outcome

The shared validator can assess a staged holon, return a `CommitValidationReport`, and project
identity-only findings into staged and wire outcomes. This is the first end-to-end
vertical slice: the delivered cohort gates real public Commit. Rule families and constraint types
owned by later capabilities are not yet attached to the corpus, so they are not yet part of the
schema this Commit enforces.

Capability 1 is delivered through two ordered issues. VAL-C1a delivers the validator core, active
bindings, compatibility proof, and clean whole-corpus conformance without changing production
Commit behavior. VAL-C1b completes the vertical slice by integrating that validator with public
Commit and its rejection surface. Capability 2 is not a prerequisite for VAL-C1b.

## VAL-C1a — Validator Core and Corpus Conformance

- Rename the existing descriptor-independent `shared_validation` crate to `pvl_validation` and
  update its workspace registrations and consumers before introducing the distinct
  descriptor-aware crate.
- Create the WASM-safe `holons_validation` crate, distinct from the PVL/Integrity-focused
  `pvl_validation` crate.
- Define only the typed contexts, entry point, collector, report, and static dispatch required by
  this capability; reuse the dependency-safe violation types from VAL-PRE.
- Resolve the caller-supplied descriptor and its effective contract through descriptor-runtime
  APIs; do not duplicate descriptor-kernel logic.
- Publish `equals_or_extends`, `EffectiveRelationshipMember`, and the canonical
  `effective_relationship_targets(descriptor, member)` descriptor-runtime API. It returns populated
  effective relationship targets with `declared_on` provenance in ancestor-before-local order.
  Deliver `effective_constraints()` and `effective_validation_bindings()` as convenience wrappers.
  Do not publish a duplicate effective-member algorithm, rely on an `available_relationships` API
  that only reports permitted relationship names, or build parallel catalogs or lineage traversals.
- Add `ReadableHolon::undescribed_property_names()` as a semantic descriptor-runtime operation;
  keep raw property and relationship enumeration private.
- Add the `EnforceMinimum` computation used by required-property validation: concrete holons enforce
  every required effective member, while abstract descriptor holons may omit category-specific
  members but must still satisfy the universal descriptor contract. Derive the universal member
  set from the effective contract of `MetaTypeDescriptor.HolonType`, reusable once per validation
  run, and use existing descriptor wrappers and identities rather than a parallel contract model.
- Add a kind-only descriptor API, separate from `ValueDescriptor::is_valid()`, that classifies by
  identity through `equals_or_extends` rather than descriptor-name strings. Preserve all existing
  classifications, including `AnyBaseValue`, `ValueArray`, and `Unsupported`, while exposing the
  five native families required by this cohort.
- Treat `holon_descriptor()` as bootstrap navigation. A resolution failure records a finding on the
  `StagedHolon` and prevents descriptor-dependent validation; `DescribedBy` cardinality remains
  ordinary relationship validation.
- Add a static rule registry keyed by canonical rule identity and an internal constraint evaluator
  keyed by concrete constraint type, recording required mode/context compatibility. Implement both
  through plain functions or small typed handler enums.
- When Capability 1's conformance path encounters an effective attached concrete `ConstraintType`
  with no compatible internal handler, produce a blocking `UnsupportedConstraintType` finding. It
  must never be ignored, treated as inactive, or satisfied by retired relationship descriptor
  properties. Capability 1 proves this fail-closed behavior but does not evaluate cardinality.
- Validate the minimum holon-conformance cohort:
  - required-property presence using `EnforceMinimum`;
  - no undescribed populated properties; and
  - BaseValue-versus-ValueType native-kind compatibility, migrated from existing checks rather
    than duplicated.
- Author the first active `ValidationBindings` occurrences in canonical Core TDL, at the family
  roots named by the binding-placement convention, and regenerate the affected projections under
  `generated/json-imports/` through `map-schema`. This capability activates exactly the cohort
  above, which is seven occurrences across `schema-src/core/root.tdl` and
  `schema-src/core/abstract-value-types.tdl`:

  | Binding target | Rule |
  | --- | --- |
  | `PropertyType.TypeDescriptor` | `RequiredPropertyPresence.ValidationRule` |
  | `HolonType.TypeDescriptor` | `NoUndescribedProperties.ValidationRule` |
  | `StringValueType.ValueType` | `BaseValueKindMatchesString.ValidationRule` |
  | `IntegerValueType.ValueType` | `BaseValueKindMatchesInteger.ValidationRule` |
  | `BooleanValueType.ValueType` | `BaseValueKindMatchesBoolean.ValidationRule` |
  | `BytesValueType.ValueType` | `BaseValueKindMatchesBytes.ValidationRule` |
  | `EnumValueType.ValueType` | `BaseValueKindMatchesEnum.ValidationRule` |

  These are the first active occurrences in the corpus, so this capability discharges the
  compatibility obligation the Validation Extension Schema Design Spec assigns to the first
  active-binding capability: prove that a compatible rule-family/descriptor-kind pairing is accepted
  and that an incompatible pairing fails as descriptor/schema self-conformance before handler
  dispatch.
- Add no new `Constraints` occurrences. Assert that the Capability 1 traversal discovers an empty
  effective constraint set over the manifest-selected canonical corpus; retained relationship
  cardinality attachments remain outside its holon/property/value subject traversal.
- Regenerate `generated/json-imports/core/root.json`,
  `generated/json-imports/core/abstract-value-types.json`, and the operational bootstrap bundle and
  resource copies from TDL through `map-schema`; do not hand-edit generated JSON.
- Run the cohort in report-only mode over every holon in Core and every manifest-selected extension
  package, including descriptor holons. Assert that all seven binding identities are discovered,
  every cohort handler is dispatched, and the run produces zero findings. Fix every corpus defect
  in VAL-C1a; a clean corpus is part of the issue's completion criteria.
  [map-holons #803](https://github.com/evomimic/map-holons/issues/803) later retired this
  Sweettest run, which assessed saved holons through a non-production traversal. Strict bootstrap
  Commit now gives the zero-findings evidence. A static `map-schema` test inventories the bound
  rules, and a unit test covers the Bytes binding.
- Add shared happy-path and focused failing fixtures, fail-closed unsupported-rule and
  unsupported-constraint coverage, native-kind coverage, active-binding registry coverage, and
  staged/transient/smart-reference coverage for semantic undescribed-property detection.

## Obsolete open-member policy removal

`AllowsAdditionalProperties` and `AllowsAdditionalRelationships` are retired. Every populated
instance property and independently authored relationship must bind to the holon's effective
descriptor contract. Additive `InstanceProperties` and `InstanceRelationships` remain ordinary
`Extends` behavior; any future restriction on subtype additions is a separate design concern.

Capability 2 owns removal of the obsolete properties from the Core Schema, runtime accessors and
validation exemptions, TDL syntax and tooling, generated imports, and affected tests. The fixed
Commit authored-name check below already rejects populated undeclared relationships; that
prerequisite does not complete the broader relationship-conformance contract in Capability 4.

## Delivered follow-up: declared authoring and phase-specific cloning

[map-holons #717](https://github.com/evomimic/map-holons/issues/717) /
[PR #720](https://github.com/evomimic/map-holons/pull/720) implements the common pre-write
source-contract check: every populated authored relationship name must be effective and declared.
Inverse and unknown names produce `RuleViolation { code: "UndeclaredRelationship" }` with exact
source/name/target subjects. This is a fixed Commit preparation invariant, not an activated rule.
The loader preserves raw assembled input and delegates semantic rejection to Commit. Operational
loader failures remain distinct. Saved clones require descriptors and retain only declared
relationships; transient/staged clones preserve authored input. See the
[transaction specification](../transactions/transactions-design-spec.md#8-semantic-cloning-and-staging).

This delivers part of DS-BIND-002 enforcement ahead of the broader relationship capability. It does
not implement endpoint conformance, ordering/cardinality constraints, property binding completion,
or subtype-extensibility enforcement. Do not restore target-side inverse classification or the
superseded dedicated inverse finding. [#719](https://github.com/evomimic/map-holons/issues/719) is
closed: its `AllowsAdditional*` description work was absorbed by the obsolete open-member policy
removal above, and its remaining retry-scope and clone/finding verification is recorded by the
Capability 2 exit demonstration and the convergence milestone rather than by the issue. This
follow-up is not a Capability 2 dependency. PR merge status and the current implementation remain
the delivery-status evidence.

## VAL-C1b — Commit Integration

- Consume VAL-PRE's staged identity-only findings, wire projection, and controlled outcome
  replacement. No new validation result transport model is introduced here; the staged pool
  exported as session state carries per-holon findings to the client on the same round trip that
  returns the Commit response.
- Extend the Commit response surface. `CommitResponse` is a holon whose type is defined in the
  dance extension schema (`schema-src/dance/schema.tdl`), not Core, so this capability adds there:
  a `Rejected` variant on the `CommitRequestStatus` enum value type, a `RejectedHolons` /
  materialized-inverse relationship pair on `CommitResponse.Projection` alongside `SavedHolons`,
  and the report-derived violation count. Remove the misleading `AbandonedHolons` /
  `AbandonedByCommit` pair: abandonment remains represented by staged state and operationally
  failed holons remain live candidates with errors rather than being classified as abandoned.
  `CommitsAttempted` counts live validation and node-persistence candidates and excludes
  `Abandoned` and already `Committed` entries.
  Regenerate `generated/json-imports/dance/schema.json` from TDL rather than hand-editing it.
  `Rejected` remains a semantic no-write response. The atomic rollback follow-up below supersedes
  the delivered `Incomplete` persistence-failure behavior.
- Add `Rejected` to `LoadCommitStatus.MapEnumValueType` and its Rust status representation, then
  update the transaction, loader, and Sweettest status consumers. Rejection means attempted and
  refused, not skipped.
- Keep the response surface minimal by relying on the staged-pool delivery path. Per-holon findings
  are stored on the staged holon and carried outward in its wire projection when a dance response
  restores session state, so the response does not need to re-deliver them. `RejectedHolons`
  identifies which staged holons to inspect; the findings themselves arrive with the pool.
- Capability 1 had no unattached finding to transport. Capability 2 adds transient
  `CommitValidationFinding.Projection` carriers through `CommitResponse.HasValidationFinding`,
  following the loader's `HasLoadError` pattern. Findings remain in one flat report and are
  materialized only at response construction. `ValidationViolationCount` includes both staged
  and carrier findings; no report is serialized into a string property.
- Keep `CommitValidationReport` guest-internal and in memory; expose neither a serialized report
  property nor bound references.
- Gate the existing public production Commit persistence path with assessment of the complete
  Nursery. The Nursery and its `StagedHolon` states remain the authoritative Commit workset; this
  capability introduces no separate Commit-plan representation. Rejection performs zero writes,
  leaves the transaction open with its staged candidates and replacement findings, and returns
  `Rejected`; acceptance continues through existing Commit behavior. Operational persistence
  failure must escape the outer zome call under the atomic rollback follow-up below.
  Classify live candidates through a reference-layer helper. Use that set for validation, response
  accounting, and node persistence. Cover the complete required Pass 2 workset within the same
  atomic attempt; do not depend on Committed failed candidates surviving a rollback. Identical
  SmartLink replay against existing identities remains an idempotent success;
  conflicting canonical keys or authoritative relationship properties remain operational failures.
  Abort on Pass 1 or Pass 2 persistence failure without importing guest progress. Report the
  call error; preserve the host pre-call work rather than adopting failed guest staged states.
- Assess all candidates before installing outcomes. If assessment fails operationally, install no
  partial validation outcomes. After a completed assessment, replace state and findings together
  per staged holon while preserving operational errors; this does not require transaction-wide
  atomic mutation.
- Add end-to-end public Commit fixtures for an accepted Commit; inherited required-property
  rejection; zero node and SmartLink writes; rejection status, count, and `RejectedHolons`;
  staged-pool finding projection; corrected retry; abandoned and committed workset behavior;
  confirmed atomic rollback and separately classified unknown outcomes; loader rejection accounting; and clean Core bootstrap. VAL-C1a's rule,
  registry, unsupported-handler, and corpus tests remain the proof of cohort-wide validator
  coverage; duplicating every rule through public Commit is not required here.
- Migrate existing Sweettest fixtures that commit undescribed holons. Describe fixtures whose
  purpose requires successful persistence or transaction lifecycle behavior, preferably with
  scenario-specific builders instead of the broad Book/People/Publisher setup. Keep purely
  pre-Commit staging fixtures undescribed where useful. Repurpose one direct Commit case and one
  loader case to assert semantic rejection, and remove or repurpose cases whose only claim was that
  undescribed persistence succeeds. Audit every staged passenger in mixed fixtures, not only the
  fixture's primary subject.

## Production Commit integration

VAL-C1b wires the VAL-C1a validator into public Commit for the cohort Capability 1 delivers:

```text
complete staged Nursery
    -> public Commit begins validation
    -> discover effective constraints and dispatch applicable bindings for each staged holon
    -> run the delivered conformance handlers and fail closed on encountered unsupported constraints
    -> reject the persistence-candidate set when violations exist
    -> otherwise proceed through the existing Commit persistence path
```

The guarantee this establishes is scoped to the schema as it currently stands and to the subject
levels this capability traverses. It is not yet the complete claim that Commit is the sole gate
for create, update, and relationship-occurrence mutation; that claim depends on the extern/API
convergence verified at the Final Coverage and Convergence Milestone. Holon deletion remains outside this
plan's gate claim.

The Holon Data Loader is one producer of staged content. It resolves references and attempts
defaults before Commit, but it does not own a validation gate.

## Non-goals

- Descriptor-holon self-conformance beyond `EnforceMinimum` and the first-active-binding
  compatibility proof required in VAL-C1a.
- String/range/enum/key constraints, relationship semantics beyond this cohort, Runtime
  Recognition, persisted evidence, and dynamic implementation dispatch.
- Default population, which belongs to VAL-PRE rather than Capability 1.

## Dependencies

- VAL0 Core Commit vocabulary and Validation-extension package-load acceptance.
- VAL-PRE construction assistance, dependency-safe findings, staged/wire result projection, and controlled
  outcome replacement.
- The dance extension schema, for the `CommitResponse` rejection surface above.

VAL-C1a owns the remaining descriptor-runtime façade and native-kind prerequisites needed by this
cohort. VAL-C1b depends on VAL-C1a, but neither issue depends on Capability 2.

## Exit demonstration

VAL-C1a demonstrates all seven active bindings and all cohort handlers over the complete
manifest-selected canonical corpus, including descriptor holons, with zero findings and an empty
effective constraint set at its delivered subject levels. Its fixtures also prove compatible and
incompatible family binding before dispatch and fail-closed unsupported rule and constraint paths.

VAL-C1b demonstrates that a public Commit over an otherwise valid staged holon that omits a
required property is rejected before any node or SmartLink write and produces a
`CommitValidationReport` and wire/staged projections. The rule reaches that holon through
inheritance alone:
`RequiredPropertyPresence.ValidationRule` is bound
once on `PropertyType.TypeDescriptor`, and the property descriptor governing the omitted property
inherits it additively through `Extends` with no binding of its own. One accepted Commit persists.
Response fixtures show a rejected assessment projecting `Rejected`, `RejectedHolons`, and its
derived violation count distinctly from an operational failure, prove that the rejected holon's
identity-only findings arrive with the returned staged pool, and prove correction and retry.
Workset fixtures prove that abandonment remains visible only through staged state and is excluded
from `CommitsAttempted`, while already committed entries can complete relationship persistence on
retry. Loader fixtures map rejection distinctly without creating operational load errors, and the
canonical Core bootstrap remains accepted. VAL-C1a's tests remain authoritative for all seven
bindings, every delivered handler, and unsupported rule and constraint handling. Strict bootstrap
Commit is the clean-corpus evidence.

---

# Capability 2 — Descriptor Self-Conformance

## Outcome

Descriptor holons themselves are validated against Schema 2.0 structural and effective-contract
invariants through the dispatch, result, and assessment path established by Capability 1.

## Scope

- Remove `AllowsAdditionalProperties` and `AllowsAdditionalRelationships` completely: delete their
  Core property descriptors and defaults, remove them from meta-type contracts and `LoaderHolon`,
  remove runtime accessors and the `no_undescribed_properties` exemption, retire their TDL syntax
  and compiler/decompiler handling, and update affected tests. Regenerate all affected imports and
  resource copies through `map-schema`; do not hand-edit generated JSON. With the exemption gone,
  `DS-BIND-001` and `DS-PROP-003` reject undeclared populated properties unconditionally.
- Use the descriptor holon's governing descriptor and effective `Constraints` and
  `ValidationBindings` relationships; do not recurse into descriptor self-conformance during
  ordinary instance validation.
- Keep validation subjects separate from supporting inputs. Do not schedule all members of a
  Schema merely because one descriptor is staged. The post-C2 reference correction below removes
  the delivered whole-Schema scan and its ancestry-based preparation.
- Implement the `DS-STRUCT-*` rules for `DescribedBy`, `Extends`, lineage termination, and
  descriptor-root invariants.
- Retain `DS-SCHEMA-001` for exact versioned Schema `DependsOn` acyclicity without member scans.
  C2 delivered `DS-SCHEMA-002`; the post-C2 correction deactivates it and removes preparation used
  solely by that check. Retain its unbound rule definition and normative subject-local invariant;
  restoration requires a separate dependency/impact design. Enforce `DS-SCHEMA-003` only in the
  descriptor kernel with an exhaustive inheritance-table unit test for every named non-local
  member and the local fallback; do not create a rule handler or binding for it.
- Implement `DS-KIND-*` rules for explicit Instance TypeKind anchors, abstract anchors, root
  exceptions, and graph-derived describing-category pairing.
- Implement `DS-CONTRACT-*` rules for inherited-member redeclaration, unique member names,
  well-formed effective members, and member-kind compatibility.
- Implement `DS-CONSTRAINT-001` through `DS-CONSTRAINT-003` for monotonicity, attachment
  applicability, and configuration validity.
- Under `DS-CONSTRAINT-003`, enforce all constraint-family-specific and conditional configuration
  presence rules. Do not infer such requiredness from the shared configuration `PropertyType` or
  introduce per-binding requiredness.
- Validate constraint *declarations* without requiring their evaluators. `DS-CONSTRAINT-001`
  through `DS-CONSTRAINT-003` assess whether an attachment is applicable to the constrained
  descriptor, whether its configuration is well formed, and whether a subtype relaxed an inherited
  applicable constraint. None of that requires the ability to evaluate the constraint against a
  subject, so this capability does not emit `UnsupportedConstraintType` for a well-formed attachment
  whose evaluator a later capability delivers. `UnsupportedConstraintType` remains reserved for the
  point of evaluation: a subject validator that reaches an effective attachment and cannot resolve a
  compatible evaluator for its concrete `ConstraintType`. This is what lets the 158 retained
  `CardinalityConstraint` occurrences be declaration-checked here and first evaluated in
  Capability 4.
- Preserve descriptor and member provenance in every accumulated violation.

### DS-CONTRACT-003 enforcement boundary

The full normative requirement remains unchanged: every effective member field must satisfy its
own value, endpoint, collection, and constraint policies. Enforcement is delivered incrementally
through C2–C4; C2 does not claim complete enforcement of `DS-CONTRACT-003`.

| Enforcement owner | Delivered checks |
| --- | --- |
| Existing validation, retained by C2 | Required property presence, native value kinds, missing/multiple `DescribedBy` findings, and the existing undeclared authored-relationship gate. C2's removal of `AllowsAdditional*` also makes undeclared-property rejection unconditional. |
| C2 effective-definition structure | Required singular fields resolve exactly once and optional singular fields at most once within the C2 cohort; effective member identity/name checks and `DS-CONTRACT-004` category compatibility. Enumerate the covered effective fields in implementation traceability; this is not an unrestricted singularity checker that imports later rule families. |
| C2 constraint declarations | Attachment applicability, inherited-obligation preservation, and configuration validity, including bound presence and types, non-negative bounds (narrowed by VAL-C3a to length, item-count, and cardinality families), interval consistency, and family-specific requirements. |
| C3 value semantics | Configured value evaluation and remaining property-binding, enum, default, and key conformance, including descriptor fields. Effective `InstanceKeyRule` resolution and integrity remain here. |
| C4 relationship semantics | Relationship descriptor integrity, inverse pairing and endpoint correspondence, occurrence endpoint compatibility, ordering/duplicate policies, and occurrence cardinality, including relationships authored by descriptor holons. |

Checking a cardinality declaration is C2; evaluating governed occurrence counts is C4. Checking
member categories under `DS-CONTRACT-004` is C2; general relationship endpoint compatibility is C4.
Use the shared C3/C4 validators rather than introducing separate evaluators for descriptor fields.

This delivery boundary does not weaken existing fail-closed behavior: an already-active subject
traversal that reaches an unsupported mandatory constraint still rejects. Declaration checking
alone does not require that constraint's subject evaluator. After C2, acceptance establishes the
delivered checks, not compliance with policies whose enforcement arrives in C3 or C4.

## Non-goals

- Ordinary-instance property/value/relationship conformance beyond Capability 1.
- A second descriptor structure or effective-contract algorithm.

## Dependencies

- Capability 1.
- Descriptor Runtime Platform effective descriptor and descriptor-kernel products.

## Exit demonstration

Malformed descriptor fixtures reject public Commit with deterministic `DS-*` diagnostics and
provenance. Fixtures explicitly reject incompatible constraint attachments and
attempted effective-state relaxation, while an extension schema proves a valid new constraint type
and a valid adoption of a reusable dependency-owned constraint. Valid Core and Validation-extension
packages continue to load through the appropriate non-strict or implemented strict path. A focused
fixture distinguishes Schema dependency cycles from subject-local reference checks: staging one
descriptor must not trigger a scan of every Schema member. The post-C2 correction deactivates
DS-SCHEMA-002 pending its separate restoration design; coverage reports must state that gap.
Valid staged definitions pass the same public Commit path and persist. A semantically rejected
Commit leaves Pass-2 persistence intent unchanged: the staged round trip preserves each candidate's
`relationship_commit_scope` and `touched_relationship_names`, so the accepted retry persists exactly
the relationship set an unrejected attempt would have. Rule-to-test traceability enumerates the
effective fields covered by C2 and distinguishes completed structural/declaration checks under
`DS-CONTRACT-003` from policy evaluation assigned to C3/C4; C2 acceptance does not claim the latter.


### VAL-C2 Phase 7 — declaration execution mapping

The declaration pass is separate from subject constraint evaluation. One
`ConstraintDeclarationAssessment` is created per Schema assessment, over stable prepared inputs.
Under the agreed reference-semantics correction, inputs follow actual bound references without
saved-source substitution. Retain the delivered checks for configured constraints reached through
descriptor attachments and staged owned constraints without attachments. Schema scoping organizes
these results; it is not a reason to enumerate every member or validate unstaged saved definitions.
Reusable dependency-owned constraints are checked once in each relevant Schema scope; declaration assessment never changes `RuleOf` or `ComponentOf` ownership.

| Semantic check | Execution mapping | Isolated runtime proof |
| --- | --- | --- |
| `DS-CONSTRAINT-001` | `InheritedValueConstraintNonRelaxation.ValidationRule`, prepared on the constrained descriptor for dispatch at `MetaTypeDescriptor.HolonType` | `broader_local_constraints_preserve_inherited_obligations_and_check_reusable_rules_once`; `malformed_effective_state_cannot_remove_or_reattribute_an_inherited_constraint` |
| `DS-CONSTRAINT-002` | Fixed declaration check on the constrained descriptor; no seeded rule identity | `invalid_declarations_accumulate_attachment_findings_and_fresh_assessment_accepts_correction`; `extension_owned_constraint_and_dependency_owned_reuse_do_not_change_ownership` |
| `DS-CONSTRAINT-003` | Fixed declaration check on the configured constraint holon; no seeded rule identity. A future binding would belong at `ConstraintType.HolonType` | `bounded_configuration_boundaries_are_declarations_without_evaluators`; `cardinality_and_presence_only_uniqueness_have_distinct_configuration_contracts` |

**Phase 8 collector and installation contract.** This pass uses one Schema-scoped collector,
never the per-candidate collector supplied to range-based outcome installation. A configured
constraint's first encounter emits findings against that constraint, even when reached through a
different descriptor; subsequent encounters reuse its result. Before installing outcomes, route
findings by their structured subject identity to the corresponding live staged candidate. Findings
without a staged subject carrier go to the transaction-wide carrier. Never install the entire
Schema collector on the candidate that happened to encounter the constraint first. The regression
`shared_invalid_constraint_findings_keep_their_subject_in_either_candidate_order` pins subject
attribution; Phase 8 must additionally test installation in both candidate orders, including an
unstaged shared constraint.

**Related rule findings.** Declaration parameter membership (`DS-CONSTRAINT-003`) and C1's
`NoUndescribedProperties` (`DS-PROP-003`) are independent rules. After activation, both may report
the same populated undeclared parameter on the same constraint holon. This is permitted by the
issue's finding-provenance policy allowing related findings without cross-rule deduplication; it
is not permission to execute either assessment twice. Retain both rule identities/codes and
complete messages. Phase 8/9 orchestration must reuse prerequisite results and avoid repeating a
rule through prerequisite and binding dispatch. Declaration checking must remain usable for
reusable constraints without requiring a subject evaluator merely to check their configuration.

The kernel supplies parent and child effective constraint contributions before normalization. The
preservation check compares selected constraint identities and original declaring descriptors; it
does not compare each local interval with its parent's interval. Retaining inherited obligations
makes a broader local contribution valid. A negative preservation fixture must explicitly corrupt
the effective product, since additive authoring has no removal or override operation.

Declaration observations use `constraint_attachment_count` and `constraint_declaration_count`.
The first measures effective attachments actually visited; the second measures distinct configured
holons checked in the Schema scope. Corpus totals are derived from visited contributions rather
than a fixed cardinality-attachment inventory. Neither increments `effective_constraint_count`,
which remains exclusive to subject evaluation. The
`declaration_acceptance_does_not_enable_an_unsupported_subject_evaluator` test covers both paths:
a valid declaration requires no evaluator, while a subject traversal reaching an unsupported
mandatory constraint still rejects.

The configuration pass checks prospective declared parameter membership and the normalized
non-negative integer bounds (VAL-C3a narrows this to non-signed families), conditional Boolean
inclusivity, cardinality exception, and presence-only uniqueness configuration. Own-contract requiredness and native-kind checks remain
with the shared C1 validators in the readiness pass. This is C2 structural/declaration coverage of
`DS-CONTRACT-003`; value, enum, default and key policies remain C3, and relationship endpoint,
collection and occurrence/cardinality policies remain C4. No occurrence counts are evaluated here.

Malformed readable declarations produce findings; dependent attachment checks report blocking
findings where necessary. Operational read failure invalidates the whole assessment and its
collector. A corrected retry creates a fresh scope and recomputes declarations from the referenced
saved versions and explicit staged candidates. The correction removes implicit successor
selection; rewrite substitution-based tests while retaining their independent error and provenance controls.

Phase 7 supplies isolated APIs, a registered monotonicity handler and tests. Commit scheduling
arrives in Phase 8; the new binding roots and fixed declaration path activate with canonical
bindings and projections in Phase 9. Cardinality attachments remain attached, and `Length16k`
remains detached throughout this phase.

---

# Capability 3 — Value, Enum, Default, and Key Conformance

> **Disposition:** C3a/b and C3c-2 are delivered; the complete original C3 exit is not.
> C3d/e/f requirements below transfer to [semantic key authoring and persistence](#semantic-key-authoring-and-persistence-handoff).
> Source binding transfers to the shared dependency handoff. Historical ordering below is not
> the closeout critical path; completed #834 work must be reconciled rather than reimplemented.

## Outcome

The shared validator assesses completed ordinary holons and descriptor holons against effective
property contracts, scalar value constraints, enum definitions and tokens, default declarations,
and key rules. Descriptor fields use the same value path as ordinary instance fields, completing
the C3 portion of `DS-CONTRACT-003` deferred by C2.

Descriptor Runtime supplies one key-rule resolver and read-only composer for staging, loading,
schema tooling, and Commit. At capability exit, public Commit rejects C3 semantic violations
before any node or SmartLink write. Descriptor-independent PVL checks still run during
persistence. PR #910 delivered atomic outer-call rollback on persistence failure; unknown
outcomes remain separately classified. Whole-workset pre-write PVL remains outstanding under
persistence-boundary hardening; rollback does not establish pre-write detection.
Acceptance establishes the narrower key guarantee that every create and new-version key claim in
this Commit was checked against locally visible key associations (`DS-KEY-006`); it does not
certify that every saved key is already collision-free.

## Delivery structure

The seven Capability 3 units run in sequence. Scalar constraints come first, followed by enums
and defaults. Key work starts with design reconciliation, followed by resolver
implementation, corpus alignment, producer support, and Commit activation.

[map-holons #803](https://github.com/evomimic/map-holons/issues/803) lands before VAL-C3a and
changes no behavior. It retires the non-production validator traversal and adds the report-only
`assess_commit_candidates` entry. It also applies the validator naming rules in Commit Validation
Design Spec §5.2, so C3 evaluators are built against one path. Focused tests can reuse this entry
for assessment without installing outcomes. Manifest-selected import acceptance uses the existing
Sweettest bootstrap and the public `LoadHolons` path.

[map-holons #822](https://github.com/evomimic/map-holons/issues/822) also lands before VAL-C3a,
so C3 extends its declared preparation demand and readiness rules rather than the broad package
and scheduling walks (see [Commit preparation demand and prerequisites](#commit-preparation-demand-and-prerequisites-822)).
The scheduled order is #822 → reorganization (#856) → VAL-C3a (#811) → VAL-C3b (#812).
The reorganization is separate and is not a semantic prerequisite for C3. See the
[Crate organization](commit-validation-design-spec.md#crate-organization) section for the layout.

[map-holons #868](https://github.com/evomimic/map-holons/issues/868) lands before VAL-C3c-2.
It delivers the [positional string template](../type-system/positional-string-template-spec.md)
parser, reusable parameter checks, and renderer as a WASM-safe Rust capability. It specializes
`TemplateString` through `PositionalStringTemplateValueType`, activates the mandatory syntax
constraint, and migrates `$0` to `{0}`. Stored-key conformance starts in VAL-C3f.
#868 is independent of #867 and #866.

| Issue | Delivers | Production Commit effect |
| --- | --- | --- |
| VAL-C3a | Scalar evaluators, explicit property/value execution contract, signed numeric bounds, `Length16k` restoration | Activates scalar rejection |
| VAL-C3b | Enum definition/token rules, default-declaration rules, remaining property/holon conformance | Activates enum and default rejection |
| VAL-C3c-1 | Key decision record, execution map, and acceptance coverage | Closes design gates |
| VAL-C3c-2 ([#888](https://github.com/evomimic/map-holons/issues/888)) | Canonical key-rule instances and instance-only selection, Core `RelationshipPairRule` vocabulary, Descriptor Runtime key resolution/composition, TDL semantic-name correction, and focused pre-enforcement checks | Key enforcement stays inactive |
| VAL-C3d | Manifest-selected corpus key alignment, active Theme pair configuration, and source-scope gate | None; corpus and regeneration only |
| VAL-C3e | Producer composition through references, commands, and the SDK, coherent staged key lookup, committed keylessness | Keyless candidates persist and can be read correctly |
| VAL-C3f | Configured-rule and stored-key conformance in Commit, capability exit | Activates key rejection |

VAL-C3c-1 through VAL-C3e are independently testable scaffolding under the Delivery Principles.
Their completion does not claim the key vertical slice; that slice closes at VAL-C3f.

## Decision record

The governing specifications own these accepted decisions. This table indexes the contracts
implemented by Capability 3; delivery tasks and evidence remain in the units below.

| Decision | Authority |
| --- | --- |
| String length | [Value conformance](../type-system/value-constraints-design-spec.md#value-conformance) |
| Scalar constraints | [Rule invocation and internal constraint evaluation](commit-validation-design-spec.md#53-rule-invocation-and-internal-constraint-evaluation) |
| Bound signedness | [Bound configuration contract](../type-system/value-constraints-design-spec.md#bound-configuration-contract) |
| Empty accepted sets | [Bound configuration contract](../type-system/value-constraints-design-spec.md#bound-configuration-contract) |
| Constraint activation | [Mandatory constraint evaluation and validation-binding dispatch](commit-validation-design-spec.md#7-mandatory-constraint-evaluation-and-validation-binding-dispatch) |
| Arrays | [Coverage and staged delivery](commit-validation-design-spec.md#73-coverage-and-staged-delivery) |
| Defaults | [Required Properties and Defaults](../type-system/schema-design-spec.md#13-required-properties-and-defaults) |
| Enum representation | [Enum Members and Tokens](../type-system/descriptor-semantics-rules.md#19-enum-members-and-tokens) |
| Enum token evolution | [DS-ENUM-003: Enum token non-retroactivity](../type-system/descriptor-semantics-rules.md#ds-enum-003-enum-token-non-retroactivity) |
| Enum variant describer | [Descriptor keys](../type-system/schema-design-spec.md#93-descriptor-keys) |
| Keys and lineage | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |
| Key-policy execution boundary | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |
| Producer boundary | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |
| Keylessness | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |
| Key comparison and shape | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |
| Positional templates | [Positional String Template Specification](../type-system/positional-string-template-spec.md) |
| Key uniqueness | [Key uniqueness evidence](commit-validation-design-spec.md#key-uniqueness-evidence) |
| Source-scope binding | [Key composition and identity contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract) |

Migration controls: the delivered C3a/C3b baseline declares array types but does not
support populated array values. The accepted target and separate activation unit are
[Populated scalar arrays (#866)](#populated-scalar-arrays-866). Reached unsupported attachments fail
closed. Declaration assessment alone requires no evaluator. #868 replaces `$0` templates and
activates template syntax validation. Verify keyless persistence and reads before key activation.
C3 reuses `DS-KEY-006` from #829. Pin Unicode segmentation exactly and test official
conformance data before scalar activation.

### Shared execution and assessment scope

Extend descriptor facades for enum variants, constraint configuration, key-rule selection,
parameters, and ownership evidence. Implement the specification's
[assessment scope](commit-validation-design-spec.md#assessment-scoped-descriptorpackages),
[exact-reference semantics](commit-validation-design-spec.md#prospective-reference-semantics), and
[guard accounting](commit-validation-design-spec.md#readiness-and-blocking). Add each new input to
the #822 consumer/input delivery audit; do not introduce a second resolver.

#### DescriptorPackage preparation demand

Implement the [preparation contract](commit-validation-design-spec.md#assessment-scoped-descriptorpackages)
and [retention guarantees](commit-validation-design-spec.md#demand-and-retention-guarantees).
Each C3/C4 issue extends the consumer/input matrix and prepared demand with its new inputs, and
retains the post-construction zero-backend-query regression as acceptance evidence.

Anticipated additions, to be confirmed by each issue:

| Issue | Additional prepared demand |
| --- | --- |
| VAL-C3a | Configuration properties of reached constraints, and their concrete constraint-type lineage, for subject evaluation rather than only declaration checks |
| VAL-C3b | `Variants` with exact variant identities, local `TypeName`, abstractness, and declaring provenance; local `DefaultValue` declarations, prepared requiredness, and selected value contracts; colliding property names with member identities and declaring owners retained from contract interpretation. `DS-ENUM-003` follows exact Version-bound references and performs no successor-token comparison, so it adds no `Predecessor` demand |
| VAL-C3c-2 / VAL-C3f | Selected `InstanceKeyRule` instance and describing strategy lineage, `TemplateString`, ordered `TemplateParameters` and their ValueTypes for `FormatRule`, `FirstKeyRelationship` and `SecondKeyRelationship` for `RelationshipPairRule`, key-input relationships and exact selected target versions, enum-variant declaring-owner evidence, and authored `HasThemeTokenAssignment` occurrences identifying the exact declaring Theme version |
| Capability 4 | Declared and inverse relationship descriptors, `HasInverse`, endpoint declarations, and effective `CardinalityConstraint` configuration for occurrence assessment |

### VAL-C3c-1 — Design reconciliation and acceptance coverage

Record accepted behavior in the linked specifications. Outstanding decisions are tracked in
[DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87). VAL-C3c-1
is not a separate implementation issue. Each gate is closed in the specifications or assigned to
the delivery unit that needs it; the gate status table below records the disposition. VAL-C3c-2
may start once the gates it depends on are closed.

1. **Map semantic-name delivery.** Use the [TDL local name contract](../type-system/tdl/tdl-spec.md#local-semantic-names)
   to scope compiler and emitter changes and the abstract variant anchor corrections.
2. **Resolve key-policy placement.** Establish which describing types own each family policy
   under the [instance-key selection contract](../type-system/schema-design-spec.md#91-instancekeyrule).
   VAL-C3d maps individual corpus populations, keys, and affected consumers.
3. **Reuse the existing test boundaries.** Use the manifest-driven Sweettest bootstrap and
   `LoadHolons` diagnostics for production loader assembly, final default and enum completion,
   and Commit behavior. Use focused tests through Descriptor Runtime for strategy and
   configuration coverage before enforcement. Check which package/dependency-closure cases
   the existing schema verification gate covers and identify any gaps for C3d. A successful
   load of the combined bundle does not establish each package's source-binding scope.
4. **Map declaring-owner preparation.** Identify the evidence preparation and test boundaries
   for standalone composition and Commit under the
   [declaring-owner evidence contract](../type-system/schema-design-spec.md#declaring-owner-evidence).
5. **Verify the execution map.** Check every seeded rule family, subject level, route, binding
   root, and supplied context against the governing contracts. Reclassify descriptor-definition
   rules where necessary before authoring bindings. Verify `EnumVariantRule` for both concrete
   variants and abstract anchors. Confirm `DS-KEY-004/005` integration with #829's `DS-KEY-006`
   without a second uniqueness implementation; preserve the distinct package/dependency-closure
   source-binding rule. For `DS-KEY-003`, assert the kernel's `Override` entry and separately
   verify the singular/required declaration and explicit root `NoneRule` selection. Record the
   binding or fixed declaration-check route without duplicate execution; a table assertion cannot
   replace the data-dependent checks.
   Record the identity, subject, execution route, and finding attribution for C3f's assessment of
   staged configured key-rule instances. Cover instances with no current subjects and account for
   template syntax already assessed by the mandatory ValueType constraint.
6. **Map rule-instance migration.** Use the
   [Core key-rule contract](../type-system/schema-design-spec.md#94-core-key-rule-families)
   for the canonical inventory and key policy. Map each authored selection to its instance and
   coordinate the declaration and consumer changes with
   [map-holons #839](https://github.com/evomimic/map-holons/issues/839).

#### Gate status

| Gate | Status | Owner |
| --- | --- | --- |
| 1. Semantic-name delivery | Closed. The TDL local name contract scopes the compiler, emitter, and anchor corrections. | VAL-C3c-2 implements |
| 2. Key-policy placement | Closed for the canonical inventory and Core family selections in Schema Design §9.1–9.5. Per-population placement remains corpus alignment work. | VAL-C3d maps populations |
| 3. Test boundaries and source binding | Existing consumer test boundaries remain valid. Scoped source binding is not established. Reconcile source provenance and reference checks with shared dependency/adoption semantics; no schema-specific resolution authority is selected. | [Shared dependency handoff](#shared-dependency-and-adoption-handoff); reconcile #87/#836 |
| 4. Declaring-owner preparation | Closed. VAL-C3c-2 prepares evidence from exact authored, Version-bound forward occurrences selected by strategy and relationship descriptor identities, and tests it through standalone composition and `assess_commit_candidates`. Owner lineage is derived from exact authored occurrences in the complete live publication cohort, not from inverse traversal, independently of inverse binding. | VAL-C3c-2 implements |
| 5. Execution map | Open for configured key-rule assessment and `DS-KEY-003`. The seeded inventory has no rule identity for assessing staged configured key-rule instances, and the `DS-KEY-003` route is unrecorded. VAL-C3c-2 configuration checks do not depend on either decision. | [Semantic key handoff](#semantic-key-authoring-and-persistence-handoff); settle before key enforcement |
| 6. Rule-instance migration | Closed. VAL-C3c-2 seeds the canonical instances and migrates every direct strategy selection. Configured selections keep their instances. C3c-2 temporarily preserved `HolonSpaceNameRule.FormatRule`; PR #910 subsequently removed it while delivering the approved keyless, domain-property-free, non-versionable HolonSpace contract with bootstrap and producer changes. The Space key policy is settled. | Delivered by PR #891 and PR #910; remaining corpus alignment transfers |

## Specification corrections and plan reconciliation

| Document or source | Correction | Lands with |
| --- | --- | --- |
| `value-constraints-design-spec.md`; `descriptor-semantics-rules.md` `DS-CONSTRAINT-003` | Versioned Unicode policy, empty-interval policy, declarable but uninstantiable array types. Family-specific signedness is already specified; VAL-C3a aligns the runtime declaration check. | VAL-C3a |
| Core TDL descriptions of `Minimum` / `Maximum` and bounded constraint families | Remove universal non-negativity and inaccurate inclusive-only wording; regenerate projections | VAL-C3a |
| `descriptor-semantics-rules.md` §1.9 | Exact `EnumValue` token representation | VAL-C3b |
| Validation Schema spec and canonical rule metadata | Descriptor-definition subject/family corrections and explicit property-conformance execution ownership | VAL-C3a / VAL-C3b |
| `abstract-value-types.tdl`; `schema-design-spec.md` §9.3 | Enum-variant anchor describer and `EnumVariantRule` domain | VAL-C3b |
| `descriptor-semantics-rules.md` key sections | Key selection, conformance, and finding attribution | VAL-C3c-1 |
| `positional-string-template-spec.md`; `schema-design-spec.md` §9.6 | Normative grammar, parameter checks, rendering, and schema representation | VAL-C3c-1 / DevDocs #87 |
| `core-schema-bootstrap-design-spec.md`; Core TDL | `HolonSpaceNameRule` uses `{0}` and `TemplateString` selects the specialized ValueType | #868 |
| `tdl-spec.md` | Authored semantic names and shorthand, declared-only owner evidence | VAL-C3c-1 |
| `schema-design-spec.md` §9.4 | `RelationshipPairRule.KeyRuleType` is a Core strategy type; configured instances stay with their schemas | VAL-C3c-2 |
| Validation Schema Design Specification | Updated inventory/execution map | VAL-C3c-1 |

Commit Design Spec §7 already makes attached constraints unconditional; preserve that invariant.
Clarify diagnostic ownership where `PropertyValueConformance` is named, without making its
binding a constraint activation gate. Its stable identity may identify a constraint finding even
when its non-constraint handler is not bound.

#829 adds `DS-KEY-006` to the seeded rule inventory. Track seeded identities, active
bindings, fixed checks, and implemented handlers separately; a seeded identity is not
necessarily a bound rule.

## Corpus baseline

The following provisional counts come from an ad-hoc probe on 2026-10-07 over generated
imports. Use them to guide VAL-C3d alignment. Confirm or disposition each population against
the current manifest-selected scope. Reachable strategies and authored inputs must pass the
shared key checks by capability exit.

| Provisional finding | Count | Notes |
| --- | --- | --- |
| Keyed holons whose effective rule is `NoneRule` | 151 | Includes 48 `ValidationRule` instances, 63 `DesignToken` instances, and dahn/dancer/theme/meta-design-system instances; several have no name property |
| Holons governed by `RelationshipPairRule` | 126 | `ThemeTokenAssignment`; authored keys are internally inconsistent. The strategy was Theme-defined at the snapshot; VAL-C3c-2 moves it to Core key rules |
| `ExtendedTypeRule` mismatches | 39 | 36 are holon types keyed `{TypeName}.HolonType` under an intermediate parent |
| Enum-variant keys differing from the earlier `{EnumName}.{Variant}` documentation | 63 | Verify against the governing `{EnumKey}.{VariantTypeName}` policy |
| `FormatRule` template spellings | 2 instances | The October 7 snapshot found `$0` on `HolonSpaceNameRule` and `{0}` on `ImplementationName`. #868 migrates the Core template and checks the separately loaded Agent Spaces template. C3f checks configured rules through Commit, including unused rules. |
| Compiler-derived `TypeName` defects | At least 2 confirmed anchors | Correct both abstract variant anchors and verify the affected authored names and generated artifacts |
| Enum tokens / default declarations | 295 / 11 | Probe reported conformance; verify through the delivered evaluator |

Preserve code-referenced `ValidationRule` keys unless their change is deliberate and propagated
to `type_names` and all consumers. The corpus scope comes from the bootstrap manifest, not a
recursive scan of every generated file.

## Rule execution map

Use existing rule families and binding-placement conventions. Reclassify the seeded family and
level for descriptor-definition rules before binding; do not bind a value-family rule below its
family root to force a holon-definition check. Register canonical rule identity and context
compatibility explicitly. A mandatory contextual check with missing context fails closed.

| Rule identity | Semantics and subject | Family / level | Route and binding target | Issue |
| --- | --- | --- | --- | --- |
| `PropertyValueConformance` | `DS-PROP-002`; execution evidence and binding-compatibility proof; no independent findings in C3a | Property / Property | Property validation at `PropertyType.TypeDescriptor`; traversal owns ValueType-selection blockers and scalar evaluation | C3a |
| `EnumTokenMembership` | `DS-ENUM-002`; stored enum value | EnumValue / Value | Value validation at `EnumValueType.ValueType` | C3b |
| `EnumMemberNamesUnique` | `DS-ENUM-001`; enum definition | Holon / Holon | Descriptor self-conformance at `MetaEnumValueType.MetaValueType` | C3b |
| `EnumTokenNonRetroactivity` | `DS-ENUM-003`; guaranteed by exact-version interpretation | — | Retained unbound; no successor comparison is executed | — |
| `DefaultsRequireRequiredProperties`, `DefaultValueConformance` | `DS-DEFAULT-001/002`; property-descriptor definition | Holon / Holon | Descriptor self-conformance at `MetaPropertyType.MetaTypeDescriptor`; shared value assessment | C3b |
| `UniquePropertyMemberBinding` | `DS-BIND-001`; populated property-name ambiguity | Holon / Holon | `ContractGuard` attribution at `HolonType.TypeDescriptor`; rejection remains unconditional | C3b |
| `ConcreteDescribingType` | `DS-CONFORM-001`; describing-type concreteness | Holon / Holon | Prerequisite `DescriptorProduct` at `HolonType.TypeDescriptor` | C3b |
| `AbstractMemberMinimumEnforcement` | `DS-CONFORM-002`; member-specific minimums | Holon / Holon | Evidence-only `Subject` at `MetaTypeDescriptor.HolonType`; fixed traversal enforces minimums | C3b |
| `EffectiveKeyRuleSelection`, `KeyRuleTargetCompatibility` | `DS-KEY-001/002`; holon-type descriptor | Holon / Holon | Descriptor self-conformance at `MetaHolonType.MetaTypeDescriptor` through the key resolver | C3f |
| `ExplicitKeylessBaseline` | `DS-KEY-003`; kernel table and canonical root declarations | Holon / Holon for runtime portion | Kernel assertion plus the root-aware declaration route recorded by C3c-1 | C3f |
| Configured key-rule assessment (identity pending gate 5) | Configuration validity of staged key-rule instances, including unused instances | Holon / Holon | Declaration assessment through the C3c-2 configuration checks; route and attribution are decided before VAL-C3f | C3f |
| `ExplicitKeylessness`, `KeyPresenceAndValue` | `DS-KEY-004/005`; new immutable holon version | Holon / Holon | Holon validation at `HolonType.TypeDescriptor`, using `compose_key` | C3f |
| `KeyUniqueness` | `DS-KEY-006`; create or new version | Holon (`Contextual` determinism) / Holon | Holon validation at `HolonType.TypeDescriptor`; local-HolonSpace key evidence | #829 |

Fixed subject traversal discovers attachments, resolves evaluator compatibility, and evaluates
supported constraints once per subject/contribution. Discover unsupported attachments even when
a native-kind failure prevents evaluating a supported constraint. Never evaluate a supported
constraint against the wrong native representation. Preserve the constrained subject, configured
constraint, concrete constraint type, and declaring-descriptor provenance in findings.

`PropertyValueConformance` dispatches for execution evidence and binding-compatibility proof,
with no independent findings in C3a. Fixed property traversal owns the `UnresolvedLocalDependency`
for a populated property without exactly one usable authored `ValueType`; existing native-kind
handlers own mismatch findings; fixed attachment traversal owns scalar evaluation. The property
handler repeats neither. Scalar findings use the canonical `PropertyValueConformance` rule key
with or without its binding, and each subject/contribution is evaluated once.

---

## VAL-C3a — Scalar Value Constraints

Implement the [shared value-validation contract](../type-system/value-constraints-design-spec.md#authored-literal-validation)
and [Commit evaluator contract](commit-validation-design-spec.md#53-rule-invocation-and-internal-constraint-evaluation).
Add the shared parser, typed parameters, and scalar evaluators in `holons_core`; integrate
QueryCore through `ValueDescriptor::validate_literal`, and add Commit dispatch and finding
attribution in `constraints/values.rs` under the [target layout](commit-validation-design-spec.md#crate-organization).

- Land the signed-bound corrections before activation. Update C2's declaration check so only
  length, item-count, and cardinality families require non-negative bounds. Confirm that shared
  `Minimum` / `Maximum` value descriptors admit negative integers, update canonical TDL
  descriptions, and regenerate affected projections. Retain conditional bound inclusivity checks.
- Pin `unicode-segmentation = "=1.13.2"` directly in `holons_core` for Unicode
  17.0.0. Verify compatibility with the Holochain-required toolchain, including its Rust 1.85.0
  minimum. Align affected host/hApp resolutions deliberately; use a targeted lockfile update,
  not a broad dependency update. Future Unicode-table upgrades are versioned validation changes.
- Implement the shared typed evaluators for `StringLengthConstraint`, `BytesLengthConstraint`,
  and signed `NumericRangeConstraint`. Honor each bound's inclusivity and every effective
  applicable contribution. Supply actual values and configuration products to the
  evaluator; native-kind facts alone are insufficient.
- Centralize constraint structural classification in `holons_core`: describing-target
  cardinality, usable lineage, specialization of `ConstraintType`, and explicit
  `IsAbstractType false`. Commit preparation and QueryCore use the same implementation and
  preserve operational read failures. Declaration assessment consumes the prepared
  interpretation; remove its direct family/parser path, with no fallback re-parse.
- Complete `PropertyValueConformance` under the execution contract above, author its compatible
  binding, and regenerate through `map-schema`. Prove constraint rejection with that binding
  absent as well as present. No binding absence may suppress a reached attachment.
- Replace QueryCore's blanket configured-constraint refusal with
  `ValueDescriptor::validate_literal` and its error mapping, in the same delivery as the
  `Length16k` restoration below. Record the delivered boundary in the
  [Queries implementation plan](../map-queries/queries-impl-plan.md#remaining-boundaries-and-evidence).
- Restore exactly the detached occurrence
  `MapStringValueType.StringValueType -[Constraints]-> Length16k.StringLengthConstraint`
  in `schema-src/core/concrete-value-types.tdl`. Regenerate its JSON, bootstrap bundle, and
  resource projections through the established tooling.
- For the C3a delivery baseline, keep arrays without a runtime representation or handler;
  [#866](#populated-scalar-arrays-866) owns activation under the accepted Value Array contract.
  Prove that declaration checking alone
  accepts a valid deferred array constraint, but reaching its attachment in subject evaluation
  rejects with `UnsupportedConstraintType`.

PVL currently limits strings to 16,384 UTF-8 bytes, while `Length16k` limits grapheme count.
Every grapheme consumes at least one byte, so `Length16k` cannot be the deciding rejection for a
value PVL would accept. Restore it for semantic fidelity, but prove scalar rejection with tighter
schema-authored bounds that stay within PVL. No grapheme bound implies a byte bound, so the
byte-ceiling case belongs to Capability 4's pre-write PVL preflight.

**Tests and exit:** vendor Unicode 17.0.0 `GraphemeBreakTest.txt` and verify complete boundary
positions, not merely counts. Cover combining sequences, emoji ZWJ, regional indicators,
canonically equivalent stored strings, byte/grapheme divergence, signed and exclusive boundaries,
empty integer intervals, and integer extrema. When two properties of one holon fail the same
shared constraint, each `ConstraintViolation` carries its own
`Value { holon_identity, property }` subject and both findings remain independently attributable.
Public Commit rejects tighter scalar violations and out-of-range signed integers before writes;
boundary cases persist. The manifest-selected corpus
has zero findings for the activated cohort. Validate shared-crate WASM reachability with
`npm run check -w map-happ`.

## VAL-C3b — Enums, Defaults, and Remaining Property Conformance

- Use the enum ownership decision in [DevDocs #87, item 2](https://github.com/memetic-activation-platform/map-dev-docs/issues/87#issuecomment-6783859098):
  declare VariantOf Version-bound with ExactlyOne after effective selection/filtering; keep Variants
  exact and Local. Derive owner-lineage continuity from exact publication-cohort evidence.
  Demonstrate multi-variant evolution with a changed variant successor and reused sibling,
  including an enum rekey, retained sibling key, and one inverse link to the enum lineage root.
  Exact declaring-owner key derivation belongs to key composition; cross-lineage ownership
  rejection and inverse-cardinality/contribution enforcement belong to Capability 4.
- Implement `DS-ENUM-001` on enum definitions and `DS-ENUM-002` on enum values. Build one
  variant product preserving distinct variant identities, local tokens,
  and declaring provenance. Do not collapse to a token set before detecting duplicates. Reuse
  this product for membership and definition checks; only exact local tokens match.
  `EnumMemberNamesUnique` also rejects every abstract `Variants` target, naming it. Abstract
  targets supply neither membership tokens nor duplicate-token claims; Query uses the same
  membership definition.
- Prove `DS-ENUM-003` non-retroactivity without a successor comparison. A variant successor may
  change its token and derived key while preserving lineage identity. Holons whose descriptors
  reference the earlier enum version keep their stored tokens unchanged and still validate; a value
  governed by an enum version that references the successor must use the new token. Keep
  `EnumTokenNonRetroactivity.ValidationRule` unbound.
- Implement `DS-DEFAULT-001/002` on the declaring property descriptor. Check requiredness and
  assess the default against that property's effective value type using the common native-kind,
  enum, and scalar-constraint path. Do not validate only against the broad value type of the
  `DefaultValue` field. Assess staged definitions even when no instance uses them; saved definitions
  read as supporting inputs are not revalidated.
- Audit remaining `DS-CONFORM-*`, `DS-BIND-*`, and `DS-PROP-*` against actual C1/C2 behavior and
  registered handlers. `ConcreteDescribingType`, `UniquePropertyMemberBinding`, and
  `AbstractMemberMinimumEnforcement` are not complete merely because an earlier readiness check
  looks related. Add missing behavior and isolated negative proofs, map existing behavior to
  identities, and reuse results without repeating assessment. Preserve the fixed declared-
  relationship name gate; endpoint/cardinality/aggregate semantics still belong to C4.
- Describe both abstract variant anchors, `EnumVariantValueType.ValueType` and
  `MapEnumVariantValueType.EnumVariantValueType`, with `MetaEnumVariantValueType.MetaValueType`,
  and update that meta-type's description. Prove that a concrete variant described directly by
  `MetaValueType` fails `DS-KIND-004`.
- Correct seeded rule families/levels before authoring the definition bindings in the execution
  map. Regenerate all affected canonical projections.

**Exit:** public Commit rejects an undeclared token, key/display-name token spellings, duplicate
effective member names, an abstract `Variants` target, a variant describer outside the
enum-variant meta-type, an optional property default, and a default violating its selected kind,
enum membership, or constraints. It rejects a holon described by an abstract type
(`DS-CONFORM-001`) and attributes each populated colliding property name to `DS-BIND-001` while
the subject remains blocked. It
accepts a variant successor that changes its token and derived key within its lineage, leaving
stored tokens unchanged and still valid under the earlier enum version. Unused staged definitions
are covered. Correction/retry succeeds, explicit omissions remain omissions, and the
manifest-selected corpus stays at zero findings for all activated C3 value rules.

## VAL-C3c-1 — Key Decisions and Acceptance Coverage

Close gates 1–6 and land their specification corrections before resolver implementation or corpus
alignment. Record the existing tests that cover corpus assembly and Commit, and any gaps
in source-binding coverage. Produce a concrete family-policy map and a fixture matrix for
source/lineage identity, historical branching,
pair selectors, owner evidence, template errors, and key shape.

**Exit:** the governing specs contain every gate decision and the implementation issue has no
unresolved family-placement or ownership strategy. The implementation units identify their
test boundaries and coverage. Public Commit key enforcement stays inactive.

## VAL-C3c-2 — Descriptor Runtime Key Resolution and Composition

[map-holons #888](https://github.com/evomimic/map-holons/issues/888) delivers this unit. It
belongs to Descriptor Runtime, not `holons_validation` or a Commit-only API. The resolver is
tested against the instance-only selection form, so this unit also delivers the canonical
instances, the selection migration, and the Core vocabulary that the strategies read.

- Seed the canonical instances in Core key rules, including `Canonical.TypeNameRule`, with
  explicit Core `rule_of` provenance. License required `TypeName` on `KeyRuleType.HolonType` and
  select `Canonical.DescribedTypeRule` there. Remove `FormatRule.KeyRuleType`'s redundant local
  selection and `TypeName` licensing. Migrate every descriptor-form selection, in Core and
  extension packages, to its canonical instance reference, and check the selection cycle through
  ordinary Core bootstrap. Configured selections keep their instances. C3c-2 temporarily
  preserves `HolonSpaceNameRule.FormatRule`.
  [map-holons #834](https://github.com/evomimic/map-holons/issues/834) implements the approved
  keyless, domain-property-free, non-versionable HolonSpace contract together with the required
  bootstrap and producer changes; it does not reopen the Space key policy.
- Move `RelationshipPairRule.KeyRuleType` from the Theme schema into Core key rules with the
  other strategy types. Declare `FirstKeyRelationship` and `SecondKeyRelationship` as required
  singular selectors targeting `MetaRelationshipType.MetaTypeDescriptor`, and license them and
  `TemplateString` through `RelationshipPairRule.KeyRuleType`. Exercise the pair strategy and its
  configuration checks with a configured test fixture. Give the existing
  `ThemeTokenAssignmentPairRule` instance only what strict bootstrap requires once those
  declarations exist: its local `TypeName` and the accepted `{0}.{1}.ThemeTokenAssignment`
  template. Its selector occurrences, the Theme relationship bindings, and assignment-key
  alignment remain VAL-C3d work.
- Prepare declaring-owner evidence from exact authored, Version-bound forward occurrences
  identified by strategy and relationship descriptor identities in the complete live publication
  cohort. Derive logical owner identity from that exact evidence; do not use VariantOf or
  AssignedForTheme inverse traversal as a substitute, independently of inverse binding.
  Establish the Theme case with a focused
  fixture whose declaring relationship is definitional, rather than through the current Theme
  TDL, where `HasThemeTokenAssignment` is not yet definitional.
- Extend the existing `EffectiveHolonDescriptor::effective_key_rule` and `KeyRuleDescriptor`
  facades over ordinary bound references. Effective `InstanceKeyRule` follows
  the kernel's ordinary `Override` / `EffectiveValues` semantics and selects an instance. Retain
  the selected instance for configuration and resolve its strategy through its describing type
  and canonical descriptor identities. Report zero or multiple selections, abstract strategies,
  and unsupported targets as typed errors.
- Migrate `KeyRuleDescriptor::is_keyless` to recognize the `NoneRule` strategy through the
  selected instance's describing lineage. Audit the host `GetHasInstanceKey` consumer to keep
  it on the shared predicate. Verify its prepared descriptor results with keyed and keyless
  rule instances.
- Expose read-only `compose_key` over completed holon state, returning an explicit keyed result,
  explicit keylessness, or a typed composition error. Cover incomplete/ambiguous inputs, invalid
  parameters/placeholders, missing/ambiguous/keyless relationship targets, owner ambiguity,
  unresolved construction dependencies, unsupported strategies, and invalid key shape. A
  relationship cycle alone does not invalidate composition. Operational reads stay errors.
  Subsume `derive_constraint_instance_key` into this path. Its current name-based `Extends` check
  starts from the selected holon. Resolve the instance's canonical describing strategy instead.
- For strategies that use templates, resolve the strategy, check its configuration, gather
  ordered inputs, establish one `Present` or `Absent` state per position, render with
  `PositionalStringTemplate`, then apply the semantic-key shape contract. Insufficient evidence,
  ambiguous bindings, and malformed inputs produce typed composition failures. `Absent` requires
  evidence of absence. Map renderer diagnostics at the composition boundary.
- Reuse #868's parser and parameter checks for each configured rule, including unused rules.
  For `FormatRule`, use the length of the ordered `TemplateParameters` and each selected
  property descriptor's declared ValueType. For `RelationshipPairRule`, validate the two
  required singular relationship selectors by exact descriptor identity and check the two
  fixed parameter positions. Report malformed syntax, out-of-range indices, unused parameters,
  and unsupported input kinds, including in template portions a subject would omit. Read the
  exact participants' stored keys and reject missing, ambiguous, or keyless participant inputs.
  Exercise metadata-driven declaring-owner preparation for both enums and Themes through
  standalone composition and prospective Commit assessment. Cover missing evidence in a complete
  view, conflicts in lineage or key, incomplete preparation, and a staged declaration removed
  or replaced before assessment.
- Implement the active corpus strategies: type-name, schema-name, enum-variant, relationship,
  extended-type, described-type, constraint-instance, configured `FormatRule`, bounded
  `RelationshipPairRule`, and explicit keylessness. Consolidate applicable fixed formatting
  through the shared renderer, for example `{0}.{1}` for `ConstraintInstanceRule` over
  `ConstraintName` and the describing constraint type's local `TypeName`. Each strategy retains
  its input acquisition and eligibility checks. Fixed templates require no extra schema
  configuration, and the renderer is independent of strategy identity.
- Correct TDL semantic-name lowering for both abstract variant anchors and explicit `TypeName`
  handling. Cover invalid names, compiler/decompiler fidelity, and endpoint consistency.
- Prove that a concrete variant with no declaring enum returns a typed missing-owner composition
  failure. With the corrected local names, prove that the two abstract anchors compose
  `EnumVariantValueType.ValueType` and `MapEnumVariantValueType.EnumVariantValueType`.
- Prove that `Canonical.DescribedTypeRule` composes its own key from the two
  local names and that a configured instance uses the same inherited rule.
- Use focused tests for the shared resolver, composer, and configured-rule checks. Exercise
  `assess_commit_candidates` where the prospective Commit view is needed. Use existing loader
  fixtures for cases that depend on real assembly and final completion.

**Exit:** fixtures cover every strategy and typed failure through the shared runtime facades.
Fixtures preserve the selected instance identity and prepared `Present` and `Absent` states, read
stored dependency keys through exact references without recursively composing them, reject an empty
rendered key, and diagnose invalid `FormatRule` and `RelationshipPairRule` configurations. Both
configured strategies use the shared renderer.
Key findings are not yet a production Commit gate. Corpus edits are limited to the canonical
instances, selection migration, Core `RelationshipPairRule` vocabulary, the minimal Theme instance
properties above, fixtures, and required compiler-generated semantic-name corrections. No existing
holon's key changes. Policy and key alignment belong to VAL-C3d.

## VAL-C3d — Corpus Key Alignment and Source Gate

> Transferred requirements: key alignment belongs to semantic key authoring/persistence;
> source/dependency consistency belongs to the shared dependency handoff. Neither is a
> prerequisite for foundation closeout. The original C3 exit remains outstanding.

- Add a report-only key audit over canonical Core and every manifest-selected extension, run
  against fresh imports. Through the VAL-C3c-2 resolver and composer, it reports for each
  population the effective key rule, distinguishing the rule on `D(T)` that keys descriptor `T`
  from the rule on `T` that keys its instances. It also reports authored versus composed keys,
  keyed holons under `NoneRule` and keyless holons under keyed rules, current and historical key
  collisions, and references by key from imports or code. Canonical and configured key-rule
  instances form one population. The audit replaces a recorded family-policy matrix and the
  provisional corpus baseline. Existing-Space migration is out of scope: there are no
  long-running Spaces.
- Align the corpus until the audit is clean. Every imported population ends with an effective
  key policy: a keyed strategy with the explicit name or stable-identifier inputs it requires,
  or explicit `NoneRule` with no semantic `Key`. Cover Validation Rules, design tokens,
  visualizers/dancers/canvases, themes, meta-design-system instances, and theme assignments.
  Give the six specialized visualizer descriptors distinct semantic names. Record decisions
  (deliberate rekeys, moves between keyed and `NoneRule`, consumer updates) in the issue and PR.
  A clean audit shows consistency, not intent: a population that merely inherits `NoneRule`
  still needs a reviewed policy decision.
- A population that imports reference by key stays keyed while keyless imports are out of
  scope. When a population becomes keyless, update consumers that use `versionedKey()` as an
  identity or label; it fails for every holon without a key.
- Preserve code-referenced keys unless deliberately changed with all consumers. Correct
  mismatches and references. Align relationship-derived key inputs with each strategy's
  authoring and lifecycle contract.
- Build on the canonical instances, instance-only selections, and Core `RelationshipPairRule`
  vocabulary delivered by VAL-C3c-2. The keyless, non-versionable HolonSpace was delivered by
  [map-holons #834](https://github.com/evomimic/map-holons/issues/834); the audit confirms it.
- Reconcile PersonAgent with [Agent Spaces Design §2.2.2](../agent-spaces/agent-spaces-design-spec.md#222-approved-personagent-name-and-key-contract),
  which specifies `NoneRule` and no `Key`. The authored schema still selects
  `PersonAgentName.FormatRule` and the personal-setup producer composes a name key. Coordinate the
  schema and producer change with Agent Spaces before VAL-C3f enforcement.
- Complete the `ThemeTokenAssignmentPairRule` configuration with `AssignedForTheme` in
  position 0 and `ForDesignToken` in position 1. Align authored assignment keys and references. Make the authored `HasThemeTokenAssignment` direction definitional and
  retain Version binding. Make AssignedForTheme Version-bound with ExactlyOne assessed after
  whole-lineage selection and exact participation filtering. Coordinate schema activation with
  the [Holon Evolution exact-inverse implementation](https://github.com/memetic-activation-platform/map-dev-docs/blob/100-introduce-holon-evolution-design-specification/docs/core/architecture/holon-evolution-impl-plan.md);
  changing the declaration alone does not supply the required runtime behavior. Keep C3c-2
  read-only composition independent of this later activation. Preserve logical Theme-owner continuity.
  Keep `ForDesignToken` Version-bound so an assignment retains the exact token it was authored
  against. Verify a Theme successor can reuse an unchanged assignment version without changing
  that assignment's stored key or token reference.
- Align the Core TDL `IsDefinitional` description with the source-version contract. Regenerate
  affected JSON, bootstrap bundles, and resource copies through `map-schema`. Update
  loader metrics and any deliberately changed `type_names` constants.
- Source binding transfers to the [shared dependency handoff](#shared-dependency-and-adoption-handoff).
  Gate 3 was decided on December 14, 2026: a static `map-schema` check verifies that every
  authored reference binds to exactly one definition within its Schema's transitive `DependsOn`
  closure. The check verifies authored provenance only. It selects no versions and adds no
  loader or version resolver. File-based `load_with` is being retired in favor of
  dependency-driven loads, and a `DependsOn` target need not reside in the loading Space. The key
  capability records its supported import scope and any unresolved dependency limits.
- Use report-only assessment where the audit needs the prospective Commit view, and the existing
  manifest-selected Sweettest bootstrap to verify the aligned imports and surface failures through
  loader diagnostics.

**Transferred acceptance:** the key audit reports no unresolved mismatch or collision, each
population's policy is a reviewed decision, and canonical bootstrap still loads. The semantic key
capability owns full corpus enforcement; the dependency capability separately owns
source-binding acceptance. This split does not claim the original combined exit is complete.

## VAL-C3e — Producer Helper and Committed Keylessness

- Add an explicit compose-and-set helper on the established writable-reference surface. It uses
  the shared composer, sets the composed key or removes a stale key for explicit keylessness,
  and changes no unrelated state. Equal state is a no-op; a real key change uses ordinary
  definitional mutation/version classification. Construction leaves composition to the producer.
  Ordinary retrieval reads the stored key without rendering.
- Expose read-only composition and explicit compose-and-set through existing command and SDK
  boundaries. Choose and document the two Commands action names. Bind wire values to runtime
  at ingress and project results at egress. Make the `StageNewFromClone` key optional. A supplied key replaces the copied key. Omission clears it.
- Make staged key lookup coherent after setting, changing, or removing a key. Inspect the
  Nursery/pool and relevant collection index behavior; insertion-time indexing alone cannot
  satisfy the helper contract. Define index maintenance through the existing mutation path,
  with tests for initial key assignment, rekey, key removal, and duplicate-key ambiguity rather
  than a helper-only lookup surface.
- Confirm keyless Commit Pass 1 uses the ID-bound saved-reference path delivered by
  [map-holons #878](https://github.com/evomimic/map-holons/pull/878). Verify ordinary ownership
  and relationship processing for keyless nodes, including unkeyed `Owns` relationships.
  Keyed `Owns` index entries require a semantic key.
- Support keyless saved holons in affected read/hydration paths, including relationship loading
  that currently expects every SmartLink to carry a key. Keep physical empty-key encoding
  separate from semantic keylessness. Preserve loader authored keys. General keyless
  import-reference support is outside C3e; the existing key-based import-reference path is
  unchanged by this unit. [map-holons #834](https://github.com/evomimic/map-holons/issues/834)
  supplies the bounded bootstrap adaptation using the runtime-designated Space, including a
  staged keyless Space. Loads remain relocatable without Space string lookup or new import
  identifiers. `LoadHolons` retains its built-in Commit and existing Commit retry semantics.

**Exit:** a caller explicitly composes and sets a key before public Commit. A programmatically
staged `NoneRule` holon commits, appears in `SavedHolons`, and has correct ownership/relationships
without a keyed index entry. A fresh transaction can read it by ID, enumerate ownership, traverse
relationships, and update it. Helper mutations preserve staged key lookup and phase semantics.
Command and SDK tests exercise read-only composition, explicit compose-and-set, and clone key
handling through their normal entry points.

## VAL-C3f — Key Conformance in Commit and Capability Exit

- Implement and bind `DS-KEY-001/002` through the shared resolver. Implement the decided
  runtime/kernel split for `DS-KEY-003`. Resolver/composer semantic failures become findings
  with no second algorithm; operational failures remain errors.
- Assess staged configured key-rule instances on their own Commit, including rules with no
  current subjects. Reuse the C3c-2 configuration checks and the route and attribution from
  gate 5. A public Commit fixture rejects an unused rule with an invalid parameter configuration
  before persistence and accepts the corrected rule.
- Activate `DS-KEY-004/005` for new immutable versions, including descriptor holons.
  `NoneRule` requires absent semantic `Key`; keyed rules require exactly the composed result
  and valid shape. Historical graph-only/no-action versions are not recomposed or retroactively
  checked against a changed policy. Test both sides of this version-state boundary.
- Through public Commit, prove that a new concrete variant with no declaring enum yields a
  `DS-KEY-005` finding and is rejected before persistence. Cover the corresponding Theme
  publication check, conflict rejection, recomposition after a rekey, and saved-version reuse.
- Map missing required inputs, invalid inputs, configuration defects, and results exceeding
  the authoritative semantic-key byte limit to semantic findings when assessing their applicable
  subjects. Preserve typed rendering diagnostics. Actual operational failures that prevent
  reliable assessment remain errors.
- Exercise `DS-KEY-006`, delivered by #829, with composed keys, including rekeys and
  relationship-derived keys; do not add a second uniqueness implementation.
- Add loader and public-Commit cases for each C3 family using the existing rejection/retry,
  saved-content, disposition, and fresh-transaction graph assertions. Keep bytes constrained
  through typed programmatic staging: JSON loader bytes encoding is a separate ingress decision,
  not an implicit prerequisite or a string-to-bytes conversion in the validator.
- Run the existing schema verification and strict manifest-selected Sweettest bootstrap in CI
  with key enforcement active. Require zero validation findings. Surface failed imports through
  the existing `LoadHolons` diagnostics, including semantic findings.

The [DAHN Theme-validation follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up) owns lineage-pair
uniqueness, token coverage, and value conformance against the exact token version. Review the
seeded `THEME-001/002/003` declarations there against the accepted lineage and version semantics.
C3f's composed-key check and its use of `DS-KEY-006` establish semantic-key conformance and
local key-claim uniqueness.

When scoping C3f, consider including the Group C preparation optimizations (key-rule products,
Commit-supplied composition inputs, and once-per-target key-input reads) described in
[Proposed Commit Validation Optimizations](commit-validation-proposed-optimizations.md#group-c--val-c3f).

## Non-goals

- Default population in Commit, runtime array values/evaluators, or a second key/constraint
  interpretation in tooling.
- Proof that enum-token/key migration has completed, or revalidation of every saved Space
  definition and instance.
- Retroactive recomposition of immutable keys, cascading rekeys, or key checks on a reused
  historical version solely because a graph-only change is committed.
- Global/concurrent uniqueness, repair of all preexisting collisions, and schema-qualified key
  namespaces deferred to Extension Schema identity design.
- Keyless loader input, a new JSON bytes encoding, or mandatory language-server integration.
- Changing PVL limits, moving descriptor semantics into PVL/Integrity, or promising rollback
  and atomic persistence after operational failures.

## Dependencies

- Completed Capabilities 1 and 2, including public Commit gating and Schema-scoped declaration
  assessment, and the post-C2 reference-semantics correction (#829), including `DS-KEY-006`.
  C3a deliberately corrects C2's bound-signedness check.
- Descriptor Runtime effective products and facade operations; no parallel inheritance or
  effective-contract implementation.
- [map-holons #868](https://github.com/evomimic/map-holons/issues/868) supplies the positional
  renderer, parameter checks, specialized ValueType, and mandatory syntax constraint before
  VAL-C3c-2.
- Shared best-effort default population and loader final completion for construction fixtures.
  Commit remains an assessor of explicit state.
- The readiness-input (#831) and preparation/prerequisite (#822) refactors. C3 extends #822's
  declared consumer demand and follows the design specification's readiness and blocking rules.

## Exit demonstration

Public Commit fixtures demonstrate accepted and rejected string, byte, and signed numeric values;
enum definitions/tokens and non-retroactive token changes within a variant lineage; default declarations; key selection,
shape, keylessness, equality, and uniqueness with composed keys. Loader fixtures cover the families its
authored representation supports; bytes and keyless holons use typed programmatic staging.

Every C3 semantic rejection happens before any node or SmartLink write, including a multi-candidate workset with a later invalid node. Correction and
retry preserve persistence intent. Accepted cases persist explicit state, with fresh-transaction
evidence for keyless ownership and relationships. A new immutable version obeys creation-time key
policy; an existing immutable version is not retrospectively recomposed. Key uniqueness evidence
states exactly that every create and new-version key claim was checked against locally visible
associations, without certifying every saved key.

Source binding passes schema verification and the manifest-selected corpus commits with zero
findings through strict Sweettest bootstrap. `Length16k` is restored exactly as detached, while
tighter fixtures prove independent scalar rejection within PVL limits. Report native and
WASM checks, focused unit/conformance checks, and public-Commit/Sweettest evidence separately,
including any environment-dependent check that could not run.

---

# Capability 4 — Relationship Conformance

> **Disposition:** remaining requirements transfer to typed relationship authoring (#839),
> relationship mutation consistency, and persistence-boundary hardening. C4 is not complete.
> Consume delivered #834 safety and evolving shared navigation/collection capabilities; do not
> make completion of all C3/C4 work a foundation-closeout prerequisite.

Before activating `DS-OCC-002`, reconcile descriptor-valued endpoints with the uniform
`EndpointCompatible(H, R) iff R ∈ L(D(H))` rule in
[map-holons #839](https://github.com/evomimic/map-holons/issues/839). Align Schema Design
§8.5a, §8.5, §10, the relationship-constraints specification, and Descriptors Design §14.6;
then audit paired endpoints and their qualified keys across Core, Dance, and Commands.
C3 owns instance-only `InstanceKeyRule` selection and migration of its authored targets.
#839 owns the corresponding endpoint declarations and consumers. Run the C3 corpus gate over
the resulting qualified relationship keys and references before activating endpoint enforcement.
C3b changes no endpoint declaration; descriptor `Extends` is not an alternate admission path.

## Outcome

Descriptor-aware relationship declarations and occurrences validate through the shared validator.
Rules requiring a transaction or graph view run only when that view is supplied.

## Scope

- Implement `DS-REL-*` inverse pairing, mirrored effective endpoints, and directional deletion
  semantic declarations. Apply the delivered relationship checks to descriptor holons as well as
  ordinary instances, completing the endpoint/collection/relationship-constraint policy portion of
  `DS-CONTRACT-003` deferred by C2.
- Implement `DS-OCC-*` occurrence grouping by resolved descriptor identity, endpoint
  compatibility, ordering/duplicate policy, and rejection of unbound independently authored
  relationships.
- Register `DS-CARD-001` as compatible only with contexts containing the required bounded Nursery
  or graph snapshot, and evaluate every effective applicable `CardinalityConstraint` rather than a
  legacy descriptor-property pair.
- Make Capability 4 the first and exclusive capability that evaluates relationship cardinality;
  its relationship conformance handler consumes effective cardinality constraints through the
  internal constraint evaluator.
- Reach, rather than restore, the canonical `CardinalityConstraint` occurrences. The VAL0 follow-up
  left all 158 attached because no earlier traversal could reach them, so this capability requires
  no corpus reattachment and no regeneration for cardinality. Extending the traversal to relationship
  subjects is itself the tightening event: it is the point at which the retained `ExactlyOne`
  commitments that `DescribedBy` and `ComponentOf` rely on begin to be evaluated, and at which
  existing pre-production holons become subject to cardinality conformance. Recount the attached
  cardinality occurrences before delivery and explain any drift from the VAL0 snapshot rather than
  silently absorbing it.
- Build prospective views only from authoritative Commit-local relationship buckets, as defined by
  the [Relationship Occurrence Persistence Design
  Specification](../transactions/relationship-persistence-design-spec.md). Prepare paired local
  declared/inverse deltas for persistence under the
  [atomic Commit outcome contract](../transactions/transactions-design-spec.md#commit-outcomes-and-resubmission).
  A source-chain conflict detected before writes may recompute stale preparation without
  publishing an outcome. A persistence failure after writes are assembled aborts the whole call.
  Only a verified MAP abort payload establishes
  [confirmed rollback](../transactions/transactions-design-spec.md#confirmed-rollback-and-error-classification);
  a later Commit then reloads the affected buckets and revalidates the retained host work, never
  reusing a report assessed against stale buckets. Source-chain conflicts and other failures
  without that proof leave the transaction in
  [`OutcomeUnknown`](../transactions/transactions-design-spec.md#outcomeunknown-lifecycle), which
  permits inspection and disposal but no retry or further durable mutation.
- Add Commit's pre-write PVL preflight after assessment. Apply the existing PVL checks to the exact
  `HolonNodeModel` of every `ForCreate` / `ForUpdateNewVersion` candidate, including total node
  size, and to every prepared SmartLink tag. Refuse the whole Commit before its first write.
  PVL stays descriptor-independent, with unchanged rules, limits, precedence, and
  `HolonError::PvlViolation` contract. Project the refusal publicly without fabricating a `DS-*`
  finding or reporting a partial write. Storage keeps its defensive checks, and preflighted and
  persisted encodings must agree. The preflight does not imply rollback or conductor acceptance.
  It keeps PVL-invalid input out of final Holochain validation, where the call rolls back without
  a MAP abort payload and is therefore classified as `OutcomeUnknown`.
- Preserve Capability 3's version classification: adding or removing an occurrence of a
  definitional key-input relationship produces a new version whose key is checked.
- Route relationship-occurrence removal through the same prospective-bucket validation and
  persistence path as occurrence creation. Storage-level SmartLink deletion becomes an
  internal execution operation rather than an independently callable mutation path.
- Emit the `Error`-severity blocking `RelationshipCoordinationRequired` finding whenever an
  applicable rule requires unavailable multi-cell aggregate authority. Do not treat DHT reads as a
  serializable cross-cell snapshot.
- Add relationship-specific result provenance and fixtures alongside the shared result model.

### Holon Evolution and RC3 activation handoff

#896 supplies shared version-selection logic, including reuse by this capability's prospective
assessment; committed registry entries are not a staged-state overlay. Capability 4 owns
prospective affected-bucket construction, selected-post-Commit-target cardinality and rejection
tests including same-Commit derived inverses and omitted predecessor targets. #898 owns correctly
scoped saved navigation and key lookup, not another constraint evaluator. Move enforcement
acceptance out of #898's activation DoD; read-level empty/count results remain there.

#898/RC3 may activate supported reads/writes without completing all of Capability 4. Preserve
#834 safety and #897 metadata agreement/intrinsic validation. RC3 still enforces its own occurrence
identity, position/capacity, intent and retry contracts. General relationship conformance and
whole-Commit PVL preflight remain this capability; position-specific preparation is not that
preflight. Staged retraction is deferred independently, not a dependency of either activation.

Production SpaceProfile creation/replacement/revival remains gated on shared effective selection
and this capability's prospective inverse-cardinality enforcement. Basic #834 schema fixtures,
ordinary navigation or RC3 completion do not satisfy that gate; profile absence remains valid.
Do not turn this specific consumer gate into an implicit whole-Capability-4 dependency for RC3.

### Cardinality-constraint runtime handoff

Migrate runtime descriptor and Commit consumers from legacy single-property cardinality to
[effective cardinality constraint consumption](../type-system/relationship-constraints-design-spec.md#effective-cardinality-constraint-consumption).
Verify conjunctive enforcement of multiple attachments and preserve authored identities and
occurrences; no compiler synthesis is part of this migration.

### Extension-schema rule dispatch (design possibility)

Extension-schema dispatch remains an unresolved delivery task for Capability 4 planning after
Capability 3. Decide its delivery unit, registry composition location, and affected-aggregate
scheduling before implementation. The accepted extension-authoring contract remains in the
[Validation Schema Design Specification](validation-schema-design-spec.md#extension-authoring).
No extension-handler implementation or architectural alternative is approved by this plan.

## Non-goals

- Holon deletion, including the current immediate `DeleteHolon` paths and pairwise `Allow` /
  `Block` / `Cascade` semantics. Descriptor-independent PVL continues to validate the structural
  deletion target; a separate deletion-semantics design will decide whether deletion is staged or
  routed through Commit. This plan neither closes that path nor treats it as an activation gap.
  This does not defer ordinary relationship-occurrence removal from the prospective-bucket
  validation delivered by this capability.
- Open-world cardinality claims without a bounded, explicit graph context.
- Cross-cell Relationship Coordination and remote inverse realization; Capability 4 only preserves
  their explicit boundary.

## Dependencies

- Capabilities 1, 2, and 3, including Capability 3's `ConstraintInstanceRule` key resolver.
- Descriptor Runtime Platform relationship products.
- DescriptorPackage construction extended with the relationship-descriptor and cardinality
  demand noted under Capability 3's DescriptorPackage preparation demand.
- Transaction or graph snapshot support for cardinality coverage.

When planning Capability 4, consider including the Group D optimizations (prepared relationship
facts, shared occurrence and target evidence, and persistence from the accepted prospective deltas)
described in
[Proposed Commit Validation Optimizations](commit-validation-proposed-optimizations.md#group-d--capability-4).

## Exit demonstration

Public Commit assesses bounded relationship declarations and occurrences. A transaction-aware
fixture proves cardinality failure only when the required Commit-local prospective view is
supplied, rejects before any relationship write, and proves that multiple effective cardinality
constraints are conjunctive. An accepted fixture persists the prepared local relationship
directions. With the `ConstraintInstanceRule` resolver from Capability 3 and the
`CardinalityConstraint` handler registered, strict Core
bootstrap and the Core Sweettest fixture succeed without any legacy cardinality-property fallback.
A multi-cell aggregate fixture rejects with `RelationshipCoordinationRequired`; ordinary deferred
remote inverse realization does not make a completed local forward commitment provisional.
Multi-candidate worksets with a later PVL failure (a string within its grapheme bound but over the
byte ceiling, an oversized node, and an oversized SmartLink tag) write nothing.

---

# Final Coverage and Convergence Milestone

> **Outstanding target acceptance, not the foundation closeout gate.** Functional owners above
> retain these obligations. The sole-gate claim remains unavailable until this inventory is met.

Delivered capabilities already integrate with production Commit for their enforcement scope.
Future functional deliveries extend that scope. This milestone verifies complete evaluator
coverage and convergence of every public create, update, and relationship-occurrence ingress, upgrading the
scoped per-capability guarantee into the complete gate claim for those mutations. Holon deletion
is deliberately outside this milestone's claim and is inventoried below without becoming an
activation prerequisite.

The milestone passes when every item below holds:

- every effective Core constraint type reachable in the canonical corpus has a compatible
  registered evaluator; the single `Constraints` occurrence detached by the VAL0 follow-up has been
  restored by Capability 3, reproducing exactly what was removed; and the retained
  `CardinalityConstraint` occurrences are now reached by the Capability 4 traversal. No attachment
  remains detached for want of an evaluator, and no attachment remains unreachable for want of a
  traversal. Array value, item-count and uniqueness checks were delivered by PR #906;
  reconcile their active coverage rather than retaining the superseded array deferral;
- every authored `ValidationBindings` occurrence has a compatible registered handler and subject
  family, sits at the family root named by the binding-placement convention, and no occurrence is
  authored on bare `TypeDescriptor`;
- the seeded rule inventory, including `DS-KEY-006`, and the five VAL0 removals match canonical TDL
  and generated projections; seeded identities, active bindings, fixed checks, and implemented
  handlers are reported separately;
- source-binding verification consumes the shared dependency/adoption contract, retaining authored
  provenance and proving agreement with adopted selections; strict Sweettest bootstrap gates key
  conformance for the supported manifest-selected corpus in CI;
- deterministic node and SmartLink PVL failures stop public Commit before any write, and the
  response distinguishes that refusal from semantic rejection;
- the following extern/API inventory matches the current production coordinator exports recorded
  in `happ/coordinator-surface.toml`. It baselines against the surface reductions already delivered
  by [`map-holons` PR 623](https://github.com/memetic-activation-platform/map-holons/pull/623)
  and [`map-holons` issue 622](https://github.com/memetic-activation-platform/map-holons/issues/622)
  rather than assuming historical externs remain exposed:

  | Production export | Current call path | Milestone disposition |
  | --- | --- | --- |
  | `dance` | compatibility alias to `dance_adapter` | Supported; follows the `dance_adapter` disposition. |
  | `dance_adapter` | bind request, then `dispatch_dance`; Commit requests call `commit_dance` → `TransactionContext::commit` → `GuestHolonService::commit_internal` → `commit_functions::commit` | Supported; every create, update, and relationship-occurrence mutation dispatched here must use Commit. |
  | `holon_storage_persist` | `holon_storage_externs::holon_storage_persist` → `holon_storage::persist_holon` | Direct Commit bypass; internalize it or restrict it to the Commit persistence path before this milestone passes. |
  | `smartlink_put` | `smartlink_externs::smartlink_put` → `smartlink::put_smartlink` | Direct Commit bypass; internalize it or restrict it to Capability 4 Commit execution. |
  | `smartlink_delete` | `smartlink_externs::smartlink_delete` → `smartlink::delete_smartlink` | Direct Commit bypass; internalize it or restrict it to Capability 4 Commit execution. |
  | `delete_holon_node` | internal storage primitive reached through `dance_adapter` → `dispatch_dance` → `delete_holon_dance` → `MutationFacade::delete_holon` → `GuestHolonService::delete_holon_internal` → `delete_holon_node`; it authors Holochain's native Delete action for one structural head | No coordinator extern exposes this write. Native deletion retains MAP topology and historical ownership/index facts; active discovery interprets the visible Delete action. |
  | `holon_storage_get`, `holon_storage_get_many`, `smartlink_expand`, `smartlink_expand_all`, `smartlink_expand_by_key` | direct storage-read helpers | Supported and read-only; outside the mutation gate. |
  | `get_holon_node_by_path`, `get_original_holon_node`, `get_original_holon_node_with_details`, `get_all_deletes_for_holon_node`, `get_oldest_delete_for_holon_node` | direct legacy read helpers | `legacy_ingress` and read-only; outside the mutation gate. `get_all_holon_nodes` was retired with the `AllHolonNodes` index. |

  `create_holon_node` and `create_path_to_holon_node` are already removed. A future inventory update
  must continue to record both call path and disposition; a disposition without its call path is
  insufficient.

  The inventory creates no `*_for_test` exemption category. [`map-holons` PR
  623](https://github.com/memetic-activation-platform/map-holons/pull/623) already established that
  test-only functions are absent from packaged production coordinator artifacts by construction:
  every `*_for_test` symbol is classified `test_only` under the loose `holons_test_probes` zome,
  which no production DNA or hApp manifest references, and `npm run check:happ-artifacts` enforces
  that boundary in CI. Test probes are therefore outside the production surface being inventoried,
  not excused within it;
- every public production create, update, and relationship-occurrence add/remove path converges on
  generalized guest Commit for node and relationship persistence;
- [Core Schema bootstrap](../core-schema-bootstrap/core-schema-bootstrap-design-spec.md#first-space-bootstrap)
  validates and persists the described Space and Core graph through ordinary loader and Commit.
  Acceptance evidence covers the authorized `LocalHolonSpace` locator write after graph Commit;
- `delete_holon_node` remains explicitly inventoried as the current out-of-scope deletion surface,
  rather than being misclassified as an activation gap or assigned to an invented capability;
- Commit responses project `Rejected`, `RejectedHolons`, and the derived violation count while
  keeping rejection and operational failure distinct; abandonment remains visible only through
  staged state, and per-holon findings reach clients with the returned staged pool;
- complete-Nursery, subject-local Schema evidence, Commit-local relationship-bucket and
  second-pass outcome-installation tests pass. RelationshipCommitScope survives projection,
  bind/rebind and retry from retained host work without broadening; both Full and touched-only
  scopes retain their declared meaning. A persistence failure rolls back the whole attempt;
  provisional guest Committed markers are not restored to resume Pass 2. Confirmed rollback
  preserves host pre-attempt candidates, corrected resubmission revalidates them, and unknown
  outcomes forbid unsafe replay. Missing/invalid scope values reject in Rust and SDK guards;
  empty collections perform no descriptor-resolution or persistence work under either scope; and
- root checks, formatting, unit tests, WASM checks, and relevant Sweettests pass.

The validator is already wired into public production Commit from Capability 1 onward. What this
milestone establishes is the complete claim for the delivered mutation scope: Commit is the sole
gate for create, update, and relationship-occurrence mutation over a corpus whose every effective
attachment has a compatible evaluator. It makes no target claim for holon deletion; a future
deletion-semantics design owns that decision. Each functional capability must merge with its applicable enforcement and acceptance evidence;
this milestone verifies their accumulated coverage and convergence rather than serving as a
deferred activation switch.

---

# Rule-Family Delivery Map

| Rule family | First executable capability | Context limit |
| --- | --- | --- |
| Descriptor-resolution handling, `DS-CONFORM-002`, required/undescribed properties, native kind | Capability 1 (VAL-C1a core; VAL-C1b Commit integration) | Supplied holon and descriptor/effective contract |
| `DS-STRUCT-*`, `DS-SCHEMA-*`, `DS-KIND-*`, `DS-CONTRACT-001/002/004`, `DS-CONSTRAINT-*` | Capability 2 | Resolved descriptor graph and kernel products |
| `DS-CONTRACT-003` | Capability 2 structural/declaration checks; completed through Capabilities 3 and 4 | Existing conformance checks plus the explicit C2–C4 enforcement boundary above; descriptor fields use shared value and relationship validators |
| Effective `InstanceKeyRule` resolution and `compose_key` | Capability 3 (VAL-C3c-2, Descriptor Runtime) | Completed holon state and descriptor-runtime products |
| Remaining `DS-CONFORM-*`, `DS-BIND-*`, `DS-PROP-*`, configured value constraints, `DS-ENUM-*`, `DS-DEFAULT-*`, `DS-KEY-001`–`005` | Capability 3 | Completed staged holon and `compose_key` |
| `DS-KEY-006` key uniqueness | Post-C2 reference-semantics correction (#829) | Local-HolonSpace key-to-lineage associations, including historical keys; Commit only |
| `DS-REL-*`, `DS-OCC-*`, effective `CardinalityConstraint`, `DS-CARD-001` | Capability 4 | Relationship/graph view; transaction snapshot for cardinality |

# Superseded Horizontal Decomposition

The former separate foundation, context-family, holon, property, generic-value, type-specific
value, relationship, commitment-shape, descriptor-rule-coverage, orchestration, entry-point, and
consumer-integration units are no longer independently shippable milestones.

Their useful implementation tasks are retained within the smallest capability that needs them:

| Former concern | New home |
| --- | --- |
| Foundation types, typed contexts, descriptor-aware crate, static dispatch | Capability 1 |
| Constraint/rule identities, Core constraint types, seeded unbound rules, package bootstrap | VAL0; Capability 1 consumes them |
| Effective binding discovery, internal constraint-evaluator foundation, and fail-closed unsupported handling | Capability 1 |
| Descriptor structure and contract coverage | Capability 2 |
| Generic KeyRule resolution and key composition | Capability 3 (VAL-C3c-2) |
| Property/value/type-specific rule coverage | Capabilities 1 and 3 |
| Relationship validator and rule coverage | Capability 4 |
| Descriptor orchestration and production Commit integration | Capability 1 (VAL-C1a / VAL-C1b) |
| Complete-coverage verification and loader/API convergence | Final Coverage and Convergence Milestone |

This mapping is intentionally not a one-to-one migration of prior work-item identifiers. The MAP
Dev Tracking Sheet and cross-track dependency references must be reconciled to the four
capabilities before new implementation issues are opened.

# Relationship to Descriptor-Independent PVL

Descriptor-aware validation has no implementation dependency on the PVL implementation plan.
PVL remains a small, fixed, descriptor-independent set of integrity-safe functions and does not
consume this validator framework. The descriptor-aware crate may reuse compatible pure utilities
only where that does not make PVL depend on descriptor runtime, schema-loaded rules, dynamic
dispatch, or consumer contexts.

From Capability 4, Commit runs the existing PVL node and SmartLink tag checks over its whole
publication workset before any write. PVL keeps ownership of those rules and
limits; storage retains its defensive checks.

# Critical Path

The old C1→C2→C3→C4→final-convergence sequence is retained above as delivery history and
requirement provenance. It is superseded as the active work sequence by:

1. Reconcile the delivered baseline and enforcement inventory against the exact selected revision.
2. Assign and track the functional handoffs, including explicit activation and consumer gates.
3. Run the bounded baseline verification and resolve demonstrated regressions or missing evidence.
4. Record foundation closeout using the scoped claim; keep original unsatisfied acceptance open.
5. Select functional capabilities by their usable outcomes and backlog priority. Each extends
   shared runtime behavior and ships its applicable validation together. Full coverage and sole-gate
   convergence remain tracked targets, not a mandatory monolithic follow-on validation milestone.

## Retained implementation history and integration requirements

The detailed follow-ups below preserve requirements and evidence references. Their historical
future-tense instructions do not override delivered status or the functional ownership above.

### C2 reference-substrate regression correction

The delivered C2 reader tests are historical evidence, not correctness oracles for substitution.
Rewrite tests asserting source/successor identity equivalence, replacement-selected content, or
ancestry-only contention. Retain their useful controls for foreign-reference errors, malformed and
missing inputs, split bootstrap, lifecycle exclusions, deterministic findings, and actual declaring
provenance. The post-C2 correction below defines the replacement acceptance controls.


## Assessment-scoped package preparation follow-up

Issue [map-holons #753](https://github.com/evomimic/map-holons/issues/753) delivers
the DescriptorPackage contract in the Commit validation design specification after C2.
Sequence: measure existing behavior; add complete requested-set cache preparation;
construct the assessment registry and effective products; schedule commitment groups;
consume prepared contracts for instance validation; verify and benchmark.

The original package delivery prepared DescribedBy/Extends, effective members, ValueType,
SourceType/TargetType, Constraints/applicability, bindings/anchors, ownership, Schema members,
DependsOn, dynamic declarations, and the universal descriptor contract. The post-C2 correction
removes substitution and DS-SCHEMA-002-only member preparation. Preserve preparation required by
other delivered checks, complete requested sets, and known-empty sets. Keep discovery demand
separate from validation prerequisites; existing static dispatch remains.

The preparation/prerequisite follow-up (#822) starts from that corrected baseline. It replaces
broad package construction with consumer-declared demand and the broad scheduling walk with the
readiness and blocking rules, in one implementation PR; see
[Commit preparation demand and prerequisites](#commit-preparation-demand-and-prerequisites-822).
Neither change is part of the reader removal. Materialized validation graphs are outside this
implementation plan; #822 introduces no persisted or cross-assessment cache.

Regression coverage must assert zero schema-side backend relationship queries after
construction, with instance reads distinguished. Cover saved/staged bootstrap,
duplicate exact-source rejection, different-source candidates and corrected retry, malformed links, known-empty sets, mutual description, invalid cycles,
independent findings, operational errors, and zero writes on rejection. Compare repeated
import and commit-conflict runs, including sparse/high-fanout demand; report timing,
backend calls, link volume, and memory where feasible without a fixed numerical target.

Module runtime/acceptance, query migration, cross-assessment reuse, and C3/C4 activation
are deferred. Module architecture is coordinated in DevDocs #52.


## Post-C2 reference-semantics correction baseline

[map-holons #829](https://github.com/evomimic/map-holons/issues/829) removes `DescriptorReader`,
`ProspectiveDescriptorReader`, `CurrentDescriptorReader`, their `*_with_reader` plumbing, and the
universal replacement index. The target contracts are defined in
[Commit reference semantics](commit-validation-design-spec.md#prospective-reference-semantics),
[transaction staging](../transactions/transactions-design-spec.md#81-candidate-ancestry-and-lifecycle),
and [relationship persistence](../transactions/relationship-persistence-design-spec.md#52-one-candidate-against-an-exact-saved-source).
This correction was delivered in [PR #837](https://github.com/evomimic/map-holons/pull/837).
The requirements below retain that delivery history while applying the current
one-candidate-per-exact-saved-source target contract. Older same-source sibling
composition permissions are superseded; this does not claim that the delivered
code at the correction checkpoint enforced the replacement rule. PR #910 subsequently
delivered one-candidate-per-exact-saved-source enforcement. The temporary required-anchor
restriction is superseded by the [readiness-context retirement unit](#readiness-context-retirement-831).

### Relationship-removal correctness follow-up (#834)

> Delivered by [PR #910](https://github.com/evomimic/map-holons/pull/910). The requirements
> below retain its acceptance contract; broader cardinality/navigation/order work remains with
> its functional owner. General unknown-outcome recovery remains deferred.

PR #880 ([cae2f013](https://github.com/evomimic/map-holons/commit/cae2f013f16b7ded49b9573fbd7fd13b2937231c))
delivered ordinary graph-only replacement, last-member removal and inverse cleanup.
Its guest coverage includes retaining a shared Lineage-bound inverse while a
saved contributor still supports it. This is recorded delivery evidence, not a
new test run or delivery claim for #834.

This follow-up consumes the settled [hybrid Holon Evolution plan](../architecture/holon-evolution-impl-plan.md#stable-space-and-spaceprofile-delivery-ownership),
[versioning policy](../type-system/descriptor-semantics-rules.md#instance-versioning-policy),
[fixed membership](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit),
[governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity),
and [one-candidate staging](../transactions/transactions-design-spec.md#one-staged-candidate-per-exact-saved-source).
The [removal/retry persistence contract](../transactions/relationship-persistence-design-spec.md#removal-effects-and-retained-retry)
defines the physical-effect and resubmission invariants.
These policies are already defined by their owning specs; do not publish competing
copies or revive the superseded Version-only exploration. The
[revised #834 issue body](https://github.com/evomimic/map-holons/issues/834)
is published and reconciled with the [merged Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/pull/101).
It defines implementation scope rather than runtime delivery. This follow-up is
reviewed against current main; the former PR #101 merge hold no longer applies.

| Remaining concern | Delivery and observable evidence |
| --- | --- |
| Two candidates from one exact saved source | Repeated staging preserves/reuses the registered work or exposes it for recovery. Reconstructed duplicates reject before writes, including disjoint/net-empty edits and graph-only/successor pairs, in either processing order. Explicit abandonment of an uncommitted candidate frees the source slot; retained abandoned entries do not participate in duplicate-source checks. NoAction/completion alone do not free it, and Committed work cannot be abandoned. |
| Distinct sources contribute to one inverse | Keep different exact versions and independent sources eligible. Version-bound inverses retain separate exact effects. Approved fixed Lineage-bound inverses retain shared historical roots; forbidden fixed-association removal/reassignment rejects before writes rather than using historical support to authorize it. Preserve existing support scans for remaining supported mutable Lineage-bound inverses until their declarations change; do not remove the generic mechanism. Capability 4 owns general prospective cardinality. |
| A target summary matches several physical links | Establish an exact supported effect or refuse before writes. Preserve repeated-occurrence warnings until the decision; retain known set-style no-ops. Never infer remove-all, arbitrary occurrence selection or a general ordered editor from a target-only request. |
| Cleanup threatens ownership or historical keys | Reject forbidden Home Space edits under fixed membership and exact governor continuity before writes. Other supported cleanup preserves initial Owns/key discovery and additional historical key rows. Test reconstructed inputs and updates while a different Space is current. |
| Failure after forward deletion, before inverse/replacement completion | Abort the actual outer zome call. A fresh read must show the entire pre-attempt graph, with no half-deleted pair. Retain host pre-call staged work and resubmit Commit. |
| Failure after provisional node creation, before required links finish | Confirm rollback leaves neither node nor links. Do not hydrate provisional guest IDs or Committed markers. Retry validates the host’s pre-attempt candidate; fixed membership and governor become durable only with successful whole-call publication. |

### Atomic Commit rollback and LoadHolons rerun (#834)

Delivered by PR #910. The pre-#834 audited runtime caught persistence errors, returned
Incomplete, and could persist a prefix through a successful outer envelope. The requirements
below supersede that historical behavior and all failed-prefix continuation requirements.
Verified rollback and unknown-outcome safety are delivered; general unknown-outcome recovery
remains deferred. The older issue-body status prose is not current runtime delivery evidence.

- Propagate node, relationship, inverse and index persistence failures out of Commit. Both legacy
  and canonical dance ingress must return a real outer ExternResult error, including LoadHolons'
  nested Commit; an error inside an Ok response envelope does not request rollback.
- Preserve normal Rejected findings/pool transport and Complete state adoption. Host response
  handling must distinguish confirmed call rollback from lost/undecodable/unknown responses.
  A confirmed abort imports no guest pools, saved IDs, registry entries or cache products. Existing
  host pre-call pools remain the retry workset; no host undo journal is needed.
- Implement the narrow [error classification](../transactions/transactions-design-spec.md#confirmed-rollback-and-error-classification)
  before map_conductor_error flattens typed client/wire errors. Distinguish demonstrably unsent or
  rejected-before-Commit requests from confirmed rollback after execution. After execution, recognize
  only the verified MAP abort payload; generic InternalError/RibosomeError, final-validation/conflict
  text, socket close, timeout and unusable responses do not establish rollback.
- Carry a versioned MAP abort discriminator, underlying HolonError and optional failing candidate
  temporary ID through the outer error channel, correlated with the invocation. Preserve candidate
  diagnostics without returning the Nursery. Unknown/malformed payloads fail classification closed.
  Do not assume the conductor preserves RibosomeError: source tracing shows a workflow/cell/API
  route to InternalError(String). Avoid substring recognition of arbitrary error prose.
- Verify the actual conductor/client round trip on both ingress paths: recognized MAP abort and
  no persisted writes; candidate/global diagnostics; malformed/unknown versions; known-unsent and
  explicit admission rejection; final-validation failure; post-flush error; in-flight close/timeout;
  and successful responses that cannot be bound. Final-validation rollback tests do not by themselves
  prove the host can classify that wire error as rollback. Do not infer retry from generic errors.
- Add OutcomeUnknown to the existing transaction lifecycle/access matrix. On a possibly executed
  persistence attempt without established completion/abort evidence, preserve available pre-call
  pools/diagnostics for inspection but refuse Commit, LoadHolons, direct durable mutation, staging
  and equivalent generic dance ingress. Keep disposal available without implying saved rollback.
  Do not mark Committed, automatically reopen, rebind as Open or hydrate late guest progress.
  Fresh transactions do not authorize blind replay of unknown keyless creations.
- Exercise unknown outcomes from lost/unusable conductor responses and from Tauri/host panic,
  cancellation or IPC failure after possible dispatch. Verify ordinary references, command/dance
  ingress and undo/redo cannot bypass the non-retryable state. Test known-not-executed and verified
  MAP aborts remain distinct and preserve their retry work. Inspect/dispose behavior must remain
  available while host state survives; do not claim persistence of pools across process death.
- Retry ordinary Commit from retained host work, validating again. On confirmed LoadHolons rollback,
  rerun the same prepared input and host-designated Space, including the already staged keyless
  bootstrap Space. Keep built-in Commit; do not transport an error-path pre-persistence Nursery
  snapshot merely for retry. Temporary guest identities need not survive an unpublished attempt.
- Test both ingress paths, no-write Rejected, successful Complete, failures during both persistence
  passes, final Holochain validation failure, and retry after confirmed rollback. Verify actual
  source-chain rollback through fresh reads, not only application status or mock return values.
  Test a lost response separately: it must not authorize blind re-creation or claim no writes.
- Reconcile the shared fixture harness and authoring helpers with the updated
  [Commit fixture contract](../testing/test-harness-design-spec.md#commit-semantics-fixture-time).
  Remove failed-call saved-head advancement and ExpectedRetryParticipant continuation acceptance;
  Complete alone binds saved results. Assert versioned abort diagnostics separately from disposition,
  unchanged pre-attempt graph after confirmed abort, and non-retryable unknown-outcome safety.
  Preserve the same fixture baselines across verified rollback and corrected retry; do not infer
  no writes from generic errors or treat the state guard as completed user recovery.
- The existing `graph_overlap_retry_fixture` in `commit_incomplete_fixture.rs` is superseded
  where it composes two candidates from the same exact source. Replace that expectation with
  repeated staging, duplicate-source rejection in either order, and successful retry of the
  original candidate alone.
- Remove failed-call persisted-prefix recovery tests as acceptance requirements: partially deleted
  pairs, a published node missing its required links, cross-attempt deletion journals, and immutable
  Committed snapshots used to finish such prefixes. Keep per-attempt exact action/occurrence
  selection, paired-effect correctness, existing-identity idempotence and historical-key protection.

Atomicity covers this local call's normal-order source-chain writes, not earlier successful calls,
remote operations or simultaneous DHT observation. Confirmed rollback produces no durable cache
or lineage effects. Successful calls retain targeted invalidation; unknown outcomes retain the
conservative missing-response fallback. No runtime implementation or new executed test is claimed.

**Open, deferred recovery follow-up.** Further recovery design and implementation are deferred
for now; this concern remains unresolved and must not be reported as closed by #834 or PR #105.
The agreed OutcomeUnknown safety boundary proceeds independently. No new issue or recovery
mechanism is created by this note. OutcomeUnknown prevents unsafe replay but does not complete the
person's recovery workflow. In the inspected Tauri dispatch path, normal Result errors are wrapped
for IPC; no local panic-catching/recovery boundary was found around runtime execution. A command
panic may bypass normal outcome handling, and host process loss removes in-memory pools/state.
When this follow-up resumes, determine what completion evidence can be retained or recovered
across the host/guest and Tauri
boundaries, and how MAP guides the person to a resolved outcome. Do not equate a fresh transaction,
manual saved-key search, caught panic or a lifecycle flag with recovery of unknown keyless writes.
This concern is explicitly unresolved; no durable recovery record or new protocol is adopted here.

**Bounded editing profile.** This unit hardens local unordered,
duplicate-disallowing set-style removal/replacement and supported paired effects.
It refuses actual ordered, occurrence-specific or ambiguous mutations whose
editing semantics are not delivered. Those are temporary delivery limits, not
restrictions on target conformance. Full ordered/duplicate editing is a separate
[collection workstream](https://github.com/evomimic/map-holons/issues/890), reviewed
in [DevDocs PR #104](https://github.com/memetic-activation-platform/map-dev-docs/pull/104);
#834 does not depend on that entire capability or implement its operation journal.

Consume the delivered [RC1 #893 / PR #899](https://github.com/evomimic/map-holons/pull/899)
collection/read boundary (merge `d75e5f6c83420d4668261a62eade1602e1e32996`). Use
restricted named/all-related read handles, checked construction and
occurrence-preserving snapshots/transport instead of raw collection locks or
lossy target-only reconstruction. Retain existing discriminators even when a
mutation is outside this bounded editing profile and must be refused. The legacy
target-only NodeCollection all-related response rejects identity-bearing data;
that refusal is not a successful lossless transfer. RC2 owns the canonical
mutation journal and positional editing; #834 neither duplicates those mechanisms
nor waits for RC2/RC3 to harden its supported set-style paths.

**Lifecycle and stable-Space handoff.** #834 implements the existing generic
versionability, fixed-membership, governor and staging contracts. Explicitly set
MembershipFixedAtFirstCommit true on Version-bound DescribedBy and HasInterior, including the
Agent Spaces declaration and regenerated artifacts. HasInterior remains ExactlyOne: creation
establishes its Space association, and graph-only edits/successors cannot remove or change that
exact Space after successful publication. Test restrictive inheritance and no-write refusal;
definitional status alone is not the lock. #897 consumes this policy for IsInteriorOf persistence;
#870 owns constitution/bootstrap orchestration. Retain exact saved-governor continuity; #897 consumes those facts for generic Lineage-bound
Instances eligibility without a name-based exception. Consume the
hybrid plan's stable keyless/domain-property-free HolonSpace and minimal optional
Core SpaceProfile scope. Reuse required DisplayName/Description and Canonical.NoneRule;
ProfileOfSpace/HasSpaceProfile use Version/Lineage, with ordinary ownership and no
profile-specific state machine. Keep bootstrap valid without a profile. Reuse the
runtime-designated Space for keyless/relocatable loads, including a staged bootstrap
Space, and keep LoadHolons' built-in Commit. Implement the adopted
[loading_space contextual target](../type-system/tdl/tdl-spec.md#contextual-relationship-target-loading_space)
and canonical JSON {"$context": "loading_space"} marker; preserve quoted/$ref keys,
source conversion and actual Space identity. Missing designation fails without key
fallback. TDL/loader/provisioning changes remain in #834. Do not introduce persisted
Space aliases, a second retry protocol or legacy-data migration.

#834 owns the saved-key discovery guard for an unsaved runtime-designated Space: return no
lineage roots before asking for a saved ID, traversing ownership or reading storage. Single
saved-holon lookup retains ordinary not-found behavior. Keep staged/Nursery lookup and direct
loading_space resolution available. Check saved identity rather than rejecting all staged
references; a staged reference backed by a saved Space retains its persisted scope.

#870 owns Welcome/constitution/Open presentation and orchestration. #834 additionally converts
ChosenByVisualizerPreference and PreferredByVisualizerPreference to Version binding, as already
required by the accepted DAHN contract. PreferredVisualizer remains Version-bound and PreferredUsage
remains Lineage-bound. Regenerate canonical imports and bootstrap/package artifacts together; this
is a bounded declaration conversion, not delivery of effective inverse selection or root-placement
changes. Update root-valued inverse test expectations to exact preference-version evidence and
verify preference replacement/Usage clearing, predecessor history and atomic rollback/retry.
The source audit at map-holons 541861dd found no direct production consumers of these two inverse
names; current production preference selection uses Agent discovery and forward associations.
Verify that remains true on the implementation branch. Retain support scans for all remaining
currently supported mutable Lineage-bound inverses, including production discovery paths. Do not
blanket-refuse existing supported DAHN operations or infer those other declarations have changed.
#897 consumes the two converted declarations and owns the remaining coordinated hybrid declaration,
root-placement and compact metadata work; #898 owns general navigation activation. Keep the
Version-bound ReferencesProperty/ReferencedByBook fixture for independent removal/retry evidence;
refuse genuinely unsupported effects explicitly. Approved fixed associations reject ordinary
removal/transfer; effective absence after retraction does not authorize erasing
historical support. Minimal profile schema/persistence tests are not proof of full
prospective replacement/revival cardinality or navigation delivery.

**Production profile activation gate.** Do not enable production SpaceProfile
creation/replacement/revival flows as conforming until shared effective version selection
and Capability 4 prospective inverse-cardinality enforcement are available. Coordinate that
enablement with #870/#898; minimal schema/basic persistence fixtures in #834 do
not waive the gate or move resolver/general cardinality delivery into this unit.
Keyless Space bootstrap remains valid without a profile.

Before reporting #834 complete, record:

- No-write refusal for duplicate sources, prohibited lifecycle edits and ambiguous
  or unsupported removal, including reconstructed/retained inputs.
- Exact paired effects, preserved predecessor/key history and current-workset
  contribution support for permitted different sources.
- Actual conductor rollback after provisional node creation and after forward deletion, including
  final Holochain validation failure. Fresh reads show no attempted writes; host pools retain their
  pre-call state. Resubmitted Commit validates again and completes without duplicate effects.
- Fixed membership/governor continuity rejects invalid editable candidates before writes. Successful
  committed work remains immutable; no first-publication admission journal or retained partial-node
  repair evidence is required for a confirmed rollback.
- Explicit abandonment after a rejected, uncommitted candidate releases its exact-source slot;
  repeat staging creates fresh editable work and Commit ignores the retained abandoned entry.
  NoAction/completion alone do not free registration; Committed work is not abandonable.
- Both preference inverse conversions preserve exact source-version evidence: removing one
  version’s association leaves other versions’ exact inverses intact. PreferredUsage remains
  Lineage-forward with current placement until #897; do not claim root-addressed navigation.
  Regenerate and verify schema artifacts, preference replacement/Usage clearing and rollback/retry.
  Retain regression coverage for shared inverse support among the remaining Lineage-bound inverses.
- Strict bootstrap, keyless Space/optional profile and generated/package resource
  checks, coordinated with the owning producers before activation.
- A concrete #870/#898 profile-enablement handoff requiring effective selection
  and Capability 4 prospective inverse-cardinality enforcement; schema fixtures
  alone do not establish production creation/replacement/revival readiness.
- Preserve accepted physical anchors, occurrence IDs and existing supported binding behavior
  in #834’s bounded removal paths; reject genuinely unsupported/ambiguous effects before writes.
  Selected-version U1/U3 read/mutation/import matching acceptance belongs entirely to #898 and
  is not a #834 completion gate. Ordered/duplicate editor delivery remains RC2/RC3.
- Explicit required/fixed HasInterior declaration, generated Agent Spaces artifacts, valid initial
  association, graph-only/successor removal/reassignment refusal and specialization non-relaxation.
- Generic required/fixed DescribedBy facts and loading_space TDL/JSON round trips,
  saved/staged keyless designation, relocation and rerunning LoadHolons after confirmed rollback preserve
  their owning schema/provisioning contracts. No key or new Space is invented.
- An unsaved designated Space yields empty saved-key roots/ordinary saved not-found with zero
  storage reads, while staged lookup and loading_space still work. Verify a saved-backed staged
  Space and the same Space after successful publication take the normal saved lookup path.
- RC1 read/identity/transport integration without raw-lock escape or discriminator
  loss; unsupported occurrence editing remains explicitly refused until its owner
  delivers it.
- Separate instance/schema read counts; no extra removal preparation for Commits
  without removals. Record unavailable checks rather than claiming runtime delivery.

Rerunning LoadHolons after confirmed rollback reuses its prepared-input admission path; it
does not require a later standalone Commit on a guest-only load Nursery. Prepared-load admission
for other correction/resubmission paths remains independently bounded. Full inverse-cardinality activation, security admission and
Welcome UI delivery remain with their owning workstreams.

### Required implementation boundary

- Use ordinary bound references and one descriptor-kernel traversal. Exact saved definitions and
  explicitly referenced staged successors retain separate content, products, and declaring provenance.
- Separate candidate, definition, lineage and key identities. Every candidate keeps
  its temporary ID. NoAction/graph-only definition equivalence does not license
  competing editable snapshots. Preserve pool enumeration for diagnostics; reject
  distinct candidates from the same Space-qualified exact saved source before
  writes. Repeated staging preserves the registered candidate. Different exact
  saved sources and independent clones remain eligible under their own contracts.
- Immediately after cloning in `stage_new_version`, set `Predecessor` to the exact saved source,
  matching `versioned_source_id`. Do not mark an unchanged candidate version-producing merely for
  recording ancestry, or persist that edge onto a graph-only saved source. Preserve full versus
  touched-only relationship scope across retry.
- Replace same-exact-source sibling composition with the existing staging
  invariant, including net-empty, disjoint and graph-only/successor pairs. Multiple
  edits and retained retries use one candidate. Different saved versions may still
  coexist and require combined prospective inverse support. Do not add a merge
  framework, general occurrence editor or unrelated Capability 4 checks.
- Preserve graph-only removal intent through transport and retry. PR #880 delivered
  ordinary replacement, last-member removal and inverse cleanup; do not reimplement
  it under the stale claim that graph-only removals are never persisted. Remaining
  exact-effect, ambiguity and atomic rollback/retry work belongs to the
  [#834 follow-up](#relationship-removal-correctness-follow-up-834). Source uniqueness
  is independent of whether pending deltas are empty; no copied snapshot may restore
  membership removed by accepted intent. No-removal Commits add no removal-only reads.
- Make Components and Rules Version-bound, like ComponentOf and RuleOf. Preserve exact raw
  Schema membership and gate any current roster on its explicit composition contract. Update
  TDL and regenerate canonical imports/projections. Do not select active heads or alter directional
  cardinality semantics. Preserve exact version ownership and historical membership; Schema
  successors acquire no automatic inverse membership. Supported exact Schema-membership
  changes remain subject to their own contracts; this does not authorize Home Space transfer.
- Retain DS-SCHEMA-001 as a Schema `DependsOn` cycle check. Remove the active
  `CrossSchemaDependenciesDeclared.ValidationRule` binding and preparation used solely by
  DS-SCHEMA-002, including the whole-Schema reference scan. Keep the unbound rule definition and
  preparation required by other checks. **Temporary coverage gap:** undeclared cross-schema
  references and dependency-removal impact are not enforced by this retired check. Do not report
  full DS-SCHEMA-002 coverage or replace the scan with active-head discovery.
  **Pre-production migration:** use a fresh store bootstrapped from the regenerated Core bundle.
  A store retaining the old mandatory binding fails Schema assessments with
  `UnsupportedValidationRule`; retiring the native handler does not silently ignore saved bindings.
  Include this migration requirement and the coverage gap in the implementation PR description.
- Deliver DS-KEY-006 here as specified below. C3 retains composition and DS-KEY-001–005.
- Remove readiness edges created only by substitution. Retain explicit staged prerequisites,
  independently required assessments, mutual-definition support, independent findings, complete
  prepared inputs (including known-empty sets), malformed-link/error behavior, and actual provenance.
  Keep the common production/report-only path, atomic outcome installation, and rejection before
  writes. The broad scheduler/package redesign remains #822 work.

### DS-KEY-006 delivery and evidence

Add `KeyUniqueness.ValidationRule`: `SemanticAuthority DS-KEY-006`, described by
`HolonValidationRule.HolonType`, `ValidationLevel Holon`, `DeterminismClass Contextual`. Register its
Commit-context handler and bind it on `HolonType.TypeDescriptor`, retaining actual rule identity and
provenance. Update the ValidationLevel description to distinguish the subject from supporting context.

Apply to `ForCreate` and `ForUpdateNewVersion`, classified at mutation time. Compare the completed
candidate's existing semantic key, stripping only the pool version qualifier. This step neither
implements a composer nor proves the key agrees with its generating inputs. Key changes and
key-producing relationship inputs are definitional; verify that invariant so no-op/graph-only
candidates can safely skip uniqueness and retrospective recomposition. Keyless subjects make no claim.

Check saved associations and relevant live candidate claims in the local HolonSpace. Distinct
lineages cannot share a key; same-lineage versions/branches can. If v1 commits A and v2 commits B,
both keys remain associated with that lineage. Intermediate uncommitted and abandoned keys reserve
nothing. No implicit release, reassignment, reuse, or cross-lineage swap is supported.

Expose distinct saved lineage roots through the existing Reference Layer/service boundary using
keyed `Owns` facts, including historical-key entries; reuse evidence per distinct assessed key.
Do not call storage directly from validation, introduce another persistent index, enumerate the
Space, select heads, or use `GetSavedHolonByKey` success/failure as the uniqueness predicate.
`MultipleLineageHeads` for one lineage is not a collision. Already committed entries cease being
live claims but retain associations from successful calls. Confirmed rollback adds no saved
claims and retries assess retained host candidates again; unknown publication is non-retryable.
The guarantee is limited to locally visible evidence, not global serialization.

### Core-definition successors

The #829 baseline temporarily rejected version-producing successors of 51 required Core anchor
keys because independent readiness lookup could select only one definition. That restriction and
its inventory are retired by #831; they are not requirements for subsequent capabilities. Until
that runtime change lands, the restriction remains an implementation limitation of the baseline.
The replacement acceptance criteria below require exact predecessor/successor consumers, including
rekeys, rather than preserving the prohibition. No general Core upgrade protocol is introduced.

### Acceptance and verification

- Book v1 continues to reference Title v1 while Title v2 is staged and after publication. Explicit
  Book v2 → staged Title v2 assesses and persists that exact contract. Invalid Title v2 remains its
  own subject, not an ancestry-only prerequisite of Book v1.
- Cover exact inheritance, ValueTypes, constraints/types, rule families, provenance, split bootstrap,
  operational and foreign-reference failures, distinct same-key/source candidates, and publication from distinct exact sources. Confirm pool collisions never overwrite candidates.
- Staging from a non-root version exposes that exact predecessor. No-op staging remains no-op;
  graph-only persistence leaves saved ancestry unchanged; publication and full/touched-only retry
  preserve the correct edge and scope.
- Test disjoint graph-only deltas, same-occurrence conflicts, repeated/idempotent operations,
  same-target distinct occurrences and explicit unsupported cases. Reject competing graph-only/new-version
  candidates from the same exact source in both processing orders. Inspect results from a fresh transaction.
- Verify exact inverse evidence, lineage-derived logical ownership, explicit new-Schema membership,
  and preserved ownership history. Assert DS-SCHEMA-001 without member scans and DS-SCHEMA-002
  unbound/inactive with an accurately reported gap.
- Test uniqueness against saved and live claims, same-key continuations colliding with another
  lineage, rekeys and historical-key reuse attempts, cross-lineage swaps, new lineages cloned with
  matching keys, intermediate/abandoned keys, multiple keyed entries for one lineage, and retries
  after confirmed rollback. Preserve read-time head-selection behavior; assert bounded evidence without Space scans.
- Preserve bootstrap, no-op/graph-only Core candidates, independent findings, corrected retries,
  and all retained checks. The successor prohibition is superseded by the #831 acceptance criteria.
- Preserve complete Nursery coverage, deterministic candidate findings, prior outcomes on operational
  failure, zero writes on rejection, complete prepared relationship sets, and zero schema-side
  backend queries after preparation for delivered checks. Account separately for subject and new
  key-evidence reads. Reconfirm strict canonical bootstrap and manifest-selected imports.
- Update substitution-based tests, active rule/handler/binding inventories, coverage claims, TDL and
  generated projections. Run native/unit, formatting, guest/WASM, and public Commit Sweettest checks;
  record environment-dependent checks that cannot run. Consult the Sweettest skill before editing fixtures.

### Performance comparison handoff

The #829 Phase 9 comparison must include a no-op or graph-only update with a cold saved cache,
in addition to canonical bootstrap, an ordinary create Commit, and the sibling control. Immutable
products for no-op/graph-only candidates read the exact saved definition through a SmartReference;
the in-memory staged clone does not supply those products. Record backend link reads, product
construction counts, and elapsed time separately for each case. This update case exposes saved
content and relationship reads that a create-only baseline cannot show. Preserve these semantics;
#822 owns subsequent package construction and reuse improvements within one assessment.

### Documentation reconciliation and follow-up order

Reconcile these contracts before runtime implementation. Published documents and the
`codex/validator-package-construction` and `val-capability-3-working` branches must not reintroduce
replacement readers, automatic whole-Schema scans, active-head key claims, or implicit key reuse.
This branch supplies the correction; do not merge unrelated work from those branches implicitly.
C3 does not duplicate DS-KEY-006 delivery and retains composer ownership; coordinate prepared
evaluator signatures and exact saved-source evidence with #811/#812.

**#829 is the delivered baseline for #831.** #831 replaces independent readiness discovery with
role recognition on reached definitions, preserves every consumer in the
[input matrix](commit-validation-design-spec.md#core-role-recognition), and removes the interim
successor restriction and inventory scan. Keys select roles and handlers; exact relationships
supply content. Retiring `ReadinessContext` does not authorize dropping retained checks.
#822's demand-scoped preparation and readiness replacement likewise use the corrected baseline;
neither redesign is part of #829.

Separate follow-ups remain necessary for:

- [#836](https://github.com/evomimic/map-holons/issues/836): restore DS-SCHEMA-002 as a Holon-level
  binding on `HolonType.TypeDescriptor`, applicable only to Components and Rules, using explicit
  dependency evidence without rediscovering every Schema member's references. #836 is not currently
  prioritized, and the dependency representation it sketches remains open to redesign.
  Dependency-removal impact remains a separately specified scope;
- Schema evolution: composition, member carry-forward, adding/removing/moving members,
  rule-version selection, and historical interpretation;
- C4 relationship/cardinality activation and any broader occurrence-editing or merging capabilities.

## Readiness-context retirement (#831)

**Status: delivered in [PR #845](https://github.com/evomimic/map-holons/pull/845)** (merged as
`3d053ba8`). Before/after guest evidence is under
`docs/core/performance/evidence/2026-10-issue-831/`.
[map-holons #831](https://github.com/evomimic/map-holons/issues/831) builds on #829 / PR #837
(`245fc402`). The authoritative recognition, error, successor, and boundary contracts are in
[Core role recognition](commit-validation-design-spec.md#core-role-recognition); the
[registration contract](validation-schema-design-spec.md#built-in-rule-registrations) owns rule
metadata semantics. This unit preserves every active baseline cohort and activates no C3/C4 checks.

### Scope and implementation decisions

- Add vocabulary-only `CoreDefinitionRole` with `const fn key()` beside `CoreValidationRuleName`
  in `type_names`. Put `has_role` and `extends_role` in `holons_core::descriptors::core_roles`.
  Read record keys explicitly, bypassing saved-reference smart-property caches. Any later cached-key
  optimization needs a stated construction invariant and a test covering supported reference
  construction; performance alone does not establish semantic equivalence.
- Store keys aligned with the exact references in `ExtendsLineageDiagnosis`; expose
  `ValidExtendsLineage::{contains_role, member_with_role}`. Retain existing traversal/error semantics,
  the completed-parented-lineage guard for termination, and the separate root-has-parent check.
  Keep subject-own-role and lineage-containment predicates distinct.
- Replace `DescriptorKindRoots` with `DescriptorKindSemantics::new(context)`, holding only the
  transaction-compatibility guard. Required categories distinguish exact anchor-describer
  references from the fixed HolonType and MetaHolonType roles. Remove root parameters from
  structural diagnosis and Schema ownership; use role predicates for contract kinds, constraint
  families, Schema/Rule classification, and configured constraint-type recognition.
- Replace `BindingRoots`, the rule-registry match, native-kind and route lookups, descriptor
  forwarding functions, and the prerequisite-code list with one exhaustive
  `registration(CoreValidationRuleName) -> RuleRegistration`. Store the small `Copy` registration
  by value in `PreparedBinding`; pass its code through `ValidationInvocation`. Descriptor dispatch
  emits the prepared product directly with actual binding provenance and diagnostic kind, so the
  `ValidationInvocation::Descriptor` variant is removed.
- Select a registration before reading any rule describer. An unknown key or absent implementation
  reports `UnsupportedValidationRule`; an implemented registration requires a unique describer and
  compatible level, family role, declaring role, and native kind. Reject incompatible bindings
  without dispatch. Remove canonical-rule `same_definition` comparison and family-scan fallback.
  Answer declaring-role checks from stored governing-lineage keys where possible; memoize other
  `extends_role` checks by `(DefinitionIdentity, role)` within assessment construction.
- Initially `SubjectApplicability` has only `AnySubject`. Keep
  `CrossSchemaDependenciesDeclared` registered with no implementation, seeded and unbound.
  #836 adds Component/Rule applicability and exercises it with the restored DS-SCHEMA-002 binding;
  no eager lookup or new global anchor is required. Classification establishes applicability;
  `ComponentOf` / `RuleOf` ownership defects retain `SchemaOwnership`. This unit leaves the
  DS-SCHEMA-002 coverage gap open. Source/referenced exact owners and direct dependency evidence
  are required by that later binding, not by unrelated subjects.
- Prepare the effective property/relationship inputs of each descriptor subject's actual governing
  `MetaTypeDescriptor.HolonType` ancestor, memoized by exact `DefinitionIdentity`. Do not prepare a
  universal contract for ordinary subjects. Identity-set assembly may be deferred only over those
  inputs, without new schema-side backend reads. Pass the prepared `is_descriptor` flag into
  `enforce_minimum`; do not rewalk descriptor classification. Read `IsAbstractType` lazily as before.
  Without a meta-type member no exemption applies, even to an abstract descriptor with a valid
  governing lineage. Exact member identity, never name, determines universal membership.
- Delete `ReadinessContext`, `ContractKindRoots`, `ConstraintDeclarationRoots`, `BindingRoots` /
  `BindingRoot`, `ValueValidationContext::resolve`, and `AssessmentPhase::ReadinessResolution`.
  Retain `ValueValidationContext::new(context)` and justified assessment-local prepared inputs.
  Remove `REQUIRED_ANCHOR_KEYS`, `assess_required_anchor_updates`, anchor-lineage evidence,
  `UnsupportedRequiredAnchorUpdate`, and the assessment-only anchor-resolution APIs/wrappers.
  Remove `prospective.rs` if empty. Retain `resolve_core_descriptor` for its independently
  specified non-Commit consumers; audit callers before deleting public APIs or re-exports.

Production Commit and report-only assessment retain one path, findings and contribution provenance,
independent-error accumulation, prerequisite blocking, atomic outcome installation, and rejection
before persistence. Shared code remains WASM-safe. #822 owns package construction/scheduler
replacement; use whichever substrate has landed and hold its strategy constant during measurement.
Do not add an EffectiveDescriptor closure cache, cross-Commit caching, dynamic loading, multi-Space
recognition, authority defenses, SDK/wire changes, or host orchestration here.

### Delivery sequence and verification

1. Reconcile the design specification's consumer/input matrix, recognition policy, independent root
   expectation, universal-member identity, error changes, and accepted gaps; align this plan and the
   validation-schema and descriptor-semantics specs. Keep this documentation in a companion DevDocs
   PR, approved or landed before the implementation PR merges.
2. Before runtime edits, extend the existing guest measurement harness with a second ordinary
   instance type and a minimal descriptor plus affected-Schema case. Preserve VisualizerUsage
   create/new-version and bootstrap cases. Record `anchor_evidence_policy: per-new-version` in
   baseline metadata and make summarization honor recorded policy so archived logs remain usable.
   The user runs Sweettest/Nix captures, with exact commands supplied by the implementer; raw before
   output goes in `../perf-baselines/831-before/`. Run the five `--readiness-cases` semantic controls
   in both create-mode captures. Record the active #822 substrate.
3. Implement kernel role recognition and adapt structural, kind, contract, constraint, and ownership
   consumers. `ReadinessContext` may temporarily retain only value context and universal contract
   until their replacements land. Audit `holons_core`, `holons_prelude`, and validation exports and
   their host/hApp/Sweettest/tools callers before signature changes.
4. Consolidate registration and binding compatibility. Preserve DS-STRUCT-002–005 and DS-KIND-004/005
   prerequisite findings when compatible bindings are unavailable. Keep the expected TDL binding
   inventory in `tools/map-schema/tests/validation_binding_inventory.rs` independent of registration
   metadata; fixture construction may use registrations, expected inventories may not.
5. Prepare exact meta-type universal contracts and delete `ReadinessContext`. Preserve the guest's
   `PackageValidation` construction-boundary measurement. Verify that abstract-descriptor minimum
   enforcement adds neither schema-side relationship reads nor role-record node reads after
   construction; instance-state reads remain separately accounted for.
6. Remove the interim successor restriction and anchor-resolution path. Replace required-anchor
   tests with Core-successor tests, retaining their scenarios rather than deleting their coverage.
   Invert the public loader anchor-edit Sweettest and the Commit/loader required-anchor dance
   fixtures to accept an otherwise-valid successor and verify predecessor consumers. New captures use `anchor_evidence_policy: retired` and require zero
   `anchor-evidence` invocations; archived baseline metadata retains its earlier policy.
7. Review the production call graph for absence of independent Core-anchor lookup and inventory
   lineage scans. Add a saved-fixture keyed-lookup counter regression; key-uniqueness lineage
   evidence remains a distinct bounded consumer. Run formatting, root `npm run check` including
   hApp/WASM, intentional crate unit tests for `holons_core`, `holons_validation`, and `type_names`,
   and `npm run test:unit:schema`. The user runs Nix-dependent `npm run test:light` and Sweettests
   covering Commit, loader, bootstrap, and Core successors. Record unavailable checks explicitly.
8. The user repeats the guest captures with fresh invocation boundaries. Save evidence and method
   under `docs/core/performance/evidence/2026-10-issue-831/`, following the #816 layout, and update
   `issue-816-findings.md`. Deliver one map-holons implementation PR and companion DevDocs evidence
   PR. Include changed diagnostics and the remaining lookup-consumer audit in their descriptions.

### Acceptance controls

- Ordinary instances of multiple types, inherited bindings, native kinds, required properties, and
  undeclared properties/relationships preserve their outcomes. Cover Descriptor, Constraint, Rule,
  and Schema subjects, malformed bindings, unsupported constraints, independent findings, and
  blocked prerequisites.
- Unknown rule keys with missing, ambiguous, or valid describers report `UnsupportedValidationRule`.
  Wrong family, declaring role, level, or native kind reports `IncompatibleValidationBinding` and
  dispatches no handler. Every `CoreValidationRuleName` has a registration; at this delivery only
  `CrossSchemaDependenciesDeclared` lacks an implementation.
- A `TypeDescriptor` root with a describer lacking the MetaHolonType role fails DS-KIND-004. An
  ordinary unparented holon has no DS-STRUCT-004 failure. Cover subject-own-role versus containment
  and a saved reference whose cached key differs from its record key.
- Actual universal members stay required on abstract descriptors; distinct same-named category
  members retain the exemption. Ordinary holons carrying `IsAbstractType` receive no exemption.
  Mixed meta-type versions retain separate contracts and products. A valid but non-meta governing
  lineage on an abstract descriptor reports DS-KIND-005 and DS-PROP-001 for a missing category member.
- A version-producing successor of `HolonType.TypeDescriptor` can commit. Saved holons keep the
  predecessor's exact contract; explicit successor consumers use the successor's own content.
  Cover rekeys, sibling findings, corrected retries, and operational-error preservation. Equal
  dispatch keys never merge definition content, products, or findings.
- All-staged and split saved/staged bootstrap, mixed definitions/instances, retries, and missing
  encountered prerequisites remain covered. Empty Core yields encountered-gap findings, not the
  former global bootstrap/upgrade error. Removing an unrelated rule does not block a valid instance.
  Inject required backend-read failures to prove prior outcomes remain intact; do not rely on a
  removed anchor read for that control. Preparation-boundary counters cover backend relationships
  and node fetches. One representative saved assessment asserts zero keyed anchor lookups, and a
  missing required input still produces its documented diagnostic.

The accepted gaps are explicit: role-key impersonation and Core corruption are outside scope;
mixed Core versions have no compatibility/upgrade protocol; role keys are stable; multi-Space
recognition is unsettled; DS-SCHEMA-002 stays inactive until #836; and the planned EffectiveDescriptor
representation needs separate reconciliation with descriptor-semantics §4.2. These are documented
boundaries, not extra work for this unit.

### Measurement and lookup audit

Capture VisualizerUsage, another instance type, a version-producing non-anchor Commit, a minimal
descriptor/affected-Schema case, and bootstrap before and after. Record total command and
construction time, logical link queries, backend calls, `exact_node_reads`, baseline
`ReadinessResolution` and `anchor-evidence` counts, fresh invocation boundaries, and first versus
repeated samples. Explain any remaining key-read and universal-contract cost; historical savings
are expectations, not production latency guarantees or additive savings.

Code review is the primary removal proof. Confirm no `resolve_core_descriptor`,
`get_saved_holon_by_key`, `get_staged_holons_by_base_key`, or required-anchor lineage scan is
reachable from Commit assessment. Identify every remaining independent Core-definition lookup
and justify its Query, loader, host, or projection-descriptor consumer in the PR and evidence.
Retain DS-KEY-006's bounded saved key-to-lineage evidence: it checks distinct-lineage claims and
does not discover Core anchors or choose definition content.


#### Production lookup audit (2026-10-27)

Reviewed map-holons `74cdf55d` plus the saved-fixture lookup-counter regression. The boundary
under review is `holons_validation::{assess_commit_candidates, validate_commit_candidates}` and
their observer/profile variants, including construction and kernel descriptor operations they
invoke. Response projection after assessment is a separate consumer within the guest Commit
command; the claim is not that the entire command or loader performs no keyed lookups.

Assessment performs no `resolve_core_descriptor`, saved definition lookup by key, staged
base-key lookup (singular or plural), or Core-inventory lineage scan. Preparation follows bound
`DescribedBy`, `Extends`, contract-member, binding, constraint, and Schema-ownership references.
The kernel operations reached by assessment retain that behavior: structural diagnosis, kind
semantics, effective contributions, property requiredness, value-kind classification, and the
exact meta-type universal contract. Assessment does not invoke canonical type-membership,
operator classification, or key-rule strategy classification.

The remaining production Core-definition lookup consumers are:

| Consumer and source (paths relative to map-holons) | Lookup and justification |
| --- | --- |
| `holons_core::descriptors::core_descriptor_lookup::resolve_core_descriptor` | Shared staged-first/saved-fallback resolver retained for the consumers below. It has no assessment caller. |
| `shared_crates/holons_core/src/descriptors/type_membership.rs` | `classify_lineage` and `canonical_holon_type` resolve candidate descriptor keys for the independently specified identity-based type-membership APIs. Query expression/predicate interpretation and `operator_descriptor.rs::OperatorDescriptor::kind` use these APIs. |
| `shared_crates/holons_core/src/query_layer/authoring.rs` | `new_described` resolves Query Schema descriptors when authoring transient query objects. |
| `shared_crates/holons_core/src/query_layer/query_core.rs` | `new_collection_holon` resolves `HolonCollection.HolonType`; `new_runtime_record` resolves the requested Query execution-record descriptor. Both describe transient query results or execution records. |
| `shared_crates/holons_core/src/query_layer/predicate.rs` | `require_string_subject` resolves `MapStringValueType.StringValueType` for the Query `Contains` predicate's identity-based string-subject requirement. |
| `shared_crates/holons_core/src/descriptors/key_rule_descriptor.rs` | `strategy` resolves `KeyRuleType.HolonType`; `is_keyless` additionally resolves `NoneRule.KeyRuleType`. The production caller is host `holon_handler.rs` handling `GetHasInstanceKey` through `HolonDescriptor::effective_key_rule`. This is descriptor inspection, not Commit assessment. |
| `happ/crates/holons_loader/src/enum_materialization.rs` | Delivered-baseline `EnumMaterializer::resolve` looks up enum/property anchors to interpret source tokens. #866 removes this descriptor-dependent conversion path; explicit literals already supply native kinds. |
| `happ/crates/holons_loader/src/response_descriptor.rs` | `resolve_response_descriptor` performs its own staged/saved lookup for `HolonLoadResponse.DanceResponseType`, `HolonLoadError.HolonError`, `CommitResponse.Projection`, `LoadValidationSource.Projection`, and `LoadDiagnostic.Projection`. Controller and diagnostic code use these to describe protocol responses and evidence, including bootstrap-specific absence handling. |
| `happ/crates/holons_guest/src/guest_shared_objects/commit_validation_findings.rs` | `make_finding_holons_best_effort` resolves `CommitValidationFinding.Projection` only when projecting unattached findings after assessment rejects. It neither supplies assessment inputs nor selects governing definitions. |
| `host/crates/map_commands_runtime/src/prepared_load_description.rs` | `describe_prepared_load` resolves `HolonLoadSet`, `HolonLoaderBundle`, `LoaderHolon`, `LoaderRelationshipReference`, and `LoaderHolonReference` descriptors to describe transient loader protocol objects before admission. |
| `host/crates/map_commands_runtime/src/load_request_completion.rs` | Resolves `LoadDiagnostic.Projection` and `DiagnosticEvidenceValue.Projection` for host-side load diagnostics and evidence. |
| `host/crates/map_commands_runtime/src/discovery_evidence.rs` | `described` uses saved-only keyed lookup for `VisualizerDiscovery.Projection`, `VisualizerDiscoveryLevel.Projection`, and `VisualizerDiscoveryCandidate.Projection`. The handles are reused within that projection operation. |

Generic namespace operations also remain outside assessment: loader
`loader_ref_resolver.rs::dereference_lhr` resolves authored import endpoints, and
`resolve_staged_write_source` checks staged matches before promoting a saved write source.
Host `transaction_handler.rs` serves explicit saved/staged lookup commands. These are caller-key
operations, not a Core-anchor catalog. Service implementations and the transaction lookup facade
remain the backing paths for these consumers. Test-only resolver calls in descriptor and Query
fixtures are excluded from the production inventory.

Within assessment, `assessment/key_evidence.rs::prepare_key_evidence` retains
`get_saved_lineage_roots_by_key` for each distinct applicable candidate key. This is DS-KEY-006
historical distinct-lineage evidence; it neither resolves a governing definition nor scans Core
keys. The Core-successor regression checks that a rekeyed version requests only its own key
evidence, without extra inventory reads.

The focused `saved_assessment_uses_bound_definitions_without_keyed_anchor_lookup` test counts
`FixtureStorage::get_saved_holon_by_key_internal` calls around assessment of one representative
saved schema fixture. A valid instance passes with no additional keyed definition reads; removing
required Title still reports DS-PROP-001 with no additional keyed definition reads. An explicit
lookup after assessment verifies the counter's positive control. Existing absent-Core and
missing-lineage-root tests retain `NoDescriptor` / `MissingDescribedBy` and DS-STRUCT-004 coverage.
This counter is a regression control for that fixture, not exhaustive call-graph proof; source
review is the primary proof of removal. This inventory is also the lookup-audit material for the
implementation PR description.


Local verification passed on 2026-10-27: `npm run fmt:check`, root `npm run check` (host,
hApp/WASM, and web), `holons_core` (569 unit tests and one doc test; five doc tests ignored),
`holons_validation` (131 tests), `type_names` (21 tests), and the independent TDL binding inventory
(6 tests). The user reports that focused integration tests, including `runtime_behavior_matrix`,
pass. Final `npm run test:light` and Nix Sweettest suite runs remain the user's completion checks;
these local results do not replace them. Before/after guest measurements remain separate work.

## Commit preparation demand and prerequisites (#822)

[map-holons #822](https://github.com/evomimic/map-holons/issues/822) narrows Commit preparation to
consumer-declared demand and replaces the broad readiness walk with the design specification's
[readiness and blocking](commit-validation-design-spec.md#readiness-and-blocking) rules. The
semantic baseline is map-holons `3d053ba8`. Both changes ship in one implementation PR.

The November 2 reconciliation targets descriptor design checkpoint `e97e31a` on
`codex/843-load-theme` (unmerged), especially descriptor specification §§14.6–14.10 and the
implementation plan's November 2 consolidation sequence. The in-flight code checkpoint is
map-holons `3764a9ee` on the 833 branch. These are foundation checkpoints, not evidence that the
transport and frozen-scope target contracts are already delivered. Reconcile against the revisions
actually merged before accessor adoption. See the
[architect's reconciliation request](https://github.com/memetic-activation-platform/map-dev-docs/pull/80#issuecomment-6585613203).

**Delivered foundation:** map-holons PR #846 merged all five consolidation units as `f191b72a`, with
guest hot-path logging removed and the 10,000-entry cache default. The dependency and sequencing text
below records the plan as written before that delivery.

This section is the documentation decision gate. It lands, reviewed, before behavioral changes to
preparation demand, readiness, or declaration checking. Instrumentation, workload support, and
behavior-preserving characterization tests may precede it, and their evidence may refine it.

### Baseline behavior

- **Package discovery** (`assessment/descriptor_package.rs`, `DescriptorPackages::construct_with_observer`)
  walks `DescribedBy`, `Extends`, `InstanceProperties`, `InstanceRelationships`, `ValueType`,
  `Constraints`, `ValidationBindings`, `ComponentOf`, and `RuleOf` transitively from package roots,
  candidates, and affected Schemas. Relationship members add `SourceType`/`TargetType`, constraint
  types add `ApplicableToDescriptorTypes`, and Schemas add `DependsOn`. Every distinct reached
  definition receives content retention, membership prefetch, and a full effective schema with
  name indexes. Visits are deduplicated by identity plus role.
- **Readiness scheduling** (`commitment_order` in the former `commit_assessment.rs`, removed by
  #822) walks the same nine edges
  from candidates and affected Schemas, records every followed edge as a dependency, propagates
  invalidity through reverse edges, and orders strongly connected groups. It runs inside the
  `PackageValidation` phase and has no attribution of its own.
- Because the scheduling closure is essentially the package closure, narrowing construction alone
  removes few reads. That is why the two changes are delivered together.

### Scope

1. **Consumer-declared preparation.** Prepare only inputs named in the
   [consumer/input matrix](#consumerinput-matrix). Deduplicate requests by exact definition identity
   for descriptor acquisition, and separately track additional validation-specific input or projection
   demand. Later consumers can expand supporting demand without reconstructing an acquired
   descriptor. Acquisition supplies the complete supported payload for its category; it does not
   construct partial public products. Complete discovery before evaluation. Keep membership preparation, content retention, and semantic computation
   distinguishable; deduplication never removes repeated authored contributions.
2. **Readiness and blocking.** Replace package-`Validated` gating and reverse invalidation with the
   [interpretation guards](#interpretation-guard-inventory). Remove post-hoc readiness blockers and
   dependency-group scheduling unless the guard inventory identifies a check that requires another
   check's result. Keep deterministic assessment order and the semantic `Extends` and Schema
   `DependsOn` cycle checks.
3. **Shared products.** Exercise shared descriptor acquisition during preparation. For HolonType,
   restore saved definitions from their registered EffectiveHolonDescriptor and compute candidates
   with the shared kernel computation that EffectiveHolonDescriptor construction itself uses (see
   [HolonType acquisition level](#foundation-dependencies-and-decisions)). Use DerivedDescriptor for
   ValueType/PropertyType and existing shared products for categories not yet migrated. Acquisition
   owns inheritance and reuse; packages retain diagnostics, references, interpretation facts, and
   validation projections. Build universal contracts, constraint contributions, and binding roles
   from these products and shared structural diagnosis. Diagnose candidate lineages before
   acquisition; cycles and multiple parents found by that diagnosis become findings and guard facts.
   Other construction errors retain the descriptor runtime's error contract. Preserve operational
   backend failures, bootstrap recursion breaks, and diagnosed-lineage reuse. Do not derive again
   during assessment.
4. **Declaration gate.** Remove `authored_targets()` from the former `schema_rules.rs` (now
   `rules/schema.rs`); #822 removed it. Its saved-subject branch was
   unreachable from production Commit assessment, whose subjects are always staged candidates, and
   it enumerated only declared names. Keep the fixed check over every populated authored
   relationship of each staged subject, including undeclared names, with deterministic name order and
   per-occurrence attribution. Make no latency claim for the deletion. A future validator over saved
   subjects needs its own declaration-surface design.
5. **Registry lookup.** Consume descriptor consolidation's registry transport and once-per-ingress
   guest-space identity index. Rebuilding that index uses transported transient metadata and exact
   saved identities, with no storage reads, lineage traversal, or source hydration. It does not
   semantically validate unrelated entries. Transport-structure errors remain governed by the
   descriptor contract. #822 builds no assessment-local descriptor index. Until consolidation unit 1
   lands, leave `find_in_context` unchanged.

Out of scope: C3/C4 activation, DS-SCHEMA-002 restoration, module reorganization, new persisted or
cross-assessment caches, partial public descriptor payloads, a second inheritance or acquisition
path, Session/explicit-pull changes, registry transport and frozen-scope implementation, and wire
redesign. Consume the existing and upstream shared reuse contracts.

### Foundation dependencies and decisions

Units 1–5 were delivered in `f191b72a`; the "design-only" notes below describe the earlier checkpoint.

- **Consolidation unit 1:** registry-owner transaction transport, guest ingress index reconstruction,
  and retirement of `snapshot_into` cloning. Design-only at `e97e31a`.
- **Consolidation unit 2:** TransactionContext-owned frozen validation scope. Cite descriptor
  specification §14.8.1 for lifecycle and retirement; assessment does not own that lifecycle.
  Design-only at `e97e31a`. Staged/transient wrappers at the code checkpoint still construct fresh
  on each acquisition, so accessor migration before this unit can increase work.
- **Unit 3 consumer adoption:** divided by the consumer-ownership rule below. RelationshipType policy
  consolidation and HolonType migration (units 4–5) do not themselves block readiness work.

**Saved-product reuse and HolonType acquisition migration.** Implement the descriptor runtime's
[per-reference reuse and validation acquisition](../core-runtime/descriptors/descriptors-design-spec.md#per-reference-reuse-and-validation-acquisition).
Remove the assessment-wide gate that declines saved products whenever the affected-Schema workset
is non-empty. This supersedes the earlier optional conservative gate in §14.8. Preserve the
unmaterialized computation entry point when migrating HolonType acquisition (unit 5).

The restored-versus-computed equivalence control verifies this, including a pending local
`SourceOf` inverse on a saved type: navigation discovery must yield the same identities whether the
type's product is restored or computed from the candidate graph.

**Requiredness migration.** Implement [property requiredness](../type-system/schema-design-spec.md#property-requiredness). At `3764a9ee`, `PropertyDescriptor::is_required()` also searches inherited
fields and a legacy `IsRequired` field before the default. Remove both when migrating this consumer:

- every property in the generated schema extends `PropertyType.TypeDescriptor` directly, no abstract
  property family exists, and neither `PropertyType.TypeDescriptor` nor `TypeDescriptor` declares
  `IsValueRequired`, so the inherited search does not change any result on the current schema;
- `IsRequired` is not declared in schema source; its only use is this fallback;
- abstract property families contribute constraints and bindings only, not requiredness.

Keep the property's `DescribedBy` demand: 71 of 145 generated property descriptors omit
`IsValueRequired` and use the default. The default is constant per governing meta-type, so prepare it
once per meta-type rather than once per property. `value_type()` already reads the property's own
single related target.

**Consumer ownership.** Consumers inside Commit assessment belong to #822; descriptor accessors and
consumers outside Commit assessment belong to consolidation unit 3. Commit consumers read schema
inputs through the assessment packages, so #822 changes the package's product source once rather
than converting each consumer. The packages build each definition once per assessment, so sourcing
them from shared products does not depend on the frozen validation scope.

| Consumer | Target source | Owner |
| --- | --- | --- |
| Value constraints and bindings (`subject_constraints`, `prepare_bindings`) | Package products, sourced from DerivedDescriptor for PropertyType/ValueType; consumer code unchanged | #822 |
| Constraint declarations (`constraints/declarations.rs`) | Prepared package contributions through `assess_contributions`, instead of `ConstraintContributions::resolve` per assessment | #822 |
| Binding roles (`BindingRoleMemo`) | Shared structural diagnosis; ValidationRule has no derived payload contract (descriptor specification §14.10) | #822 |
| Kind and role classification | Shared structural diagnosis and bootstrap primitives; not migrated | #822 |
| Universal contracts | Unmaterialized HolonType computation of the exact governing meta-type | #822 |
| Native value kind in Commit (`compatible_binding`, `assess_value`) | Derived value kind prepared once per ValueType in the packages; assessment does not call `classify_value_kind_for_validation` | #822 |
| Native value kind in `transient_contract.rs` | DerivedDescriptor accessor | Unit 3 |
| Query compatibility and the descriptor accessors themselves | DerivedDescriptor accessors | Unit 3 |

### Consumer/input matrix

Sources are named by file and function at the baseline revision. "Source today" classifies how the
consumer obtains its inputs: a prepared product, an ordinary bound read of required content, its
own derivation, service evidence, or a broad walk. It describes the semantic baseline, not the
post-consolidation acquisition API. Target preparation invokes ordinary accessors and retains
additional validation facts; complete descriptor payload acquisition stays in the shared runtime.

| Consumer (map-holons source) | Required inputs | Source today | Required change |
| --- | --- | --- | --- |
| DS-KEY-006 key evidence (`assessment/key_evidence.rs`, `prepare_key_evidence`) | Candidate key and lineage for `ForCreate`/`ForUpdateNewVersion`; keyed `Owns` saved-lineage evidence | Service evidence | None. Account for it separately from schema-side demand. |
| Structural diagnosis (`assessment/commit.rs`, `construct_assessment_with_observer`) | `DescribedBy`; subject and governing `Extends` lineages with member keys | Own derivation | One diagnosis per exact definition, before candidate acquisition; retain unusability facts and share valid lineages with acquisition and later consumers. |
| Kind and role classification (`kind_semantics.rs`, `structural_diagnosis.rs`) | Diagnosed lineage member keys; inherited `DefinesInstanceTypeKind` designations and the selected anchor's direct describer; `IsAbstractType` for descriptor checks | Prepared product; bound reads | Consume supported descriptor facts and shared diagnosis; retain required fields and bootstrap primitives without repeated lineage discovery. |
| Schema ownership and workset (`assessment/schema_view.rs`, `SchemaWorkset::prepare`; `schema_ownership.rs`) | Candidate `ComponentOf`/`RuleOf`; each owner's describing lineage | Bound read | None; already bounded. |
| Governing contract (`assessment/descriptor_package.rs`) | Inputs of `ComputedEffectiveSchema::resolve`; Properties, Dances, Commands, and (for instance-defining types) Relationships name indexes; contract contributions | Prepared product | Acquire HolonType products only for demanded definitions at the HolonType acquisition level above. Restore saved definitions per reference; compute candidates locally. |
| Graph-only overlap (`assessment/graph_only_deltas.rs`, `classify_graph_only_delta_overlaps`) | Candidate descriptor's effective schema, for the relationship's target binding; the candidate's staged members; added-target identity, lineage, and key | Prepared product; bound read | Consume prepared target-binding facts and bounded added-target evidence. Neither acquisition nor classification hydrates unrelated endpoint graphs or saved relationship populations. |
| Binding roles (`assessment/subjects.rs`, `BindingRoleMemo::prepare`) | Effective `ValidationBindings` contributions; each binding's `DescribedBy`; family and declaring-definition roles | Prepared product; own derivation (`extends_role` fallback) | Acquire shared binding contributions and prepare family/declaring-role facts; retain validation dispatch locally and remove the fallback walk. |
| Universal contracts (`assessment/commit.rs`, `prepare_universal_contracts`) | The exact governing meta-type's effective contributions | Own derivation (`UniversalDescriptorContract::from_meta_type`) | Build from prepared contributions, preserving exact member identities. |
| Contract usability (`ConstructedAssessment::assess`) | Governing lineage; effective-member product findings | Prepared product; own derivation (lineage re-diagnosis) | Reuse the structural diagnosis. |
| Constraint declarations (`constraints/declarations.rs`; `assess_configured_rule` in `assessment/commit.rs`) | Each attachment's `DescribedBy` → concrete ConstraintType; `ApplicableToDescriptorTypes`; configuration; the parent's constraints | Own derivation (`ConstraintContributions::resolve`, `extends_role`) | Assess prepared package contributions through `assess_contributions` instead of resolving them again; the package's product source is transparent to this consumer. Use the shared `holons_core` configuration parser during preparation; declaration assessment consumes its prepared interpretation and retains diagnostic attribution in validation. Preserve inherited-obligation checks. |
| Value-constraint evaluation (`constraints/values.rs`) | Typed parameters per exact constraint identity; attachment applicability per (descriptor, constraint); prepared value kind | Prepared product | Prepare one interpretation per reached constraint identity, including invalid or blocked outcomes, and retain each attachment's declaring-descriptor provenance. Reuse sealed diagnoses; no schema-side backend queries or derivation after construction. |
| DS-SCHEMA-001 (`rules/schema.rs`, `dependency_cycles`) | `DependsOn` among affected Schemas | Bound read | The only consumer justifying `DependsOn` preparation. |
| Subject conformance (`assessment/subjects.rs`, `assess_holon`) | Governing contract; per-property `TypeName`, requiredness, `ValueType`, and value kind; effective constraints and registered evaluator keys; the staged subject's populated relationships | Prepared product; bound read; own derivation (`effective_relationship_targets` for `ValueType`; `is_required` inherited-field and governing-default resolution) | Prepare independent requiredness, concrete ValueType selection, and selected value-kind facts; value kind comes from the derived product, prepared once per ValueType. Follow the concrete-PropertyType leaf rule and the requiredness decision above. Retain required content and every property-name match. Abstract-family constraints/bindings remain inherited. |
| Readiness walk (`commitment_order`) | The nine edges, transitively | Broad walk | Removed. Any retained prerequisite needs a row in the guard inventory. |

C3 and C4 add rows here. VAL-C3a adds prepared constraint parameters shared by exact constraint
identity, with evaluation and provenance per subject and contribution. VAL-C3b adds enum-variant
and default-value products. Neither is implemented by #822.

### Demand and retention controls

Verify the [demand and retention guarantees](commit-validation-design-spec.md#demand-and-retention-guarantees).
Assert attempts, completions, restoration, and diagnosed unusability separately. Inventory
NameIndexes relationship reads before changing prefetch. Verify index construction has no backend
reads after preparation. Use a deliberately small cache to verify retention and requested-empty
completeness independently of the production 10,000-entry capacity.

### Interpretation-guard inventory

Implement and test the [interpretation-guard inventory](commit-validation-design-spec.md#interpretation-guard-inventory).

**Premise to confirm during implementation:** no active check consumes another definition's
validation result. Record any exception with its check and reason; it becomes an explicit
prerequisite rather than a reason to restore general readiness propagation.

### Approved behavior differences

The semantic scenarios below retain rejection while changing diagnostic coverage and attribution.

- `unstaged_schema_cycle_reaches_the_carrier_and_blocks_its_staged_component`: the staged Component
  runs its own checks and no longer receives `UnresolvedLocalDependency`. The DS-SCHEMA-001 finding
  on the owning Schema still rejects.
- A candidate referencing a staged definition whose findings leave its required inputs usable
  receives its own findings instead of "Required prospective commitment … is invalid".
- An undescribed reached constraint attachment no longer aborts assessment with
  `MissingDescribedBy`. It produces a subject-side `UnresolvedLocalDependency` attributed to the
  declaring descriptor; assessment completes and rejects. Query literal validation retains
  `MissingDescribedBy` / `MultipleDescribedBy` because it has no finding channel. Genuine backend
  read failures still abort.
- Post-hoc "A required prospective commitment did not establish readiness" findings disappear.
- "Required descriptor package did not establish readiness" is replaced by the guard findings.

Operational behavior changes separately: incidental read failures caused only by removed
preparation disappear. A previously aborted assessment may then complete and accept if all required
checks pass. Enumerate and test each removed read failure in the implementation PR with its
justification. Required-read failures are unaffected.

### Acceptance examples

| Example | Failed or unusable input | Checks that still run | Checks blocked | Attribution | Commit |
| --- | --- | --- | --- | --- | --- |
| Owning Schema cycle | Saved OwnerA ⇄ OwnerB through `DependsOn` | All of the staged Component's own checks | None | DS-SCHEMA-001 on OwnerA | Rejects |
| Invalid successor beside a predecessor consumer | Staged Title v2 is invalid; staged Book v2 still references saved Title v1 | All of Book v2's checks, against Title v1 | None | Title v2's own findings | Rejects |
| Unrelated finding on a referenced staged descriptor | Staged descriptor D has only a `SchemaOwnership` defect | All checks of instance H, against D's usable contract | None | `SchemaOwnership` on D; H's own findings, if any | Rejects |
| Unusable governing contract | H's saved governor has a malformed `Extends` lineage | H's checks that do not consume the contract | H's contract-dependent checks | One blocking finding on H naming the governor | Rejects |
| Unusable property beside an invalid property | Concrete property P authors two `ValueType` targets; property Q's value is invalid | Q's value checks and all other property checks | P's value checks | P's value-contract finding; Q's own finding | Rejects |
| Mutual description with a later peer failure | Definitions A and B describe each other; B fails a later conformance check | All of A's checks, using B's usable product | None, and no post-hoc blocker on A | B's own finding | Rejects |
| Saved supporting definition | A saved governor's effective contract includes an inherited property member whose concrete declaration has no usable `ValueType` | The subject's other checks | That property's value checks | One generic aggregate contract finding on the saved governor per assessment; a property-specific explaining finding on the consuming candidate | Rejects |
| Malformed candidate lineage prevents acquisition | Staged D has an Extends cycle or multiple parents detected by structural lineage diagnosis | Structural diagnosis and checks whose inputs remain usable | Only checks needing the unavailable payload or fact | Structural findings on D; explaining guard findings on affected candidates | Rejects; structural defect is not converted to an operational abort |
| Required read failure | A required backend read fails | Earlier checks may have run; assessment aborts and no outcomes are installed | Remaining assessment | Operational error; prior outcomes preserved, none installed | Fails operationally; no rejection report |

### Measurement

Add attribution and workload support before capturing the baseline, and use equivalent
instrumentation on the final implementation. Record the instrumentation-only baseline revision,
the DevDocs decision revision, runtime versions, workload conditions, registry population, cache
state, cache capacity, and preparation substrate in capture metadata. Keep the captured 99-entry
baseline as historical evidence. Record guest artifact and foundation revisions separately. Measure
complete-payload acquisition overhead, including supported fields unused by the requesting check;
do not assume complete acquisition is free.

Required attribution:

- complete Commit latency and total preparation latency;
- readiness discovery or planning and dependency grouping, separately from other package validation;
- logical relationship demand and traversed memberships;
- backend calls and node or content reads;
- prepared definition identities, semantic computations, products, and indexes;
- fresh effective-schema computation and saved-product restoration, separately;
- snapshot lookup on the legacy substrate; registry lookup and shared ingress index reconstruction
  on the consolidation substrate;
- host snapshot construction/shipping on the legacy substrate; registry-owner transport and ingress
  restoration once unit 1 exists, timed separately from guest preparation.

Remove or repurpose the empty `EffectiveConstraints` and `EffectiveBindings` spans.

Reuse the bounded workload manifest: ordinary create/visualizer-slot, shared type, descriptor edits,
new version, mixed, no-op, graph-only, graph-only overlap, controlled registry populations, governor
reuse, and bootstrap. Assert outcomes per workload and graph-only branch evidence. Record actual
received population and governor membership rather than inferring conditions from workload names.
Distinguish first construction, repeated execution, and pre-existing Session reuse. Use targeted
small captures during implementation; reserve the full matched manifest for final evidence.

Report NameIndexes node reads and historical high/low cache-residency modes; report sample index 1
separately because the legacy second-Commit snapshot spike is systematic. With unit 1 delivered,
the foundation checkpoint verifies this as an acceptance control: restoring the transported registry
owner makes no guest calls and performs no default population. This is a target to verify, not an
assumed measured result. Attribute the 10,000-entry cache change and
registry infrastructure separately from #822 narrowing; compare final narrowing against a matched
foundation checkpoint as well as reporting the historical end-to-end change.

**Measurement budget.** Intermediate checkpoints use one smoke subset: `usage`, `no-op`, `mixed`, and
`shared-type`, one run of six samples each. Work counts (prepared definitions, products, index
builds, edge requests, logical reads, and derivations) are largely independent of cache capacity and
compare directly with the 99-entry baseline; they are the primary attribution evidence. Latency,
backend calls, and node reads compare only between captures at the same capacity and foundation, and
smoke-level latency differences are directional. The full matched manifest runs once, for final
evidence. It omits `registry-eight-hit` and `registry-eight-miss`: their purpose was the dropped
assessment-local index decision, and `registry-zero` and the 32-entry workloads still cover
registry scaling and the affected-Schema case.

Report logical demand, traversed memberships, content reads, and semantic computations alongside
latency, with absolute and percentage changes. Fewer backend calls alone do not establish
improvement: batching is not credited as reduced demand, and moving work between phases does not
count as removing it. Explain significant regressions; make no fixed latency promise. Historical
#816 and #831 measurements are not comparison targets.

### Delivery sequence and verification

1. Finish behavior-preserving characterization and the read/removal ledger on `3d053ba8`. Land the
   revised documentation, reviewed, before changing guards, readiness, or declaration behavior.
2. **Step A — current foundation:** implement interpretation guards, readiness removal, staged
   declaration checking, shared structural diagnosis, universal contracts from prepared
   contributions, and constraint-declaration assessment of prepared package contributions, using
   current packages as the fact source. Leave package demand and subject property interpretation
   unchanged. Before Step A, commit the 10,000-entry guest cache default on its own and take the
   smoke-subset checkpoint; after Step A, repeat the smoke subset against that checkpoint. This is an
   internal checkpoint; preparation narrowing and readiness replacement still ship in one
   implementation PR.
3. **Step B — after 833 merges** (merged with units 1–5 as `f191b72a`): merge the foundation into
   the working branch (no rebase, so evidence-cited revisions stay reachable), reconcile
   instrumentation, and take 833's cache default where it conflicts. Remove the diagnostic large-cache feature. Take one smoke-subset foundation
   checkpoint immediately before Step C, after 833 and units 1–2 are available, so infrastructure
   changes are attributable without a separate capture per upstream merge.
4. **Step C — after units 1–2:** implement consumer-declared acquisition, package-demand narrowing,
   package products sourced from shared descriptor products, prepared value kind, property
   interpretation, and binding-role preparation, following the consumer-ownership table.
   RelationshipType/HolonType migration is not a blanket gate.
5. **Step D — regression and boundaries:** cover acceptance examples, including malformed candidates
   whose diagnosed lineage prevents acquisition. Verify requested-empty completeness, retained content with a
   deliberately small cache, and zero post-construction schema relationship queries. Independently
   observe zero assessment-time acquisition, resolution, building, restoration, structural diagnosis,
   and role walks. Verify exact saved registry reuse, candidate isolation, frozen-scope exit on every
   path, and fresh candidate products on edited retry under TransactionContext's contract. Compare
   equivalent restored and locally computed products, provenance, guard facts, and check behavior.
6. Run formatting, root `npm run check` including hApp/WASM, and the intentional crate unit tests.
   The user runs `npm run test:light` and Sweettest regression suites including
   `runtime_behavior_matrix`. Record unavailable checks. Keep the startup-timeout override through
   captures; afterward remove it or explicitly decide to retain it.
7. Repeat the full baseline manifest under matched final-foundation conditions. Report absolute and
   percentage changes, complete-payload costs, and infrastructure differences. Save evidence under
   `docs/core/performance/evidence/<date>-issue-822/` and add a dated outcome to
   `issue-816-findings.md`; keep #816 open. Document adoption of the upstream registry index rather
   than a #822 index decision. Preserve the scheduled order #822 → reorganization (#856) → VAL-C3a (#811) → VAL-C3b (#812).
   The reorganization is not a semantic prerequisite; see
   [Crate organization](commit-validation-design-spec.md#crate-organization).

## Validation crate reorganization (#856)

The baseline is map-holons `761454d8`, after #822. The Rust reorganization is delivered by
[map-holons PR #857](https://github.com/evomimic/map-holons/pull/857), in two review steps:
rules/dispatch/diagnostics and assessment/tests. The target architecture
is specified in [Crate organization](commit-validation-design-spec.md#crate-organization).

| Previous source | Destination |
| --- | --- |
| `handlers.rs` conformance rules; finding helpers | `rules/conformance.rs`; `diagnostics.rs` |
| `descriptor_rules.rs`; `schema_rules.rs` | `rules/descriptor.rs`; `rules/schema.rs` |
| `constraint_declarations.rs` | `constraints/declarations.rs` |
| `registries.rs`, subject contracts, `SubjectLevel` | `dispatch.rs` |
| `collector.rs`, `report.rs` | `diagnostics.rs` |
| `commit_assessment.rs`; `assessment_phase.rs`; `subject_assessment.rs` | `assessment/commit.rs`; `assessment/phases.rs`; `assessment/subjects.rs` |
| Descriptor package, schema view, structural diagnoses, key evidence, graph-only deltas, outcomes | Same filenames under `assessment/` |
| `assessment_support.rs`, remaining context | `assessment/support.rs` |
| Subject, schema, constraint-declaration, key-uniqueness, graph-only-delta, Core-successor, preparation-characterization test suites | Corresponding ordinary modules under `tests/` |
| `test_support.rs`, cross-suite helpers | `tests/support.rs` |

Imports and module wiring change; public crate-root exports, signatures, findings, and assessment
behavior are preserved. Tests use explicit imports instead of parent globs and `#[path]` wiring.
`value_path` stays with subject tests because it has no cross-suite callers. Phase observation and
inline tests remain together. `transient_contract.rs` stays unchanged at the root.

Acceptance evidence: 151 tests before and after both steps, identical names after prefix
normalization, zero ignored; crate tests and formatting pass without new warnings. The maintainer
reported passing `npm run check` and `npm run test:unit:shared` in Nix. Sweettest tiers remain CI
and maintainer validation. Scalar/relationship modules in the target layout are delivered with
their functionality, not as empty placeholders in #856. Delivery order remains
#822 → #856 → #811 → #812; this structural change is not a semantic prerequisite for C3.

## Holon Evolution validation integration

The shared [Holon Evolution Implementation Plan](../architecture/holon-evolution-impl-plan.md)
owns sequencing and acceptance.

Consume saved effective collections under the shared design while preserving prospective
nursery/affected-bucket inputs, staged successors, semantic inheritance and
atomic Complete/Rejected/confirmed-rollback behavior. Cover configured minima/maxima, successful absence,
settled branching and Version-bound inverse filtering without an independent availability
evaluator or forced refresh. Audit write-path native lineage membership and topology gates
before removing read-time membership revalidation. Existing Issue 885 comparison/adoption
assumptions must be reconciled; this note does not modify the issue body or claim
implementation.
## Hybrid binding integration handoff

The Holon Evolution implementation plan owns fixed Lineage-bound inverse resolution and exact
mutable-inverse integration, compact tag metadata and descriptor-level actual-link validation. Retain the C3c-2 read-only composer and C3d/C3e/C3f boundaries above. Exact
owner evidence remains publication-cohort data, independently of ordinary inverse selection.
Relationship cardinality follows applicable selection/filtering; schema source-binding uniqueness
still requires one exact version per authored reference in its dependency closure. Root-only EU
affiliation is fixed at first publication, including absence, and is not copied into successors.


## Capability 4 stored navigation evidence integration

Consume #898's internal stored-evidence retrieval via extended FetchedRelationship, not the
public collection-only result or private CachedMembership. Retain aligned saved members,
direction/own/paired binding, target roots and physical bucket scope on cold and warm paths.
Combine these with staged deltas and prepared derived effects for prospective assessment;
#898 supplies access, while Capability 4 owns prospective state and general cardinality.
Verify candidate grouping avoids record hydration solely for root recovery, metadata errors
propagate, transport/cache hits retain alignment and occurrence IDs, and staged facts use existing
authoring/preparation semantics without LinkTags. Public collections stay unchanged. Preserve
other rule-required reads and existing persistence/property/identity paths.
