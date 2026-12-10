# Space Session Design Specification

## Authority and scope

This specification owns the space-management Session contract: lifetime,
retirement of registered derived state, local-commit reset, and request-capture boundaries.
HolonSpaceManager coordinates the Session for its runtime space proxy. Descriptor
registries and other saved-state caches participate in that lifecycle; they do
not define it. Descriptor-specific payloads and acquisition belong to the
[descriptor runtime specification](descriptors/descriptors-design-spec.md).
Saved-content residency belongs to the
[saved-Holon cache specification](saved-holon-cache-design-spec.md).

## Session identity and ownership

A Session is the adopted registered derived-state lifetime within a runtime
HolonSpaceManager. A manager has one active Session. Sharing its Arc among
references, transactions, and runtime components shares that Session; it does
not establish independent agent Sessions within one manager. Multiple agents
may use the same persistent HolonSpace through separate runtime proxies.

The initial Session begins with activation of the runtime space proxy. The host
may outlive it. A reset ends that Session and establishes its successor without
replacing the manager. Registry ownership and derived payloads populate lazily;
reset does not require eager reconstruction. Registry structures may
be retained while their entries are discarded. Ordinary saved-state caches retain
their independent policies and lifetimes.

Transaction lifetime is separate. Reset does not discard staged edits, commit a
transaction, clear Undo/Redo, or introduce a transaction lifecycle transition.
A Commit retains its ordinary transaction completion behavior.

## Session-stable state and exact identity

Registered derived payloads remain stable until Session reset or termination.
Their computed values and prepared reference collections are stable; all state
reachable through those references is not thereby frozen. Entries populate on
demand and may reflect observations made at different times. This contract
provides neither transaction isolation nor a globally consistent snapshot.

Saved references retain exact descriptor-version identity across reset.
Reconstruction may observe newer relationship membership associated with that
identity, but does not retarget it to a lineage successor. New-version adoption
requires explicit resolution or binding to that version.

## Reset triggers

Local Commit completion preserves the active Session only when the guest supplies
explicit evidence that the completed persistence effects cannot change prepared
descriptor products. The verdict is produced by persistence orchestration, not a
caller-selected exemption. Missing or malformed evidence requires reset whenever
persistence may have occurred. A demonstrably empty attempt and semantic rejection
before persistence preserve the Session. Confirmed whole-call rollback also preserves it and
adopts no provisional guest products. An unknown persistence outcome conservatively resets;
a lost response is not proof of rollback. A successful relationship-only Commit can have
effects without adding a SavedHolons member.

Descriptor semantics owns the relationship-input inventory used by this verdict.
Effect accounting covers both physical SmartLink directions and the complete
Nursery persistence scope, including all participants in the successful call.
Any potentially affecting write can reset the whole Session without inspecting
which registry entries depend on it. The predicate adds no descriptor acquisition,
storage read, or inheritance traversal.

Node publication creates new exact identities rather than mutating old property
content. Initializing DescribedBy on an identity successfully published as a root
or new version in this attempt is safe by itself. Graph-only updates and unproven
retry origins cannot use that initialization exception. Other watched writes on
new sources remain potentially affecting. A new version never retargets an existing
saved reference to its successor.

Loading, direct DeleteHolon persistence, and explicit pull retain conservative
whole-Session reset. Remote-change adoption retains its explicit reset contract.

Local reset permits derived reconstruction under normal relationship cache policies;
it does not itself force committed membership to be refetched. Process the
successful Commit response into its transaction before resetting,
and complete reset before reporting successful completion to the caller.
If another reset occurred while a reset-worthy Commit was executing, its success still
resets the currently active Session: entries acquired before that success may
omit its effects. Persistence success must not be represented as a failed
Commit merely because subsequent cache reset encounters an error; stale state
must remain retired and the reset failure must be reported distinctly.

Remote Commits do not automatically reset the Session. Adoption follows explicit
pull/reset. Here pull means whole-session reset, not replacement of a single
descriptor entry while other adopted results remain active. A local reset can
also expose remote changes already available to storage/network reads; it cannot
selectively adopt only the local Commit's effects.

## Shared retirement and recovery

Each Session has one shared runtime retirement token referenced by its registered
derived results. Reset retires the outgoing token and removes its entries;
subsequent acquisitions belong to the new Session. Old allocations may remain
until their references are released, but cannot serve semantic derived reads.
Retirement does not require walking every result to change individual flags.

Every accessor exposing a registered derived result checks retirement and reports
a specific obsolete condition. Ordinary descriptor wrappers recover internally:
discard their obsolete private handle, reacquire, and retry. Only that condition
triggers recovery; ordinary resolution, inheritance, and validation errors retain
their semantics. Direct holders of retired results receive the obsolete condition.
A reset does not retroactively revoke values or collections already returned.

## Registered-result read admission

The registry's retained transaction is a private owner, not a public read capability
for every transient in its pool. Published results are admitted explicitly. Generic
Holon read commands, including SDK collection reads, check admission and the shared
Session token before and after the operation, even when routed through that owner's
transaction. These checks require no schema discovery or storage reads.

Reset revokes all admitted identities from the outgoing Session, including results
superseded by later publications. Unpublished construction envelopes and registry
roots remain internal. Typed narrowing recovers the selected result's retirement
metadata rather than granting a new lifetime. This boundary uses the same shared
token as typed semantic accessors; it does not add per-result validity flags or a
space-wide synchronization barrier.

## Relationship cache policies and independent input lifetimes

Reset retires registered derived results; it does not clear or invalidate
relationship memberships, their retained descriptor/policy associations,
or saved-node content. It does not tag those inputs with the derived Session token
or override their existing validity rules. Reacquisition uses ordinary reference
reads and trusts the relationship cache policy to determine reuse and retrieval.

