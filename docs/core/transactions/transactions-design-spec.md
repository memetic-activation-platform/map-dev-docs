# MAP Runtime Transaction Design Specification

> **Status: Draft — reverse-engineered from current architecture and implementation.**
>
> This specification defines MAP runtime transaction semantics. It does not define the Commands IPC contract, structural undo/redo, crash-recovery persistence, or a future persistent transaction-record/audit model.

## 1. Purpose and document boundaries

This specification owns:

- `TransactionContext` as the runtime transaction-scoped execution surface;
- transaction ownership of transient and staged state;
- public versus private transaction contexts;
- `TxId` registration and lookup semantics;
- Space-scoped saved-reference reads and restricted cache-read frames;
- host/guest projection of transaction state;
- semantic clone versus raw staging transfer; and
- the boundary between local transaction coherence and distributed consistency.

Related documents own adjacent concerns:

- [MAP Commands Specification](../commands-and-runtime/commands.md) owns TypeScript-to-host IPC, wire/domain binding, command scope, and command lifecycle enforcement.
- [Structural Experience-Level Undo / Redo Specification](../commands-and-runtime/struct-exp-undo-redo.md) owns transaction-scoped editing history, checkpoints, redo, and crash-recovery snapshot semantics.
- [Relationship Occurrence Persistence Design Spec](relationship-persistence-design-spec.md) owns declared/inverse relationship commitment and persistence semantics.
- Descriptor and relationship-conformance specifications own schema inheritance, declared/inverse classification, and relationship policy semantics.
- A future transaction-record/audit specification will own durable transaction-history holons, if MAP introduces them.

### Lifecycle consumers and security

[Client Security](../security/map-client-security-design-spec.md) owns caller authority and credential lifecycle. Lifecycle consumers such as Agent Spaces identify their required effects and domain completion predicates; shared transaction/persistence contracts own reliable commitment, write authority, conflicts and interruption/retry behavior. A runtime TxId, process-local state or successful transport response is not durable acquisition evidence. No general transaction journal or new transaction mechanism is implied by a lifecycle consumer. Acquisition consumes the shared atomic Commit, abort-classification and OutcomeUnknown contracts below; it introduces no separate domain-specific rollback subsystem. General unknown-outcome recovery remains open and deferred.

## 2. Core runtime model

A `TransactionContext` is MAP’s transaction-scoped execution surface. It owns the mutable runtime state needed to execute one bounded unit of work:

    TransactionContext
      TxId
      lifecycle state
      host commit-ingress guard
      bootstrap-provisioning authorization
      Space manager
      Nursery
      TransientHolonManager

Runtime mutation, staging, validation, and commit must flow through `TransactionContext`. MAP must not introduce parallel mutation, lookup, or commit surfaces that bypass the Reference Layer and transaction lifecycle policy.

A transaction establishes local semantic coherence over its available read basis. It does not establish a globally serializable DHT snapshot.

## 3. Scoped state and reference binding

| Runtime state or reference | Scope | Owner |
| --- | --- | --- |
| `TransientHolonManager` | Transaction | One `TransactionContext` |
| Nursery | Transaction | One `TransactionContext` |
| `TransientReference` | Transaction | Its owning transient manager |
| `StagedReference` | Transaction | Its owning Nursery |
| Holons cache | MAP Space | Its `HolonSpaceManager` |
| `SmartReference` | MAP Space | Its `SpaceReadHandle` |

`TransientReference` and `StagedReference` are transaction-bound because their referenced holons can be dereferenced only through the pools of their owning transaction.

`SmartReference` is Space-bound, not transaction-bound. It resolves immutable saved holons and cacheable relationship state through a `SpaceReadHandle`.

Ordinary reference operations remain self-resolving. Callers must not pass transaction contexts into ordinary reference reads or writes merely to compensate for reference binding.

### 3.1 Reference Layer capability matrix

`HolonReference` is the ordinary caller-facing handle. It dispatches an
operation to its transient, staged, or saved reference variant without making
the caller branch on backing lifecycle state. Bound runtime references do not
cross a transport boundary directly; wire values are bound to references at
ingress and runtime results are projected at egress.

