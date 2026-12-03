# Proposed Commit Validation Optimizations

**Status:** proposals. These are not accepted design. The
[Commit Validation Design Specification](commit-validation-design-spec.md) and the
[Commit Validation Implementation Plan](commit-validation-impl-plan.md) remain authoritative. Each
group below becomes binding only when its issue or plan section adopts it.

**Baseline:** map-holons `f938945b` plus the map-holons #888 working tree, reviewed 2026-12-02.
Measurements come from the recorded captures under [performance evidence](../performance/evidence/).

## Purpose

Commit preparation already follows consumer-declared demand: structural diagnosis once per exact
definition, restored EffectiveHolonDescriptor products for saved HolonTypes, DerivedDescriptor
products for PropertyType and ValueType, constraint interpretation once per exact constraint, and no
schema-side backend relationship queries after construction.

The remaining waste is mostly repetition rather than over-broad demand:

- persistence re-derives facts that Pass 1 or earlier Pass 2 work already established;
- relationship facts are looked up by name in several places; and
- several checks rebuild the same per-candidate facts independently.

This document records the opportunities found and proposes grouping them into delivery units, so
remaining capabilities can add evidence where it is reusable.

## Where Commit time goes

| Workload | Validation | Pass 1 | Pass 2 | Source |
| --- | ---: | ---: | ---: | --- |
| Core bootstrap, 1,163 candidates | 2.8 s | 0.6 s | 36.7 s | [2026-11-04 step 4](../performance/evidence/2026-11-04-step4/selected-markers.log) |
| `usage`, one subject | 367 ms | <1 ms | 122 ms | [2026-11-16 #812](../performance/evidence/2026-11-16-issue-812/README.md) |

Persistence dominates bootstrap and large loads. Validation dominates ordinary Commits: one
`usage` subject costs 234 assessment link queries and 115 exact node reads. The largest
validation-side cost there is navigation, about 100 ms and 67 link queries at the #822 Step C
checkpoint.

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

Each new validation product adds a `PreparationEdge` demand event and a post-construction
zero-read regression test, following the existing preparation tests.

## Optimizations

Code locations are map-holons functions. Line numbers drift, so search by function name.

| ID | Optimization | Today | Change | Reused by |
| --- | --- | --- | --- | --- |
| O1 | Candidate cohort table | `prepare_key_evidence`, `collect_participants`, assessment-side `declaring_owner::prepare`, and core `TransactionDeclaringOwners` each scan `staged_references()`. `DefinitionIdentity::for_reference` is recomputed for the same candidates throughout `assessment/commit.rs`. Key evidence and owner evidence each resolve successor lineage roots. | One table per Nursery entry, built once under the frozen scope: temporary ID, staged state, live flag, definition identity, memoised lineage identity, authored key, describing-type resolution, versioned source, relationship commit scope, pending-delta summary. This removes repeated in-memory work; no backend saving is measured. | DS-KEY-006, owner evidence and its completeness check, graph-only overlap, finding routing, Capability 4 bucket ownership |
| O2 | Owner-evidence reverse index | Delivered in map-holons #888: `index_declaring_owners` scans once per distinct declaration. | O3 later supplies the scan source. | DS-KEY-005 findings, Theme publication checks |
| O3 | Authored occurrence index | `assess_holon` rebuilds the declared relationship-name set per subject from member `TypeName` values. Owner evidence matches names, then identities, in its own loop. | Index each live candidate's authored relationships once, against its governor's `DeclaredRelationships` name index: resolved declared descriptor identity (or undeclared or ambiguous), ordered targets with definition identities, graph-only removals. | Undeclared-relationship gate, owner evidence, VAL-C3f key inputs, DS-OCC grouping, endpoint, ordering, and duplicate checks, DS-CARD-001 buckets, inverse derivation, DS-SCHEMA-002 references |
| O4 | Relationship facts product | The RelationshipMember preparation role demands only `Extends`, `SourceType`, and `TargetType`. Definitional status, target binding, and cardinality are read ad hoc. Graph-only classification looks the descriptor up by name. Persistence resolves bindings and `HasInverse` per source. | One product per exact relationship descriptor: name, direction, endpoints, `IsDefinitional`, `TargetBinding`, `IsOrdered`, `AllowsDuplicates`, `DeletionSemantic`, the `HasInverse` partner, and effective cardinality constraint interpretations. | Owner-evidence eligibility, key-input eligibility, pair-selector configuration, graph-only binding, DS-REL pairing, DS-OCC, DS-CARD-001, persistence bindings and inverse names |
| O5 | Key-rule products | `declaring_owner_requests` resolves key rules outside the preparation roles, and does not reuse `PreparedSchema.key_rule_strategy` for saved governors. | A KeyRule preparation role reached from each governor's effective `InstanceKeyRule`. Once per exact rule instance it prepares the resolved strategy, parsed template, parameter value kinds (reusing prepared value kinds), resolved selectors, and configuration defects. | Owner-request discovery, DS-KEY-001/002, configured key-rule assessment including unused rules, DS-KEY-004/005 |
| O6 | Composition input provider | `compose_key` resolves the describing type, schema, rule, and configuration on every call. Only the declaring-owner view can be injected. | One composition-inputs provider covering schema, resolved key-rule product, owner evidence, and target keys. The standalone provider keeps today's behaviour; the Commit provider reads prepared products. | DS-KEY-004/005 in Commit, VAL-C3d report-only checks, VAL-C3e compose-and-set |
| O7 | Target table | The composer reads each related target's record key when needed. Capability 4 endpoint checks will need each target's describing lineage. | Collect every exact target reached by occurrences and key inputs and deduplicate. Take staged facts from the cohort and read each saved target record once during construction: record key, lineage, describing-type lineage diagnosis, created-in-this-Commit flag. | Stored related keys, owner keys, DS-OCC-002 endpoint compatibility, graph-only added-target evidence, SmartLink encoding |
| O8 | Per-governor vocabulary | `assess_holon` rebuilds property names and declared relationship names for each candidate, although candidates sharing a governor get identical results. | Read the governor's prepared `Properties` and `DeclaredRelationships` name indexes. O3 covers the relationship half. In-memory work only. | Property traversal, undeclared-relationship gate |
| O9 | Persistence reuses facts from the same Commit | In the bootstrap capture, Pass 2 shows three costs. (a) `put_smartlink_cached` expands each (source, relationship) bucket before its first write: 7,308 expansions, 4.8 s, zero links, all for nodes created in this Commit. (b) `materialize_target_binding` reads a node per Lineage-bound target, including the committing source once per member: 3,206 reads, 1.9 s. `commit_holon` discards the lineage root `persist_holon` returns. (c) Each committed source resolves its own bindings and inverse names: 5,943 resolutions, 3.6 s. (d) In Capability 4, deltas and SmartLink payloads would otherwise be derived twice, once for validation and the PVL preflight and again for writing. | (a) Start buckets of nodes created in this attempt empty. (b) Take lineage roots of published nodes from Pass 1, read the source's root once per source, and memoise other roots. (c) Memoise per (governing descriptor, relationship name). (d) Persist from the accepted prospective deltas and encode payloads once. Nodes committed by an earlier attempt keep their reads. | Pass 2, PVL preflight |
| O10 | Navigation re-check scope | Navigation demand (`SourceOf` on lineage members and `SourceType` on navigation members) supports Relationships vocabulary checks on every governing definition, including saved governors, in every Commit. It is the largest validation-side cost of ordinary Commits (about 100 ms and 67 link queries for `usage`). | Navigation comes from materialised inverses, so it cannot be cached across assessments. A saved governor's navigation changes in a Commit only when a staged relationship names it as `SourceType`. Scoping re-checks to those governors would remove most navigation reads, but it changes which saved-governor defects a Commit reports. | Relationships vocabulary checks |
| O11 | Local Space `Owns` costs | (a) `maintain_owns_key_index` runs a keyed `Owns` lookup for each keyed new lineage or rekey. In bootstrap, all 1,163 lookups (17.5 s) found the entry the source's `OwnedBy` inverse had written earlier in the same Pass 2. (b) In an ordinary Commit, inverse deduplication and the write path each load the Space's whole `Owns` bucket, about 97 ms of the 122 ms `usage` Pass 2 counting the keyed lookup. (c) That first load reads every link the Space owns, so each Commit costs more as the Space grows. (d) DS-KEY-006 evidence runs one keyed `Owns` lookup per distinct key: 40 ms (`usage`) to 256 ms (`shared-type`). Batched link reads were measured slower in map-holons #829. | Pending the local Space `Owns` index design, expected to build the index in the background at app startup. Candidate changes: answer (a) and (b) from one loaded bucket or from the index, replace full loads with index lookups for (c), and serve (d) from the index. | Pass 2 `Owns` maintenance and deduplication, DS-KEY-006, queries |

## Proposed groups

| Group | Contents | Delivery |
| --- | --- | --- |
| A | O9 (a)–(c) | map-holons #892; independent and measurable now |
| B | O1, O3, O8 | No standalone issue. These have no measured backend benefit, so introduce them with their first new consumer in VAL-C3f; Capability 4 reuses them |
| C | O5, O6, the key-input part of O7, and B | Consider within [VAL-C3f](commit-validation-impl-plan.md#val-c3f--key-conformance-in-commit-and-capability-exit) |
| D | O4, the endpoint part of O7, O9 (d) | Consider within [Capability 4](commit-validation-impl-plan.md#capability-4--relationship-conformance) |
| E | O10 | DevDocs decision first; a performance issue follows if accepted |
| F | O11 | Wait for the local Space `Owns` index design |

Suggested order: A now; E and F decided in parallel; then VAL-C3d and VAL-C3e; then VAL-C3f with
C; then Capability 4 with D.

### Group A — Persistence reuses facts from the same Commit

[map-holons #892](https://github.com/evomimic/map-holons/issues/892) proposes three changes to
Pass 2:

- start buckets of nodes created in this attempt empty;
- take lineage roots of published nodes from Pass 1's `persist_holon` results, materialise the
  committing source's root once per source, and read other roots at most once per Commit; and
- memoise target bindings and inverse names per (governing descriptor, relationship name).

Nodes committed by an earlier attempt keep their current reads. Persistence semantics do not change.
Measure with the existing `CommitPerformanceMetrics` counters and the bootstrap and Commit
performance Sweettests.

### Group B — Shared assessment evidence

The candidate cohort table, the authored occurrence index, and per-governor vocabulary remove
repeated in-memory work but no measured backend reads. Build them when VAL-C3f adds key-input and
composition consumers. Then move key evidence, owner evidence, graph-only overlap classification,
finding routing, and the undeclared-relationship gate onto them without changing findings or
acceptance.

### Group C — VAL-C3f

Prepare key-rule products through a KeyRule preparation role, and have Commit supply composition
inputs from prepared products so DS-KEY-004/005 makes no schema-side reads after construction. Read
key-input targets once each through the target table, built on the Group B occurrence index. Add
these inputs to the "VAL-C3c-2 / VAL-C3f" row of the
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

### Group F — Local Space `Owns` index

The architect has proposed indexing the local Space's `Owns` relationship in the background at app
startup, because queries start from it. O11's Commit costs should wait for that design. Questions
for it:

- Does Commit consume and maintain the index, covering DS-KEY-006, pre-write duplicate and conflict
  checks, and keyed-index maintenance, or is it only for queries?
- How does the index reflect `Owns` links written mid-Commit? What happens when a Commit runs before
  the background build completes?
- Does it hold membership (lineage roots), keys (including historical keys for DS-KEY-006), or both?
- Is it rebuilt from SmartLinks at startup? How does it behave on a retry after an interrupted
  Pass 2?
- Does a new Space, as in bootstrap, start with an empty, complete index?

## Open questions

- Should the cohort table and occurrence index live in `holons_validation` assessment, with
  persistence receiving only a projection?
- Owner evidence treats live candidates outside the assessed set as an incomplete view. Should the
  shared cohort make this the general completeness rule?
- Does VAL-C3e need a per-transaction cache for standalone owner evidence, or is per-call cost
  acceptable for producer use?
