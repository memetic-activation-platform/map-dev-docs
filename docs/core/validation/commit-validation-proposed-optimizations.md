# Proposed Commit Validation Optimizations

**Status:** proposals. These are not accepted design. The
[Commit Validation Design Specification](commit-validation-design-spec.md) and the
[Commit Validation Implementation Plan](commit-validation-impl-plan.md) remain authoritative. Each
group below becomes binding only when its issue or plan section adopts it.

**Baseline:** map-holons `main` at `f12daa68`, after #892 and #896 merged, and DevDocs with
PRs #101 and #105 merged. Reviewed 2026-12-10. Measurements come from the recorded captures under
[performance evidence](../performance/evidence/).

## Purpose

Commit preparation already follows consumer-declared demand: structural diagnosis once per exact
definition, restored EffectiveHolonDescriptor products for saved HolonTypes, DerivedDescriptor
products for PropertyType and ValueType, constraint interpretation once per exact constraint, and no
schema-side backend relationship queries after construction.

The remaining waste is mostly repetition rather than over-broad demand:

- persistence read storage for links that could not exist or that it had just written (delivered
  in #892);
- validation reads navigation inputs whose answers it already has;
- relationship facts are looked up by name in several places; and
- several checks rebuild the same per-candidate facts independently.

This document records the opportunities found and assigns each one to a delivery unit.

## Where Commit time goes

After #892, from the [2026-12-09 capture](../performance/evidence/2026-12-09-issue-892/README.md).
Ordinary Commits are medians of repeated samples. Bootstrap is one profiled run.

| Workload | Validation | Pass 2 |
| --- | ---: | ---: |
| Core bootstrap, 1,369 candidates | 6.2 s | 7.8 s |
| One new holon | 456 ms | 19 ms |
| Eight new holons | 704 ms | 48 ms |

Validation is now nearly all of an ordinary Commit. Bootstrap Pass 2 is mostly its 15,294 link
creates (7.1 s), which are writes rather than avoidable reads. Validation, Pass 1, and Pass 2
together take about 15 s of the 95.6 s profiled bootstrap. The rest falls outside Commit and outside
this document.

The largest avoidable costs, measured before #892 in the
[2026-11-16 capture](../performance/evidence/2026-11-16-issue-812/README.md):

| Cost | Measured | Addressed by | Status |
| --- | --- | --- | --- |
| Keyed `Owns` lookups in Pass 2 | 20.5 s in bootstrap; 24 ms in `usage`; 163 ms in `shared-type` | O11 (a) | Delivered in #892 |
| Loading the Space's `Owns` bucket in Pass 2 | About 70 ms in `usage`: one load for deduplication and one before writing | O11 (b), (c) | Delivered in #892 |
| Navigation reads in validation | 67 link queries and about 93 ms in `usage` | O10 (a) | Planned in #903 |
| Key-uniqueness lookups in validation | 7–41 ms for one key, about 228 ms for eight, 705 ms for 31 | O11 (d) | Planned in #903 |

## Guardrails

Every proposal keeps the design specification's preparation contract:

- each prepared input has a named consumer;
- discovery completes during construction, and no schema-side backend relationship queries happen
  afterwards;
- demand selects fewer descriptors and never trims a descriptor's public payload;
- products are keyed by exact candidate, definition, lineage, or key identity;
- acquisition and inheritance stay in the shared descriptor runtime;
- there is no cross-assessment cache beyond the registered shared products. The Lineage Registry
  (#896) holds committed selections only; Commit never uses it as an overlay for staged candidates;
- instance reads stay bounded and are counted separately from schema-side reads; and
- Commit and standalone paths share one algorithm per rule.

Each new validation product adds a `PreparationEdge` demand event and a post-construction
zero-read regression test, following the existing preparation tests.

## Optimizations

Code locations are map-holons functions. Line numbers drift, so search by function name. The table
gives each item's status and delivery unit; the notes below it give the detail. **Planned** means
an open issue adopts the item. **Proposed** means no issue or plan section has adopted it yet.

| ID | Optimization | Status | Delivery |
| --- | --- | --- | --- |
| O1 | Candidate table | Planned | #834 |
| O2 | Owner-evidence reverse index | Delivered | #888 |
| O3 | Authored occurrence index | Proposed | Capability 4 |
| O4 | Relationship facts on `PreparedRelationship` | First facts planned; the rest proposed | #834, then #897 and Capability 4 |
| O5 | Key-rule products | Proposed | VAL-C3f |
| O6 | Composition input provider | Proposed | VAL-C3f |
| O7 | Target table | Proposed | Key inputs in VAL-C3f; endpoints in Capability 4 |
| O8 | Per-governor vocabulary | Not tracked separately | When `assess_holon` changes |
| O9 | Persistence reuses facts from the same Commit | (a)–(c) delivered; (d) proposed | (a)–(c) #892; (d) Capability 4 |
| O10 | Navigation reads | (a) planned; (b) undecided | (a) #903; (b) after measuring (a) |
| O11 | Space `Owns` reads | (a)–(c) delivered; (d) planned | (a)–(c) #892; (d) #903 |

### O1 — Candidate table

`prepare_key_evidence`, the graph-only overlap check, and owner evidence each scan the candidates.
#834 adds checks that group candidates by exact saved source. Build one assessment-local table for
those checks, with only the fields they use. Other checks can adopt it later. This saves in-memory
work; no backend saving is measured.

### O2 — Owner-evidence reverse index

**Delivered in #888.** `index_declaring_owners` scans once per distinct declaration.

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
- **Describing types** can be shared by all versions in a lineage once #834 fixes the exact
  governing descriptor across it.

### O9 — Persistence reuses facts from the same Commit

- **(a) New endpoints. Delivered in #892.** A SmartLink's identity includes its source and target.
  If Pass 1 created either one in this attempt, no earlier link with that identity exists, so only
  this Pass 2's writes are checked. Bootstrap SmartLink bucket reads fell from 8,544 (plus 123 for
  inverse deduplication) to zero.
- **(b) Lineage roots. Delivered in #892.** Pass 2 uses the roots that `persist_holon` returns.
  Bootstrap lineage-root reads fell from 5,229 to zero.
- **(c) Descriptor resolution. Delivered in #892.** Bindings and inverse names are resolved once per
  exact governing descriptor and relationship name. Bootstrap resolutions fell from 6,928 to 290.
- **(d) One prepared plan.** Build one relationship persistence plan per Commit call, before the
  first write, and use it for prospective cardinality, the PVL preflight, and Pass 2. It holds the
  saved links each affected bucket depends on, exact deletions, and encoded insertions. RC3
  (map-holons #895) may land before Capability 4. If it does, build its position preparation before
  the first write as well, so Capability 4 extends it instead of adding a second plan. A plan is
  valid for one call; a resubmission validates again and builds a new one.

Nodes published by an earlier `Incomplete` attempt keep their reads until #834 replaces partial
persistence with atomic rollback.

### O10 — Navigation reads

Preparing a governing type reads `SourceOf` on each lineage member, then `SourceType` on each
relationship found. In `usage`, that is 3 `SourceOf` queries and 64 `SourceType` queries.

- **(a) Remove redundant reads. Planned in #903.** `SourceOf` is the inverse of `SourceType`, so
  the second read repeats a known answer. A type restored from the registry already includes its
  navigation, yet the registry-hit capture still makes all 67 queries. The estimated saving is
  about 50 ms per ordinary Commit. Findings for valid saved data do not change. The design
  specification's
  [demand rules](commit-validation-design-spec.md#demand-and-retention-guarantees) permit both
  changes.
- **(b) Limit vocabulary checks on saved governors.** A saved governor's navigation changes in a
  Commit only when a staged relationship names it as `SourceType`. Skipping the others would remove
  more reads, but it changes which saved-governor defects a Commit reports. Decide after measuring (a).

Version selection does not reach these reads. The merged Holon Evolution design lists descriptor
construction over exact `SourceOf` among the
[stored-read callers](../architecture/holon-evolution-design-spec.md#70-stored-occurrences-and-resolved-navigation),
so #898's selection for ordinary inverse reads leaves them unchanged.

### O11 — Space `Owns` reads

The settled design keeps one root membership per owned lineage, plus additional historical key rows.
It needs no startup index.

- **(a) Key maintenance. Delivered in #892.** For a new lineage, `maintain_owns_key_index` uses
  this Pass 2's writes instead of looking up the link that the `OwnedBy` inverse has just written.
  Bootstrap keyed lookups fell from 1,369 to zero.
- **(b) Deduplication and writing share one bucket load. Delivered in #892.**
- **(c) New lineages need no load, by O9 (a). Delivered in #892.** Pass 2 no longer grows with the
  Space's `Owns` bucket. Successors still check the existing membership.
- **(d) Key uniqueness. Planned in #903.** DS-KEY-006 makes one keyed lookup per distinct key. For
  two or more keys, load the Space's `Owns` links once and group them by key. That load took
  24–29 ms with about 1,200 links. Check the threshold in a larger Space. Batched keyed lookups were
  measured slower in #829.

## Delivery groups

| Group | Contents | Delivery | Status |
| --- | --- | --- | --- |
| A | O9 (a)–(c), O11 (a)–(c) | [map-holons #892](https://github.com/evomimic/map-holons/issues/892) | Delivered |
| B | O10 (a), O11 (d) | [map-holons #903](https://github.com/evomimic/map-holons/issues/903) | Open |
| C | O5, O6, the key-input part of O7 | Consider within [VAL-C3f](commit-validation-impl-plan.md#val-c3f--key-conformance-in-commit-and-capability-exit) | Proposed |
| D | O3, the rest of O4 and O7, O9 (d) | Consider within [Capability 4](commit-validation-impl-plan.md#capability-4--relationship-conformance) | Proposed |
| E | O1 and the first part of O4 | [map-holons #834](https://github.com/evomimic/map-holons/issues/834) | Open |
| F | O10 (b) | Decide after Group B is measured | Undecided |

B and E do not block each other. Suggested order after them: C with VAL-C3f, then D with
Capability 4.

### Group A — Persistence reads

**Delivered in #892.** Pass 2 no longer reads storage for answers the same Commit already has.
Persisted results, conflict detection, and retry behaviour are unchanged.

The [2026-12-09 capture](../performance/evidence/2026-12-09-issue-892/README.md) was taken at a
bootstrap of 1,369 candidates. It shows:

- Bootstrap Pass 2 fell from 53.2 s to 7.8 s. Its keyed `Owns` lookups, SmartLink bucket reads, and
  lineage-root reads all fell to zero.
- Ordinary Commit Pass 2 fell from 131 to 19 ms for one new holon, and from 413 to 48 ms for eight.
- Pass 2 no longer grows with the Space's `Owns` bucket.
- Writes are unchanged.

The [maintainer verification](../performance/evidence/2026-12-09-issue-892/maintainer-2026-12-10/README.md)
repeated the comparison with five-run medians. Unprofiled bootstrap fell from 140.6 s to 105.9 s,
and host-command Commit time fell from 510.5 to 427.6 ms for one holon and from 1,127.0 to
840.5 ms for eight.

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

Capability 4 owns prospective cardinality and reuses the version-selection logic delivered in
map-holons #896. Where an inverse allows zero or more sources, cardinality needs no lineage
resolution.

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
