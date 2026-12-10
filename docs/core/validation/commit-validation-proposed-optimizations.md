# Proposed Commit Validation Optimizations

**Status:** proposals. These are not accepted design. The
[Commit Validation Design Specification](commit-validation-design-spec.md) and the
[Commit Validation Implementation Plan](commit-validation-impl-plan.md) remain authoritative. Each
group below becomes binding only when its issue or plan section adopts it.

**Baseline:** map-holons `44d980f7` and the [DevDocs PR #101](https://github.com/memetic-activation-platform/map-dev-docs/pull/101)
design at `6ccd1d1`, reviewed 2026-12-08. PR #101 has since merged at `a8edf30`. Measurements come
from the recorded captures under [performance evidence](../performance/evidence/).

## Purpose

Commit preparation already follows consumer-declared demand: structural diagnosis once per exact
definition, restored EffectiveHolonDescriptor products for saved HolonTypes, DerivedDescriptor
products for PropertyType and ValueType, constraint interpretation once per exact constraint, and no
schema-side backend relationship queries after construction.

The remaining waste is mostly repetition rather than over-broad demand:

- persistence reads storage for links that cannot exist or that it has just written;
- validation reads navigation inputs whose answers it already has;
- relationship facts are looked up by name in several places; and
- several checks rebuild the same per-candidate facts independently.

This document records the opportunities found and assigns each one to a delivery unit.

## Where Commit time goes

These figures are from the [2026-11-16 #812 capture](../performance/evidence/2026-11-16-issue-812/README.md).
Workload times are medians of six samples. Bootstrap is one run.

| Workload | Validation | Pass 2 |
| --- | ---: | ---: |
| Core bootstrap, 1,176 candidates | 4.5 s | 42.3 s |
| `usage`, one new holon | 371 ms | 124 ms |
| `shared-type`, eight new holons | 596 ms | 416 ms |

Persistence dominates bootstrap and large loads. Validation dominates ordinary Commits. The largest
avoidable costs are:

| Cost | Measured | Addressed by |
| --- | --- | --- |
| Keyed `Owns` lookups in Pass 2 | 20.5 s in bootstrap; 24 ms in `usage`; 163 ms in `shared-type` | O11 (a) |
| Loading the Space's `Owns` bucket in Pass 2 | About 70 ms in `usage`: one load for deduplication and one before writing | O11 (b), (c) |
| Navigation reads in validation | 67 link queries and about 93 ms in `usage` | O10 (a) |
| Key-uniqueness lookups in validation | 7–41 ms for one key, about 228 ms for eight, 705 ms for 31 | O11 (d) |

These are pre-#892 figures. #892 has since removed the Pass 2 costs in the first two rows. See
[Group A](#group-a--persistence-reads) for the results.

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

Code locations are map-holons functions. Line numbers drift, so search by function name. The table
gives each item's current placement; the notes below it give the detail.

| ID | Optimization | Status | Delivery |
| --- | --- | --- | --- |
| O1 | Candidate table | Keep small | Starts in #834 |
| O2 | Owner-evidence reverse index | Delivered in #888 | — |
| O3 | Authored occurrence index | Revised for ordered relationships | Capability 4 |
| O4 | Relationship facts | Revised: extend `PreparedRelationship` | Starts in #834; #897 and Capability 4 extend it |
| O5 | Key-rule products | Unchanged | VAL-C3f |
| O6 | Composition input provider | Unchanged | VAL-C3f |
| O7 | Target table | Revised | Key inputs in VAL-C3f; endpoints in Capability 4 |
| O8 | Per-governor vocabulary | Not tracked separately | Do it when changing `assess_holon` |
| O9 | Persistence reuses facts from the same Commit | (a)–(c) delivered in #892; (d) revised | (d) in Capability 4 |
| O10 | Navigation reads | (a) new; (b) undecided | (a) in #903; (b) after measuring (a) |
| O11 | Space `Owns` reads | (a)–(c) delivered in #892 | (d) in #903 |

### O1 — Candidate table

`prepare_key_evidence`, the graph-only overlap check, and owner evidence each scan the candidates.
#834 adds checks that group them by exact saved source: one candidate per source, governor
continuity, and fixed membership. Build one assessment-local table for those checks, with only the
fields they use. Other checks can adopt it later. This saves in-memory work; no backend saving is
measured.

### O3 — Authored occurrence index

Index each live candidate's authored relationships once, against its governor's declared names.
Each entry holds:

- the resolved declared descriptor, or the reason it did not resolve;
- each occurrence in order, with its target identity and its `OccurrenceId` where one is required; and
- the net change from RC2's operation log (map-holons #894): added, removed, moved, or unchanged.

Repeated targets stay separate entries. Targets that a successor drops from its predecessor's
membership stay listed as removals, because their inverse cardinality can change. Consumers are the
DS-OCC checks, prospective cardinality, and inverse derivation. VAL-C3f's key inputs do not need
this index, so it moves to Capability 4.

### O4 — Relationship facts

Extend the existing `PreparedRelationship` in the descriptor runtime instead of adding a
validation-only product. Saved types then carry these facts with their restored product, and
staged types compute them through the same code.

- **#834** adds effective `MembershipFixedAtFirstCommit` and target binding.
- **#897** adds what link metadata needs, such as the paired inverse and its binding.
- **Capability 4** adds definitional status, ordering, duplicate policy, and effective cardinality.

Capability 4 can then pass these facts to Pass 2 in place of #892's memoization.

### O5 — Key-rule products

`declaring_owner_requests` resolves key rules outside the preparation roles and does not reuse
`PreparedSchema.key_rule_strategy` for saved governors. Add a KeyRule preparation role reached from
each governor's effective `InstanceKeyRule`. Once per exact rule instance, prepare the resolved
strategy, parsed template, parameter value kinds, resolved selectors, and configuration defects.
Consumers are owner-request discovery, DS-KEY-001/002, configured key-rule assessment including
unused rules, and DS-KEY-004/005.

### O6 — Composition input provider

`compose_key` resolves the describing type, schema, rule, and configuration on every call, and only
the declaring-owner view can be injected. Add one provider covering schema, key-rule product, owner
evidence, and target keys. The standalone provider keeps today's behaviour. The Commit provider
reads prepared products. VAL-C3d's report-only checks and VAL-C3e's compose-and-set can use it too.

### O7 — Target table

Collect every exact target reached by occurrences and key inputs, deduplicate, and read each saved
target once during construction. It holds facts about targets; order and repetition stay in O3.

- **Lineage roots** come from SmartLink metadata once #897 lands, without reading the target.
- **Describing types** can be shared by all versions in a lineage, because #834 fixes the exact
  governing descriptor across it.

### O9 — Persistence reuses facts from the same Commit

- **(a) New endpoints.** A SmartLink's identity includes its source and target. If Pass 1 created
  either one in this attempt, no earlier link with that identity exists. Check only this Pass 2's
  writes. Bootstrap spends 4.9 s on 7,402 such bucket loads, and all return nothing.
- **(b) Lineage roots.** Use the roots that `persist_holon` returns. Bootstrap spends 2.2 s on 3,308 reads.
- **(c) Descriptor resolution.** Resolve bindings and inverse names once per exact governing
  descriptor and relationship name. Bootstrap spends 5.3 s on 6,012 inverse-name resolutions.
- **(d) One prepared plan.** Build one relationship persistence plan per Commit attempt, before the
  first write. Use it for prospective cardinality, the PVL preflight, and Pass 2. It holds the saved
  links each affected bucket depends on, exact deletions, and encoded insertions. RC3 (map-holons
  #895) needs the same plan for position assignment. After a source-chain conflict, rebuild it.

Nodes published by an earlier attempt keep their reads.

### O10 — Navigation reads

Preparing a governing type reads `SourceOf` on each lineage member, then `SourceType` on each
relationship found. In `usage`, that is 3 `SourceOf` queries and 64 `SourceType` queries.

- **(a) Remove redundant reads.** `SourceOf` is the inverse of `SourceType`, so the second read
  repeats a known answer. A type restored from the registry already includes its navigation, yet the
  registry-hit capture still makes all 67 queries. The estimated saving is about 50 ms per ordinary
  Commit. Findings for valid saved data do not change.
- **(b) Limit vocabulary checks on saved governors.** A saved governor's navigation changes in a
  Commit only when a staged relationship names it as `SourceType`. Skipping the others would remove
  more reads, but it changes which saved-governor defects a Commit reports. Decide after measuring (a).

`SourceOf` must keep returning its exact stored members when map-holons #898 adds version selection
to ordinary inverse reads. Otherwise, preparing an ordinary type would need about 63–73 lineage
resolutions on a cold read. This is an open point in the PR #101 review.

### O11 — Space `Owns` reads

The settled design keeps one root membership per owned lineage, plus additional historical key rows.
It needs no startup index, so these changes no longer wait for one.

- **(a) Key maintenance.** For a new lineage, `maintain_owns_key_index` looks up the link that the
  `OwnedBy` inverse has just written. Use this Pass 2's writes instead.
- **(b) Deduplication and writing** each load the Space's `Owns` bucket. Share one load.
- **(c) New lineages need no load,** by O9 (a). Creating a holon then stops getting slower in Pass 2
  as the Space grows. Successors still check the existing membership.
- **(d) Key uniqueness.** DS-KEY-006 makes one keyed lookup per distinct key. For two or more keys,
  load the Space's `Owns` links once and group them by key. That load takes 24–29 ms with about 1,200
  links. Check the threshold in a larger Space. Batched keyed lookups were measured slower in #829.

## Delivery groups

| Group | Contents | Delivery |
| --- | --- | --- |
| A | O9 (a)–(c), O11 (a)–(c) | Delivered in [map-holons #892](https://github.com/evomimic/map-holons/issues/892) |
| B | O10 (a), O11 (d) | [map-holons #903](https://github.com/evomimic/map-holons/issues/903) |
| C | O5, O6, the key-input part of O7 | Consider within [VAL-C3f](commit-validation-impl-plan.md#val-c3f--key-conformance-in-commit-and-capability-exit) |
| D | O3, the rest of O4 and O7, O9 (d) | Consider within [Capability 4](commit-validation-impl-plan.md#capability-4--relationship-conformance) |
| E | O1 and the first part of O4 | [map-holons #834](https://github.com/evomimic/map-holons/issues/834) |
| F | O10 (b) | Decide after Group B is measured |

Group A is delivered. Groups B and E do not block each other. Suggested order: B, E, then C with
VAL-C3f, then D with Capability 4. Groups B, E, and F have new contents since the previous revision of this document.

### Group A — Persistence reads

#892 removes reads whose answers the same Commit already has. Persisted results, conflict
detection, and retry behaviour do not change. In the November 16 capture, the targeted `Owns` and
bucket reads account for about 93 ms of the 124 ms `usage` Pass 2 and about 240 ms of the 416 ms
`shared-type` Pass 2. In bootstrap, all targeted work accounts for about 33 s of the 42.3 s Pass 2.

**Delivered in #892.** The [2026-12-09 capture](../performance/evidence/2026-12-09-issue-892/README.md)
was taken at a larger bootstrap of 1,369 candidates. It shows:

- Bootstrap Pass 2 fell from 53.2 s to 7.8 s. Its keyed `Owns` lookups, SmartLink bucket reads, and
  lineage-root reads all fell to zero.
- Ordinary Commit Pass 2 fell from 131 to 19 ms for one new holon, and from 413 to 48 ms for eight.
- Pass 2 no longer grows with the Space's `Owns` bucket.
- Writes are unchanged.

### Group B — Validation reads

This removes validation reads without changing which checks run. One difference affects malformed
saved data only: a Commit that merely uses a type no longer detects a saved relationship descriptor
with zero or several `SourceType` targets.

### Group C — VAL-C3f

Prepare key-rule products through a KeyRule preparation role, and have Commit supply composition
inputs from prepared products so DS-KEY-004/005 makes no schema-side reads after construction. Read
each key-input target once. Add these inputs to the "VAL-C3c-2 / VAL-C3f" row of the
[DescriptorPackage preparation demand](commit-validation-impl-plan.md#descriptorpackage-preparation-demand)
table.

### Group D — Capability 4

Build the occurrence index and target table for DS-OCC and endpoint checks. Extend
`PreparedRelationship` with the remaining facts. Build prospective buckets from them, and use one
prepared plan for cardinality, the PVL preflight, and Pass 2. Add these inputs to the Capability 4
row of the preparation demand table.

Capability 4 owns prospective cardinality and uses the version selection that map-holons #896
provides. Where an inverse allows zero or more sources, cardinality needs no lineage resolution.

### Group E — Lifecycle inputs

#834 introduces the small candidate table and the first relationship facts because its own checks
need them. It measures the reads they add. Creates should add no saved-membership reads.

### Group F — Saved-governor vocabulary checks

Decide whether these checks may be limited to governors whose navigation can change in the current
Commit. Record the decision in the design specification's assessment-scope section before any
implementation.

## Open questions

- Should the occurrence index and prepared plan live in `holons_validation` assessment, with
  persistence receiving only a projection?
- Owner evidence treats live candidates outside the assessed set as an incomplete view. Should this
  become the general completeness rule?
- Does VAL-C3e need a per-transaction cache for standalone owner evidence, or is per-call cost
  acceptable for producer use?
