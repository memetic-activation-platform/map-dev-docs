# Holons Shared Objects Layer Design Spec (v0.1)

## Status

Proposed

## Purpose

The Holons Shared Objects Layer defines the runtime object model that is shared
across MAP host, guest, command, dance, query, loader, and SDK-facing execution
surfaces. It is the home for in-memory holon lifecycle semantics, transaction
staging semantics, relationship mutation intent, and commit-facing runtime
contracts.

For the broader architectural frame that relates this layer to integrity-layer
persistence, the reference layer, and typed core structs, see
`holon-layered-representation-design-spec.md`.

This spec is intentionally scoped to the shared runtime objects that determine
how holons move through transient, staged, saved, abandoned, and committed
states. It does not define persistence storage formats, descriptor schema
structure, command routing, or user-facing SDK ergonomics except where those
surfaces depend on shared object semantics.

## Layer Boundary

The Holons Shared Objects Layer owns:

- runtime holon variants such as `TransientHolon`, `StagedHolon`, and `SavedHolon`
- references to those runtime objects
- `HolonState`, `StagedState`, `SavedState`, and `ValidationState`
- `HolonCollection` and relationship map phase semantics
- nursery-held staged object state
- lifecycle accounting for governed mutations and assembled relationship changes
- controlled replacement of staged validation state and identity-only findings
- the commit-facing meaning of staged actions and relationship anchors

It does not own:

- Holochain entry or link storage mechanics
- descriptor schema definitions
- descriptor-owned semantic metadata such as `IsDefinitional`
- command, dance, query, or SDK-specific public API shape
- issue-specific implementation sequencing

Descriptors remain the semantic source of truth for relationship metadata. The
shared objects layer consumes descriptor metadata to classify runtime mutation
intent.

## Core Concepts

### HolonState

`HolonState` is an access-control state for a runtime holon object.

- `Mutable` means the object may accept write operations permitted by its phase.
- `Immutable` means the object may be read, cloned, committed where applicable,
  or abandoned where applicable, but may not accept ordinary writes.

`HolonState` is orthogonal to `StagedState`. A staged holon can be mutable while
it is being edited and immutable after it is committed or abandoned.

### ValidationState

`ValidationState` records the most recent descriptor-aware validation observation for the runtime
holon. It does not determine whether Commit validates the holon, creates a new holon node, updates
an existing holon node, or performs graph-only relationship persistence.

The canonical states are `NoDescriptor`, `ValidationRequired`, `Validated`, and
`Invalid`. `ValidationState` and `CommitValidationViolation` findings are runtime state of
`StagedHolon`; they are not persisted authored Holon content. Validation findings are stored
separately from operational `HolonError`s because a semantic rejection is an assessed outcome,
not a failure to assess. A mutation to properties,
relationships, descriptor selection, or an applicable descriptor/binding may mark a prior result
stale and return the affected staged holon to `ValidationRequired`.

`Validated` is not a validation cache and never allows Commit to skip a staged holon. Every Commit
validates the complete current Nursery and refreshes validation findings. Commit also
performs its aggregate Commit-local relationship pass before persistence, and that pass may mark
a holon `Invalid` even if a prior pass reported it `Validated`.

`holons_core` exposes one controlled operation that replaces a staged holon's validation state and
validation findings together after an assessment pass. Consumers must not update one without the
other or append new findings indefinitely. Operational errors are preserved independently.

### Validation Crate Boundary

Descriptor-aware validation is implemented in a separate WASM-safe `holons_validation` crate. The
dependency direction is:

- dependency-safe `CommitValidationViolation` identity and subject-path primitives live in
  `core_types`, below `holons_core`, so staged state can store findings without depending upward
  on the validator. They must not be placed in `integrity_core_types`, which remains
  descriptor-independent for PVL even though it owns `HolonError`;
- `holons_core` owns references, descriptor semantics, effective products, shared constraint
  parameters, configuration parsing, pure scalar evaluators, and controlled staged-outcome replacement;
- `holons_validation` owns Commit preparation and assessment, dispatch contracts, rule
  implementations, constraint dispatch and finding attribution, diagnostics and
  `CommitValidationReport`, deciding candidate outcomes and installing them through
  `holons_core`'s controlled replacement, and transient-contract validation;
