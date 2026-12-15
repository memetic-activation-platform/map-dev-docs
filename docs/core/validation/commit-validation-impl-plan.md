# Commit Validation Implementation Plan v4.0
## Foundation Closeout and Functional Capability Handoffs

> **Status, December 15, 2026: foundation closeout pending owner assignment.** The descriptor-aware
> Commit Validation foundation is delivered through map-holons `919a24e`. Original C3 key
> enforcement, C4 relationship conformance and final persistence convergence are not complete.
> They now ship with the functional capabilities that need them, each delivering its behavior and
> validation together. Transferred acceptance criteria remain outstanding.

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

1. [Foundation closeout](#1-foundation-closeout)
2. [Status ledger](#2-status-ledger)
3. [Enforcement inventory at baseline](#3-enforcement-inventory-at-baseline)
4. [Delivery principles](#4-delivery-principles)
5. [Functional handoffs](#5-functional-handoffs)
6. [Final coverage and convergence target](#6-final-coverage-and-convergence-target)
7. [Decision record](#7-decision-record)
8. Appendices: [rule execution map](#appendix-a-rule-execution-map),
   [preparation demand](#appendix-b-preparation-demand),
   [relationship to PVL](#appendix-c-relationship-to-descriptor-independent-pvl)

---

## 1. Foundation closeout

Close this foundation phase after reconciling delivery evidence, recording enforcement limits,
assigning unfinished obligations and citing verification evidence for the runtime baseline
([DevDocs #121](https://github.com/memetic-activation-platform/map-dev-docs/issues/121)). New key
APIs, general relationship cardinality and a new dependency mechanism are not prerequisites for
closeout. Demonstrated regressions in delivered behavior still require repair.

The closeout claim is:

> The Commit Validation foundation is delivered and verified for its recorded enforcement scope.
> Remaining semantic coverage and persistence convergence are delivered with their owning
> functional capabilities.

The claim becomes available only when the checklist below is satisfied. It does not claim
complete C3/C4 coverage, enforcement of all TDL semantics, or Commit as the sole public
production persistence gate.

### Closeout checklist

Documentation alone does not close any original issue or milestone.

- [ ] Record the exact runtime revision and bootstrap release, and reconcile the
  [status ledger](#2-status-ledger) against merged evidence.
- [ ] Confirm the [enforcement inventory](#3-enforcement-inventory-at-baseline) against code at
  that revision: seeded identities, active bindings, fixed checks, implemented handlers and
  evaluators, and untraversed subjects, each reported separately.
- [ ] Cite green CI and the recorded manual evidence for that revision. A rerun is needed only if
  the baseline changes or a regression is reported; a demonstrated regression is repaired before
  closeout.
- [ ] Give each [functional handoff](#5-functional-handoffs) an accountable owner and a tracking
  issue or owning plan. Reconcile [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87),
  [map-holons #836](https://github.com/evomimic/map-holons/issues/836) and affected cross-track
  references. Transferred C3/C4 acceptance stays outstanding.
- [ ] Record a dated closeout decision using the scoped claim. Retain the key, dependency and
  relationship enforcement limits, the production SpaceProfile gate and the public persistence
  bypasses. Final convergence stays open.

### Closeout record

| Item | Value |
| --- | --- |
| Runtime baseline | map-holons [`919a24e`](https://github.com/evomimic/map-holons/commit/919a24ebe5f688a53a75ec6aad9757d503906932), the PR #910 merge and `main` head on December 14, 2026 |
| Bootstrap release | `MAP Core Schema-v0.0.12` (generated bootstrap manifest at that revision) |
| Plan and specification revision | Pending: DevDocs merge of this revision |
| Decision date | Pending |

The baseline needs no fresh test run: this closeout changes no runtime code, and every check below
ran on the baseline or its reviewed head before merge.

| Evidence | Covers | Source |
| --- | --- | --- |
| CI on the `919a24e` push to `main` | SDK wire fixtures, schema artifact verification, light tests, sharded heavy Sweettests, packaged coordinator surface, dance tests | [Run 49294333890](https://github.com/evomimic/map-holons/actions/runs/49294333890) |
| CI on the reviewed PR head `ba2690bc` | The same jobs | [Run 49178485846](https://github.com/evomimic/map-holons/actions/runs/49178485846) |
| Manual evidence outside CI | Ignored commit-audit `commit_fact_reuse_tests` run; Commit performance captures against the #892 baseline | [PR #910](https://github.com/evomimic/map-holons/pull/910) description |
| Inventory and ledger accuracy | §2 and §3 match the code at `919a24e` | Review of the DevDocs PR that publishes this revision |

The CI jobs cover bootstrap; semantic rejection, findings and corrected retry; scalar, enum,
default and array conformance; supported removals and the keyless Space; and atomic rollback and
unknown-outcome safety.

---

## 2. Status ledger

Dates are issue close dates. Each row's PR and issue body hold its requirements and evidence;
plan v3 holds its task list.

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
| C3c-1 key decisions | [DevDocs #87](https://github.com/memetic-activation-platform/map-dev-docs/issues/87) | DevDocs #98 | 2026-11-29 | Gates 1, 2, 4 and 6 closed in the specifications | Gates 3 and 5: [§7](#7-decision-record) |
| C3c-2 key runtime | [#888](https://github.com/evomimic/map-holons/issues/888) | [#891](https://github.com/evomimic/map-holons/pull/891) | 2026-12-03 | Canonical key-rule instances, resolver, read-only composer, configuration checker, declaring-owner preparation | Key conformance not active in Commit |
| Commit fact reuse | [#892](https://github.com/evomimic/map-holons/issues/892) | #905 | 2026-12-10 | Pass 2 reuses facts from the same Commit | — |
| Scalar arrays | [#866](https://github.com/evomimic/map-holons/issues/866) | [#906](https://github.com/evomimic/map-holons/pull/906) | 2026-12-11 | Five array kinds, element checks, item-count and uniqueness constraints, explicit enum/bytes literals | No array query operators or key interpolation |
| Atomic Commit and stable Space | [#834](https://github.com/evomimic/map-holons/issues/834) | [#910](https://github.com/evomimic/map-holons/pull/910) | 2026-12-14 | Outer-call rollback, `OutcomeUnknown`, lifecycle admission, one candidate per saved source, bounded removals, `loading_space`, keyless HolonSpace | No general cardinality, keyless imports or production profiles; unknown-outcome recovery deferred |

Related deliveries consumed by validation: graph-only replacement and inverse cleanup
([PR #880](https://github.com/evomimic/map-holons/pull/880)), and the RC1 collection read
boundary ([#893](https://github.com/evomimic/map-holons/issues/893) /
[PR #899](https://github.com/evomimic/map-holons/pull/899)).

---

## 3. Enforcement inventory at baseline

Snapshot at map-holons `919a24e`, from canonical schema source (test schemas excluded), the rule
registry and Commit code. A seeded identity enforces nothing on its own; a binding must reach an
implemented handler. An accepted report means complete mandatory coverage within the traversed
scope ([design spec §7.3](commit-validation-design-spec.md#73-coverage-and-staged-delivery)).

| Measure | Count |
| --- | --- |
| Seeded `ValidationRule` identities | 47 |
| Registered in `CoreValidationRuleName` | 34 |
| Bound and implemented | 32 |
| Registered without implementation, unbound | 2: DS-ENUM-003, DS-SCHEMA-002 |
| Seeded without registration | 13: DS-KEY-001–005, DS-OCC-001–004, DS-REL-001–003, DS-BIND-002 |
| Value-constraint evaluators | 6: StringLength, BytesLength, NumericRange, ItemCount, UniqueItems, PositionalStringTemplateSyntax |
| Canonical value-constraint attachments | 2: `Length16k` on `MapStringValueType`, `ValidSyntax` on `PositionalStringTemplateValueType` |
| `CardinalityConstraint` attachments on relationship descriptors | 394, not reached: no relationship traversal |
| Detached canonical attachments | None: `Length16k`, detached in VAL0, was restored by #811 |

### Rules by status

| Rules | Status | Owner of remaining work |
| --- | --- | --- |
| DS-STRUCT-002–006, DS-KIND-001–005, DS-CONFORM-001–002, DS-CONTRACT-001–004, DS-CONSTRAINT-001, DS-BIND-001, DS-PROP-001–003, BaseValueKindMatches ×5, DS-ENUM-001–002, DS-DEFAULT-001–002, DS-SCHEMA-001, DS-KEY-006 | Active | DS-CONTRACT-003 relationship portion: [5.4](#relationship-mutation-consistency-handoff); composed keys: [5.1](#semantic-key-authoring-and-persistence-handoff) |
| DS-ENUM-003 | Not enforced; guaranteed by exact-version interpretation | No consumer needs a runtime check |
| DS-SCHEMA-002 | Not enforced; deactivated by #829 | [5.2](#shared-dependency-and-adoption-handoff) |
| DS-KEY-001–005 | Not enforced | [5.1](#semantic-key-authoring-and-persistence-handoff) |
| DS-OCC-002 | Not enforced | [5.3](#typed-relationship-authoring-handoff) |
| DS-OCC-001, -003, -004; DS-REL-001–003; DS-BIND-002 | Not enforced; the fixed undeclared-relationship check covers part of DS-BIND-002 | [5.4](#relationship-mutation-consistency-handoff) |

### Fixed checks

| Check | Codes |
| --- | --- |
| Constraint declarations ([design spec §7.4](commit-validation-design-spec.md#74-constraint-declaration-assessment)) | DS-CONSTRAINT-002, DS-CONSTRAINT-003 |
| Undeclared authored relationships | `UndeclaredRelationship` |
| Lifecycle admission | `DuplicateSavedSource`, `InstanceVersioningDenied`, `FixedMembershipChanged`, `FixedMembershipPolicyUnavailable`, `GoverningDescriptorContinuity` |
| Relationship removal | `UnsupportedRelationshipRemoval`, coordination required |
| Value traversal | `UnresolvedLocalDependency`; unsupported reached constraints fail closed |

### Known limits

- `DS-CONTRACT-003` is enforced for structure, declarations and value policies. Its endpoint,
  collection and occurrence policies arrive with [5.3](#typed-relationship-authoring-handoff) and
  [5.4](#relationship-mutation-consistency-handoff).
- `holon_storage_persist`, `smartlink_put` and `smartlink_delete` remain production externs that
  bypass Commit ([§6](#6-final-coverage-and-convergence-target)).
- PVL failures are caught by storage's defensive checks during Pass 1 or 2, which aborts the whole
  call; there is no pre-write PVL check.
- Production SpaceProfile creation, replacement and revival stay gated on effective selection and
  prospective inverse cardinality.
- Unknown-outcome recovery is deferred; `OutcomeUnknown` prevents unsafe replay only.

---

## 4. Delivery principles

These govern every functional capability that extends Commit validation.

- A capability is complete only when it shows an observable accept or reject outcome for a real
  holon through a real consumer path, with its validation running on public Commit.
- Supported behavior and its applicable enforcement ship together. There is no advisory or
  skip-validation mode, and no capability replaces earlier rule selection or result semantics.
- Bind a rule once, at the family root named by the
  [binding-placement convention](validation-schema-design-spec.md), in the same delivery as its
  compatible handler. A coverage test requires every active binding to select an implemented
  registration.
- Detach a canonical `Constraints` occurrence only when a delivered traversal would reach it
  without a compatible evaluator. The capability that delivers the evaluator restores it, with
  Commit integration and accept/reject tests. Adding an attachment or a traversal tightens
  acceptance; after production that needs explicit versioning, migration or reset.
- Extend the shared validator, registry, preparation demand and diagnostics. Add each new input to
  [Appendix B](#appendix-b-preparation-demand) with a post-construction zero-read regression.
- Re-count corpus snapshots before implementing against them; recorded counts are not targets.
- Report native and WASM checks, unit and conformance checks, and Sweettest evidence separately,
  including any environment-dependent check that could not run.

---

## 5. Functional handoffs

Each handoff names an owner, the foundations to reuse, its obligations, the acceptance it retains
from the original capabilities, and its open gates. Where no issue exists, the handoff section is
the requirement destination until an owner publishes one. Performance proposals and their owners
are in [Proposed Commit Validation Optimizations](commit-validation-proposed-optimizations.md).

| Handoff | Tracking | Owner |
| --- | --- | --- |
| [5.1 Semantic key authoring and persistence](#semantic-key-authoring-and-persistence-handoff) | To be created | Pending assignment |
| [5.2 Shared dependency and adoption](#shared-dependency-and-adoption-handoff) | [#914](https://github.com/evomimic/map-holons/issues/914) (static source binding and direct dependencies); [#836](https://github.com/evomimic/map-holons/issues/836) (runtime DS-SCHEMA-002) | Pending assignment |
| [5.3 Typed relationship authoring](#typed-relationship-authoring-handoff) | [#839](https://github.com/evomimic/map-holons/issues/839) | Pending assignment |
| [5.4 Relationship mutation consistency](#relationship-mutation-consistency-handoff) | RC2/RC3 ([#894](https://github.com/evomimic/map-holons/issues/894), [#895](https://github.com/evomimic/map-holons/issues/895)); Holon Evolution ([#897](https://github.com/evomimic/map-holons/issues/897), [#898](https://github.com/evomimic/map-holons/issues/898)) | Pending assignment |
| [5.5 Persistence-boundary hardening](#persistence-boundary-hardening-handoff) | To be created | Pending assignment |
| [5.6 Related tracked work](#56-related-tracked-work) | [#913](https://github.com/evomimic/map-holons/issues/913), [#903](https://github.com/evomimic/map-holons/issues/903), [#816](https://github.com/evomimic/map-holons/issues/816), DAHN | Per issue |

### Semantic key authoring and persistence handoff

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
  keys for transient and staged holons here ([open decision](#open-decisions)): keyless holons
  already receive pool-local temporary IDs, and a transaction holds at most one candidate per
  saved source. Either way, consumers that use `versionedKey()` as an identity or label fail on
  keyless holons and need updating when their population becomes keyless.
- Verify keyless read and hydration paths beyond the Space, including relationship loading that
  expects every SmartLink to carry a key. Keep physical empty-key encoding separate from semantic
  keylessness. General keyless import references remain unsupported.

**Commit key conformance** (former VAL-C3f).

- Implement and bind DS-KEY-001/002 through the shared resolver; resolver and composer semantic
  failures become findings, operational failures stay errors.
- Implement the DS-KEY-003 route and configured key-rule assessment, including unused staged rule
  instances ([gate 5](#open-decisions)).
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

### Shared dependency and adoption handoff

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

### Typed relationship authoring handoff

Before activating DS-OCC-002, reconcile descriptor-valued endpoints with the uniform
`EndpointCompatible(H, R) iff R ∈ L(D(H))` rule in #839. Align Schema Design §8.5a, §8.5 and §10,
the relationship-constraints specification and Descriptors Design §14.6; audit paired endpoints and
their qualified keys across Core, Dance and Commands; repair declarations, keys and inverses.
Descriptor `Extends` is not an alternate admission path. Run the key audit over the resulting
qualified relationship keys before enforcement.

**Retained acceptance.** Public Commit rejects an incompatible endpoint before any write, with
corrected declarations, keys and inverses across the canonical corpus.

### Relationship mutation consistency handoff

**Reuse.** #834's exact removal preparation, fixed-membership and atomic-outcome guarantees;
#896 version selection; #898 stored navigation evidence; RC2/RC3 occurrence and order engines.
Commit owns the prospective overlay and affected buckets, not another resolver.

**Obligations.**

- Implement DS-REL inverse pairing, mirrored effective endpoints and directional deletion
  declarations, and DS-OCC grouping by resolved descriptor identity, ordering and duplicate
  policy. Apply them to descriptor holons as well as instances, completing the relationship
  portion of DS-CONTRACT-003.
- Register DS-CARD-001 only for contexts with the required Commit-local view, and evaluate every
  effective `CardinalityConstraint`, conjunctively, through the internal evaluator. Reaching the
  394 attached occurrences is itself the tightening event; re-count before delivery.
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

**Activation gates.** #898 and RC3 may activate supported reads and writes without completing this
handoff; RC3 still enforces its own occurrence identity, position, capacity and intent contracts.
Production SpaceProfile creation, replacement and revival remain gated on effective selection and
this handoff's prospective inverse-cardinality enforcement; basic profile fixtures do not satisfy
the gate. Holon deletion stays out of scope.

**Retained acceptance.** A fixture proves cardinality failure only when the Commit-local view is
supplied, rejects before any relationship write, and proves conjunctive constraints. An accepted
fixture persists the prepared directions. Strict bootstrap succeeds with the cardinality handler
registered. A multi-cell fixture rejects with `RelationshipCoordinationRequired`, while deferred
remote inverse realization leaves a local Commit complete.

### Persistence-boundary hardening handoff

- Run the existing PVL node and SmartLink tag checks over the exact publication workset before the
  first write, using the prepared plan. Refuse the whole Commit and project the refusal without a
  `DS-*` finding. PVL stays descriptor-independent; storage keeps its defensive checks.
- Internalize `holon_storage_persist`, `smartlink_put` and `smartlink_delete`, or restrict them to
  Commit execution.
- Holon deletion and unknown-outcome recovery keep their separately deferred contracts.

**Retained acceptance.** Multi-candidate worksets with a later PVL failure (a string within its
grapheme bound but over the byte ceiling, an oversized node, an oversized SmartLink tag) write
nothing, and the response distinguishes the refusal from semantic rejection.

### 5.6 Related tracked work

- [#913](https://github.com/evomimic/map-holons/issues/913): settle default population when staging
  updates of saved holons; Commit continues to supply no defaults.
- [#903](https://github.com/evomimic/map-holons/issues/903) and
  [#816](https://github.com/evomimic/map-holons/issues/816): measured validation performance.
- The [DAHN Theme-validation follow-up](../hx/dahn-implementation-plan.md#theme-loading-follow-up)
  owns lineage-pair uniqueness, token coverage and value conformance against the exact token
  version, including the seeded `THEME-001/002/003` declarations.

---

## 6. Final coverage and convergence target

This is outstanding target acceptance, not a closeout gate. The claim that Commit is the sole gate
for create, update and relationship-occurrence mutation becomes available only when every item
holds. Holon deletion is outside the claim.

- Every Core constraint type reachable in the canonical corpus has a compatible evaluator; no
  attachment is detached for want of an evaluator or unreached for want of a traversal.
- Every authored `ValidationBindings` occurrence has a compatible registered handler, sits at its
  family root, and none is on bare `TypeDescriptor`.
- The seeded inventory matches canonical TDL and generated projections, with seeded identities,
  active bindings, fixed checks and implemented handlers reported separately.
- Source binding is verified against the shared dependency contract, and strict bootstrap gates key
  conformance for the supported corpus in CI.
- Deterministic node and SmartLink PVL failures stop public Commit before any write.
- Every public create, update and relationship-occurrence path converges on Commit. The production
  coordinator exports, recorded in `happ/coordinator-surface.toml`, are dispositioned:

  | Export | Disposition |
  | --- | --- |
  | `dance`, `dance_adapter` | Supported; every mutation dispatched here uses Commit |
  | `holon_storage_persist`, `smartlink_put`, `smartlink_delete` | Direct Commit bypasses; internalize or restrict |
  | `delete_holon_node` (internal, reached through `delete_holon_dance`) | Out-of-scope deletion surface |
  | `holon_storage_get`, `holon_storage_get_many`, `smartlink_expand`, `smartlink_expand_all`, `smartlink_expand_by_key` | Read-only |
  | `get_holon_node_by_path`, `get_original_holon_node`, `get_original_holon_node_with_details`, `get_all_deletes_for_holon_node`, `get_oldest_delete_for_holon_node` | Legacy read-only ingress |

  Test probes stay outside the production surface by construction (`npm run check:happ-artifacts`).
  A future inventory update records each export's call path as well as its disposition.
- Core Schema bootstrap validates and persists the designated Space and Core graph through the
  ordinary loader and Commit.
- Root checks, formatting, unit, WASM and relevant Sweettests pass.

---

## 7. Decision record

| Decision | Date | Recorded in |
| --- | --- | --- |
| Gate 1: semantic-name delivery follows the TDL local name contract | 2026-11-29 | [TDL spec](../type-system/tdl/tdl-spec.md#local-semantic-names); delivered by #888 |
| Gate 2: Core key-rule inventory and family placement | 2026-11-29 | [Schema Design §9.1–9.5](../type-system/schema-design-spec.md#91-instancekeyrule) |
| Gate 4: declaring-owner evidence from exact authored forward occurrences | 2026-11-29 | [Schema Design](../type-system/schema-design-spec.md#declaring-owner-evidence); delivered by #888 |
| Gate 6: canonical key-rule instances and instance-only selection; keyless, non-versionable HolonSpace | 2026-11-29 | Schema Design §9.4; delivered by #888 and #834 |
| Atomic Commit outcomes and `OutcomeUnknown` | 2026-12-10 | [Transactions §7](../transactions/transactions-design-spec.md#commit-outcomes-and-resubmission) |
| Close the validation foundation; deliver remaining validation with functional capabilities | 2026-12-14 | [§1](#1-foundation-closeout); DevDocs #121 |
| Gate 3: static source-binding check in `map-schema` | 2026-12-14 | [5.2](#shared-dependency-and-adoption-handoff) |
| Retire file-based `load_with`; dependency-driven loads; `DependsOn` targets may be external or mirrored | 2026-12-14 | [5.2](#shared-dependency-and-adoption-handoff) |
| Report-only key audit replaces the recorded family-policy matrix | 2026-12-14 | [5.1](#semantic-key-authoring-and-persistence-handoff); DevDocs #87 |

### Open decisions

- **Gate 5: configured key-rule assessment and the DS-KEY-003 route.** Proposal, not yet adopted:
  extend Commit's staged-Rule declaration pass to dispatch on the `KeyRuleType` role and call the
  C3c-2 configuration checker, attributing findings to the rule instance under a new unbound
  identity (DS-KEY-007, "Configured key-rule validity") and omitting template syntax defects the
  ValueType constraint already reports. For DS-KEY-003, unit-test the kernel's `Override` entry and
  run the root's data checks inside the DS-KEY-001 handler. Decide in the 5.1 issue.
- **Unit for instances without a Schema owner** under dependency-driven loading (5.2).
- **Retiring versioned keys** for transient and staged holons (5.1).
- **Where the occurrence index and prepared plan live**; recommended `holons_validation` assessment
  with persistence receiving a projection (5.4).
- **Saved-governor vocabulary checks**: whether they may be limited to governors whose navigation
  can change in the current Commit; decide after #903 is measured.
- **Unknown-outcome recovery**: deferred; no recovery record or protocol is adopted.

---

## Appendix A: Rule execution map

Registrations live in `holons_validation::dispatch::registration`. Bindings are authored in Core
TDL at the listed family roots.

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
| `CrossSchemaDependenciesDeclared` | DS-SCHEMA-002 | Registered, no implementation | Unbound | 5.2 |
| `EffectiveKeyRuleSelection`, `KeyRuleTargetCompatibility` | DS-KEY-001/002 | Planned: descriptor self-conformance through the key resolver | `MetaHolonType.MetaTypeDescriptor` | 5.1 |
| `ExplicitKeylessBaseline` | DS-KEY-003 | Planned: kernel assertion plus root data checks | Gate 5 | 5.1 |
| Configured key-rule validity (identity pending) | Staged key-rule instances, including unused ones | Planned: staged-Rule declaration pass | Gate 5 | 5.1 |
| `ExplicitKeylessness`, `KeyPresenceAndValue` | DS-KEY-004/005 | Planned: Holon validation using `compose_key` | `HolonType.TypeDescriptor` | 5.1 |
| `RelationshipEndpointCompatibility` | DS-OCC-002 | Planned | Relationship family root | 5.3 |
| Remaining DS-OCC, DS-REL, `RelationshipOccurrenceBinding` (DS-BIND-002), DS-CARD-001 | Relationship conformance | Planned: relationship traversal and aggregate pass | Relationship family roots | 5.4 |

A mandatory contextual check with missing context fails closed. Reclassify a seeded family or level
before binding rather than binding a value-family rule below its family root.

## Appendix B: Preparation demand

Each capability extends declared preparation demand under the
[preparation contract](commit-validation-design-spec.md#assessment-scoped-descriptorpackages) and
[retention guarantees](commit-validation-design-spec.md#demand-and-retention-guarantees), and
keeps the post-construction zero-backend-query regression as acceptance evidence.

### DescriptorPackage preparation demand

| Consumer | Prepared demand | Status |
| --- | --- | --- |
| Structural diagnosis, kind and role classification | `DescribedBy`; subject and governing `Extends` lineages with member keys; kind designations; `IsAbstractType` for descriptors | Delivered (#822, #831) |
| Governing contract and name indexes | HolonType products restored per reference or computed locally; Properties, Dances, Commands and Relationships indexes; navigation inputs | Delivered; redundant navigation reads: #903 |
| Lifecycle admission | Saved `DescribedBy`, `OwnedBy` and fixed relationships per updated source; relationship lifecycle facts on `PreparedRelationship` | Delivered (#834) |
| Value constraints and declarations | Constraint configuration and concrete type lineage per exact constraint; attachment applicability; prepared value kind | Delivered (#822, #811) |
| Enums and defaults | `Variants` with exact identities, local `TypeName`, abstractness and provenance; local `DefaultValue`, requiredness and selected value contracts | Delivered (#812) |
| Arrays | Exact element ValueType, element constraints and enum members | Delivered (#866) |
| DS-KEY-006 | Candidate key and lineage; keyed `Owns` saved-lineage evidence, accounted separately | Delivered (#829) |
| Key conformance (5.1) | Selected `InstanceKeyRule` instance and strategy lineage; `TemplateString`, ordered `TemplateParameters` and their ValueTypes; pair selectors; key-input relationships and exact target versions; enum-variant and Theme declaring-owner evidence | Proposed; see optimization Group C |
| Relationship conformance (5.3, 5.4) | Declared and inverse relationship descriptors, `HasInverse`, endpoint declarations, effective `CardinalityConstraint` configuration, affected bucket members | Proposed; see optimization Group D |

## Appendix C: Relationship to descriptor-independent PVL

Descriptor-aware validation has no implementation dependency on the PVL implementation plan. PVL
remains a small, fixed, descriptor-independent set of integrity-safe functions and does not consume
this validator framework. The descriptor-aware crate may reuse compatible pure utilities only where
that does not make PVL depend on descriptor runtime, schema-loaded rules, dynamic dispatch or
consumer contexts. The pre-write PVL check in
[5.5](#persistence-boundary-hardening-handoff) runs the existing PVL rules; PVL keeps ownership of
its rules and limits, and storage keeps its defensive checks.
