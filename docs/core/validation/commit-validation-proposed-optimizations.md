# Proposed Commit Validation Optimizations

**Status:** proposals. These are not accepted design. The
[Commit Validation Design Specification](commit-validation-design-spec.md) and the
[Commit Validation Implementation Plan](commit-validation-impl-plan.md) remain authoritative. Each
group below becomes binding only when its issue or plan section adopts it.

**Baseline:** map-holons `f938945b` plus the map-holons #888 working tree, reviewed 2026-12-02.

## Purpose

Commit preparation already follows consumer-declared demand: structural diagnosis once per exact
definition, restored EffectiveHolonDescriptor products for saved HolonTypes, DerivedDescriptor
products for PropertyType and ValueType, constraint interpretation once per exact constraint, and no
schema-side backend relationship queries after construction.

The remaining waste is mostly repetition across checks rather than over-broad demand:

- several checks rebuild the same per-candidate facts independently;
- relationship facts are looked up by name in several places;
- persistence re-derives facts that validation or Pass 1 already established.

This document records the opportunities found and proposes grouping them into delivery units, so
remaining capabilities can add evidence where it is reusable.

## Guardrails

Every proposal keeps the design specification's preparation contract:

- each prepared input has a named consumer;
- discovery completes during construction, and no schema-side backend relationship queries happen
  afterwards;
- demand selects fewer descriptors and never trims a descriptor's public payload;
- products are keyed by exact candidate, definition, lineage, or key identity;
- acquisition and inheritance stay in the shared descriptor runtime;
- there is no cross-assessment cache beyond the registered shared products;
- instance reads stay bounded and are counted separately from schema-side reads; and
- Commit and standalone paths share one algorithm per rule.

Each new product adds a `PreparationEdge` demand event and a post-construction zero-read
regression test, following the existing preparation tests.

## Optimizations

Code locations are map-holons functions. Line numbers drift, so search by function name.

| ID | Optimization | Today | Change | Reused by |
| --- | --- | --- | --- | --- |
| O1 | Candidate cohort table | `prepare_key_evidence`, `collect_participants`, assessment-side `declaring_owner::prepare`, and core `TransactionDeclaringOwners` each scan `staged_references()`. `DefinitionIdentity::for_reference` is recomputed for the same candidates throughout `assessment/commit.rs`. Key evidence and owner evidence each resolve successor lineage roots. | One table per Nursery entry, built once under the frozen scope: temporary ID, staged state, live flag, definition identity, memoised lineage identity, authored key, describing-type resolution, versioned source, relationship commit scope, pending-delta summary. | DS-KEY-006, owner evidence and its completeness check, graph-only overlap, finding routing, Capability 4 bucket ownership, persistence lineage roots |
| O2 | Owner-evidence reverse index | `collect_declaring_owner_evidence` rescans the cohort for each (subject, declaration) pair and re-reads each owner's members, lineage, and key per subject. | One pass per distinct declaration identity builds target identity → owner records. O3 later supplies the scan source. | DS-KEY-005 findings, Theme publication checks |
| O3 | Authored occurrence index | `assess_holon` rebuilds the declared relationship-name set per subject from member `TypeName` values. Owner evidence matches names, then identities, in its own loop. | Index each live candidate's authored relationships once, against its governor's `DeclaredRelationships` name index: resolved declared descriptor identity (or undeclared or ambiguous), ordered targets with definition identities, graph-only removals. | Undeclared-relationship gate, owner evidence, VAL-C3f key inputs, DS-OCC grouping, endpoint, ordering, and duplicate checks, DS-CARD-001 buckets, inverse derivation, DS-SCHEMA-002 references |
| O4 | Relationship facts product | The RelationshipMember preparation role demands only `Extends`, `SourceType`, and `TargetType`. Definitional status, target binding, and cardinality are read ad hoc. Graph-only classification looks the descriptor up by name. Persistence resolves `HasInverse` per source. | One product per exact relationship descriptor: name, direction, endpoints, `IsDefinitional`, `TargetBinding`, `IsOrdered`, `AllowsDuplicates`, `DeletionSemantic`, the `HasInverse` partner, and effective cardinality constraint interpretations. | Owner-evidence eligibility, key-input eligibility, pair-selector configuration, graph-only binding, DS-REL pairing, DS-OCC, DS-CARD-001, persistence inverse names |
| O5 | Key-rule products | `declaring_owner_requests` resolves key rules outside the preparation roles, and does not reuse `PreparedSchema.key_rule_strategy` for saved governors. | A KeyRule preparation role reached from each governor's effective `InstanceKeyRule`. Once per exact rule instance it prepares the resolved strategy, parsed template, parameter value kinds (reusing prepared value kinds), resolved selectors, and configuration defects. | Owner-request discovery, DS-KEY-001/002, configured key-rule assessment including unused rules, DS-KEY-004/005 |
| O6 | Composition input provider | `compose_key` resolves the describing type, schema, rule, and configuration on every call. Only the declaring-owner view can be injected. | One composition-inputs provider covering schema, resolved key-rule product, owner evidence, and target keys. The standalone provider keeps today's behaviour; the Commit provider reads prepared products. | DS-KEY-004/005 in Commit, VAL-C3d report-only checks, VAL-C3e compose-and-set |
| O7 | Target table | The composer reads each related target's record key when needed. Capability 4 endpoint checks will need each target's describing lineage. | Collect every exact target reached by occurrences and key inputs and deduplicate. Take staged facts from the cohort and read each saved target record once during construction: record key, lineage, describing-type lineage diagnosis, created-in-this-Commit flag. | Stored related keys, owner keys, DS-OCC-002 endpoint compatibility, graph-only added-target evidence, SmartLink encoding |
| O8 | Per-governor vocabulary | `assess_holon` rebuilds property names and declared relationship names for each candidate, although candidates sharing a governor get identical results. | Read the governor's prepared `Properties` and `DeclaredRelationships` name indexes. O3 covers the relationship half. | Property traversal, undeclared-relationship gate |
| O9 | Persistence reuses Commit evidence | Pass 2 repeats work. (a) `maintain_owns_key_index` repeats DS-KEY-006's keyed `Owns` lookup and runs it in bootstrap, where the Space is created in the same Commit. (b) `materialize_target_binding` reads a node per Lineage-bound target, including the committing source once per member. (c) `InverseDedupContext` loads inverse buckets whose source was created in this attempt. (d) Each committed source resolves its own effective schema for bindings and inverse names. (e) Capability 4 deltas and SmartLink payloads would otherwise be derived twice, once for validation and the PVL preflight and again for writing. | Carry accepted Commit evidence into Pass 2, skip provably empty work, and memoise per governing descriptor. In Capability 4, persist from the accepted prospective deltas and encode payloads once. | Pass 2, PVL preflight |
| O10 | Navigation re-check scope | Navigation demand (`SourceOf` on lineage members and `SourceType` on navigation members) supports Relationships vocabulary checks on every governing definition, including saved governors, in every Commit. It was the largest schema-side cost at the #822 checkpoint. | Navigation comes from materialised inverses, so it cannot be cached across assessments. A saved governor's navigation changes in a Commit only when a staged relationship names it as `SourceType`. Scoping re-checks to those governors would remove most navigation reads, but it changes which saved-governor defects a Commit reports. | Relationships vocabulary checks |