- `holons_boundary` owns the wire projection. `StagedHolonWire` carries a serializable
  identity-only findings collection alongside its existing `validation_state`, kept separate from
  its operational `errors`. Bound runtime references must not appear in findings and therefore
  never cross this boundary; and
- guest Commit owns prospective relationship views, prepared persistence plans, execution of those
  plans, and response projection.

The required `holons_core` validation facade is intentionally narrow: effective targets with
provenance, effective constraint and binding accessors, subtype compatibility, property snapshots,
native value-kind checking, and controlled validation-outcome replacement. Validation must not
introduce a parallel reference, descriptor, mutation, or persistence surface.

### StagedHolon

A `StagedHolon` is a transaction-scoped runtime object held by the Nursery. It
can represent:

- a new holon that has never been persisted
- an existing holon cloned for possible update
- an existing holon used only as a graph mutation context
- a version-producing update to an existing holon
- a completed or abandoned staged object

Staging an existing holon is not itself a persistence obligation. It is a
statement of intent and a place to collect possible mutation intent. Commit work
is created only when an accepted mutation changes the staged action.

## StagedState Contract

`StagedState` is the action state machine for staged holons. It is not merely a
flag that a holon is in the Nursery. It tells commit what kind of action, if
any, is required.

Canonical staged action states:

| State | Meaning |
| --- | --- |
| `ForCreate` | A new holon will create a new persisted holon node during commit. |
| `ForUpdate` | An existing holon has been staged for possible update, but no commit-relevant mutation has occurred. |
| `ForUpdateGraphOnly` | An existing holon has only non-definitional relationship mutations. Commit performs graph writes without creating a new holon node version. |
| `ForUpdateNewVersion` | An existing holon has a version-producing mutation. Commit creates a new persisted holon node version. |
| `Committed(LocalId)` | Commit has completed for this staged holon and resolved the local relationship anchor. |
| `Abandoned` | The staged holon has been intentionally abandoned and will not be committed. |

If an implementation currently exposes a legacy `ForUpdateChanged` name, that
name denotes the same semantic role as `ForUpdateNewVersion`: an existing holon
has been changed in a way that requires a new persisted version. Runtime
contracts should converge on the semantic state names above.

## Mutation Triggers

State transitions should be labeled and implemented by trigger, not by effect.
The target state expresses the effect.

### Property Mutation

A property mutation means any accepted operation that adds, changes, or removes
a property value on an existing staged holon.

Property mutations are always version-producing for existing holons.

### Relationship Mutation

