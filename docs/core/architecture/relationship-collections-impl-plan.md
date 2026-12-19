# Relationship Collections Implementation Plan

## Purpose and authority

Deliver occurrence-aware relationship collections and manual ordering through
three dependency-ordered implementation units. This plan owns delivery scope,
dependencies, implementation obligations, and validation. Design specifications own
enduring runtime and semantic contracts.

Tracker: [map-holons #890](https://github.com/evomimic/map-holons/issues/890).
Companion branch: `codex/890-manually-ordered-relationships`.

Binding baseline: the [merged Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/pull/101)
and its current [implementation plan](holon-evolution-impl-plan.md), now on main.
This collection branch is refreshed against main and reviewed directly against that baseline.
The former stacked-base instructions and PR #101 merge hold no longer apply. The Version-only
exploration remains superseded; documentation publication does not claim runtime cutover.

Sources:

- [Shared objects, representation, read boundary, and intent](holons-shared-objects-layer-design-spec.md)
- [Reference Layer positional operations](holon-layered-representation-design-spec.md#ordered-relationship-mutation-on-writableholon)
- [Relationship identity and ordering](../type-system/relationship-constraints-design-spec.md)
- [SafeInteger schema](../type-system/schema-design-spec.md#safe-integer-value-type)
- [Relationship persistence](../transactions/relationship-persistence-design-spec.md#53-incremental-ordered-graph-persistence)
- [SmartLink storage](../guest/storage-layer-services/storage-layer-design-spec.md)
- [Query collection identity](../map-queries/storage-grounded-query-architecture.md#query-collection-materialization-and-occurrence-identity)

## Chosen core design and future domain modeling

SmartLinks are the chosen core representation for both ordered relationships and
duplicate-allowing collections. Keep scoped OccurrenceId on SmartLinks when
IsOrdered or AllowsDuplicates is true, SequencePosition for ordered occurrences,
direct target references and the conditional aligned occurrence_ids vector on
HolonCollection. The RC1–RC3 delivery baseline below remains in force.

The membership-holon alternative was evaluated for persistence, reads, collection
representation, caches and query execution. It requires additional holon records,
exact relationship pairs and maintenance; cold reads additionally traverse
membership records/relationships, and projected occurrence editing needs general
supporting-context machinery. SmartLinks avoid imposing those costs and new
capabilities on core ordering and duplicate support. Their occurrence metadata is
a deliberate bounded architectural exception, not a general edge-property model.

Retain the [Participation Pattern concept](../type-system/participation-pattern-concept.md)
as a future domain-modeling capability. It adds templates, computed navigation,
supporting holon context and reusable operations to intersection-holon models
whose domain semantics justify their cost. Its independently reusable
[Command Affordance Bindings concept](../type-system/command-affordance-bindings-concept.md)
also remains future work. Their TDL files are non-normative exploratory examples.

Neither capability is a dependency or additional acceptance gate for RC1, RC2 or
RC3. Generic Participation types, membership-holon storage, general computed
relationship descriptors, correlated query context and configured affordance
invocation are outside these units. RC1 can proceed on the existing shared-object
and read-boundary contract; RC2/RC3 retain the already recorded #834 and Holon
Evolution dependencies. That workstream's effective inverse adapter is not
replaced by the future general ComputedRelationshipType proposal.

## Settled design baseline

Final Holon Evolution integration keeps stored and ordinary reads separate. Ordinary staged
reads resolve saved Lineage-bound targets, while stored reads preserve authored anchors and
unsaved targets remain authored. Match Lineage targets by Space-qualified lineage identity,
Version targets exactly; a selected U3 can identify membership stored at U1 without replacing
its anchor. Do not resolve selection merely to compare membership, and do not use key equality.
Duplicate-enabled occurrence editing still requires its existing scoped discriminator.

The extended internal FetchedRelationship handoff exposes stored members and aligned navigation
facts to Capability 4 without a public collection-side metadata expansion. Registry observation
age is independently configurable (90 seconds by default); transport cannot rejuvenate it.
Commit's affected physical bucket list drives targeted membership invalidation, with conservative
Space membership clearing for missing/unusable effects after possible writes. #896–#898 own
these mechanisms; RC2/RC3 preserve relevant IDs/anchors/facts through their existing boundaries.
DescribedBy explicitly has MembershipFixedAtFirstCommit true under #834; #897 consumes its generic
required/fixed facts for Instances eligibility. Approved fixed inverses preserve historical root
membership on native Delete; forbidden association changes reject before writes without support
scans. The adopted loading_space target stays in #834, not another RC delivery requirement.

The cache correction does not require a new collection representation or a mandatory public
view of every SmartLink field. Cache Lineage membership as stored roots and Version membership
as exact references; resolve roots through the separate Lineage Registry on ordinary reads.
Keep RC1–RC3 conditional IDs/order/multiplicity and mutation scope. #897/#898 retain the compact
facts needed internally for routing/grouping; a universal metadata sidecar or expansion of
unrelated query/SDK payloads is not an added RC prerequisite.

- Keep `HolonCollection` with direct target references, conditional aligned
  occurrence IDs, lifecycle state, and key index. IDs are required when
  `IsOrdered || AllowsDuplicates`; paired realizations preserve identity under
  the persistence contract. Full directional identity uses the exact source,
  relationship, binding-governed target anchor and optional OccurrenceId; IDs are
  never standalone. Version targets are exact; Lineage targets are normalized
  roots. Historical exact inverse entries may reuse IDs in different scopes.
  Validate complete identity, not uniqueness of the ID vector alone. Distinct
  IDs do not waive target uniqueness.
- Preserve surviving discriminators through phase transfer, moves, relabeling,
  retries, and successor publication. Independent source clones and new query
  outputs create fresh membership discriminators. No global ID namespace,
  additional identity field, or aggregate inverse payload is required.
- TargetBinding is hybrid. Mutable/structural Version-bound inverses retain
  exact participation and select-then-intersect before cardinality. Approved fixed
  Lineage-bound Owns/IsInteriorOf/HasSpaceProfile/Instances retain shared root membership;
  required fixed associations establish continuity. Lineage-forward reads resolve
  automatically. Compact direction, own binding, inverse paired-forward binding
  and decoded target_lineage_root accompany occurrence metadata. Resolution does
  not rewrite stored occurrence identity or previously returned exact references.
- Remove unused `TransientCollection` and `HolonCollectionApi`. A scoped
  `OrderedCollection` adapter borrows the existing collection. Membership
  provenance stays off `HolonReference`.
- Public named relationship reads return restricted collection handles and
  guards. Public all-related `RelationshipMap` lookup/iteration returns those
  same handles. No write lock, raw-lock conversion, concrete `Deref`, or public
  backing-field bypass. Internal storage remains shared locks; cross-crate
  materialization uses checked construction/export.
- Preserve detached transient/staged all-related copies, saved-cache sharing,
  freshness, and absence/empty distinctions. No atomic whole-graph snapshot or
  automatic freshness is implied by a handle.
- One source-owned per-relationship operation log and semantic basis replace
  independently maintained touched-name and net-delta trackers. Summaries and
  prepared writes are derived. Vectors hold current values; logs hold accepted
  intent. No-ops/rejections add nothing; new IDs survive retries.
- Replay is conservative: unexplained concurrent membership or relative-order
  changes in touched collections conflict. Numeric relabeling alone does not.
  Confirmed whole-call rollback retains host pre-call intent and assigned IDs,
  not provisional guest progress. Unknown outcomes fence mutation and resubmission.
- Insert/move use `First`, `Last`, `Before`, and `After` with opaque occurrence
  anchors. Duplicate-free explicit insertion rejects an existing target.
  Valid already-satisfied/self-anchor moves are no-ops. Duplicate-free bulk add
  ensures membership, preserving existing positions and appending new targets
  in first-occurrence input order; duplicate-allowing adds create each entry.
- Inverses are unordered. `SequencePosition` is authoritative SmartLink
  relationship metadata, represented by the existing integer encoding and
  constrained to SafeInteger's inclusive `±(2^53 - 1)` range.
- Canonical stride is `1024`; ordinary insertion uses exact integer midpoints.
  Local renormalization searches increasing existing-neighbor counts and breaks
  ties by actual replacements, spacing, then leftmost position. Whole-collection
  fallback considers the full safe range; exhaustion reports
  `SequencePositionCapacityExceeded`.
- Definitional semantic changes publish a source successor. Non-definitional
  edits can remain graph-only. Relabeling alone does not publish a successor.
  Preserve unchanged physical links wherever possible for graph-only changes.
- Query outputs are new transient collection holons with new membership IDs.
  Preserve existing operator algorithms, target equality, multiplicity, order,
  ElementType, and collection-holon identity. No query engine rewrite.

## Implementation sequence and dependencies

| Unit | Issue | Dependencies | Status |
| --- | --- | --- | --- |
| RC1 — Collection representation and access boundary | [#893](https://github.com/evomimic/map-holons/issues/893) | Existing shared-object/cache/query/wire substrate | Delivered by [PR #899](https://github.com/evomimic/map-holons/pull/899), merge `d75e5f6` |
| RC2 — Occurrence-aware mutation and intent | [#894](https://github.com/evomimic/map-holons/issues/894) | RC1 and #834, both delivered | Open; implementation and acceptance outstanding |
| RC3 — Position persistence and renormalization | [#895](https://github.com/evomimic/map-holons/issues/895) | RC2; transitively RC1 and #834; Holon Evolution #897 and #898 | Open; blocked on RC2 and hybrid activation |

The delivery chain is **RC1 #893 → RC2 #894 → RC3 #895**. Additionally,
[#834](https://github.com/evomimic/map-holons/issues/834) precedes RC2: it owns
saved-source lifecycle, supported graph-only removal/replacement and atomic
Commit outcome safety, delivered by [PR #910](https://github.com/evomimic/map-holons/pull/910).
Consume that safety baseline rather than duplicating its stable-Space,
ownership, staging or rollback work. RC2's two prerequisites are now delivered;
that does not establish delivery of RC2 itself.

RC3 consumes the external Holon Evolution delivery issues below. The post-merge status check
uses map-holons main `d7bc24d2c` and the merged
[Holon Evolution implementation plan](holon-evolution-impl-plan.md). Earlier source audits below
remain historical evidence, not proof of subsequent delivery.
They make its existing increments actionable; they are not additional collection
units. RC1 has no Holon Evolution prerequisite. RC2 requires RC1 and #834, without
absorbing the resolver or cutover work.

### Current delivery reconciliation

Source inspection at map-holons main `d7bc24d2c` confirms RC1's conditional
occurrence-ID vectors, restricted collection handles, phase/cache/wire preservation
and fresh query-result membership remain present. `pending_relationship_deltas.rs`
still supplies target-set intent, and WritableHolon exposes target-vector add/remove;
the RC2 positional/opaque-handle/canonical-log contract is not delivered. Saved
SequencePosition assignment and renormalization remain RC3, not an implication of
existing SmartLink occurrence fields. This is source inspection, not a new runtime run.

| Foundation or remaining unit | Current status | Evidence / next obligation |
| --- | --- | --- |
| RC1 #893 | Delivered | [#899](https://github.com/evomimic/map-holons/pull/899); preserve its existing APIs and regression coverage. |
| Lifecycle/removal/atomic Commit #834 | Delivered | [#910](https://github.com/evomimic/map-holons/pull/910); confirmed rollback retains host work, unknown outcomes fence resubmission. |
| Resolution foundation #896 | Delivered | [#904](https://github.com/evomimic/map-holons/pull/904); ordinary hybrid navigation remains separate. |
| Persistence fact reuse #892 | Delivered | [#905](https://github.com/evomimic/map-holons/pull/905); #897 extends these caches rather than recreating them. |
| RC2 #894 | Open | Implement positional operations, scoped opaque handles and canonical mutation intent; prerequisites RC1/#834 are satisfied. |
| Hybrid preparation #897 and activation #898 | Open | Deliver compact facts, binding-aware writes, navigation, cache coherence and matching artifacts before RC3 activation. |
| RC3 #895 | Open | Implement durable positions, exact arithmetic/renormalization, minimal rewrites and saved rereads after RC2/#897/#898. |

[Native MapInteger range proposal #907](https://github.com/evomimic/map-holons/issues/907)
remains open. The current carrier still permits full `i64`; neither this document
nor the SafeInteger descriptor proposal proves native safe-range enforcement.
RC3 retains its explicit safe-range/exact-arithmetic contract. Reconcile descriptor
ownership explicitly if #907 makes SafeInteger redundant; do not silently remove
it, change numeric encodings or add Integer64/migration work to ordering.

Runtime implementation issues #894/#895 and #897/#898 retain older Incomplete
wording in places. Implement against the owning atomic transaction contracts and
the delivered #910 baseline; those stale passages do not restore partial local
persistence. This reconciliation does not edit or close the external issues.

### Holon Evolution delivery and activation dependencies

| Delivery owner | Existing increment coverage | Prerequisites | Handoff |
| --- | --- | --- | --- |
| [#896 — Resolution foundation and standalone LineageReference](https://github.com/evomimic/map-holons/issues/896) | IE1/IE2 | Existing native evidence and runtime context | Authoritative root affiliation, LatestSettled, standalone resolution and registry freshness/error contracts; no ordinary navigation activation |
| [#897 — Hybrid relationship and compact-metadata cutover preparation](https://github.com/evomimic/map-holons/issues/897) | IE3/IE5 binding-aware writes, compact fields and declarations; IE4/IE5 ownership discovery | #834 and #896; consume #892 before overlapping persistence refactoring | Approved Version/Lineage materialization, fixed-association enforcement, shared Owns/key-discovery behavior and matching schema/runtime/package artifacts; no separate mixed-state publication |
| [#898 — Hybrid navigation and coordinated activation](https://github.com/evomimic/map-holons/issues/898) | IE2/IE3 forward/inverse adapters; IE4/IE5 consumers and activation | #896 and #897 | Saved Lineage-forward resolution, validated root-addressed inverse discovery, fixed-root projection and exact select-then-intersect, saved-key/query integration and coordinated activation |

The native issue graph adds **#834 + #896 → #897 → #898** and
**#894 + #897 + #898 → #895**; #898 also directly depends on #896.
None of these external issues depends on RC3. RC1 is now delivered; navigation
integration consumes its restricted read handles and aligned IDs rather than
creating a second collection API.

Correlated-query C1 [#889](https://github.com/evomimic/map-holons/issues/889)
consumes the delivered RC1 boundary for transient ordered binding assembly,
occurrence identity and restricted reads. Its accepted design is published through
[DevDocs #102](https://github.com/memetic-activation-platform/map-dev-docs/pull/102).
C1 does not require RC2 positional editing, RC3 persisted ordering or publication
of the broader Holon Evolution design. This consumer does not change RC2/RC3's
existing dependencies. C1 is now delivered through [map-holons PR #900](https://github.com/evomimic/map-holons/pull/900)
at `44d980f7`; single-source Project and qualified selectors have subsequently shipped
through [PR #908](https://github.com/evomimic/map-holons/pull/908) and
[PR #911](https://github.com/evomimic/map-holons/pull/911). These query deliveries do
not establish positional editing or saved manual ordering.
Merged DevDocs #112/#113 supply the current Query declarations and Project contract; this collection
plan neither regenerates the binding design nor changes generated projection-schema semantics.

#834's delivered baseline supplies lifecycle, supported removal and atomic-outcome
safety. Preserve support checks for remaining supported mutable Lineage-bound
inverses until their declarations change, and exact-pair effects for Version-bound
inverses. Forbidden fixed-association edits reject before writes. Do not revive
the blanket Version-only rewrite or move UI/security work into collections.
Dev Docs #105 is merged and map-holons #910 delivered its bounded runtime foundation;
stable-Space/minimal SpaceProfile delivery is not proof of full hybrid activation.
#897 owns coordinated binding/metadata/schema preparation and #898 owns integrated
activation. Existing #834 work does not become a new RC1 prerequisite.

### Capability 4 boundary

RC3 retains RC2 + #897/#898 as prerequisites; it does not acquire an implicit dependency on
all of Capability 4. #898 supplies correctly scoped saved navigation, key lookup, cache/transport
coherence and matching hybrid activation. Capability 4 owns general relationship conformance,
prospective affected-bucket cardinality enforcement and whole-Commit PVL preflight. A correct
empty inverse read is not proof that the Commit causing it would already be rejected.

RC3's own ID/position/intent validation, exact arithmetic, capacity rejection before affected
writes, pairing/metadata preservation and retained retry remain required. Existing storage/PVL
defenses and #834 safety/#897 metadata agreement are not waived. Production SpaceProfile
creation/replacement/revival remains separately gated on effective navigation and Capability 4
prospective inverse cardinality; optional profile absence does not block RC3. Staged retraction
and its draft are deferred and are not an activation prerequisite.

Before RC3 is enabled or reported complete, #898 must record:

- The merged PR #101 authority and the exact runtime/schema revisions implementing it;
  its documentation merge is satisfied and does not itself prove navigation activation.
- Matching runtime, canonical/generated schema, bootstrap and package revisions
  from #897, activated together with the navigation consumers. Preparation may
  land incrementally; intermediate artifacts must not expose a mixed contract.
- Guest evidence of binding-aware forward/inverse effects, exact mutable/structural
  participation, shared fixed-root inverse support, keyless Owns membership and
  historical key discovery. Preserve the initial keyed membership and exclude
  additional key rows from logical membership. Verify hybrid projection and resolved membership counts,
  selected-version saved-key matching, Complete/Rejected outcomes, confirmed-abort
  resubmission and OutcomeUnknown fencing.
- Freshness/error checks across collection and resolution caches, pinned exact
  references, and preservation of raw history, exact Schema reads and prospective
  Commit inputs.
- Rebuilt development/test Spaces with matching artifacts; refuse incompatible retained data.
  Do not infer required direction/binding/root fields from old tags or reinterpret shared fixed
  roots as exact per-version evidence. No legacy conversion, dual-format compatibility layer or
  migration framework is part of this coordinated cutover.

These are delivery prerequisites and observable activation evidence for the
already adopted design, not additional collection architecture decisions.
RC3 consumes that handoff rather than recreating the resolver/registry or claiming
PR #101 documentation alone delivered its runtime cutover.

[#541](https://github.com/evomimic/map-holons/issues/541), typed plural writable
input, remains a separate on-hold workstream, not a prerequisite. Coordinate
signature changes without adding that migration here. The Sequence-column
consumer deferred by [#744](https://github.com/evomimic/map-holons/issues/744)
can consume RC3 later; UI delivery is outside these units.

## Design status and implementation obligations

The design baseline above is settled. There are no additional blanket design
approval gates in this plan. Restricted collection/map reads and the single
canonical intent log are implementation contracts, not proposals awaiting review.

The impact assessment identified obligations to implement and verify:

- Allocate and preserve IDs through construction, loader/bootstrap assembly,
  empty collections, phase transfer, and reconstruction under existing
  descriptor-completion and whole-workset validation contracts.
- Preserve existing supported target-removal semantics and #834's explicit
  ambiguity handling. The canonical log records the identities selected by an
  accepted removal. A new public occurrence-removal API is not required by this
  workstream.
- Keep edits source-bound and preserve existing local/effective inheritance
  rules. A derived view does not authorize mutating an ancestor. Do not introduce
  new inherited-edit or automatic materialization behavior.
- Preserve binding-governed pairing, historical exact evidence and approved
  fixed-root shared support. Reused discriminators across scopes are valid; no
  standalone-ID uniqueness or extra aggregate identity payload is required.
  Runtime lineage selection does not change a stored occurrence anchor. Hybrid
  navigation and fixed-association validation remain Holon Evolution contracts.
- Implement and test deterministic exact redistribution within the settled
  neighborhood, stride, bounds, tie-break, and capacity-failure contracts.
- Activate the feature through existing bootstrap/loader and development-data
  workflows. Missing or invalid authoritative metadata remains explicit; never
  fabricate historical ordering from storage-return order. Do not introduce
  production migration infrastructure without a requirement.

These obligations are acceptance work, not new global blockers. If implementation
reveals a specific contradiction that the authoritative contracts cannot resolve,
record the concrete conflict and request a focused decision for that case.
Private helper names, module layout, internal wire encoding, and arithmetic
implementation choices need no additional architecture approval.

Table Sequence rendering, drag/drop, typed plural input migration, general
relationship property bags, and distributed ordering CRDTs remain follow-ups or
non-goals. Temporary delivery limitations belong in this plan and the unit issue;
intermediate units must not claim complete manual-order persistence.

## RC1 — Collection representation and access boundary

Issue: [#893](https://github.com/evomimic/map-holons/issues/893).

### Delivery checkpoint

Merged through [map-holons PR #899](https://github.com/evomimic/map-holons/pull/899)
as `d75e5f6c83420d4668261a62eade1602e1e32996`. The delivered API includes checked
conditional occurrence-ID vectors, restricted named/all-related reads, detached
snapshots, identity-preserving phase/cache/wire paths, independent-source clone
identity and fresh query-result membership. The scope below remains the delivery
contract; its original grounding describes the pre-RC1 baseline.

Intermediate limits and evidence:

- IDs are carried in runtime and occurrence-aware transport data. SmartLink
  occurrence-ID writes and SequencePosition persistence remain RC3; do not infer
  saved manual-order support from this merge.
- Positional operations, opaque mutation anchors, the scoped ordered adapter and
  canonical intent remain RC2. Hybrid activation retains #897/#898's dependencies.
- Bootstrap assembly remains descriptor-independent. Governed staged additions
  and validated Commit preparation initialize required IDs idempotently.
- The legacy target-only NodeCollection all-related response refuses
  identity-bearing collections instead of dropping their IDs. Occurrence-aware
  collection/relationship-set transfer preserves supplied IDs; do not describe
  the legacy refusal as successful transport or introduce a second carrier.
- PR #899 reports passing core/boundary/validation/host/hApp/SDK tests, host and
  WASM/UI checks, formatting and release build/pack. The bounded canonical-loader
  integration compiled but failed during conductor peer-store setup before
  application behavior was reached. That runtime integration remains unverified;
  the documentation checkpoint does not claim a new runtime test run.

### Scope

- Remove standalone `TransientCollection`, the collection trait, and their
  exports/imports. Keep needed methods as an intentionally reviewed inherent
  surface, not blanket public mutation.
- Add the optional aligned ID vector and checked reconstruction to
  `core_shared_objects/holon_collection.rs`; eliminate unrestricted mutable
  target iteration. Preserve key-index correctness, including keyless members.
- Add restricted handles/guards to named reads and all-related map lookup and
  iteration. Close raw-lock access through `ReadableRelationship`, raw map
  constructors, public staged/transient fields, and other exported readers.
  Provide checked cross-crate materialization/export instead of exposing fields.
- Preserve IDs through clone/version paths, filtered staging, saved-cache
  sealing, and all reconstructions. Ordinary target equality remains unchanged.
- Update Rust collection/map wire binding/projection, TypeScript wire guards,
  SDK collection reads, factories, and all consumer signatures together.
- Preserve QueryCore's collection-holon boundary and target-vector operators;
  new result membership gets new IDs without becoming an input-source anchor.

### Grounded implementation areas

Original pre-RC1 grounding: map-holons `104ec3f9`; DevDocs `d44e2e2` plus this
amendment. The following observations are historical; the delivery checkpoint
above supersedes their implementation status. Inspected areas:

`shared_crates/holons_core/src/core_shared_objects/` collection,
relationship maps, cache, and phase-copy code; `reference_layer/` read traits
and variants; `query_layer/query_core.rs`; `holons_boundary` collection/map wire
adapters; host Commands consumers and SDK `collection.ts`/wire guards.
At that baseline, `TransientCollection` had no active repository users beyond
exports; public reads exposed raw collection locks and cache/wire reconstruction
rebuilt targets/keys without an occurrence vector. RC1 replaced those paths as
recorded above.

### Validation and completion

- Public named/all-related/lookup/iteration paths cannot obtain write locks or
  concrete collection mutation through a read handle. Check exported escape
  paths as well as ordinary call sites.
- Phase transfer, successor copies, cache reconstruction, bind/rebind, and SDK
  reads preserve scoped identity and sequence. Independent source clones get
  fresh membership IDs. Reused ID values with different exact targets pass;
  malformed alignment/full identity/key indices fail.
- A new applicable version selected for a stored Lineage target preserves that
  occurrence's root anchor and discriminator; it is not a membership removal/add.
  Handles, snapshots, wire transfer and canonical intent retain the authored scope.
- Query Seed/Expand, Filter, OrderBy, Distinct, Skip, and Limit retain their
  existing target/reference, multiplicity, ordering, and ElementType contracts.
- Preserve detached local all-related copies, saved sharing, and freshness.
- Cover construction/transfer ID initialization under existing assembly and
  validation contracts. Document intermediate delivery limitations. Positional
  mutation, intent-log implementation, and position writes are later units.

## RC2 — Occurrence-aware mutation and intent

Issue: [#894](https://github.com/evomimic/map-holons/issues/894).

### Scope

- Implement `WritableHolon` insertion/movement and shared placement through the
  normal reference/variant path and scoped ordered adapter. Preserve existing
  supported target-based removal semantics and record the selected identities;
  do not add a new public occurrence-removal API as an implicit prerequisite.
- Provide source-scoped opaque handles; enforce fresh/preserved IDs, duplicate
  insertion rejection, bulk-add semantics, invalid anchors, and no-op moves.
- Replace `StagedHolon`'s independently maintained touched-name and target-set
  delta machinery with the canonical per-relationship basis/accepted-op log for
  ordered and unordered changes. Derive summaries rather than maintain a third
  tracker. Update all consumers, transport, and retry state together.
- Update runtime value and intent consistently. Keep operation order; no-op and
  rejected calls record no operation. Preserve assigned IDs and host pre-call
  intent through confirmed-abort resubmission; discard provisional guest progress
  and fence mutation/resubmission on OutcomeUnknown.
- Enforce conservative replay and descriptor-backed `IsDefinitional`; numeric
  relabeling alone is not a conflict or an independent successor trigger.
- Expose through existing Commands domain/wire/runtime and SDK boundaries;
  no SDK-side ordering engine and no #541 typed plural-input migration.

### Grounding and validation

`WritableHolon` currently has only target-vector add/remove. `PendingDelta`
contains target sets and a repeated-occurrence marker; it cannot express exact
ordered membership or moves. `StagedHolon` stores both tracking fields; wire
and Commit consumers already transport/consume them.

Tests cover every placement, duplicate policy, source/relationship/stale handle,
self/already-positioned no-op, multiple edits and cancellation, supported removal,
atomic runtime invariants, lifecycle classification, wire round trips, and
retained pre-call work after confirmed rollback. Preserve #834's delivered safety baseline and existing inheritance
and hybrid binding/scoped-identity rules. Production position persistence and saved manual-order
completion remain RC3; intermediate support must be stated honestly.

## RC3 — Position persistence and renormalization

Issue: [#895](https://github.com/evomimic/map-holons/issues/895).

### Scope

- Declare SafeInteger/range constraint and the approved SequencePosition schema
  contract in canonical `schema-src/`; regenerate imports/resources.
- Reuse existing SmartLink ID and relationship-property fields and integer
  codec, preserving #897's required direction, binding, paired-forward binding and
  decoded target-root metadata through replacement/retry. Storage remains
  descriptor-agnostic, unordered, and unhydrated.
- Guest Commit prepares and validates position/identity metadata from the
  canonical intent and authoritative saved basis; saved materialization retains
  IDs and reconstructs semantic vector order. No metadata on target references.
- Implement exact assignments, specified neighborhood search/tie-breaks,
  exact redistribution, whole-range capacity rejection, and minimal graph-only
  link replacement. Deletion does not compact survivors; no-op moves write nothing.
- Preserve occurrence IDs, historical predecessor links, required metadata,
  binding-governed paired effects, exact historical evidence where required,
  shared fixed-root support and unchanged inverse realizations. Reused IDs alone
  do not identify the same complete occurrence.
  A definitional reorder publishes a successor; graph-only edits retain source
  identity. Relabeling alone does not independently publish a successor.
- Refresh physical plans after conflicts and confirmed whole-call rollback using
  retained host intent and current saved evidence. Do not silently rebase semantic
  edits or replay an unknown-outcome attempt. Failure after any local write rolls
  back the whole local attempt under #834's delivered boundary.
- Validate unordered inverse descriptors and expose authoritative occurrence
  reads through the existing reference/SDK boundary. Preserve existing bootstrap,
  loader, and development-data workflows and explicit invalid-metadata handling.

### Grounding and validation

`core_types/src/smartlink/{types,codec}.rs` already handles occurrence IDs and
authoritative relationship maps. #897 extends those existing types/codecs with
required compact navigation fields before RC3 consumes them. Guest reference materialization currently
mints target references; Commit still has prepared paths with empty occurrence
property maps. Extend these consumers rather than duplicate storage infrastructure.

Tests cover transient → staged → saved reread, shuffled storage results,
negative/near-bound positions, exact midpoint arithmetic, every window/tie-break,
capacity failure before affected writes using synthetic inputs, measured
physical-link replacements, definitional/graph-only/no-op behavior, exact inverse
pairing and historical ID reuse, confirmed-abort retry, unknown-outcome fencing, malformed metadata, loader order, and SDK reads.
Verify hybrid inverse maintenance, scoped identity, compact metadata agreement
and coordinated activation. No Sequence-column UI, storage-native sort,
fractional/lexicographic rank type, general property bag, or CRDT work.

## Verification and delivery reporting

Use focused unit checks while developing, then relevant repository npm
format/check/unit entrypoints, hApp WASM validation, and bounded Sweettests.
Report unavailable checks. Tests must demonstrate observable contracts rather
than mirror helpers. Do not claim complete manual-order support in RC1/RC2.

Update each issue and this plan with actual delivery and temporary limitations.
#890 completes only after all units meet their acceptance criteria.
These are coherent delivery units, not a promise that each is exactly one PR.