## Proposed groups

| Group | Contents | Delivery |
| --- | --- | --- |
| A | O9 (a)–(d) | New performance issue; independent and measurable now |
| B | O1, O3, O8; O3 replaces the O2 scan source | New behaviour-preserving refactor issue, after map-holons #888 and before VAL-C3f |
| C | O5, O6, the key-input part of O7 | Consider within [VAL-C3f](commit-validation-impl-plan.md#val-c3f--key-conformance-in-commit-and-capability-exit) |
| D | O4, the endpoint part of O7, O9 (e) | Consider within [Capability 4](commit-validation-impl-plan.md#capability-4--relationship-conformance) |
| E | O10 | DevDocs decision first; a performance issue follows if accepted |

O2 belongs to map-holons #888, which introduces owner evidence. Group B later moves its scan onto
the occurrence index without changing the `DeclaringOwnerView` contract.

Suggested order: #888 (with O2), then A (can run in parallel), then B, then VAL-C3d and VAL-C3e,
then VAL-C3f with C, then Capability 4 with D. E can be decided independently.

### Group A — Persistence reuses Commit evidence

Pass 2 receives a per-attempt carrier from the accepted assessment:

- saved lineage roots per authored key, from DS-KEY-006 evidence; and
- lineage roots of version-producing candidates.

With that carrier, Pass 2:

- skips `Owns` lookups that the carrier answers or that bootstrap makes provably empty;
- takes lineage roots from Pass 1 and the carrier, and reads other targets at most once;
- skips inverse-bucket loads for nodes created in this attempt; and
- memoises bindings and inverse names per (governing descriptor, relationship name).

Committed entries replayed from an earlier attempt keep their current reads. Persistence semantics
do not change. Measure with the existing `CommitPerformanceMetrics` counters and the bootstrap and
Commit performance Sweettests.

### Group B — Shared assessment evidence

Build the candidate cohort table and the authored occurrence index during construction. Move key
evidence, owner evidence, graph-only overlap classification, finding routing, and the
undeclared-relationship gate onto them. Subject assessment reads per-governor name indexes. The
change is behaviour-preserving: findings and acceptance stay identical, and the zero-read
regressions and demand events cover the new products.

### Group C — VAL-C3f

Prepare key-rule products through a KeyRule preparation role, and have Commit supply composition
inputs from prepared products so DS-KEY-004/005 makes no schema-side reads after construction. Read
key-input targets once each through the target table. Add these inputs to the "VAL-C3c-2 / VAL-C3f"
row of the
[DescriptorPackage preparation demand](commit-validation-impl-plan.md#descriptorpackage-preparation-demand)
table.

### Group D — Capability 4

Prepare relationship facts per exact relationship descriptor. Use the occurrence index and target
table for DS-OCC grouping and endpoint compatibility. Build prospective buckets from them, and pass
the accepted deltas and encoded SmartLink payloads to both the PVL preflight and Pass 2. Add these
inputs to the Capability 4 row of the preparation demand table.

### Group E — Navigation re-check scope

Decide whether supporting-contract vocabulary checks on saved governors may be limited to governors
whose navigation can change in the current Commit. Record the decision in the design specification's
assessment-scope section before any implementation.

## Open questions

- Should the cohort table and occurrence index live in `holons_validation` assessment, with
  persistence receiving only a projection?
- Owner evidence treats live candidates outside the assessed set as an incomplete view. Should the
  shared cohort make this the general completeness rule?
- Does VAL-C3e need a per-transaction cache for standalone owner evidence, or is per-call cost
  acceptable for producer use?