A relationship mutation means any accepted operation that adds or removes a
relationship occurrence, or changes the semantic order of an ordered
relationship collection, on an existing staged holon. Positional insertion and
movement are exposed through the
[WritableHolon ordered mutation contract](holon-layered-representation-design-spec.md#ordered-relationship-mutation-on-writableholon).

Changing numeric position labels without changing relative order is
representation maintenance; it does not independently trigger a new source
version. Such maintenance remains part of the relevant persistence work.

A validated move whose placement is already satisfied, including placement
before or after itself, introduces no relationship mutation. It preserves
collection state and the existing staged action, requires no position
relabeling or persistence work of its own, and does not undo earlier mutation
intent. The Reference Layer defines the required validation before recognizing
this no-op.

Relationship mutations must be classified by the relationship descriptor's
schema-backed `IsDefinitional` value:

- `IsDefinitional == true` means the relationship mutation is version-producing.
- `IsDefinitional == false` means the relationship mutation is graph-only.

Governed mutation APIs must resolve the relevant relationship descriptor before accepting
a relationship mutation that affects staged action. If the descriptor cannot be
resolved, or if `IsDefinitional` cannot be read, the mutation must fail loudly.
Governed APIs must not silently default either to graph-only or to version-producing behavior.

Ungoverned graph assembly skips targets already present and preserves lifecycle while writing.
After relationship assembly, producers account for net additions against the assembled contract.
Undeclared names preserve lifecycle and are rejected by Commit; other classification failures
are diagnosed and conservatively produce a new version to preserve version-bound state.
This assembly exception does not authorize relationships or bypass Commit validation.
Reattaching the same descriptor preserves the edge; changing `DescribedBy` is definitional.

Governed ordered `add_related_holons` follows the Reference Layer's
[bulk membership-add contract](holon-layered-representation-design-spec.md#ordered-bulk-membership-addition-on-writableholon).
With duplicates disallowed, targets already present and repeated input targets
do not themselves introduce mutation intent. A call that adds no occurrence
preserves the source's existing staged action. A call with actual additions
classifies those additions under `IsDefinitional` without moving existing
members.

For `ForCreate`, `IsDefinitional` does not decide whether a node is created. A
new holon creates a new node by construction. Descriptor metadata may still
matter for validation and relationship legality.

## StagedHolon State Machine

```mermaid
stateDiagram-v2
    state "Committed(LocalId)" as Committed

    [*] --> ForCreate: new_for_create / new_from_clone_model / stage_new_holon
    [*] --> ForUpdate: stage_new_version / stage_for_update

    ForCreate --> Abandoned: abandon_staged_changes
    ForCreate --> Committed: commit

    ForUpdate --> Abandoned: abandon_staged_changes
    ForUpdate --> ForUpdate: commit with no mutation
    ForUpdate --> ForUpdateNewVersion: property mutation
    ForUpdate --> ForUpdateNewVersion: relationship mutation, IsDefinitional == true
    ForUpdate --> ForUpdateGraphOnly: relationship mutation, IsDefinitional == false

    ForUpdateGraphOnly --> Abandoned: abandon_staged_changes
    ForUpdateGraphOnly --> Committed: commit
    ForUpdateGraphOnly --> ForUpdateGraphOnly: relationship mutation, IsDefinitional == false
    ForUpdateGraphOnly --> ForUpdateNewVersion: property mutation
    ForUpdateGraphOnly --> ForUpdateNewVersion: relationship mutation, IsDefinitional == true

    ForUpdateNewVersion --> Abandoned: abandon_staged_changes
    ForUpdateNewVersion --> Committed: commit
    ForUpdateNewVersion --> ForUpdateNewVersion: property mutation
    ForUpdateNewVersion --> ForUpdateNewVersion: relationship mutation

    Committed --> Committed: commit
```

## Transition Semantics

### ForCreate

`ForCreate` is entered when a new staged holon is created from a transient holon
or clone model whose result is intended to be a new holon rather than an update
to an existing persisted holon.

Commit creates a new holon node and resolves `Committed(LocalId)` to the new
node's local id.

### ForUpdate

`ForUpdate` is entered when a caller stages an existing holon for possible
update. This usually requires cloning the previous version into a transaction
editing context.

`ForUpdate` is only a statement of intent. If the caller does not make a
property mutation or relationship mutation, there is nothing to persist. Commit
must perform no node write and no graph write for that staged holon.

### ForUpdateGraphOnly

`ForUpdateGraphOnly` is entered when an existing staged holon receives at least
one relationship mutation whose descriptor has `IsDefinitional == false`, and no
version-producing mutation has occurred.

Commit must not create a new holon node version for this state. It must persist
only the relevant graph relationship changes and resolve `Committed(LocalId)` to
the existing source holon's local id.

### ForUpdateNewVersion

`ForUpdateNewVersion` is entered when an existing staged holon receives either:

- a property mutation
- a relationship mutation whose descriptor has `IsDefinitional == true`
- an assembly addition whose post-assembly classification fails for a reason other than an
  undeclared name, using the conservative fallback above

Commit creates a new persisted holon node version and resolves
`Committed(LocalId)` to the new version's local id.

Once an existing staged holon reaches `ForUpdateNewVersion`, later
non-definitional relationship mutations must not downgrade it to
`ForUpdateGraphOnly`. Definitional mutations dominate graph-only mutations.

### Committed(LocalId)

`Committed(LocalId)` records that commit has completed the staged action and
resolved the source local id to use for relationship persistence.

An unchanged `ForUpdate` candidate returns `NoAction` and remains `ForUpdate`; it never
transitions to `Committed` or appears in `SavedHolons` for that outcome.

The `LocalId` means:

| Source state before commit | `Committed(LocalId)` value |
| --- | --- |
| `ForCreate` | the new holon node id |
| `ForUpdateGraphOnly` | the existing/original holon node id |
| `ForUpdateNewVersion` | the new holon node version id |

Because `Committed(LocalId)` is the relationship anchor result, all relationship
persistence paths must consume a single resolved anchor rather than duplicating
source-selection logic.

### Abandoned

`Abandoned` is terminal for ordinary mutation. Commit skips abandoned staged
holons. Abandoning a staged holon makes it immutable.

## Relationship Mutation and Baseline Content

A staged clone may contain baseline properties and baseline relationship content
copied from a previous version so the caller can inspect and edit the holon
inside the transaction.

Baseline content is not itself write intent.

For update states, relationship persistence must be based on accepted staged
relationship mutations, not merely on every relationship collection present in
the editing snapshot. Otherwise a no-op update or graph-only update could
accidentally duplicate existing relationship writes or create a new version
without an accepted version-producing trigger.

### Canonical relationship mutation intent

Each staged source owns one canonical pending-change structure keyed by
relationship. An entry retains the saved semantic basis and the ordered log of
accepted mutations for that relationship. This replaces independently maintained
`touched_relationship_names` and target-set `PendingDelta` tracking. Touched
names, net additions/removals, and assessment summaries are derived products,
not separately updated sources of intent.

The normalized internal vocabulary covers addition, exact member removal, and
movement for ordered and unordered relationships. Addition records the target's
saved or transaction-local identity, a fresh occurrence ID when required, and
placement for ordered membership. Removal identifies the selected member;
movement identifies an existing occurrence and its destination. Relative
placements retain complete scoped anchor identities, not bare occurrence IDs,
mutable indices, numeric positions, or caller-bound handle objects. The owning
entry supplies the exact source and relationship; binding-governed target identity
plus the optional discriminator distinguishes the selected membership. Retain
an authored Lineage root independently of its selected runtime target version.
Public bulk-add and explicit-insert semantics are resolved before accepted changes
are recorded.

Runtime vectors represent the current value; the log represents accepted intent.
A successful mutation updates both consistently. Rejections and no-ops add no
entry. Retain operation order; cancellation can eliminate final persistence
differences without requiring intermediate writes. New occurrence IDs are
assigned once and retained through transport, assessment, and retries.

The saved basis captures membership and semantic relative order needed to
validate replay. Prepared positions, physical link IDs, and exact storage
operations are rebuildable products of Commit preparation. Retained host intent
and assigned occurrence IDs survive a confirmed whole-call rollback; provisional
guest publication and execution progress do not. A retry rebuilds the physical
plan from the retained pre-call work and current saved evidence. Successful
completion follows the normal transaction lifecycle. An unknown persistence
outcome fences mutation and resubmission rather than authorizing replay.

After a source-chain conflict, Commit refreshes the authoritative basis and
prepared physical identities. Unexplained membership or relative-order changes
in a touched collection produce an explicit conflict instead of silent rebasing.
Numeric relabeling alone is not a semantic conflict. Confirmed rollback leaves
no persisted prefix to recognize or resume. Matching a target alone does not
establish a successful prior attempt or resolve an unknown outcome.

New-source creation publishes the complete assembled collection value rather
than reconstructing transient assembly history against a saved source. Ordinary
collection hydration, copying, and initial staging do not themselves record
accepted update intent. The scoped ordered adapter has no independent log.

## Relationship Collection Representation

Core collection occurrences are represented by direct SmartLinks and aligned
runtime occurrence IDs, not intermediate membership holons. Computed projections,
per-result supporting-context bindings and configured Command affordances are
future domain-modeling capabilities rather than requirements of this collection
representation. Their future result carriers do not replace the common
relationship/query collection contract defined here.

`HolonCollection` retains direct target references as its members. Runtime
occurrence identity is collection-owned and stored in a parallel vector:

```rust
pub struct HolonCollection {
    state: CollectionState,
    members: Vec<HolonReference>,
    occurrence_ids: Option<Vec<OccurrenceId>>,
    keyed_index: BTreeMap<MapString, usize>,
}
```

`occurrence_ids` is present when `IsOrdered` or `AllowsDuplicates` is true,
and when paired inverse realization requires shared occurrence identity under
the storage contract. When present, it has exactly the same length as `members`:
`occurrence_ids[i]` discriminates the occurrence targeting `members[i]` within
its source/relationship scope. The discriminator alone need not be unique
within the collection. Identity uses exact source + relationship + binding-governed
target anchor + discriminator. The target anchor is an exact version for Version
binding or a normalized root for Lineage binding. Historical exact inverse members
with different exact version targets may reuse IDs. For an empty identity-bearing collection the
vector is present and empty. An unordered, duplicate-free collection without
a paired identity requirement has no occurrence-ID vector.

For an ordered relationship, the order of `members` is the runtime semantic
sequence. Saved reads validate and sort authoritative `SequencePosition`
metadata before populating both vectors in matching order. Persistence translates
the runtime sequence back into valid positions under the relationship ordering
contract. An unordered collection's vector order has no semantic significance.

Insertion, removal, movement, sorting during materialization, filtering during
phase transfer, and cloning must transform both vectors together. Moving an
occurrence retains its ID; genuinely adding an occurrence assigns a new ID.
Phase transfer and successor publication preserve discriminators for surviving
occurrences. An independent source clone creates new memberships with fresh
discriminators; the runtime must distinguish that operation from staging a
successor or copying a view of the same collection. Commit retries reuse assigned IDs.

`keyed_index` continues to index `members`; structural edits must update or
rebuild it. It is not occurrence identity and cannot distinguish repeated
targets. A failed mutation must not leave the two vectors or key index
misaligned. Target uniqueness is enforced independently of distinct IDs when
duplicates are disallowed.

This representation introduces neither occurrence holons nor membership
metadata on `HolonReference`. A reference remains a reference to its target,
and ordinary reference cloning does not copy collection provenance. Saved
position values and exact physical link identities needed for incremental
graph persistence belong to its persistence basis, not to the target reference.

### Concrete collection API

`HolonCollection` is the common runtime collection representation for
relationship maps and inflated query collection views. Collection reads and
invariant-preserving primitives are inherent methods on this concrete type.
The standalone `TransientCollection` struct and `HolonCollectionApi` trait are
removed from the target runtime API, including their exports. A transient
collection holon, a `TransientRelationshipMap`, and a `HolonCollection` with
`CollectionState::Transient` remain distinct concepts; removing the standalone
struct does not remove any of them.

Existing target iteration, count, indexed lookup, and keyed lookup retain
their common collection behavior through the restricted public read surface
below. Occurrence-aware reads supplement target
reads rather than replacing `HolonReference` values with occurrence objects.
Identity-aware construction and mutation distinguish newly added membership
from preserved membership loaded from storage or transferred across phases.
Every construction, filtering, and reconstruction path must preserve or
validate the parallel-vector invariant. A target-only primitive must not
silently discard IDs or bypass required identity allocation.

Raw mutable target iteration and unrestricted mutable access to the backing
vector are not public mutation surfaces: replacing a target through those
paths could invalidate occurrence association and key indices. All structural
changes use checked primitives. Positional mutations remain source-bound
operations on `WritableHolon`, with descriptor interpretation, access checks,
lifecycle classification, and accepted mutation intent owned by the source.

### Restricted Reference Layer collection reads

Public named relationship reads, including freshness-hint variants, return a
`HolonCollectionHandle` with a private shared collection lock and collection
scope. Cloning the handle shares its read capability. Its `read()` operation
returns a restricted read guard exposing target iteration, count, indexed/keyed
lookup, and occurrence-aware reads. Its explicit `snapshot()` operation copies
membership, IDs, and required collection metadata into a detached value.
Neither the handle nor guard exposes a write lock, raw-lock conversion, or
`Deref` to `HolonCollection`. A copied target reference retains its ordinary
target access semantics; the collection read capability grants no source
membership mutation authority.

`all_related_holons()` continues to return `RelationshipMap`. Public map lookup
and iteration return the same restricted collection handles rather than raw
`Arc<RwLock<HolonCollection>>` values. Iteration retains its owned sequence of
name/handle pairs so consumers can sort entries without changing the map.
Both ordinary related_holons / all_related_holons and stored_related_holons /
all_stored_related_holons use this restricted public surface. Stored reads bypass evolutionary
selection; ordinary staged reads resolve saved Lineage-bound targets while retaining authored
anchors and unsaved targets. The internal stored-evidence FetchedRelationship carrier supplies
navigation facts to cache/validation consumers; this does not expose every SmartLink field through
public collections. Mutation matching follows descriptor target binding, independently of current
selection, and occurrence handles retain the accepted authored scope even when their displayed
exact target is a selected successor.

Raw lookup through `ReadableRelationship`, staged/transient backing fields,
constructors accepting raw shared locks, and other public map paths must not
provide an alternate route to the source's mutable collections. Raw access and
mutation helpers remain internal. Cross-crate wire binding and guest
materialization use checked construction/export paths rather than public
backing fields. Owned snapshots may be inspected or copied without conferring
write access to the original source.

The internal collection storage and lock topology remain unchanged. Transient
and staged all-related reads preserve their detached-copy behavior; saved
reads preserve existing cache sharing, freshness, and materialization policy.
The map's names are those returned by that read; neither handles nor iteration
promise automatic fresh retrieval or an atomic snapshot across all relationships.
Existing absence/empty-collection distinctions remain intact.

All structural source edits remain on bound `WritableHolon` operations, which
perform access checks, apply descriptor policy, update runtime values, and
record accepted intent. Removing the collection trait does not broaden these
public mutation capabilities. `HolonCollectionReference` in QueryCore continues
to identify a collection holon; it is distinct from this restricted read handle.

### Scoped OrderedCollection adapter

Order-specific behavior is implemented by a scoped adapter over an existing
`HolonCollection`:

```rust
pub(crate) struct OrderedCollection<'a> {
    collection: &'a mut HolonCollection,
}
```

The adapter borrows the collection for the duration of a controlled operation;
it owns no second collection, member vector, key index, or occurrence-ID vector.
Relationship maps retain the existing `HolonCollection` and shared lock storage
internally; public Reference Layer reads expose the restricted handles above.
Query operand/result identities do not become owning ordered wrappers.

The source mutation path acquires access to the collection, establishes the
effective ordered declared-relationship policy, and validates occurrence-ID
alignment before constructing the adapter. `CollectionState::Transient` alone
does not establish orderedness or write authority. The adapter resolves
complete scoped occurrence identities to indices, interprets placement, detects
no-op moves, and applies insertions and moves while preserving member/ID alignment and the key
index. It also supplies pure position-assignment and local-renormalization
planning over a provided saved basis. It does not fetch SmartLinks or persist
changes.

The source records accepted changes through its canonical pending-change
mechanism. The adapter does not introduce a second mutation log, classify
`IsDefinitional`, or bypass the transaction lifecycle. Runtime value changes
and their accepted intent must remain consistent on success and failure.

### Cloning, cache materialization, and wire projection

Ordinary collection copies, phase transfer, and successor publication preserve
surviving discriminators within the appropriate exact-source scope. Independent
source clones allocate fresh membership discriminators while preserving targets
and order. A phase transfer that excludes members excludes their IDs at the same indices. It
rebuilds key indices from actual retained member positions, including keyless
members. Saved-cache sealing and reference materialization retain aligned
occurrence IDs and semantic order rather than reconstructing targets alone.

Collection wire projections include the optional occurrence-ID vector alongside
state, target references, and key indices. Binding and rebinding validate
length alignment, complete binding-governed scoped occurrence identity, and key-index bounds;
reused ID values with different target anchors are valid. Descriptor-aware
conformance additionally checks when IDs are required. They preserve supplied
IDs across transfer and resubmission rather than regenerate them. Runtime
ordered adapters and bound opaque occurrence handles are not serialized as
collection data. SDK target iteration and target equality remain unchanged;
occurrence-aware access is provided separately at the collection boundary.

Query operators that create a new result collection create new membership,
distinct from cloning an existing source collection. Their identity and order
contract is defined by the
[query collection materialization boundary](../map-queries/storage-grounded-query-architecture.md#query-collection-materialization-and-occurrence-identity).

## Relationship Occurrence Handles

Relationship-backed collections expose their members as occurrences through
opaque Reference Layer occurrence handles. Each handle identifies one member
within its source relationship collection and provides access to that member's
target reference and supported occurrence identity/order information. Internal
navigation flags and root facts remain in the fetch/cache/validation path rather
than becoming a public view of every physical SmartLink field. It is not itself a
holon, a physical SmartLink reference, or a numeric sequence position.

Callers use the same handle model regardless of `AllowsDuplicates`. They do
not construct target-based versus ID-based selectors or inspect duplicate
policy to choose an insertion anchor or move subject. The runtime resolves
the handle using the relationship's existing identity contract:

- when `IsOrdered` or `AllowsDuplicates` is true, or paired realization
  requires shared identity, the occurrence carries its `OccurrenceId` in the
  parallel vector; all ordered insertion anchors and move subjects use this
  identity regardless of duplicate policy;
- otherwise, unordered duplicate-free membership uses descriptor-governed
  semantic target identity, including target binding.

The handle is scoped to the source relationship collection from which it was
obtained. It grants no independent write authority; ordinary bound-reference
access and lifecycle rules still apply. Resolution must reject an anchor or
move subject that is absent, ambiguous, or belongs to another source
collection. Failure must not silently become an append or select another
occurrence with the same target.

Moving or renormalizing a surviving occurrence preserves its handle identity
within that bound collection. Neither a changed `SequencePosition` nor a new
physical `SmartLinkId` creates a new semantic occurrence. Removing an
occurrence invalidates its handle; a subsequent addition must not silently
rebind that handle to the new occurrence, including in a duplicate-free
collection. Runtime handle validity is distinct from persisted member identity.

The aligned vectors preserve occurrence association across reads,
transient/staged mutation, cloning, and Commit preparation. A target reference
alone does not identify a duplicate occurrence or provide a positional mutation
anchor. The handle resolves complete
source/relationship/binding/target-anchor/discriminator context to its current
vector index; neither the ID alone nor the index is standalone identity. Lineage
selection may return a newer applicable exact target without changing the stored
root anchor or semantic occurrence. Handles and retained operation anchors must
preserve that authored identity rather than substitute the selected version for
the stored root. Historical Version-bound inverses retain exact target context;
approved fixed Lineage-bound inverses retain their shared-root semantics.

Bound occurrence handles remain runtime objects. Command and SDK exposure
must follow the established bind-at-ingress and project-at-egress boundaries;
bound runtime handles are not serialized directly into transport or persisted
in SmartLinks. The underlying `OccurrenceId` is persisted according to the
ordering, duplicate, and paired-realization rules above.

## Relationship Anchoring

Commit must expose exactly one resolved source `LocalId` for relationship
persistence for each staged holon that has relationship work to perform.

The source anchoring rule is:

| Staged action | Node persistence | Relationship anchor |
| --- | --- | --- |
| `ForCreate` | create new node | new node `LocalId` |
| `ForUpdate` | none | none |
| `ForUpdateGraphOnly` | none | existing/original `LocalId` |
| `ForUpdateNewVersion` | create new version | new version `LocalId` |
| `Abandoned` | none | none |
| `Committed(LocalId)` | already resolved | contained `LocalId` |

Forward and inverse `SmartLink` persistence must use the same resolved
relationship anchor. Inverse persistence must not independently infer a source
from stale staged state.

Target identity is resolved separately for every Commit invocation:

- A staged target with `Committed(LocalId)` resolves to that committed identity.
- A staged target accepted as `NoAction` in the same invocation resolves to its versioned source
  id. The invocation records that accepted anchor without changing the target's lifecycle or
  weakening ordinary `holon_id()` semantics.
- An uncommitted create or an abandoned target remains an error; staging alone supplies no
  persisted target identity.

## Invariants

- `ForUpdate` represents intent to update, not a persistence obligation.
- Property mutations on existing holons are always version-producing.
- Relationship mutations on existing holons are classified by descriptor-backed
  `IsDefinitional`.
- `IsDefinitional == true` relationship mutations are version-producing.
- `IsDefinitional == false` relationship mutations are graph-only unless the
  staged holon has already become version-producing.
- Version-producing mutations dominate graph-only mutations.
- A staged holon must never downgrade from `ForUpdateNewVersion` to
  `ForUpdateGraphOnly`.
- Governed relationship classification failures are errors. Assembly accounts for net additions
  after relationship assembly; undeclared names preserve lifecycle, while other failures use a
  logged, conservative new-version fallback (§Relationship Mutation).
- Reattaching the same descriptor preserves the `DescribedBy` edge. Attaching a
  different descriptor is a definitional mutation and produces a new version of an
  existing staged holon.
- Commit source anchoring must be centralized and shared by all relationship
  persistence paths.
- Baseline relationships copied into a staged update context are not themselves
  relationship write intent.
- `NoAction` retains `ForUpdate` and supplies only an accepted saved target anchor for that
  invocation, not a new `SavedHolons` result (§Relationship Anchoring).
- Validation state and identity-only findings are replaced atomically and remain separate from
  operational errors.

## Related Specs

- [MAP Transaction Model](../transaction-model-v1.1.md)
- [Runtime Descriptor Subsystem Design Spec](../core-runtime/descriptors/descriptors-design-spec.md)
- [Relationship Occurrence Persistence Design Spec](../transactions/relationship-persistence-design-spec.md)
- [Relationship Constraints Design Spec](../type-system/relationship-constraints-design-spec.md)