| Capability | `TransientReference` | `StagedReference` | `SmartReference` |
| --- | --- | --- | --- |
| Resolution owner | Owning transaction's `TransientHolonManager` | Owning transaction's Nursery | Owning MAP Space's `SpaceReadHandle` |
| Ordinary holon and property reads | Yes | Yes | Yes; immutable saved state is resolved through the Space cache/read path |
| Named relationship read | Yes; reads the transaction-local authored relationship map | Yes; reads the transaction-local authored relationship map | Yes; definitional declared membership may use the Space cache, while non-definitional and inverse membership is read fresh |
| All-relationship read | Yes; transaction-local authored map | Yes; transaction-local authored map | Yes; combines the same eligibility policy for each available outbound relationship |
| Property and relationship mutation | Yes | Yes, subject to lifecycle and descriptor policy | No; saved state is immutable |
| Stage or commit directly | No; it may be supplied to `stage_new_holon` | Commit candidate only; it is already staged | No |
| Supply a clone model | Yes; preserves in-progress authored state without requiring a descriptor | Yes; preserves in-progress authored state without requiring a descriptor | Yes; requires a descriptor and copies only declared relationships |

Semantic cloning is not an ordinary reference mutation. The destination
`TransactionContext` owns transient allocation and invokes the source
reference only to produce its phase-specific clone model. The detailed clone rule
is specified in [§8](#8-semantic-cloning-and-staging).

The relationship-read rows are read-policy statements, not authoring policy.
Direct relationship authoring uses the source's effective declared contract.
Inverse relationship occurrences are materialized by Commit from declared
relationship persistence; they are not independently authored input.

## 4. Public and private transactions

### 4.1 Public transactions

A public transaction is manager-addressable: another component may later resolve its `TxId` to resume, mutate, commit, recover, or otherwise coordinate that specific transaction.

Public transactions are registered in the owning Space’s `TransactionManager`.

Use a public transaction when:

- a client command later identifies the transaction by `TxId`;
- an ordinary host/guest dance session reconstructs the transaction by `TxId`;
- the transaction may outlive the immediate call stack; or
- later lifecycle work may independently address that transaction.

Public constructors are:

    TransactionManager::open_public_transaction(...)
    TransactionManager::open_public_transaction_with_id(...)

### 4.2 Private transactions

A private transaction is a bounded internal execution frame. Its context is passed directly through one operation and cannot later be retrieved by `TxId`.

Private transactions are not registered in the `TransactionManager`.

A private transaction still has a `TxId` for tracing, diagnostics, and dance-envelope correlation. Its `TxId` is not a lookup capability.

Use a private transaction when:

- its context is passed directly to all participating operations;
- it cannot be resumed, committed, or externally mutated later;
- it exists only for a bounded internal operation; and
- it is discarded when that operation completes.

The initial private use case is restricted saved-cache resolution:

    TransactionManager::open_private_restricted_cache_read_transaction(...)
    TransactionManager::open_private_restricted_cache_read_transaction_with_id(...)

## 5. Saved-reference resolution and cache-read frames

A `SmartReference` resolves saved state through its `SpaceReadHandle`.

On a cache hit, the Space cache returns the immutable saved holon or eligible relationship collection.

Saved-holon reads check the holon cache before creating a private restricted cache-read transaction; a cache hit requires no frame. Named and all-relationship reads currently create a fresh private restricted frame before consulting the relationship cache, including on cache hits. These frames remain unregistered. A frame may create transient request and response holons needed by the ordinary dance path, but it may not stage or commit changes.

A restricted cache-read frame:

- does not borrow another transaction’s Nursery;
- does not borrow another transaction’s transient manager;
- does not mutate staged state;
- is not registered or externally addressable; and
- is dropped when its read completes.

This permits reuse of the normal host/guest dance path without exposing or modifying arbitrary in-flight public transaction state.

### Space-owned lineage registry transaction

The Space separately retains a dedicated long-lived transaction owning the transient
Lineage Registry holon. This is distinct from public domain transactions, private cache-read
frames and the Session's descriptor-registry transaction. References preserve their owning
resolution context. Existing multi-owner serialization/binding transports its state alongside
an executing domain/read transaction and hydrates returned state into the same owner without
mixing pools. Domain completion, archival and descriptor Session reset do not end its lifetime;
Space runtime teardown does. Registry maintenance does not invoke Commit or publish this state.

Domain Commit responses already supply evidence for targeted invalidation of impacted lineages,
after successful persistence. Confirmed rollback adds no persisted effects; unknown outcomes require conservative handling. Unaffected entries survive. Lazy resolution, freshness
and guarded concurrent updates follow the [Holon Evolution contract](../architecture/holon-evolution-design-spec.md).
No additional public lifecycle, invalidation manifest or whole-registry reset is introduced.

### 5.1 Agent-session derived-state ownership

A Session is one agent's runtime context within a HolonSpace and spans public
transactions. It owns the EffectiveHolonDescriptor registry and strongly retains
a restricted derived-state transaction for saved-schema results. The persistent
HolonSpace may be shared by agents; its runtime proxy is not the semantic owner
of their adopted schema views. Public transaction disposal, archival, Commit,
undo/redo, and recovery do not dispose this transaction.

The retained transaction permits saved reads, transient construction, and
sealing; it prohibits staging, persistence, Commit, and public mutation ingress.
It is not an ordinary recoverable public transaction. Explicit session teardown
ends access and must reclaim ownership cycles and managed construction envelopes.
Private cache-read frames remain unregistered and operation-bounded.

Registry selection uses exact saved type identity, isolated by session and space.
Self-resolving references carry the real owner's identity across boundaries;
a caller's public transaction does not adopt the retained transient into its own
pool. Staged/candidate schema projections remain transaction/assessment local.
The [descriptor contract](../core-runtime/descriptors/descriptors-design-spec.md#147-participation-in-the-space-session)
owns coordination, failure/retry, explicit adoption, and immutable old handles.

## 6. Host/guest transaction projection

Dances may project transaction-scoped transient and staged state between host and guest when the invoked work requires it.

For an ordinary public transaction:

1. The initiating side identifies the public transaction by `TxId`.
2. The receiving side binds or reconstructs the corresponding public context.
3. Staged and transient pools are projected through the dance boundary as required.
4. The response projects resulting transaction-scoped state to the caller.

For a private restricted cache-read transaction:

1. The host creates a private restricted frame.
2. Its `TxId` is carried only for dance correlation.
3. The guest creates a matching private restricted frame directly from the envelope.
4. Only that frame’s transient request/response state is projected.
5. Neither side registers the frame or exposes it for subsequent lookup.

The detailed dance protocol, wire types, and command ingress behavior remain owned by the Commands and Dances specifications.

Session-derived transactions use the same normal project/bind machinery while
preserving their retained owner. Public ingress must not reinterpret a
session-owned TemporaryId under a public TxId or weaken cross-transaction checks.
Guest execution remains request-local; the host session retains returned state.

## 7. Lifecycle and operation policy

Transaction lifecycle policy distinguishes public work, operation-bounded cache
reads, and session-retained derived work as specified in §5.1.

| Operation class | Public transaction | Private restricted cache-read transaction |
| --- | ---: | ---: |
| Read saved holon or relationship | Yes | Yes |
| Create or update transient request/response holon | Yes | Yes |
| Stage holon | Yes | No |
| Mutate staged holon | Yes | No |
| Validate commit candidates | Yes | No |
| Commit | Yes | No |
| External host mutation ingress | Yes, while permitted | No |

Commit closes nursery work, not the retained transient pool. Transient allocation,
lookup by base or versioned key, and transient-pool counting remain available on
a committed context until disposal. This supports retained presentation and
request/response state without reopening staging or commit operations. Disposal
ends transient-pool access. General transaction-state lookups remain subject to
their open-transaction policy; saved references continue to resolve through their
Space-owned read capability.

### Commit outcomes and resubmission

Each local Commit persistence attempt uses one normal-order Holochain zome call. After semantic
validation, all node, relationship, paired local inverse and index writes succeed together or the
call aborts and none of that attempt's writes persist. Earlier successful calls are unaffected;
this is neither distributed atomicity nor atomic DHT observation.

| Outcome | Persistence and retained work |
| --- | --- |
| Rejected | Blocking semantic findings; no persistence. Return findings and staged work for correction. |
| Complete | The local call's full write set passed final Holochain validation and persisted. Adopt returned state. |
| Confirmed rollback | Propagate persistence failure through the outer ExternResult error boundary. Retain the host's pre-attempt Nursery and transient pools; resubmit Commit in the same open transaction. |
| Unknown outcome | Publication cannot be established. Transition the host transaction to OutcomeUnknown; preserve available pre-call work for inspection, but prohibit retry and further durable mutation. |

Do not catch persistence failures and return a successful envelope carrying Incomplete or another
error payload: that permits Holochain to commit the actions already assembled. Provisional guest
Committed markers and saved IDs do not establish publication before the whole call succeeds.
A confirmed abort adopts no guest pools, provisional IDs, Commit progress or cache products.
Typed operational errors must preserve confirmed rollback versus transport uncertainty. The old
successful Incomplete response with a persisted prefix is superseded intended behavior, not a
second retry protocol; its runtime replacement is tracked in the implementation plan.

### OutcomeUnknown lifecycle

OutcomeUnknown is a non-retryable transaction lifecycle state, distinct from Open, Committed
and Disposed. Enter it when a persistence-capable invocation may have executed but its outcome
cannot be established. Known-not-executed requests and confirmed MAP aborts do not enter this
state. A generic read failure alone is not an unknown Commit outcome.

Retain available host pre-attempt Nursery/transient state and diagnostics for read-only inspection.
It describes attempted work, not proof of saved or unsaved status. Block further staging, staged
mutation, direct durable mutation, Commit, LoadHolons and equivalent persistence dispatch through
all entry paths, including ordinary references and generic dance ingress. Undo/redo cannot make
that work eligible for publication. Allow inspection and explicit disposal; disposal discards
retained local state without undoing possible saved writes or resolving their outcome.

Do not automatically reopen the transaction, resubmit its work, adopt a late guest snapshot or
present it as Committed. Ordinary continuing work uses a new transaction with fresh saved reads;
that does not authorize replaying unknown creations or prove a keyless creation is absent.
Conservative cache/registry invalidation still applies where publication may have occurred.
Bootstrap with an unknown result fails closed rather than allocating another Space or rerunning
the load solely because a response was lost.

A panic, cancellation or loss of the Tauri/host request path after possible dispatch also leaves
the Commit outcome unknown unless independent completion/abort evidence is available. An IPC
failure does not establish conductor rollback. A host panic may occur after conductor publication,
or after the host has received completion but before the UI receives it. Classify by the last
established persistence evidence, not by the presence of a panic alone.

Inspection preservation applies while the owning host state survives. In-memory OutcomeUnknown
and pools do not survive process termination by themselves. Non-retryability is a safety boundary,
not a complete user recovery contract: restart detection, durable recovery evidence and a guided
way to determine publication remain separate unresolved recovery concerns. Do not claim those
capabilities from a lifecycle flag or require the person to infer success from an error message.

### Confirmed rollback and error classification

Classify persistence outcomes before reducing conductor errors to generic runtime error text.
A demonstrated pre-dispatch failure, or an explicit response rejecting authentication/authorization
before the Commit function executes, is known not to have executed the Commit. This is distinct
from rollback of an attempted Commit; neither classification implies the underlying error is
transient or authorizes bypassing admission checks.

After execution begins, only a verified MAP abort payload propagated through the actual outer
guest error boundary establishes confirmed rollback. Generic conductor InternalError or
RibosomeError categories do not establish it. InvalidCommit and source-chain conflict errors
are not dedicated external wire variants in the inspected conductor path; do not classify them
by parsing human-readable Holochain error text. Without separately established proof, classify
them conservatively as unknown. A response lost, closed, timed out, malformed or unusable after
submission is likewise unknown. A missing socket detected before submission is known not sent;
a socket closing in flight is not evidence of that condition.

The MAP abort payload has an explicit discriminator and format version and carries the underlying
HolonError plus the failing candidate's transaction-local temporary identity when applicable.
Non-candidate orchestration failures may omit that identity. It is an error-channel diagnostic,
not a successful response, staged-pool snapshot, admission record or saved identity. It is emitted
only when the outer Commit/LoadHolons invocation actually aborts before local publication; a
nested/caught failure or post-publication diagnostic cannot claim rollback of the outer call.
Correlate it with the failed invocation using the existing request context. Preserve its identity
through conductor/client wrapping and classify it before generic error mapping. An unknown or
malformed payload/version must not become confirmed rollback; arbitrary substring matches in
error prose are not a discriminator. The payload does not authorize retry after response loss.

The conductor may reduce guest errors to a string-bearing InternalError rather than RibosomeError.
Do not require either variant as the sole carrier or treat either whole category as safe. The
recognizable MAP payload must survive the actual error round trip; if it cannot be identified
unambiguously, retain the unknown classification. No conductor protocol extension is required
by this contract. Final conductor validation may still abort the call without a recognizable
MAP payload; storage rollback and the host's ability to prove it are separate facts.

LoadHolons retains its built-in Commit in the same call. After confirmed rollback, rerun the load
from the same prepared input and host pre-call context, including the same designated Space.
No pre-persistence guest Nursery snapshot is shipped back merely to resume failed persistence.
Guest-local temporary/provisional IDs may change because the failed attempt published nothing.
Validation rejection still returns staged findings for correction; a successful load adopts its
returned state. Never rerun automatically on an unknown outcome or provision another bootstrap
Space as part of retry. The existing host's staged keyless Space remains designated.


The host commit-ingress guard prevents external request mutations from racing in-flight commit ingress. It is a host-concurrency guard, not a general distributed-isolation mechanism.

`bootstrap_provisioning` is a narrowly scoped host-authorized exception for first Core Schema Space provisioning. It does not relax ordinary transaction or reference invariants outside that bootstrap operation.

Command-specific lifecycle enforcement is specified by the Commands specification.

## 8. Semantic cloning and staging

Semantic cloning is destination-transaction-owned:

    TransactionContext::clone_holon(&source)

The destination context creates the resulting transient holon. The source reference supplies a `HolonCloneModel` through its variant implementation; `HolonReference` delegates without imposing shared descriptor policy.

A source may be saved, staged, or transient and may originate in another transaction. The resulting clone belongs to the receiving transaction. The clone operation imposes no source/destination space-equality check; that absence does not establish support for direct foreign-space references, cross-space import, or transport.

Multi-space operation is not currently supported. Under the speculative mirror design, externally owned holons would be represented in a receiving space by local mirrors, rather than existing there directly. Cloning those mirrors remains unspecified. Copied relationship references retain their runtime bindings; clone construction does not relocate their targets.

`SmartReferenceWire` projection omits the originating runtime space binding. An unqualified `HolonId::Local` is interpreted in the receiving space on binding; it is not a space-qualified locator. The current conversion does not detect foreign-space mismatches and must not be understood as a cross-space transport contract.

Clone-model construction preserves version, original identity, and authored properties, and excludes validation outcomes, staging metadata, and commit metadata. Relationship handling depends on the source phase:

- `TransientReference` and `StagedReference` preserve their current authored relationship state without requiring a descriptor. In-progress holons may precede their descriptors during bootstrap; downstream validation and relationship persistence constraints still apply.
- `SmartReference` requires a described saved source and copies only effective declared relationship collections, including both definitional and non-definitional declared relationships. It omits inverse collections exposed by saved-state navigation. Clone inclusion and cache eligibility are separate policies.

No separate ungoverned clone API or alternate state representation is required. This phase distinction does not authorize direct inverse relationship authoring.

Staging is different. Transient-to-staged transfer preserves authored transient input, including incomplete or invalid input, so Commit validation can diagnose it. Staging is not semantic cloning.

Loader assembly may use ungoverned staged relationship writes while the import's own descriptor contracts are incomplete. Before any candidate node or relationship is persisted, Commit assesses every live candidate against the completed graph. It resolves each candidate's descriptor once for validation, then requires every nonempty authored relationship collection to be licensed by that descriptor's effective declared relationship contract. Inverse names and unknown names both produce blocking `RuleViolation` findings with code `UndeclaredRelationship`; no target-descriptor lookup or materialized inverse-index inference participates. Empty collections are ignored. Missing or ambiguous descriptors retain the existing `NoDescriptor` finding. Other contract-resolution errors abort assessment without installing partial outcomes.

Any blocking finding rejects the entire persistence-candidate set before writes. Removing the offending occurrences allows a fresh validation pass and corrected retry. This authored-state check belongs to Commit candidate validation, not general validation of saved navigation surfaces, which legitimately expose materialized inverses.


### 8.1 Candidate ancestry and lifecycle

`stage_new_version` preserves lineage. After cloning a saved version it replaces any copied
`Predecessor` with the exact saved version being staged from, matching `versioned_source_id`.
Ordinary traversal can read that ancestry during assessment. Recording it does not force creation
of a successor: later mutations determine no-op, graph-only, or version-producing disposition.
Property/key and definitional relationship changes produce a new version; non-definitional
relationship changes can remain graph-only against the saved source.

`stage_new_holon` (`stage_new`) and `stage_new_from_clone` establish new lineages independently of
key equality. Changing a key through `stage_new_version` does not establish a new lineage.
`stage_new_from_clone` replaces the copied key when a key is supplied and clears it
when omitted. Constructors leave key composition to producers. An unchanged set
of identifying inputs can yield the source key, whose existing lineage claim
prevents a new clone lineage from claiming it. Use the
[explicit producer composition contract](../type-system/schema-design-spec.md#96-key-composition-and-identity-contract).
#### One staged candidate per exact saved source

Within one transaction, there is at most one distinct staged update candidate for each
Space-qualified exact saved source version. Repeated stage_new_version requests preserve the
existing work and reuse that candidate, or return an explicit outcome exposing it for recovery;
they do not allocate a competing editable snapshot. The rule applies whether edits eventually
produce NoAction, a graph-only update or a new saved successor. A candidate may change its
prospective disposition as it is edited without becoming a second candidate.

Commit independently enforces this invariant before any persistence, including reconstructed
worksets and host work retained after confirmed rollback. Two distinct non-abandoned candidates derived from the same
exact saved source reject even if their deltas are empty, disjoint or apparently compatible.
Repeating the same candidate reference is not evidence of two distinct candidates. Distinct
candidates retain distinct temporary identities; pool/key-index behavior must not hide them.

Explicit abandonment of an uncommitted candidate releases its exact-source registration,
allowing a fresh candidate in the same transaction. The abandoned entry may remain enumerable
for diagnostics but is excluded from duplicate-source validation and persistence. This does not
reconcile two competing candidates: staging still prevents a second registered non-abandoned
candidate. NoAction or completion alone does not release registration. Committed candidates
cannot be edited or abandoned. Confirmed rollback retains the host pre-attempt candidate,
without adopting provisional guest Committed markers. An unknown outcome requires reconciliation
before any replacement or identity-creating retry.

This is not a lineage-wide singleton or a distributed branch-prevention rule. Different
transactions may stage the same saved version independently; one transaction may stage
different exact versions of the same lineage where otherwise valid. Independent clones may
start new lineages. Publishing a successor never redirects saved references. Compatible
relationship effects from different permitted sources still undergo affected-bucket validation;
they do not authorize multiple candidates from one exact saved source.

The [persistence contract](relationship-persistence-design-spec.md#52-one-candidate-against-an-exact-saved-source)
and [Commit validation](../validation/commit-validation-design-spec.md#34-candidate-conflicts-and-preparation-failures)
consume this staging invariant rather than defining a multi-snapshot composition algorithm.

### Staged version retraction

**Deferred proposal, not an accepted transaction contract.** Staging retraction through Commit
requires further lifecycle, validation, persistence and retry design and review. No candidate
disposition, completed-retraction state, response extension or public DeleteHolon change is
established here. Existing native version retraction and its historical evidence remain distinct
from this proposed submission mechanism.

The [unpublished investigation draft](issues/staged-retraction-through-commit-draft.md) preserves
the explored approach as proposed material only. It is not a prerequisite for the accepted
create/update/relationship-occurrence contracts or Holon Evolution navigation activation.

### Stored relationship acquisition for saved cloning

Saved cloning and stage_new_version acquire relationships through stored_related_holons or
all_stored_related_holons, then copy only locally authored declared occurrences licensed by the
effective source contract. Preserve stored endpoints and binding, occurrence order/multiplicity
and relationship properties. Apply the cloning operation's existing new-source occurrence-identity
rules; do not mistake a read snapshot for a newly authored occurrence.

Do not clone an ordinary resolved navigation collection: a Lineage association resolving to
None must not disappear, a selected successor must not replace its authored root, and resolution
failure alone must not block staging. Required source/descriptor/storage/decoding failures remain
errors. Copying a declared non-definitional relationship during successor construction is valid;
IsDefinitional determines mutation disposition, not whether the relationship is copied. Inverse
occurrences remain excluded from saved authoring clones. Transient/staged cloning retains its
existing authored-state behavior without manufacturing persisted metadata.

### Staged Lineage-bound navigation and matching

Stored reads preserve copied/authored references. Ordinary staged navigation resolves saved
Lineage-bound targets through committed selection, while Version-bound and unsaved targets remain
as authored. No inverse population, saved-source fallback or prospective selection is introduced.
Lineage-bound add/remove and duplicate-disallowed matching compare Space-qualified lineage
identity, not keys or selected-version equality; import reconciliation uses the same identity.
A selected U3 may identify the stored U1 membership for removal without replacing its anchor.
When duplicates are permitted, target identity does not select a unique occurrence: preserve
existing occurrence discriminators, mutation scopes and clone/successor identity rules. See the
[staged navigation contract](../architecture/holon-evolution-design-spec.md#701-staged-navigation-and-lineage-aware-matching).

### Governing-descriptor continuity

DescribedBy explicitly declares MembershipFixedAtFirstCommit true and remains Version-bound.
A lineage's first saved publication fixes the exact governing DescribedBy target. Every update
candidate derived from a saved version must retain that exact descriptor version, including
NoAction, graph-only and successor-producing dispositions. A newer descriptor version in the
same descriptor lineage is not the same governing target. Independent clones that establish a
new lineage select their own valid initial governor; this is not a retype of the original lineage.

Validate continuity against authoritative saved-source/predecessor evidence, not merely the
candidate's proposed governor, so retyping cannot disable lifecycle or membership restrictions.
Do not silently adopt a newer descriptor or treat retyping as a permitted graph-only operation.
Initial creation may attach/change its governor before first publication under normal validation;
a subsequent attempt must preserve any governor established by an earlier successful call.
No descriptor migration/retyping mechanism is defined by this contract. Required read failure
propagates rather than authorizing a weaker policy.

The first successful atomic publication establishes the exact governor and fixed membership
together. Guest to_committed/is_accessible guards remain useful during an attempt, but a provisional
node ID followed by call failure publishes no governor or unfinished node. Retry uses the host's
pre-attempt editable state and passes validation again. Existing saved-source governor continuity
still prevents changing contracts to evade restrictions. No retained published-prefix admission
snapshot, independent admission record or special first-publication repair protocol is required.
Unknown outcomes and unsupported historical unfinished data do not authorize choosing a new
governor; do not manufacture a recovery capability from missing links.

InstanceVersioningAllowed and MembershipFixedAtFirstCommit are defined by their owning
[descriptor semantics](../type-system/descriptor-semantics-rules.md#instance-versioning-policy) and
[relationship constraints](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit).
Staging supplies early refusal without losing existing edits; Commit validates live editable
candidates before any node/link write. Confirmed rollback retains the pre-attempt host candidates,
not guest-side Committed markers for rolled-back actions. Successfully published candidates remain
immutable; no relationship-only continuation of a failed local persistence call is required. Domain Commit completion and inverse
materialization do not independently relax these lifecycle invariants.

### Commit relationship-cache effects

The Commit outcome carries a deduplicated physical affected-bucket list scoped to the executing
Space, accumulated before potential link additions/removals, including derived inverses and index
writes. Successful Complete responses support targeted membership invalidation; retries may
conservatively report idempotent attempts. Confirmed rollback returns no durable effect list. Missing/unusable responses or required effect information
after possible persistence require a conservative Space membership-cache flush, not Commit replay.
A proven no-write outcome needs no write-driven invalidation. Fence older fetches and retain the
separate lineage-selection and descriptor-reset contracts. See the
[membership-cache contract](../core-runtime/saved-holon-cache-design-spec.md#stored-occurrence-evidence-and-per-read-selection).

## 9. Relationship-read policy

Host relationship cache eligibility follows relationship mutability semantics and an explicit freshness policy:

- Definitional declared membership is version-bound with the immutable saved source and is eligible for indefinite Space-scoped reuse. An inverse descriptor's definitional flag never grants indefinite reuse.
- Mutable membership (non-definitional declared or inverse) defaults to fresh reads. Its relationship descriptor may specify `MembershipCacheMaxAgeMillis`: an inherited, nonnegative integer; missing or zero requires fresh reads, and a positive value permits bounded reuse. Each inverse direction uses its own descriptor's policy.
- Callers may require fresh membership with `RelationshipReadHint::RequireFresh` (SDK: `relatedHolons(name, { requireFresh: true })`). This bypasses membership caching, but does not establish a globally synchronized DHT snapshot or replace execution-time validation.
- Named and all-relationship reads apply one coherent cache policy. Saved collections, including cached empty collections, remain sealed against mutation.

Core owns cache mechanics; HolonServiceApi and session preparation supply
context-specific policy. Guest EffectiveHolonDescriptor construction derives
host final policies and returns compact metadata, including exact type and
relationship identities and their name association. Host session acquisition
installs that local index and the needed source-to-type association before
entering instance caching. Kernel structural
policies required during preparation are locally available beforehand.

At the point of instance caching, cache-policy resolution is strictly local.
No descriptor discovery, DescribedBy read, Extends walk, role-classification walk,
or guest invocation may occur, including on first use. Missing preparation must
be handled above the instance-cache seam; unresolved discovery is not silently
cached as authoritative Fresh. This restriction does not eliminate ordinary guest
calls needed to retrieve uncached instance membership itself.

The guest creates a request-local membership cache with unconditional Reuse,
without descriptor-policy discovery or a clock. It may use RequireFresh to
observe membership again after persistence in the same request. No guest cache
or registry survives request completion in WASM memory.

Host final policy and optional membership have independent lifetimes. An exact
source/name association can retain policy after expiry and under Fresh. Other
instances of the same describing type use the prepared type/relationship index.
Membership TTL does not invalidate adopted policy. Named/all reads, batch
preparation, and explicit freshness reuse local policy. Schema pull must update
selected descriptor/policy associations and affected membership entries coherently;
old retained descriptor handles remain associated with their own adopted view.

A bounded entry's age starts before fetching, and hits do not renew it. Fetch
failures propagate rather than silently serving stale data. Saved collections
remain sealed. No cache lock is held across fetching or descriptor preparation.

All-relationship reads enumerate the source's available outbound relationship names and assemble their results through named reads, retaining returned collection handles. This path does not additionally fetch the full persisted relationship map.

The initial schema grants a 30,000 ms maximum age to the discovery relationships `AffordsDance`, `HasApplicableVisualizer`, and `HasImplementation`. Other mutable membership remains fresh unless explicitly configured. Signal-driven invalidation, background refresh, and caller-specific maximum ages remain future extensions.

Outbound relationship discovery is source-oriented. Declared and inverse outbound relationship availability is determined from the source holon type’s effective relationship contract. Declared membership comes from `InstanceRelationships`. Inverse descriptors are selected directly from the materialized `SourceOf` indexes of the source’s describing type and its `Extends` ancestors; each ancestor’s index remains a local occurrence collection. Lookup does not traverse `TargetOf`, the opposite endpoint’s contract, or `HasInverse`. It does not manufacture inverse occurrences. Endpoint constraints use the direct describing type, including meta-types for descriptor holons.

Relationship descriptor semantics and persistence outcomes remain owned by the relationship specifications.

## 10. Local coherence and distributed limits

MAP transactions provide a local execution and semantic-validation boundary. They do not guarantee:

- a globally stable DHT snapshot;
- serializable ordering across agents;
- global uniqueness;
- absence of concurrent conflicting writes; or
- atomic commitment across independent MAP Spaces or Holochain write authorities.

Remote state may advance between reads. Commit and relationship-persistence processing must therefore use their explicit conflict, retry, and coordination rules rather than assuming database-style global snapshot isolation.

## 11. Invariants

- A transient or staged reference resolves only through its owning transaction.
- A SmartReference resolves saved state through its owning MAP Space.
- Public `TxId` values are transaction-manager lookup capabilities.
- Private `TxId` values are correlation identifiers, not lookup capabilities.
- A private transaction must never become accidentally registered.
- The transaction registry must not accumulate entries for private internal frames.
- Cache reads must not borrow or mutate another transaction’s transient or staged state.
- Saved-source clone models must never include inverse relationship occurrences; transient and staged clones preserve in-progress state for downstream enforcement.
- A saved descriptor is space-bound rather than transaction-bound; its use does not require sharing the describing holon’s transaction. This does not establish support for direct foreign-space descriptor references.
- Local transaction validation does not imply global DHT snapshot or serializability guarantees.

## 12. Open design questions

- Specify complete lifecycle transitions, cancellation, recovery, and terminal-state behavior.
- Specify proactive cleanup policy for terminal public transaction registry entries.
- Define a separate persistent transaction-record/audit model.
- Define future invalidation or subscription semantics for non-definitional relationship caching.
- Define distributed coordination for relationship commitments spanning multiple write authorities.
