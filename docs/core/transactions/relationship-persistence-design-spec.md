# Relationship Occurrence Persistence Design Spec

> **Status: Work in progress.** The ownership boundary is established, but the
> proposed cross-space completion and repair model still requires review
> against the transaction and storage designs.

## 1. Purpose

This specification defines the persistence invariant connecting a declared relationship occurrence
to its materialized inverse occurrence.

It covers:

- the semantic commit unit for declared and inverse directions;
- locally resolvable inverse materialization;
- deferred non-local inverse realization;
- source-chain conflict reload, revalidation, and retry/failure; and
- the boundary between commit processing and storage.

It does not define descriptor inheritance, relationship conformance, or physical SmartLink
encoding.

## 2. Authority and related specifications

Relationship descriptor structure and conformance are governed by:

- [`schema-design-spec.md`](../type-system/schema-design-spec.md); and
- [`descriptor-semantics-rules.md`](../type-system/descriptor-semantics-rules.md).

Relationship occurrence metadata and ordering are governed by
[`relationship-constraints-design-spec.md`](../type-system/relationship-constraints-design-spec.md).

Physical persistence is governed by:

- [`storage-layer-design-spec.md`](../guest/storage-layer-services/storage-layer-design-spec.md);
  and
- [`holons-shared-objects-layer-design-spec.md`](../architecture/holons-shared-objects-layer-design-spec.md).

This document owns Space-local relationship-bucket semantic authority, Commit-local write
authority, cross-direction preparation and persistence, concurrency retry, and the cross-Space
deferral boundary.

### Lifecycle consumer boundary

Agent Spaces supplies sovereign association declarations, required acquisition effects and domain completion semantics. This specification retains ownership of paired persistence, write authority and conflict/retry guarantees; Client Security owns authorization. A lifecycle consumer does not introduce a competing persistence path or require all future cross-Space coordination. Its complete local acquisition guarantee must be demonstrated across the required write set, not inferred from relationship pairing alone. No new completion-record format or general transaction journal is selected by this ownership allocation.

## 3. Terms

For a declared relationship descriptor `R`:

- a **declared occurrence** is an authored source-to-target relationship occurrence of `R`;
- an **inverse descriptor** is the target reached through `R.HasInverse`, required for every
  concrete declared relationship descriptor;
- an **inverse occurrence** is the target-to-source materialization described by that inverse
  descriptor; and
- a **relationship commitment** is the durable outcome for the declared occurrence and every
  inverse occurrence whose source belongs to the committing MAP Space.

A **Space-local relationship bucket** is identified by
`(source_holon_identity, relationship_descriptor_identity)`. The source holon's stewarding Space
is semantically authoritative for that bucket. Cardinality, duplicates, ordering, and other
collection policies are evaluated over the prospective value of each affected authoritative
bucket.

A MAP Space is a stewardship and containment unit. It is not by definition a single Holochain
write authority. A **Commit-local bucket** is one whose every write is authored by the single
Holochain cell and source chain executing this Commit. Semantic authority and write authority
coincide only where that condition holds — typically a single-cell Space, or a Space partitioned
so that each bucket has exactly one authoring cell. Where a bucket is stewarded by a Space but
written by more than one cell, this document's atomicity and conflict-retry guarantees do not
apply to it, and any rule requiring authority over its complete prospective value is a multi-cell
aggregate decision that fails closed with `RelationshipCoordinationRequired`.

The declared occurrence is the authoritative authored fact. Its inverse occurrence is a derived,
materialized traversal fact and is not authored independently.

Materialization reverses stored declared occurrences, not virtual values produced by applying
descriptor inheritance to the declared direction. Raw inverse retrieval reads the resulting
materialized inverse occurrences. Semantic inheritance follows the kernel-selected rule of the
inverse relationship itself; ordinary evolutionary filtering follows the scoped projection below.

### Materialization and effective inverse navigation