Fresh membership is fetched on each read. Bounded-age membership remains reusable
until expiry. Reuse membership remains reusable until its own existing lifecycle
or invalidation rules say otherwise. A newly constructed derived payload can
therefore contain the same membership as its predecessor; that is valid under
this contract, not grounds for a defensive cache flush. An explicit freshness
hint, where supported, is a separate caller requirement, not a side effect of reset.

This rule applies after both local-Commit resets and explicit resets following
remote changes. Reset promises reconstruction under normal read semantics, not
a forced newer storage/network observation. Relationship cache consistency belongs
to that subsystem; derived acquisition does not compensate for suspected policy
or commit-cache consistency defects.

An in-flight relationship read may complete and populate its cache according to
its ordinary policy across a derived Session reset. In contrast, a derived
construction from a retired Session cannot publish a registered result into the
new Session. Coordinate that narrow publication/capture boundary without adding
per-relationship dependency graphs or a universal operation drain.

## Commit-local execution

Commit transports the agent transaction state and the Session's restricted
registry-owning transaction state as distinct inputs. Prepared graphs remain in
their owner's transient pool; they are not cloned into the agent transaction for
transport. Capture observes one coherent selected registry and owner state or
retries against the next Session. Reset cannot dispose the owner mid-capture.

Guest ingress restores both transactions in the same request-local space, binds
the registry to its restored owner, and installs it on that space. Rebuild its
exact descriptor-ID indexes once from transported results, without storage reads
or inheritance computation. This additional registry transport and reconstruction
occurs only for Commit requests. Descriptor accessors use the normal space-bound
acquisition path to find saved-derived products; they need not infer a caller's
transaction context. The descriptor specification owns root/result details.

Guest execution is stateless across requests. Later host Session reset cannot
alter the state already received by an in-flight Commit; no additional cross-request
isolation mechanism or whole-validation drain is required. Additional guest
storage reads still obey normal policy, not a global storage snapshot. Response
handling does not republish an older received registry into the host Session.

The agent TransactionContext separately marks the frozen validation phase, starting
before preparation and ending on every assessment exit. A shared scope token
controls candidate-derived reuse for that immutable input graph. It does not end
the host space Session or clear relationship caches. Rejection permits editing
and a fresh validation scope on retry. Constructing derived output remains allowed;
there is no blanket transient mutation prohibition. Descriptor acquisition,
identity, and memo recovery within that scope are specified in
[the descriptor runtime contract](descriptors/descriptors-design-spec.md#1481-frozen-validation-scope).

Ordinary separate reads have no operation-wide snapshot guarantee. An operation
requiring stable prepared inputs must capture them explicitly; automatic wrapper
recovery alone does not provide that guarantee.

## Independent lineage resolution state

The [Lineage Resolution
Registry](../architecture/holon-evolution-design-spec.md#4-lineage-resolution-registry) is
derived Space/access-context state retaining selected exact identities or successful absence. It
has evolutionary evidence invalidation and freshness checks; it is not a prepared descriptor
product or a replacement for this Session's adopted-result contract. The Space retains its
transient registry holon in a separate dedicated long-lived transaction. Domain transaction
completion and this Session's retirement do not dispose that owner. Existing multi-owner
transport carries its transaction state alongside the executing transaction, preserving reference
ownership and using existing return hydration. Existing Commit responses identify the affected
lineages for targeted invalidation; unaffected entries remain. No whole-registry reset or
registry-specific publication/retry protocol is introduced.

The Lineage Registry's transport coverage and per-entry adoption are distinct from the descriptor
registry's Commit-specific exact-product return contract. Carry this owner when guest resolution
requires it; reconcile each determination under its captured host revision and current access
context after persistence invalidation. Do not replace the live registry snapshot wholesale.
An obsolete return cannot undo a host invalidation, including after an entry has been removed.
Rejecting optional registry installation leaves a valid exact-reference result intact and adds no
read retry, retargeting or new result-publication mechanism.

Selection observations have a configurable Space-wide maximum age, default 90 seconds, separate
from relationship membership policies. Local persistence still invalidates only affected lineages
immediately. RequireFresh bypasses selection reuse; a Fresh membership fetch alone does not.
The host measures age monotonically, omits expired entries at dispatch, and carries remaining
lifetime without rejuvenation. Echoes retain their original observation basis; genuinely refreshed
or new guest results are conservatively dated from host dispatch. Host adoption must pass both
age and per-entry revision checks. A long request may return valid exact results while expired
registry returns are discarded without read retry or Commit replay. Commit's affected physical
relationship-bucket list separately drives targeted membership invalidation after successful writes.
Confirmed rollback imports no provisional effects and requires no write-driven invalidation. If a response/effect list is unavailable after possible writes, clear retained membership
for that Space and fence older fetches; do not infer no writes or replay Commit. This does not
replace targeted Lineage Registry invalidation or the descriptor Session reset contract. See
[registry freshness](../architecture/holon-evolution-design-spec.md#62-remote-activity-and-freshness).

Registry invalidation does not retarget existing exact references, retire an EHD or Visualizer
result, or reset physical relationship membership. Session retirement alone does not force
membership retrieval. Cached stored occurrence evidence may outlive a lineage determination,
but ordinary navigation reapplies selection on each read through the registry. Membership TTL
does not freeze previously selected versions. Local occurrence writes separately update or
invalidate affected physical buckets; Session retirement is not a substitute. Already returned
results remain pinned. RequireFresh bypasses occurrence/selection reuse where necessary. Runtime-space termination disposes the registry. Concrete placement and
coordination follow the Holon Evolution implementation plan without adding a public transaction
lifecycle.