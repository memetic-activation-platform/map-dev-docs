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
Specification](../architecture/holon-evolution-design-spec.md#72-version-bound-effective-inverse-navigation)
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

Step 5 places both directions and all other local Commit writes within one atomic normal-order
zome call. A persistence failure must escape the outer extern as an error, not be caught into a
successful Incomplete envelope. No prefix of node, link or index writes survives a confirmed
aborted attempt. Complete requires the full local write set, including both directions, to persist.
Retry after confirmed rollback uses the host's pre-attempt staged work and revalidates it in a
fresh call; it does not resume a partly deleted pair. See the
[transaction outcome contract](transactions-design-spec.md#commit-outcomes-and-resubmission).

- **same Space, same Commit write authority**: persist both directions atomically in the call;
- **same Space, different cell**: fail closed with RelationshipCoordinationRequired rather than
  silently author one side or infer a multi-cell atomic transaction;
- **another Space**: the inverse is outside this local commitment and follows Section 6's
  deferred model. Atomic local writes do not promise simultaneous remote visibility.

The prepared plan contains the normalized declared operations, their paired local inverse
operations, resolved source anchors, and the read basis required to detect source-chain conflicts.
Internal SmartLink operations consume this plan; they do not infer inverses or expose a parallel
public persistence path.

Failure to prepare or persist either required direction fails the relationship commitment. The
runtime must not leave an apparently successful one-sided local relationship.

Adding, removing or replacing a Version-bound declared occurrence applies its paired inverse
effect under the inverse's binding within the existing commitment boundary. Mutable Version-bound
inverses retain per-version evidence and paired occurrence identity. Fixed Lineage-bound inverses
share root membership across source versions; invalid removal/transfer is rejected by descriptor-level
validation before writes. Genuine duplicate occurrences remain distinct from historical key rows.

### 5.1 Target-binding materialization

OwnedBy/Owns, HasInterior/IsInteriorOf, ProfileOfSpace/HasSpaceProfile and DescribedBy/Instances
use Version/Lineage. DescribedBy remains pinned to the exact first-published governor. Instances
stores one shared root membership because every valid successor retains that governor. Native
version deletion preserves this historical membership, as for Owns; selection controls its current
visibility. Forbidden fixed-association removal/replacement is rejected before link writes. This
does not authorize collapsing mutable inverse evidence; VariantOf retains exact participation.
The declared occurrence preserves the exact stable Space or governing descriptor; the inverse targets the declared
source's root. Required association fixed across source versions justifies root-only effective
projection without an additional selected-version forward check. Retraction does not delete
shared historical membership. VariantOf and other mutable/structural inverses remain Version-bound:
Commit preserves exact paired evidence for select-then-intersect navigation.

For a Lineage-bound declared target, normalize the forward endpoint to its root before pairing.
The inverse source anchor is that normalized persisted endpoint, not the originally supplied
version. For Version binding it is the exact persisted target. This applies consistently to
additions, removal planning, deduplication and retained retry. The inverse target is the declared
source materialized under the inverse descriptor's own target binding. Thus Lineage-forward /
Version-inverse stores exact declared-source evidence at one stable target-root bucket; it does
not collapse those exact source versions into one membership. Ordinary combined exact-version/root
retrieval discovers this evidence from any saved target version without copying links into
successors. Prospective inverse cardinality uses that same root scope for Lineage-forward
associations and exact-target scope for Version-forward associations; assess proposed effective
membership, not the number of historical rows or empty physical successor buckets.

Coordination derives direction, own binding and an inverse's paired forward binding from descriptors, reuses publication VersionMetadata,
and prepares compact post-prefix metadata. Descriptor-level validation checks actual links against
the contract; PVL checks intrinsic root/encoding facts. Storage performs no descriptor selection.
Root normalization and idempotent shared membership remain necessary, but immutable association
removal must not invoke a historical support scan as an alternative to rejecting the mutation.

Owns has one logical root membership per lineage, including keyless lineages. An initial keyed
membership also supports key discovery. Additional historical keys use deterministic key-index
occurrence identities in the same infrastructure, target the same root and create no paired inverse.
Ordinary membership excludes those additional rows; whole-Space/key discovery deduplicates roots.
Unchanged and previously indexed keys reuse existing entries. The optional Key on a row is discovery
evidence, never a selected-version projection. This does not require a separate index namespace.

Staged retraction through Commit is a [deferred proposal](transactions-design-spec.md#staged-version-retraction),
not a required persistence path. No completed-retraction state, Delete replay protocol or response
extension is established here. Existing native retraction and retained historical evidence remain
independent of that unreviewed lifecycle proposal.

Retain historical rows and key reservations through retraction and effective absence. Ordinary
saved lookup resolves candidate lineages before matching selected records' actual keys and assessing
ambiguity. Fixed Home Space, historical sovereignty and prospective cardinality remain independent
of cached selection, under atomic Complete/Rejected outcomes and confirmed-rollback versus unknown-outcome handling.

<a id="52-multiple-candidates-against-a-saved-source"></a>

### 5.2 One candidate against an exact saved source

The [transaction staging contract](transactions-design-spec.md#one-staged-candidate-per-exact-saved-source)
permits at most one distinct staged update candidate per Space-qualified exact saved source
within a transaction. Persistence must not compose separate graph-only snapshots against that
source or accept a graph-only/successor sibling pair derived from it.

Commit rejects a reconstructed workset violating this invariant before node or relationship
writes, regardless of candidate order, netted/empty deltas or apparent compatibility. Preserve
the existing candidate's edits on repeated staging. Retained host work after confirmed rollback follows the same
rule without allocating replacement identities or losing outstanding inverse/removal intent.
Findings use existing candidate-validation reporting; no separate staging-conflict mechanism
is implied. Different exact sources and independent clone lineages remain eligible under their
other constraints; shared inverse buckets still require combined prospective validation.

A graph-only candidate applies its normalized deltas to its exact saved source. A
version-producing candidate publishes its final outgoing declared collection from the new
source ID, including copied relationships; it leaves predecessor relationships unchanged.
Staging ancestry becomes a persisted Predecessor only for a published successor. The two
outcomes are alternative dispositions of the same candidate, not coexisting sibling snapshots.

The [Commit Validation closeout record](../validation/commit-validation-closeout.md#3-full-baseline-enforcement-inventory)
preserves baseline enforcement and its limits. The
[foundation plan](../validation/commit-validation-impl-plan.md) proposes shared validation PRs; the
[status register](../validation/validation-obligation-status.md) tracks obligation progress for consuming deliveries.

### Always On removal safety

Every supported relationship removal must satisfy these operation-safety requirements, regardless
of the activation of relationship conformance obligations. These are requirements on preparation
and persistence, not new Rule holon types or an additional intent log.

| Safety requirement | Required result before persistence |
| --- | --- |
| Exact removal identity | Identify the Space-qualified source, relationship direction, binding-governed target anchor and occurrence discriminator when needed. Follow the [removal identity contract](../type-system/relationship-constraints-design-spec.md#removal-identity-and-ambiguous-requests); refuse ambiguous or unsupported effects. |
| Authoritative evidence and authority | Establish saved physical forward links, required paired effects and authority for the supported operation. Retain authored anchors and occurrence metadata; current navigation selection alone is insufficient evidence. |
| Lifecycle legality | Satisfy fixed-membership and governing-descriptor-continuity checks under the existing governor. Reuse their results; a mutation cannot weaken its own governing policy. |
| Correct paired effects | Respect each direction's binding, exact Version pairing and the permitted local or deferred cross-Space effect. Historical support scans cannot authorize forbidden fixed-association removal or reassignment. |
| Atomic preparation and retry | Prepare the physical effects before the first write. Preserve the atomic outcome and retry contract below, including retained key evidence and refusal when required effects cannot be established. |

Endpoint compatibility, collection policy and cardinality are separate conformance obligations.
Their own policy and activation govern evaluation against the prospective result. A physically
well-defined removal can still violate an Enabled minimum Constraint. Conversely, a Disabled
Constraint does not permit ambiguous deletion, forbidden fixed-membership changes or writes
outside the operation's authority. Safety does not require support for every mutation kind:
refusal is the required outcome when an effect cannot be supported. Endpoint deletion remains
separate.

### Removal effects and retained retry

Preparation translates an accepted removal into identified physical effects,
using its exact saved source, relationship, binding-governed target anchor,
occurrence discriminator where required and available physical link identities.
A target-level summary is not permission to delete every matching SmartLink or
to discard evidence of repeated occurrences. Resolve an unambiguous effect under
the [removal identity contract](../type-system/relationship-constraints-design-spec.md#removal-identity-and-ambiguous-requests)
or reject before writes.

For a Lineage-bound declared target, use the normalized root as the inverse source
anchor. Inverse targets follow their own binding: Version-bound effects retain
exact source-version evidence. Approved fixed Lineage-bound inverses retain shared
historical root membership; forbidden declared-association removal or reassignment
rejects before writes instead of invoking historical support scans. This does not
authorize generic mutable Lineage-bound inverse removal. Account for unchanged
saved evidence and accepted current-workset effects under the applicable contract.
Ordinary effective read selection does not establish a physical deletion plan or
replace prospective validation. A selected reference may identify the authored
Lineage membership to remove without becoming its stored physical anchor.

Fixed membership and governing-descriptor continuity reject forbidden Home Space
removal/reassignment before any writes. Other supported cleanup must still retain
initial keyed Owns membership and additional historical key-discovery rows;
target equality does not distinguish disposable semantic links from retained key
evidence. No ownership-transfer cleanup or general migration is introduced.

Local persistence follows the atomic outcome contract. If forward deletion succeeds in scratch
but inverse cleanup or replacement fails, abort the whole call: the original stored pair remains,
and no replacement/index/node prefix is published. Retry reuses host pre-call intent and prepares
against current saved evidence after validation. A reassertion by another transaction must not be
mistaken for a persisted partial effect of this failed call.

There is no required cross-attempt deletion-ID progress journal, relationship-only continuation
from a Committed failed candidate, or saved-node-with-unwritten-fixed-links repair path for a
confirmed rollback. Exact SmartLink IDs still identify deletions within each attempt; preserve
occurrence identity, authority, historical key rows and existing conflict checks. Unknown response
outcomes remain unresolved rather than presumed rolled back. No legacy repair or persistence
replay is inferred from them.

An empty net delta is not an instruction to restore membership from a copied
collection snapshot. Rejected duplicate-source candidates do not overwrite one
another, and a supported set-style no-op does not create removal work merely
because a conservative summary carries a multiplicity warning. Endpoint retraction
and deletion remain separate from these relationship-removal semantics.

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
not a cross-cell concurrency protocol. If detected before writes, stale preparation may be
recomputed without publishing an outcome. A persistence failure after actions have been assembled
aborts the entire call; do not catch it and continue with a partly populated scratch space.
On confirmed rollback, a later call reloads applicable saved evidence and revalidates the retained
host workset. A retry must never reuse a report assessed against stale buckets. Source-chain
conflict retries are distinct from semantic rejection and unknown transport outcomes.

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