The [Holon Evolution Design
Specification](https://github.com/memetic-activation-platform/map-dev-docs/blob/ed7c8f442d0a9ec13a188f4fc6c548d9a5a03786/docs/core/architecture/holon-evolution-design-spec.md#72-version-bound-effective-inverse-navigation)
adds a read projection over materialized inverse evidence for known-unaffiliated source
lineages. It selects the applicable source version across the whole lineage, then filters exact
inverse occurrences by that identity. It does not select only among related historical versions,
author new inverse facts, delete history or retarget physical Version-bound links.

Materialization, semantic Extends inheritance, exact occurrence pairing and prospective
Commit-local assessment remain persistence responsibilities. Effective projection does not
replace raw inputs needed to persist, validate or retry affected buckets. EU-affiliated selection
uses the adopted configuration. Neither a root index entry nor a selected identity proves exact
relationship participation.

## 4. Space-local core invariant

For every concrete declared relationship, the declared occurrence and every inverse occurrence
whose source belongs to the committing MAP Space form one logical relationship commitment.

Commit must not report an unqualified successful commitment after persisting only the declared
direction and silently omitting required local inverse work. An inverse whose source belongs to
another MAP Space is outside this transaction's commitment and follows the deferred cross-space
model in Section 6.

A local relationship commitment has one of these outcomes:

1. **Complete**: the declared occurrence and every required local directional occurrence are
   durably persisted.
2. **Failed**: the declared occurrence cannot be accepted or required local directional work
   cannot be prepared or persisted.

An implementation may use different type names, but it must preserve these semantic distinctions.
Deferred realization of an inverse whose source belongs to another Space is outside this local
outcome; it does not make a complete local commitment pending or incomplete.

## 5. Local inverse materialization

Before accepting a declared relationship update, commit processing must evaluate every applicable
relationship constraint against each affected Commit-local bucket:

    committed occurrences in the Commit-local bucket
    - removed or superseded occurrences in this Commit
    + staged declared occurrences in this Commit
    + derived inverse occurrences whose source is Commit-local

This includes local source-side and local inverse-side cardinality, duplicate, ordering, endpoint,
and other applicable relationship constraints. If an applicable rule requires a complete bucket
that is not Commit-local, Commit rejects with `RelationshipCoordinationRequired` rather than
constructing that bucket from DHT reads. A failing constraint rejects the declared update before
commit succeeds. This scope does not establish open-world or cross-space cardinality.

When both directional sources are Commit-local — stewarded in the committing Space and written
by the source chain executing this Commit — commit processing must:

1. validate the declared occurrence against its relationship descriptor;
2. resolve the required inverse descriptor;
3. prepare the declared and inverse directional occurrences;
4. assign or preserve shared semantic occurrence identity where the relationship model requires
   it; and
5. persist both directions in one normal-order zome-call transaction.

Step 5 places both directions within one source-chain call boundary. An aborted normal-order
zome call has source-chain rollback semantics; a successful call carrying an Incomplete MAP
Commit response has not aborted and may retain earlier writes. Complete requires both directions
to be persisted. Incomplete retains saved work and diagnostics for remediation and resubmission
under the [runtime transaction contract](transactions-design-spec.md#commit-outcomes-and-resubmission);
it does not imply whole-Commit rollback. A directional source outside this Commit's write
authority requires the following separate treatment:

- **same Space, same Commit write authority**: persist both directions within the same call;
  remediate and resubmit Incomplete work until both directions are complete, as above;
- **same Space, a different cell**: the Section 4 local commitment covers this inverse but cannot
  presently be completed, so Commit fails closed with `RelationshipCoordinationRequired`. It is
  neither deferred nor silently one-sided;
- **another Space**: the inverse is outside this commitment and follows the deferred model in
  Section 6.

The prepared plan contains the normalized declared operations, their paired local inverse
operations, resolved source anchors, and the read basis required to detect source-chain conflicts.
Internal SmartLink operations consume this plan; they do not infer inverses or expose a parallel
public persistence path.

Failure to prepare or persist either required direction fails the relationship commitment. The
runtime must not leave an apparently successful one-sided local relationship.

Adding, removing or replacing a declared occurrence applies its paired exact inverse effect
within the existing commitment boundary. Source versions retain distinct evidence. Where
occurrences are independently duplicated, paired occurrence identity and remaining support for
the same exact occurrence govern removal; historical versions are not collapsed into one inverse
root link. Effective navigation may group them by lineage without changing persistence.

Directional occurrence identity is the exact source, relationship, exact target,
and optional OccurrenceId together. The discriminator is never a standalone
identifier. A surviving occurrence may retain it across successor source
versions; historical inverse entries remain distinct by their exact targets.
Independent source clones allocate fresh membership discriminators. No stored
aggregate inverse ID or additional contribution payload is required by this
exact-pair model. Scoped handles and retained mutation anchors preserve full
identity context rather than assuming an ID-only lookup is unambiguous.

### 5.1 Target-binding materialization

Both directions are Version-bound. Commit preserves the supplied exact target and reverses the
resolved source/target pair for its inverse. It does not normalize semantic targets to lineage
roots. Storage remains descriptor-agnostic. LineageReference is a runtime identity/selection
abstraction, not a stored endpoint mode.

OwnedBy targets the enduring saved Home Space. Each owned version contributes an exact Owns
inverse. Historical semantic ownership evidence remains available; ordinary effective Owns
selects whole source lineages and filters exact occurrences before counting members.

The ownership key-discovery index is separate from those semantic occurrences, even when it
uses the existing Owns SmartLink namespace. Every index entry, including an initial-key entry,
is distinguishable by its index occurrence role. It maps a historical canonical key to the true
lineage root and creates no paired inverse. Semantic membership traversal excludes index entries;
key-discovery traversal uses the index entries and deduplicates roots.

- Creation ensures the initial-key discovery entry when a semantic key exists.
- A successor retaining its key needs no additional equivalent index entry.
- A new key ensures a key-to-root entry; returning to a historical key reuses it.
- Keyless versions retain exact ownership and require no semantic-key index entry.

Earlier key entries remain retained. They discover candidate lineages, not aliases or additional
logical members. Ordinary saved lookup resolves each candidate lineage, then matches the selected
version's actual stored key and assesses result ambiguity. Historical key uniqueness separately
uses retained key-to-lineage associations and is not relaxed by lookup absence.
Retraction, effective absence and permitted relationship cleanup do not erase discovery history.

### 5.2 Multiple candidates against a saved source

Graph-only candidates contribute pending relationship deltas against the exact saved source.
Compose disjoint changes only where existing occurrence identity, duplicate, ordering, and
idempotence semantics define an unambiguous result; run applicable checks on the combined bucket.
An addition and removal of the same occurrence conflict. Repeated operations follow existing
idempotence rules, and matching targets alone do not prove occurrence identity. Unsupported
combinations fail explicitly rather than allowing a candidate snapshot to overwrite another.
They are reported as deterministic candidate findings that reject the Commit before writes; no
separate staging-conflict error variant is introduced.

Delivery status and temporary enforcement limits are recorded in the
[Commit Validation Implementation Plan](../validation/commit-validation-impl-plan.md#required-implementation-boundary).

A version-producing candidate publishes its own explicitly staged outgoing declared relationships
from the new source ID, including unchanged cloned relationships. A graph-only sibling's edits
remain against the predecessor; neither candidate silently incorporates the other's changes.
Both processing orders must yield the same persistence result. Ancestry recorded during staging
is persisted only for a published successor, not added to a graph-only saved source.

### 5.3 Incremental ordered graph persistence

Core occurrence ordering is persisted on direct SmartLinks. Replacing position
metadata does not create a membership or target holon successor. Numeric relabeling
alone is representation maintenance, not an independent source-version trigger;
semantic relationship changes continue to follow descriptor-backed IsDefinitional.

For a non-definitional ordered relationship whose candidate remains graph-only,
Commit prepares an occurrence-aware delta against the exact saved source rather
than writing the complete runtime collection as newly numbered links. Its inputs
are the final aligned member/occurrence-ID vectors, pending insertion/removal/move
intent, and the authoritative saved basis associating each occurrence with its
`SequencePosition` and physical `SmartLinkId`. The basis may be read during
preparation; it does not require another parallel position vector in
`HolonCollection` or occurrence metadata on target references.

Pending intent is the source-owned
[canonical relationship operation log](../architecture/holons-shared-objects-layer-design-spec.md#canonical-relationship-mutation-intent).
It replaces independently maintained touched-name and target-delta trackers;
net summaries and prepared storage plans are derived. Accepted operation order,
assigned occurrence IDs, semantic basis, and recognized partial execution effects
survive transport and resubmission. The ordered adapter owns no second log.

Retain existing positions wherever the mutation permits. Insertions into an
available gap create only the new directional link; a move into an available
gap replaces only the moved occurrence's directional link. Removal deletes the
identified occurrence's link without renumbering surviving neighbors.
Membership changes still require the applicable inverse maintenance under
Section 5; these write descriptions concern the declared direction.

When spacing is exhausted, prepare a locally expanding redistribution under the
[relationship renormalization contract](../type-system/relationship-constraints-design-spec.md#local-renormalization).
Selection searches increasing existing-neighbor counts and uses the contract's
replacement-count, spacing, and leftmost tie-breaks. A whole-collection capacity
failure produces `SequencePositionCapacityExceeded` during preparation before
the affected candidate's relationship writes; it is not a persistence retry
that may be solved by repeatedly using the same exhausted numeric interval.
Compare the prepared final state with the saved basis. Preserve physical links
whose identity and authoritative content remain unchanged; replace only links
whose authoritative content changes, and insert or delete genuinely added or
removed occurrences. Replacements preserve `OccurrenceId`, use exact physical
deletion plus insertion, and acquire new `SmartLinkId` values. Cache differences
alone do not require replacement. A change only to declared-side position
labels does not by itself require replacing an unchanged inverse realization.

This policy avoids unnecessary replacements; it does not claim a globally
optimal relabeling algorithm. Candidate-local intermediate edits need not be
persisted as separate SmartLink changes. The prospective-bucket validation,
write-authority, partial-outcome, and conflict/retry contracts still apply.
After a source-chain conflict, rebuild the prepared delta from a refreshed
authoritative basis rather than retaining stale positions or physical link IDs.

Conservative replay rejects unexplained membership or relative-order changes
in a touched collection instead of silently rebasing the caller's intent.
Numeric position relabeling alone is not a semantic conflict. Effects recognized
as belonging to this same partially completed Commit remain resumable using
retained execution progress; target equality alone cannot establish that fact.
The normal prospective-bucket rules still validate the resulting workset.

A version-producing candidate follows the existing new-source contract instead:
it publishes outgoing relationships from the new source identity while retaining
historical links on the predecessor. The graph-only write counts above are not
a claim that a successor can reuse its predecessor's physical outgoing links.

## 6. Deferred cross-space inverse materialization

When the source of a required inverse occurrence belongs to another MAP Space, that inverse is
outside the declaring transaction's validation and persistence scope. The declaring commit must
not wait for remote inverse materialization, push a mutation into the other Space, reserve remote
relationship capacity, or report the declared relationship as pending or transitional because of
the deferred inverse.

The declared forward occurrence may commit normally once all applicable constraints within its
Commit-local authority and commit scope pass. The committing Space does not claim that remote
inverse constraints have passed.

Cross-space inverse materialization follows MAP's pull model. The receiving Space may later
discover or obtain the declared occurrence and determine whether and how to materialize, expose,
or recognize its inverse occurrence under that Space's current descriptor, activation, governance,
and relationship constraints.

A later constraint violation in the receiving Space does not retroactively invalidate the
successfully committed forward occurrence. It is a Runtime Recognition, governance,
reconciliation, or repair concern of the receiving Space.

This deferral applies only to ordinary remote inverse realization. If an applicable acceptance
rule requires a multi-cell aggregate decision, the local Commit cannot establish that proposition
from DHT reads. It rejects with the `RelationshipCoordinationRequired` finding until a future
Relationship Coordination capability can supply the required authority.

## 7. Cross-space identity continuity

An identity mechanism used to establish the declared occurrence, including an `ExternalId` or
trust-channel mapping, must remain available to a receiving Space that later performs pull-driven
inverse materialization.

The runtime must not treat identity resolution as a forward-only exception that makes a deferred
inverse unrecoverable.

## 8. Deferred inverse recognition and coordination

The declaring commit does not create or own pending remote inverse work. A future cross-space
pull, Runtime Recognition, governance, reconciliation, or repair design must define how a
receiving Space detects, diagnoses, retries, or resolves deferred inverse materialization without
creating duplicate live occurrences.

That future work must preserve semantic occurrence identity where the relationship model requires
it. Physical storage actions may receive new storage identities as defined by the storage layer.
Future Relationship Coordination must separately define protocols for rules that require
authoritative multi-cell aggregate assessment. Ordinary DHT reads do not form a serializable
cross-cell snapshot and must not be presented as one.

## 9. Commit and storage boundary

Commit processing owns:

- descriptor-aware relationship validation;
- inverse descriptor resolution;
- preparation of every local directional occurrence;
- reload and revalidation of affected Commit-local buckets after a source-chain conflict; and
- the complete or failed outcome for the relationship commitment within the committing cell's
  authority, or an explicit coordination rejection when that authority is insufficient.

The storage layer owns persistence of the already prepared local directional occurrences. It does
not infer missing inverse semantics from relationship names or repair deferred cross-space inverse
work implicitly.

Descriptor facades expose `HasInverse`, `InverseOf`, and related metadata but do not perform commit
or repair orchestration.

Source-chain conflict handling covers concurrent writes to the committing cell's own chain; it is
not a cross-cell concurrency protocol. When persistence reports such a conflict, Commit discards
the stale prepared relationship portion, reloads every affected Commit-local bucket, reconstructs
the prospective view, and reruns all applicable relationship validation before preparing a new
plan. It may retry within a bounded policy. Exhausting that policy or receiving a non-retryable
persistence error is an operational failure, distinct from semantic rejection. A retry must never
reuse a report assessed against the stale buckets.

## 10. Diagnostics

A failed relationship commitment should identify:

- the declared relationship descriptor;
- source and target identity;
- semantic occurrence identity when available;
- the required inverse descriptor;
- the failed phase; and
- whether local retry is possible.

Source or loader adapters may enrich the failure with authored provenance.

## 11. Out of scope

This specification does not select:

- a trust-channel protocol;
- a cross-space pull or inverse-materialization protocol;
- a retry schedule;
- a Runtime Recognition outcome model;
- SmartLink encoding;
- relationship ordering metadata;
- the `Allow`/`Block`/`Cascade` pairwise deletion matrix and cascade-closure algorithm; or
- user-interface remediation workflows.

Those designs must preserve the distinction between a complete or failed local commitment and
separately deferred remote inverse realization.
