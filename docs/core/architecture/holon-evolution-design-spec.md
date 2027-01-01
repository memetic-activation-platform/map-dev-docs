# MAP Holon Evolution Design Specification

**Revision:** 0.21 — Targeted Commit membership-cache invalidation
**Parent:** [Knowledge Evolution Architecture](knowledge-evolution-architecture.md)
**Scope:** Independent evolution of unaffiliated holons; root affiliation and the EU-resolution boundary
**Delivery:** [Holon Evolution Implementation Plan](holon-evolution-impl-plan.md)

## 1. Purpose and scope

A shared **LineageResolution service** resolves an unaffiliated holon lineage to at most one
applicable committed version. A **Lineage Resolution Registry** retains successful resolution
results. An unaffiliated holon belongs to no **EvolutionaryUnit (EU)**, the concept formerly
called a Module in coordinated-evolution designs. EvolutionaryUnit affiliation and Home Space
stewardship are distinct: a holon still has exactly one Home Space. Here, "Evolutionary Unit" is
the prose form of EvolutionaryUnit, not an additional runtime type.

The service interprets existing evolutionary evidence. It does not introduce new persistence
primitives, a parallel lineage graph, a new transaction protocol, or a new holon lifecycle.
Existing creation, update, deletion, relationship addition/removal, ancestry maintenance and
validation contracts remain in force. This specification describes their integration with
resolution only where necessary.

The resolver, saved-key lookup, navigation adapters and query consumers share this target design. Delivery
increments and implementation evidence belong to the linked implementation plan; the contracts
here do not claim implemented behavior.

**Design principle:** evolutionary pluralism, navigational singularity. Competing versions
remain accessible through explicit evolutionary exploration; ordinary resolution does not choose
a winning branch.

## 2. Service contract

The service accepts the identity of a lineage established to be unaffiliated and returns an
exact version identity or a successful determination that no applicable version exists. It does
not materialize a holon merely to select its version.

Internal service interface (Rust-like notation, not a prescribed crate or trait signature).
The reference-facing API encapsulates these identity values through standalone LineageReference
(§2.1); callers do not need to manipulate bare IDs:

```rust
resolve_latest_settled(
    lineage_id: LineageId,
    freshness: ExistingFreshnessPolicy,
) -> Result<Option<LocalId>, ResolutionError>

invalidate(lineage_id: LineageId)
```

`LineageId` denotes the root Create identity; `LocalId` denotes the exact selected version. Use
existing identity types and conversions rather than introducing redundant wrappers.
`ExistingFreshnessPolicy` stands for the existing runtime freshness contract, including
RequireFresh, not a new policy enum.

| Result | Meaning |
| --- | --- |
| `Ok(Some(id))` | Successful selection of an exact committed version |
| `Ok(None)` | Successful resolution with no applicable version |
| `Err(error)` | Resolution could not be completed successfully |

No arbitrary branch-selection policy is exposed to ordinary callers. Explicit history,
structural-head, active-head and common-ancestry operations remain distinct from LatestSettled.
They may reuse internal traversal helpers but do not replace the registry's selected version
with their own results.

The navigation/runtime caller establishes the unaffiliated precondition in its applicable Space
and access context. Unknown affiliation is not evidence of absence. An affiliated lineage uses
its applicable EU configuration; unsupported configuration selection or unknown eligibility
cannot silently fall back to independent resolution. The immutable root affiliation contract below establishes this boundary; detailed EU configuration
schemas remain with the coordinated-evolution design.

An exact-version reference bypasses this service. A selected identity is pinned; refreshing a
lineage does not retarget a previously returned exact reference.

### 2.1 Standalone LineageReference

A saved exact HolonReference can derive a standalone LineageReference from its record-derived
root identity (or the stable identity of an authoritatively non-versionable target as defined below),
retaining the Space/access context needed for lineage operations. A root-version
HolonReference reads that exact root version; a LineageReference identifies the whole lineage.
Deriving the latter does not retarget or mutate the former. Existing version metadata normally
supplies the root directly, without walking all predecessors.

LineageReference is not a HolonReference variant and implements neither ReadableHolon nor
WritableHolon. Identity types and registry keys remain internal to the reference-facing API.
It exposes lineage affiliation, explicit version selection and root-addressed inverse discovery, conceptually:

```rust
lineage_reference.affiliation() -> Result<EuAffiliation, ResolutionError>
lineage_reference.resolve(utilization_context)
    -> Result<Option<HolonReference>, ResolutionError>
lineage_reference.inverse_related_holons(inverse_name, utilization_context)
    -> Result<HolonCollection, ResolutionError>
```

These are conceptual contracts, not prescribed Rust signatures. EuAffiliation distinguishes
confirmed Unaffiliated from Affiliated(EU LineageReference). Not-yet-determined affiliation is
neither outcome; inability to establish it is an error, not permission to assume Unaffiliated.

For versionable targets, resolve first checks for a compatible independent-registry entry under
the applicable freshness and concurrency rules. Its admission already proves Unaffiliated eligibility; a usable hit,
including None, requires no affiliation-only root reread. On a miss or required recalculation,
establish eligibility from the explicitly supported runtime scope or authoritative root evidence.
Known unaffiliated lineages use LatestSettled. Affiliated lineages use the utilization context's adopted exact EU
configuration and that configuration's selection for the lineage. An applicable configuration
that excludes the lineage returns None. Missing required configuration, unknown eligibility and
operational failures return errors. They never trigger a fallback to LatestSettled. The selected
HolonReference is exact and pinned; later resolutions do not change its referent. EU configuration
selection does not use the EU's independent LatestSettled version in place of explicit adoption.

#### Non-versionable target resolution

Both Version and Lineage binding are valid for non-versionable targets such as HolonSpace.
Their exact identity and continuing identity coincide. Normalize a saved non-versionable target
by retaining its own Space-qualified identity as the root; do not require or fabricate
Predecessor/Successor topology, version metadata or evolutionary-unit affiliation for that target.
The shared Lineage resolution boundary recognizes authoritative non-versionability and returns
an exact pinned reference to the sole Holon when accessible and applicable. It does not run
LatestSettled or require an adopted EU configuration to select a version of that target.
Existing access, visibility and lifecycle rules still apply; successful absence remains None and
operational failures remain errors. This rule grants no new deletion or mutation capability.

Versionability must be established from authoritative type/runtime evidence. Missing or malformed
required evidence is an error, not permission to treat an unknown target as non-versionable.
A versionable lineage with only one published version still follows ordinary affiliation and
selection rules. Polymorphic relationships dispatch on each actual target's versionability,
not a blanket assumption about their declared supertype.

The same normalization applies to standalone LineageReference derivation, saved forward
navigation, inverse addressing and binding-aware membership matching. Retain explicit authored
binding and direction metadata even when exact and root anchors coincide. Read coincident
anchors once and preserve independently authored occurrences, duplicates and order. Source
versions remain exact, and a stable target does not establish participation by a selected source
version; mutable inverses still require their ordinary participation evidence.

### 2.1.1 Explicit root-addressed inverse discovery

inverse_related_holons is a standalone lineage operation, not ReadableHolon content access.
It retrieves the named inverse bucket at this LineageReference's root in its Space/access
context. It does not resolve the anchor lineage to choose another source version and does not
aggregate buckets across its versions. Ordinary saved navigation also discovers applicable root-addressed
inverses through the combined retrieval rule in §7.2; callers need not explicitly derive a
LineageReference for that navigation. Exact properties and declared memberships remain those of
the navigated version. Discovery grants no authorization or proof of current principal validity.

Each returned physical candidate must be marked Inverse with paired_forward_target_binding
Lineage. A contradictory direction or paired Version indication is an operation error, not a
candidate silently skipped or permission to treat a root-version bucket as lineage-complete.
Descriptor-level validation establishes the indicators' agreement; runtime need not resolve a
descriptor before reading the bucket. A successfully empty bucket returns an empty collection,
not proof that the requested name is declared/valid for the type. Storage/read/decoding failures
remain errors. Root identity/existence comes from the existing lineage-reference contract.

For Version-bound inverse targets, group exact declared-source candidates by their validated
lineage roots, resolve each complete lineage under the utilization context, and retain only
materialized occurrences whose exact target is selected. For an approved fixed-association
Lineage-bound inverse, resolve its logical root memberships under its existing participation
invariant. No additional Lineage-bound mutable-inverse shortcut is introduced. Omit successful
None, propagate errors and assess cardinality after returning exact selected membership. Preserve
actual occurrence ordering/provenance and duplicate policy; no new LineageCollection is required.

For the DAHN pair PreferenceForAgent (declared Lineage) / HasPersonalVisualizerPreference
(inverse Version), authoring P1 against Agent A2 in lineage rooted at A1 persists P1 → A1 and
inverse A1 → P1. P2's retained association adds A1 → P2. Discovery from the Agent's LineageReference
reads A1's bucket and selects/intersects preference versions, independently of which Agent version
is current. If selected P3 has no occurrence there, that preference lineage contributes nothing.
Compare the returned record's Agent association through lineage identity, independently of access
checks. The [DAHN binding contract](../hx/dahn-design-spec.md#dahn-target-binding-contract)
owns the accepted declaration allocation; implementation activation remains coordinated.

### 2.2 EU affiliation is fixed at the root's first Commit

EU affiliation is one authoritative fact about a holon lineage, recorded only on its root version.
The root's first successful publication establishes either an EU affiliation or explicit semantic
unaffiliated status. An absent association in a complete, authoritative first-publication view
means Unaffiliated; it is not an unfilled slot available for later assignment.

That first Commit fixes both presence and absence for the lifetime of the lineage. Ordinary
mutation and successor publication cannot add affiliation to an unaffiliated lineage, remove an
established affiliation, or transfer it to another EU. The root and its affiliation fact publish
together under atomic local Commit. Confirmed rollback establishes neither and retains host
pre-call work; publication uncertainty is not permission to choose a different affiliation or
recreate the root. Root creation remains editable before first successful publication. No later affiliation or transfer mechanism is defined here. Combined with historical key
reservation, this also means recreating the holon in a different affiliation cannot reclaim
its old reserved key: that key remains associated with the original lineage. A different
lineage with a different key is a different identity, not an affiliation transfer.

The affiliation association, when present, is Version-bound to the EU's root version. That exact
root identity denotes the owning EU lineage, not an adopted configuration. Obtaining the EU's
LineageReference from the target makes that lineage meaning explicit without a Lineage-bound
relationship. Detailed schema names and wire declarations remain coordinated-evolution design.

Every successor derives affiliation through its LineageReference by reading the original root's
fact. Successors do not copy, independently author or override affiliation. Successor construction
must therefore retain root identity without treating the root-only affiliation association as
ordinary version content to copy. This derivation follows evolutionary lineage identity, not
Extends inheritance, current-version selection or ordinary effective inverse navigation.

Validation preserves root-only authority and the fixed affiliation outcome, including absence,
across all successor branches. One lineage cannot span EUs, and successors cannot change its
unaffiliated status. Missing, unreadable or incomplete root evidence is an error rather than
proof of Unaffiliated. Root retraction does not erase the root's historical identity or affiliation
fact; successors continue to derive affiliation from that retained evidence. No root-only
association may be interpreted using an ordinary selected-version read that hides the root.

## 3. Evidence and responsibility boundaries

The service uses existing storage-layer capabilities described by KEA and the [Storage Layer and
SmartLink Design Specification](../guest/storage-layer-services/storage-layer-design-spec.md).

| Evidence | Use in resolution |
| --- | --- |
| Runtime VersionMetadata (`version_id`, `lineage_id`) | Identify an exact version and its root from its native Holochain record |
| Successor SmartLinks | Discover observed descendants and structural heads |
| Predecessor SmartLinks | Discover immediate ancestry for common-ancestor reduction |
| Native Holochain Delete actions | Determine retraction of exact versions |

VersionMetadata is runtime metadata derived from the exact Holochain record: a Create
identifies its own lineage root, while an Update supplies `lineage_id` through native
`original_action_address`. This is not its immediate predecessor. Obtaining uncached
record metadata requires a record acquisition, not a predecessor walk. Ordinary inverse
grouping instead uses the validated root carried in the SmartLink and does not hydrate
each candidate SavedHolon solely for that purpose.

Predecessor is authoritative immediate ancestry; Successor is its existing materialized inverse.
Both are traversed as exact-version topology, never through ordinary effective lineage
navigation. The native Update root pointer establishes lineage membership, not immediate
ancestry. Existing commit-established membership is trusted; the resolver does not fetch every
HolonNode to revalidate it.

A retraction is a valid Delete action targeting an exact version. It withdraws that version from
ordinary resolution without erasing it or its ancestry. MAP supports version retraction, not
lineage retirement or lineage erasure. No applicable version is a derived resolution outcome,
not a persisted lifecycle state.

Storage supplies evidence; LineageResolution interprets it; the registry retains the
determination. Consumers apply that determination to their own operations. No new persisted head
pointer, settlement index, lineage holon or topology object is required.

## 4. Lineage Resolution Registry

### 4.1 Structure

```rust
struct LineageResolutionEntry {
    selected_version: Option<LocalId>,
    // Existing freshness metadata, as applicable
}

// Logical lookup shape; backed by the registry holon in its Space-owned transaction.
LineageResolutionRegistry = Map<LineageId, LineageResolutionEntry>
```

The registry is derived, disposable runtime state. Its key is the lineage identity, not the key
of a holon, a version identity other than the root, or a relationship occurrence. It stores no
adjacency lists, historical versions, branch sets or resolution explanation.

| Registry state | Meaning |
| --- | --- |
| Entry with Some | Successful resolution selected a version |
| Entry with None | Successful resolution selected no version |
| No entry | No successful resolution is currently retained |

Both successful outcomes MUST be recorded. Failure MUST NOT produce an entry, including an entry
with None. A failed refresh removes the superseded entry; it does not silently return stale
data. None does not encode a particular reason for absence.

Admission to this independent registry requires established Unaffiliated eligibility. An entry
containing either Some or None therefore supplies proof of that immutable eligibility; no
redundant per-entry Boolean or separate root read is required merely to reuse the entry. This
proof does not grant authorization or make an expired selection fresh. No entry is not proof of
Unaffiliated. Successor/retraction invalidation changes the selection determination, not the
lineage's fixed affiliation. If retained admissible eligibility evidence is available while
selection is recomputed, it need not be re-established; no separate affiliation cache is required.
Transported entries must retain admission, context and concurrency validity before reuse.


### 4.2 Scope and lifecycle

The Space owns the Lineage Resolution Registry as a transient holon in its own
dedicated long-lived transaction, distinct from both domain transactions and the
Session registry's owning transaction. Registry references retain their owning
resolution context. The owning transaction spans domain transaction boundaries:
domain Commit, completion, disposal and replacement do not complete or discard it.
Descriptor Session reset, adoption or retirement does not invalidate this registry.
Space runtime teardown disposes its owner and references.

Entries remain lazily populated and disposable. Publication/retraction invalidates
only affected lineages; recalculation occurs on demand under §6 freshness and
concurrency rules. Unaffected entries remain reusable. Incompatible Space/access
contexts do not share determinations; cached identity is not authorization.

Host/guest sharing reuses existing multi-owner request transport, transaction-pool
serialization, reference binding and response hydration. Carry the registry owner only when
an operation actually executes lineage resolution in the guest: ordinary navigation, saved-key
lookup, queries and composition can require it, as can Commit/load paths that consume that
service. Pure stored-occurrence, exact-version and raw-topology requests do not carry it merely
because they cross the boundary. Host-only reads require no guest transport. Capture once for
the consuming request, not once per occurrence or child Slot.

Restore the registry alongside the executing domain/read transaction while preserving separate
owner identities/pools. Registry holons never move into the domain Nursery or transient pool.
Bind returned owner state into an unpublished candidate for admission to the same long-lived
host owner; do not overwrite the live owner with a returned snapshot. Request-local guest
execution does not imply a cold host registry. Extending request coverage and per-entry return
reconciliation are required integration work, not behavior already supplied by Commit-only
descriptor transport. No separate public transaction lifecycle or registry retry engine is added.

Registry updates are derived runtime state, not domain publications. Maintaining the
registry does not Commit its owning transaction or persist it to the DHT. Local
persistence remains a deferred optimization. Existing concurrency protection in §6.3
also governs returned owner state; an obsolete return cannot restore invalid entries.

### 4.2.1 Guarded per-entry return adoption

The host captures a revision basis for the dispatched registry state. Reconcile each returned
lineage independently: admit a returned Some or None only when its Space/access context,
Unaffiliated admission and evidence freshness are valid and the corresponding host state has
not changed since that request's capture. Apply domain persistence effects/targeted invalidation
before considering optional registry adoption. A host invalidation, accepted refresh or newer
adoption fences out an older return; no unconditional host-wins or guest-wins rule applies.

The guard covers absent entries and newly discovered lineages. Removing a determination must
not erase the invalidation evidence needed to refuse in-flight older returns; retain that guard
while such returns remain possible. Exact token layout and synchronization reuse the concurrency
contract in §6.3. Version numbers, timestamps and result arrival order are not proof of freshness.

For example, a request captures Person root P1 at host revision 7. Local P2 publication invalidates
that lineage at revision 8. Returning revision-7 evidence cannot restore P1, even if the guest
happened to observe P2. Unchanged Order entries from the same response remain separately eligible.
Without the intervening host change, a valid guest refresh to P2 can replace the unchanged host
P1 determination. An echoed entry retains its original observation/freshness; transport alone
does not refresh it.

Omitted entries do not delete host state. A failed-refresh invalidation is not successful None;
apply such an explicitly established invalidation only if its captured host basis still matches,
so an older failure cannot remove a newer successful determination. Malformed or inadmissible
optional cache data is discarded without changing the authoritative operation outcome.

Refusing registry adoption does not reject, retry or rewrite an otherwise valid request result.
A returned exact P1 reference remains pinned and can be returned while the host entry stays
invalidated; a later read resolves as needed. RequireFresh refreshes the operation's evidence,
not a globally synchronized view at response arrival. Existing authorization/errors and
operation-specific publication contracts remain in force. Do not introduce a new read-result
publication mechanism or replay a possibly persisted Commit because optional adoption failed.

### 4.3 Affiliation retention and coordinated evolution

Independent entry admission already establishes Unaffiliated; this is not deferred to a future
affiliation-cache extension. The current unaffiliated-only implementation establishes eligibility
through its explicit supported-scope precondition and does not read a hypothetical EU association
whose schema is not implemented. This is not a default that missing, unreadable or unknown
affiliation means Unaffiliated, nor permission to admit unsupported affiliated data.

When coordinated-evolution support is introduced, an uncached lineage must be classified from
authoritative affiliation evidence before an independent result is admitted. A future extension
may retain additional root-derived affiliation facts from §2.2, distinguishing confirmed
Unaffiliated from not-yet-determined. Affiliated identifies an EU lineage, not its currently adopted
version. Retention does not create another authority or allow successor-specific affiliation.

EU configuration selection is not a mutable LatestSettled pointer. A context that selects an
exact EU version must honor that configuration, including absence of an affiliated lineage from
it. The independent resolver must not override it. Context-specific configuration resolution, detailed affiliation schema representation and
cache integration belong to coordinated evolution. An
independent-resolution entry cannot substitute for an EU-configured result.

## 5. Resolution protocol

```text
resolve_latest_settled(root, freshness):
    if freshness permits reuse and registry has a fresh entry(root):
        return Ok(entry.selected_version)

    basis = begin_guarded_refresh(root)
    result = calculate_latest_settled(root, freshness)
    if result is Err:
        remove_superseded_entry_only_if_basis_current(root, basis)
        return result
    retain_success_only_if_basis_current(root, basis, result.value, observation_metadata)
    return result  // Refused installation does not retry or rewrite this result
```

This independent protocol's admission precondition is established Unaffiliated eligibility.
A compatible entry proves that precondition without an additional affiliation-only record read.
On a cold path, the explicit unaffiliated-only supported scope can establish it without querying
an unimplemented EU association; future mixed-scope operation must classify uncached lineages.

All required evidence reads follow the applicable freshness contract. RequireFresh bypasses the
retained determination and refreshes underlying evidence through existing storage mechanisms. It
does not promise globally complete knowledge.

A successful calculation is relative to observed valid evidence. A later observation may advance
selection, retreat to common ancestry or return None. Known retrieval, decoding, authorization
and integrity failures are errors, not evidence of absence. An unknown root or a failed required
read is not an empty lineage.

### 5.1 Calculate LatestSettled

```text
calculate_latest_settled(root, freshness):
    heads = discover_structural_heads(root, freshness)?
    if heads is empty:
        return Err(InvalidTopology)

    active = heads excluding versions with valid visible Delete evidence
    if active is empty:
        return Ok(None)

    frontier = heads
    while size(frontier) > 1:
        common = intersection(inclusive_ancestors(v) for v in frontier)
        if common is empty:
            return Err(InvalidTopology)
        frontier = maximal_by_ancestry(common)

    selected = only_member(frontier)
    if selected has valid visible Delete evidence:
        return Ok(None)
    return Ok(Some(selected))
```

All evidence operations in this pseudocode propagate required read failures. Reuse already
obtained Delete evidence within the calculation. A selected non-head requires its own retraction
check.

The initial frontier includes **all structural heads**, including retracted ones. The
active-head test is an availability gate, not a branch filter. Retraction does not reconcile
competing histories or promote a predecessor. If the selected common ancestor is retracted,
return None even when active heads exist.

### 5.2 Discover structural heads

Traverse Successor SmartLinks starting at the root using exact identities. A node with no
observed successors is a structural head. Deduplicate repeated targets. A depth-first traversal
can use a completed set and active-path set: convergence on a completed node is valid;
revisiting an active-path node is a cycle error.

Visit each reachable node at most once in this traversal. Do not materialize domain holons or
retain a graph in the registry. Use existing SmartLink retrieval and batching affordances where
available. Missing not-yet-visible successors are inherent to distributed observation; failed
reads must not be interpreted as empty successor collections.

### 5.3 Compute common settled ancestry

An inclusive ancestor set contains the starting version and every version reachable by following
exact Predecessor links. For each frontier member, walk backward with a visited set, intersect
the resulting sets, and discard temporary sets when no longer needed.

A common ancestor is maximal if no other common ancestor is its strict descendant. This is a
partial-order operation, not a timestamp, depth, branch-length or hash comparison.

One implementation of maximal reduction exploits the ancestor-closed common set: for each member
of that set, mark its immediate predecessors in the set as non-maximal. The unmarked members are
the maximal elements. This works because any path from a common descendant to a common ancestor
stays within the common set. Required predecessor reads must succeed; malformed or inconsistent
required evidence must not yield a successful selection.

If several incomparable maximal ancestors remain, use them as the next frontier and repeat. For
a finite valid single-root DAG, every frontier has a common ancestor and each multi-member
reduction retreats strictly in ancestry. The procedure terminates at one version,
deterministically for equivalent observed evidence. It is a conservative settlement policy, not
a content merge or a claim that the original heads have a greatest common ancestor.

Example: A precedes B and C; both D and E have B and C as immediate predecessors. The first
reduction produces {B,C}; the second produces {A}. A is selected if applicable. Neither D nor E
nor either incomparable merge base is privileged.

Temporary identifier sets, traversal stacks and optional operation-local memoization of
SmartLink reads are algorithm working state only. Do not construct a persistent or
session-retained LineageTopology object. Avoid repeated storage reads within a calculation where
existing caches or temporary memoization suffice. The exact traversal optimization may evolve
without changing the reference result.

## 6. Registry coherence protocol

### 6.1 Local evolutionary activity

Integrate with existing successful publication/commit and Delete completion paths, rather than redesigning those paths.

| Event | Required registry effect |
| --- | --- |
| New lineage committed | No stale entry may survive; lazy resolution is sufficient |
| Successor or reconciliation committed | Invalidate its lineage entry |
| Retraction committed | Invalidate its lineage entry |
| Ordinary relationship add/remove without evolutionary topology change | No lineage-resolution invalidation solely for that change |
| Unpersisted staged edit or abandonment without persistence | No committed-state selection change |
| Exact-version read | No resolution required |

Invalidate when new evolutionary evidence becomes visible to the runtime. A confirmed atomic
Commit rollback leaves no new saved evidence and adopts no provisional guest registry state.
An unknown outcome may have persisted: conservatively invalidate potentially affected lineages.
Earlier successful calls remain published; rollback covers only the failed local attempt.

Existing domain Commit responses supply the evidence for assessing impacted lineages.
Guest publication paths invalidate affected entries while executing; host outcome handling
uses those responses to invalidate the same affected entries in the Space-owned registry,
for successful calls and uncertain outcomes. LoadHolons' built-in Commit follows
the same contract. Invalidation is targeted: no whole-registry reset and no new invalidation
manifest is required. Staged edits alone are not evidence of saved-state change; ordinary
non-evolutionary relationship mutations do not invalidate LatestSettled solely for that change.
Returning registry-owner state must preserve these targeted effects rather than restore an
older determination. Domain outcome and registry-owner lifetime remain independent.

Prefer invalidation to eager recalculation. A newly committed version is not necessarily
LatestSettled: other branches may already exist. Do not initialize an entry from a write alone
unless the full resolution result is justified.

### 6.2 Remote activity and freshness

Remote successors and Delete evidence can become visible without local writes. Registry entries
have a configurable Space-wide maximum age, default 90 seconds (90000 milliseconds), independent
of relationship membership Reuse/MaxAgeMillis/Fresh policies. Both Some and successful None expire
when their observation age reaches the maximum. Expiry triggers recalculation on demand, not a
background refresh. A Fresh relationship membership fetch does not itself force fresh selection;
explicit RequireFresh bypasses selection reuse as well as required occurrence reuse.

Targeted invalidation after local persistence remains immediate, regardless of entry age; do not
wait for expiry or reset unrelated entries. Consume reliable existing remote-change notifications
if available, without requiring a new notification protocol. Maximum age bounds reuse of an
observation, not remote propagation time or globally current results. A failed refresh returns an
error and leaves no retained determination for that refresh.

The host measures age with its monotonic clock, not cross-process wall-clock comparisons. A
host-local calculation is dated conservatively from calculation start. At dispatch, omit expired
entries and carry the remaining lifetime for reusable entries; the guest consumes that budget
without resetting it. Echoed entries preserve their original host observation basis, regardless
of guest binding, return hydration or adoption. A genuinely new/refreshed guest determination is
dated conservatively from host request dispatch on return, so its retained lifetime includes the
whole round trip. The host rechecks age against its own clock as well as the captured per-entry
revision guard before adoption. Transport is not a new observation; omitted entries are not
freshened or deleted merely by omission. No synchronized guest timestamp is required.

For example, an entry already 60 seconds old at dispatch has at most 30 seconds remaining. After
a 10-second round trip, an unchanged echo has at most 20 seconds remaining, while a genuinely
refreshed determination has at most 80 seconds. A request longer than the maximum may return
valid exact-reference results, but its newly resolved determinations are too old for host cache
adoption. Discarding those optional cache returns does not retry reads or replay Commit. This
conservative dating can reduce cache reuse after long loads/Commits; it does not impose a request
timeout or response-arrival freshness guarantee.

### 6.3 Concurrent resolution and invalidation

A calculation begun before invalidation must not repopulate the registry with an obsolete result
after invalidation. Guard installation against the host revision captured for the lineage, using
existing synchronization or an equivalent per-lineage generation check. Coordinate invalidation,
refresh and return adoption so older successes or failures cannot overwrite/remove newer state,
including when a determination was removed. The same contract applies to local calculations and
transported returns. Refusing installation does not force a read retry or invalidate its valid
exact-reference result. Required calculation failures still propagate; successful None is not an
error. No globally synchronized snapshot or response-arrival freshness guarantee is implied.

### 6.4 Other caches

The relationship cache has one job: retain the membership read from storage. For Lineage-bound
targets, cache the stored lineage roots; for Version-bound targets, cache stored exact references.
The Lineage Registry has a separate job: retain each lineage's selected version or successful
None. Membership TTL governs stored membership, not how long a previously selected version is
returned by a new read.

| Relationship direction/binding | Cached targets | Ordinary read |
| --- | --- | --- |
| Lineage-bound forward or approved fixed inverse | Stored roots | Resolve through the Lineage Registry |
| Version-bound declared | Stored exact references | Return exact targets without evolutionary selection |
| Version-bound inverse | Stored exact candidates | Select source lineages, then intersect participation |

Retain the compact direction/binding/root facts required by the existing retrieval/cache path
and supported occurrence IDs/order/multiplicity. This does not require exposing every SmartLink
field in every public HolonCollection, another collection family or occurrence facts on targets.

Carry these facts alongside stored membership in the internal fetch/cache containers, independently
of optional descriptor-policy association. The physical bucket supplies source/name; Lineage-bound
stored references already supply roots. Version-inverse candidates retain their separate root facts
for grouping without hydrating each saved target. Preserve per-occurrence semantics unless bucket
consistency is established. See the [minimal internal handoff](../core-runtime/runtime-shared-types.md#relationship-read-apis-and-occurrence-metadata).

Every ordinary related_holons read classifies applicable exact/root evidence and applies target
selection before returning its result. Reuse compatible Lineage Registry determinations once per
distinct required lineage within the operation. A warm registry lookup need not fetch storage or
walk topology. Version-exact declared traversal and stored_related_holons need no evolutionary
selection. Keep selected references distinct from stored roots/exact targets; never replace cached roots with resolved versions.

For P1 Orders to Order root O1, O2 publication invalidates the Order's selection entry without
changing that stored association. The next ordinary read can select O2 from the same cached
occurrence. Membership TTL must not freeze the first selected Order version.

Physical occurrence changes have a separate coherence requirement: local writes update or
invalidate affected membership buckets, including materialized inverses and historical key rows
where written. P2 publication can add O1 OrderedBy P2; retaining only cached P1 evidence would
incorrectly omit the Person lineage when selection chooses P2. Registry invalidation alone is
insufficient. Completion handling must account for persisted or uncertain effects;
a proven no-write Rejected outcome does not require a write-driven membership invalidation.
Prevent an in-flight older fetch from reinstalling stale evidence after local-write invalidation.

Commit returns a deduplicated affected-bucket list identifying physical (source holon, relationship
name) scopes within the executing Space. Accumulate potentially affected buckets before link
write/removal attempts, including declared, paired inverse, shared-root and ownership-index paths.
Complete outcomes carry the accumulated list; conservative entries for idempotent
attempts are permitted. The host invalidates those membership buckets before exposing completion,
leaving unrelated memberships and their TTL/Reuse/Fresh policies intact. This is not a flush of all
maximum-age memberships on every Commit and does not replace targeted lineage-selection invalidation.

If persistence may have occurred but the response or complete affected-bucket information is missing
or unusable, conservatively clear relationship membership for the affected Space and fence older
fetches. Missing information is not an empty list. A demonstrated no-write rejection or confirmed atomic rollback needs no
write-driven flush. Cache reconciliation must not replay Commit, change its authoritative outcome,
mutate already returned collections or retarget references. Guest consumers reading after writes
use the same effect information for request-local coherence; a host return-time invalidation alone
cannot repair same-request stale reads. Physical descriptor effects retain their existing separate
reset contract. The cache's policy/descriptor association is not itself membership and follows its
own invalidation rules.

Keep invalidation targeted to affected buckets/lineages where effects are established; ordinary
relationship changes do not invalidate unrelated lineage selection. Session retirement alone
does not imply membership mutation. Replacing a cache entry must not mutate an already returned
read result. Required evidence and transport failures remain failures, not empty membership.

RequireFresh bypasses retained occurrence evidence and selection determinations as required by
their contracts. Remote membership and topology observations retain their existing freshness
limits; no globally synchronized snapshot or new-transaction refresh override is introduced.
Per-read selection cannot recover candidate occurrences missing from stale membership evidence.

Already returned exact references and result collections stay pinned. A later read can return
different applicable versions without retargeting them. Lineage Registry invalidation remains
distinct from descriptor/Visualizer Session retirement, retained-choice reconstruction and
agent-requested DAHN reconsideration. Per-read relationship selection does not rerank or replace
an established Visualizer choice. Historical sovereignty and prospective assessment retain
their own evidence contracts. The implementation plan records the current local-write coherence
gap; this specification does not claim existing Commit already supplies bucket invalidation.

## 7. Navigation and consumer contracts

### 7.0 Stored occurrences and resolved navigation

The [runtime read API contract](../core-runtime/runtime-shared-types.md#relationship-read-apis-and-occurrence-metadata)
names related_holons / all_related_holons for ordinary navigation and stored_related_holons /
all_stored_related_holons for underlying occurrence evidence. Named forms return the existing
HolonCollectionHandle; all-related forms return RelationshipMap. Both preserve bound
HolonReferences and per-occurrence evidence rather than introducing a LineageCollection.

Stored reads address only the explicitly requested physical source anchor. They do not apply
inheritance, combine exact/root buckets or select target versions. A stored Lineage-bound target
remains its root even if that lineage currently resolves to None or errors. Ordinary navigation
applies the existing effective-value semantics where defined, then binding-aware scope and
selection. These are different result contracts and must not share a cached resolved collection
as if it were stored evidence. Freshness policy remains separate from this distinction.

Saved cloning and successor construction use stored occurrences and copy only locally authored
declared relationships, preserving stored endpoints, order, multiplicity and relationship facts.
They must neither omit a target because resolution returns None nor fail merely because
evolutionary resolution is unavailable. Real descriptor, stored-read and decoding failures still
propagate. Cloning uses the existing new-source occurrence-identity policy after reading evidence.

Structural callers use stored reads: immediate Predecessor/Successor and head/history traversal;
descriptor construction over exact SourceOf, Components, Rules and contract-declaration evidence;
exact Schema membership; persistence conflict/removal/retry preparation; and prospective Commit
input construction. Descriptor inheritance is computed explicitly from that evidence and is not
evolutionary target selection. Do not infer raw-read intent from a relationship name or extend
ordinary navigation with hidden structural exceptions. Applications and ordinary query traversal
use related_holons unless they explicitly request historical/structural evidence.

For stored P2 Orders to O1 (Lineage), stored_related_holons(Orders) retains O1 while ordinary
related_holons(Orders) can return selected O2. For A1 -> A2 -> A3, a stored Successor read at A1
returns immediate A2 even when LatestSettled selects A3. Explicitly reading a root bucket does
not recover per-version inverse contributions already represented as shared root membership;
historical investigation follows exact declared records and topology when those facts are needed.

Prospective validation receives saved stored members and their aligned navigation facts through
the internal FetchedRelationship evidence path, including cache hits. Public stored-read return
types remain unchanged. Capability 4 combines this evidence with staged deltas and derived
inverses before prospective selection; validated roots support grouping without hydrating each
historical candidate merely for lineage identity. Required metadata failures remain errors.
This internal access does not expose private cache state or turn ordinary navigation into
prospective assessment.

### 7.0.1 Staged navigation and lineage-aware matching

A staged source preserves authored membership independently of navigation results. For a copied
PreferredUsage association rooted at U1 with U3 selected, stored_related_holons returns U1 and
ordinary related_holons returns U3. Successful None omits the ordinary result without erasing the
stored association; resolution errors propagate from ordinary reads without blocking stored reads
or cloning. Never replace U1 with U3 merely by reading. Transient/staged target references remain
as authored, including explicitly supplied staged successors; no prospective selection is implied.

For Lineage-bound relationships, staged add/remove and duplicate-disallowed checks compare
Space-qualified lineage identity, without selecting a version or using key equality. Removing U3
can match stored U1; adding U3 when that lineage is already present is a no-op when duplicates
are disallowed. Version-bound matching remains exact. Re-import reconciliation uses the same
binding-aware target equality so a different version of the same lineage alone does not produce
a membership delta or unnecessary successor. Other content, ordering and occurrence changes
remain real deltas.

Unsaved targets retain transaction-local identity unless an existing staged-source identity
establishes their lineage; do not infer shared lineage from a key. Where duplicates are permitted,
lineage equality identifies a target, not a unique occurrence. Existing occurrence discriminators,
mutation scopes and accepted anchors govern occurrence-specific removal and movement. A selected
reference may identify a membership to mutate without replacing its authored persistence anchor.
Preserve existing bulk-removal semantics and clone-versus-successor identity rules; navigation does
not mint new occurrence identities. Reuse existing relationship semantics for staged classification,
not fabricated LinkTags or a new in-memory collection representation.

### 7.1 Forward navigation

A standalone LineageReference identifies a lineage and resolves explicitly to an optional exact
HolonReference. Ordinary relationship APIs return an exact HolonCollection. LineageReference is not a HolonReference variant and implements neither
ReadableHolon nor WritableHolon. Persisted occurrences carry explicit direction and target
binding. Version-bound forward traversal returns exact stored targets. Ordinary saved
Lineage-bound forward traversal resolves each target lineage automatically under the utilization
context, omits successful None and propagates errors, then returns selected pinned exact targets.
The persisted binding/root association does not change; explicit resolve() is not required at
every traversal call site. Existing cache freshness and actual duplicate semantics remain;
staged saved-target navigation follows the authored-anchor contract below. Root properties never substitute for selected content. Version-bound effective
inverses use §7.2; the approved Lineage-bound fixed-association inverses resolve distinct root
memberships as described below. Returned collections contain exact selected HolonReferences,
not lineage-reference variants. No LineageCollection is required. Preserve genuine occurrence
provenance, ordering and duplicate semantics independently of discovery-row duplication.

Stored transient/staged collections retain their explicit authored references. Ordinary staged
navigation resolves saved Lineage-bound targets using committed lineage selection; Version-bound
targets remain exact, and transient/staged target references remain authored. This does not select
through a prospective staged graph, populate local inverses or fall back to saved source buckets.
Commit retains its separate prospective nursery, affected-bucket and candidate-validation model.
No staged overlay is added to the committed resolver or ordinary saved navigation.

Root SmartLink properties cannot be treated as selected-version properties. Retrieve the
selected version's projection through existing mechanisms when required. Effective cardinality
uses resolved membership, not unresolved roots or failed reads.

#### Resolve before returning ordinary related holons

Ordinary get_related_holons for a saved inverse uses the persisted direction and binding.
Version-bound candidates are grouped by their validated root metadata, resolved across complete
source lineages, and intersected with exact materialized participation. For a Lineage-bound
fixed-association inverse, deduplicate logical root memberships and resolve each lineage; the
validated cross-version association invariant establishes selected-version participation.
Return an exact HolonCollection before ordinary cardinality. None contributes zero; errors
propagate. Genuine occurrence multiplicity is separate from historical versions or key-index rows.

Raw historical, structural and prospective Commit operations retain their exact evidence and
authored candidates. An exact Schema-version membership read does not acquire a LatestSettled
roster merely because its members have newer versions.

Retained historical inverse evidence does not independently reserve cardinality when its lineage
resolves to no applicable holon. For a fixed ProfileOfSpace association, all versions retain the
same exact Space endpoint through Version binding, so participation follows that invariant. Ordinary retraction may make an
optional profile absent without erasing its versions or inverse evidence. A new profile lineage
must satisfy the resulting resolved inverse cardinality. Publication reviving the earlier lineage
must also satisfy prospective inverse cardinality, including any replacement still applicable.
This uses general resolution and validation; it introduces no profile retirement flag or special
cardinality counter. General deletion permission and explicit structural/history read contracts remain independent.

### 7.2 Version-bound effective inverse navigation

#### Combined exact-version/root retrieval

For ordinary saved relationship navigation, obtain the navigated exact version and its native
lineage root, then request the named buckets at both anchors in one retrieval operation. When
the exact version is the root, request that bucket only once. One operation may require two
backend bucket reads; this is not a single-lookup or atomic cross-bucket snapshot guarantee.
Apply the existing access and freshness contracts to both reads.

Select applicable physical evidence before resolving targets:

| Bucket anchor | Applicable occurrence metadata |
| --- | --- |
| Navigated exact version | Declared; or Inverse with paired_forward_target_binding Version |
| Navigated lineage root | Inverse with paired_forward_target_binding Lineage |

When both anchors coincide, classify each occurrence once. Do not import a root-version
Version-addressed inverse or a root's declared relationships into a successor's result.
Well-formed evidence outside the applicable scope is excluded; malformed encoding or required
metadata and retrieval failures remain errors. Empty evidence does not establish that the
relationship name is valid. Preserve genuine occurrence multiplicity and provenance.

Use persisted direction and paired-forward binding to choose scope; descriptor resolution is
not a prerequisite for bucket selection. The occurrence's own target binding then determines
its target-resolution path. This does not globally normalize exact references to roots, walk
Predecessor ancestry, copy inverse links into successors or change raw structural/history reads.
Transient reads retain authored local collections. Staged stored reads retain authored anchors;
ordinary staged reads resolve saved Lineage-bound targets as specified below. Neither manufactures
inverses or imports saved-source buckets; Commit uses its separate prospective model.

Version-bound inverse SmartLinks identify exact historical declared-source versions
(the targets of inverse occurrences). Their presence is membership evidence, not a
determination of which declared-source version currently represents its lineage. Unlike version-bound forward navigation, ordinary version-bound inverse
navigation requires version selection.

An effective inverse must reflect the corresponding forward relationship in the applicable
utilization context. Select the applicable version across the entire declared-source lineage, then
intersect that selection with the populated inverse membership. Never calculate settlement over
only the inverse candidates.

**Protocol:**

1. Obtain materialized inverse candidates through combined exact-version/root retrieval and the kernel EffectiveValues contracts. Paired-forward Version evidence applies at the exact declared target; paired-forward Lineage evidence applies at its normalized root. Preserve the physical bucket anchor and each actual occurrence's provenance. Where semantic inheritance applies, preserve the kernel-selected rule across the relevant source's Extends ancestry. Evolutionary Predecessor ancestry is not Extends inheritance. Never reverse an inherited forward EffectiveValues result to invent inverse occurrences.
2. Group candidates by the required, PVL-validated target_lineage_root carried in each SmartLink, qualified by the target's Space. Retain the exact version identifiers and associated occurrence information. Grouping does not hydrate each SavedHolon or walk ancestry; the link metadata records the same immutable root available from native VersionMetadata.
3. Derive a standalone LineageReference from a candidate exact reference for each distinct lineage. Invoke resolve with the utilization context and applicable freshness once per lineage: LatestSettled when confirmed unaffiliated, adopted EU configuration when affiliated. Reuse compatible determinations within the operation.
4. On `Ok(Some(selected_version))`, retain only inverse occurrences whose exact version identifier equals `selected_version`. If none match, omit that lineage. On `Ok(None)`, omit that lineage. On `Err`, propagate the failure rather than treating it as absent membership.
5. Return an ordinary exact HolonCollection using the retained occurrences and existing collection ordering and duplicate semantics. Use the retained selected-version SmartLink projection where sufficient; materialize holons only as needed.

```text
for (lineage_id, occurrences) in group_by_lineage(inverse_links):
    selected = lineage_reference(lineage_id).resolve(context, freshness)?
    if selected is Some(version_id):
        retain occurrences where occurrence.version_id == version_id
```

Required SmartLink root metadata is immutable identity evidence, not selected-version
content, Lineage binding or a registry determination. Coordination reuses metadata
returned by node publication when preparing exact forward/inverse links; PVL validates
that the encoded root agrees with the exact target's valid record. The storage
specification owns its compact post-prefix encoding: direction and binding share
PayloadFlags with conditional root presence and inverse paired-forward binding, while decoding always supplies root
identity. Commit validates descriptor agreement; descriptor-aware peer validation
is not part of the design. Saved navigation can consume those indicators without first acquiring
a relationship descriptor; raw structural/history reads retain their own contracts. This avoids historical candidate
hydration for grouping, but does not eliminate occurrence retrieval or cold resolution.

The registry remains keyed by lineage identity, not relationship identity or candidate set. A
successful selection that does not match any inverse occurrence remains a successful registry
determination; it must not be replaced with `None`. Membership filtering belongs to relationship
navigation, not LineageResolution. Effective cardinality is evaluated after filtering.

For example, A1 and A2 both relate to B1, but A3 removes that relationship. B1's historical
inverse membership is {A1, A2}. If A3 is LatestSettled, the effective inverse returns zero
holons from A's lineage, not A2. If A2 is LatestSettled, it returns A2. If settlement retreats
to A1, it returns A1. No additional forward traversal is required where the existing inverse
evidence completely represents the corresponding forward membership.

Explicit historical retrieval and raw Predecessor/Successor topology traversal bypass effective
inverse selection. Future Evolutionary Unit integration replaces independent LatestSettled
selection with applicable configuration selection where required; the exact membership test is
unchanged. Version/Version pairs preserve exact occurrence evidence in both directions.
Approved Lineage-bound fixed inverses instead retain shared root membership under the contract
below; exact historical declared associations remain available. Other mutable non-definitional
relationships retain their ordinary exact-pair persistence and prospective validation contracts.

#### Hybrid binding for fixed associations

| Declared relationship | Target binding | Inverse relationship | Target binding |
| --- | --- | --- | --- |
| OwnedBy → stable Home Space | Version | Owns → owned lineage | Lineage |
| HasInterior → stable interior Space | Version | IsInteriorOf → Agent lineage | Lineage |
| ProfileOfSpace → stable Space | Version | HasSpaceProfile → profile lineage | Lineage |
| DescribedBy → exact governing descriptor | Version | Instances → instance lineage | Lineage |
| Variants → exact variant | Version | VariantOf → exact enumeration versions | Version |

A Lineage-bound inverse stores the declared source's root as its target. Its membership is
shared by source versions; it does not preserve per-version inverse contributions. Exact
historical declared associations remain available on those versions. A root-version reference
and a lineage target remain distinct through explicit binding metadata.

For the four approved Lineage-bound inverses, the declared association is required and fixed
across every valid source successor. Generic descriptor-level validation enforces cardinality
and fixed membership; no navigation branch tests relationship names to infer continuity. Every
valid selected source version necessarily participates, so resolution needs no additional
forward participation read. Invalid removal or transfer is rejected before writes rather than
triggering historical support scans. Retraction and resolution to None do not delete shared
historical membership. No generic Lineage-bound mutable-inverse behavior is authorized by this
rule: such membership would require separate participation evidence or verification. VariantOf
remains Version-bound and follows select-then-intersect even when multiple versions share a root.
Non-versionable targets admit either binding under the
[non-versionable target resolution contract](#non-versionable-target-resolution); the explicit
Version bindings in the table remain valid choices.

Instances is safe under this rule because DescribedBy explicitly declares
MembershipFixedAtFirstCommit true and first publication fixes each instance lineage's exact
DescribedBy target. Every valid successor retains that same descriptor version; publishing D2
never moves instances governed by D1 into D2.Instances. Thus a stored instance-root membership
is sufficient participation evidence for whichever instance version is selected. This is not a
general property of inverses: if E3 can omit V1 from Variants, resolving E's root alone cannot
prove E3 participates in V1.VariantOf. Mutable inverses retain exact evidence and
select-then-intersect. Inheritance of a descriptor's contract is separate from both rules.

Deleting an eligible exact version writes native Delete evidence without deleting its declared
SmartLinks or shared inverse root membership. Ordinary reads resolve the retained root and omit
it when selection successfully returns None; they do not promote a predecessor merely because
the settlement was retracted. Stored reads retain the root, and exact historical declared records
remain accessible. This is the same generic behavior for Instances and Owns, not per-version
inverse cleanup or reference counting. A forbidden removal/replacement of an established
DescribedBy or OwnedBy association is rejected before relationship writes. Registry invalidation
is targeted at the changed lineage; membership need not be invalidated solely for native Delete.

Instances discovers lineages governed by the exact source descriptor, not every historical
instance version and not instances of every descendant type. Stored Instances also returns roots;
a historical version inventory must explicitly traverse lineage history and exact declared facts.


Owns contains one logical membership per owned lineage, including keyless lineages. A keyed
initial membership also supplies historical key discovery. Additional historical key-to-root
rows use distinct index occurrence identities, create no paired inverse and do not add semantic
members. Ordinary Owns filters those additional rows; whole-Space discovery may deduplicate all
root targets. Unchanged and previously indexed keys reuse their existing association. Raw
storage retains physical rows; ordinary navigation resolves distinct members before counting.
This reuses ownership infrastructure without requiring a separately queryable index namespace.
Neither discovery-row keys nor root smart properties establish selected-version content.

Home Space remains fixed independently of selection. Historical sovereignty separately prevents
reacquisition when IsInteriorOf resolves to no current Agent; absence is not unclaimed status.
SpaceProfile reuses DisplayName.PropertyType and Description.PropertyType, both required string
properties when a profile exists. Its instance key rule is Canonical.NoneRule: it has no Key
and is discovered through HasSpaceProfile. DisplayName does not govern Agent-scoped We-Space
membership keys or Agreement-established public names. The profile is optional; its absence does not make the Space
invalid. Descriptive edits publish profile successors without changing Space identity. Requiredness
is the existing shared PropertyType contract, not an override on the profile's property binding.

HasSpaceProfile can retain several historical profile lineages, but successful resolution must
produce at most one current profile. Ordinary retraction permits absence and later replacement;
revival must satisfy prospective cardinality against any applicable replacement. No profile
reservation flag, cleanup or special-purpose lifecycle logic is introduced.

Standalone LineageReference retains its separate identity/selection API. Registry population
remains lazy with existing invalidation/freshness rules. Immutable root affiliation, adopted EU
configuration selection, exact returned references and existing Commit retry semantics are
unchanged.

Schema Components/Rules, enum VariantOf and Theme AssignedForTheme also retain exact inverse
occurrences rather than shared root membership. Exact structural/package reads preserve the
historical evidence needed by their owning contracts; ordinary effective navigation does not
invent a current Schema roster. Logical-owner continuity compares derived lineage identities.
Mutable non-definitional membership still uses exact paired occurrences and the same separation
of current selection from historical participation; its ordinary Commit lifecycle is unchanged.

A mixed inverse candidate collection checks eligibility per source lineage. EU-affiliated
candidates require configuration selection, not independent LatestSettled. Raw historical
membership and exact topology remain available to persistence, validation and explicit history
operations independently of ordinary effective filtering.

#### Inverse cardinality scope

Navigation returns the correctly selected occurrence collection before conformance assessment.
It does not replace an absent selected participant with stale evidence merely to satisfy a
declared minimum. Returning an empty collection and rejecting a mutation that would produce
that collection are separate responsibilities. Cardinality enforcement belongs to the shared
relationship validator; the navigation adapter supplies its correctly scoped membership.

Prospective inverse cardinality applies to the target version selected for its lineage in the
post-Commit state. Superseded target versions retain historical evidence without independently
reserving or requiring effective inverse membership. If the lineage selects no target, it has
no selected target on which to enforce that inverse cardinality. This selection scope does not
exempt any staged candidate from content and structural validation, including a candidate that
will not become selected.

Inverse cardinality uses the same applicable anchor and resolved membership as ordinary
navigation. A paired Lineage-bound forward association is assessed at the target lineage root,
not against each successor's empty physical bucket. A paired Version-bound forward association
retains exact-target scope. Count after source-lineage selection and actual participation
filtering (or the approved fixed-association invariant); historical versions and duplicate
retrieval of one root bucket do not inflate membership.

For Lineage-bound Orders / Version-bound OrderedBy, P2 retaining Orders to the lineage rooted
at O1 contributes exact inverse evidence at O1. Publishing O2 alone needs no Person repointing
or inverse copying. Ordinary OrderedBy from O2 selects the Person version from O1's evidence;
ExactlyOne refers to that effective root-addressed collection. This illustrates binding semantics
and does not prescribe a universal Person/Order schema.

Prospective Commit assessment uses this same scope over committed evidence plus proposed
removals, additions and derived inverses, including declarations copied into successors. It
accounts for proposed version selection and existing branches through the Commit-local model,
not a saved-only registry lookup. Missing required authority or evidence is not an empty set.
This rule does not add staged overlays to ordinary saved navigation or require physical inverse
links on every target successor.

### 7.3 Saved-key lookup and query extent

When the runtime-designated Space has no saved identity yet, saved-key candidate discovery
returns no lineage roots without storage reads. Single saved-holon lookup consequently reports
ordinary not-found. Staged/Nursery lookup remains independent, and contextual loading_space
resolution uses the designated reference directly. This guard tests absence of a saved identity,
not the reference variant: a staged reference backed by an existing saved Space retains its
persisted lookup scope. Once the Space is successfully published, ordinary saved lookup applies.

Ordinary saved-key lookup MUST resolve candidate lineages before matching the requested key.
The historical keyed Owns index discovers candidates; it neither asserts the current key nor
selects a branch. The lookup protocol is:

1. Retrieve root-targeted Owns rows for the requested canonical key, including the keyed initial
   membership and additional historical discovery rows, and deduplicate Space-qualified lineage identities.
2. Obtain a standalone LineageReference per candidate and resolve it in the utilization context
   under the applicable freshness contract. Confirmed unaffiliated lineages use LatestSettled;
   affiliated ones use the adopted EU configuration. Do not reduce traversal to matching-key
   versions or choose a branch because its key matches.
3. Omit successful None. For Some(exact reference), read that selected version's actual stored
   Key. A keyless selected version or a different key is a nonmatch. Root/occurrence cache hints,
   historical index keys and recomposition cannot substitute for the selected record's key.
4. After matching, no selected holon yields HolonNotFound; exactly one yields its pinned exact
   reference; multiple matching lineages yield typed key-lookup ambiguity carrying the matching
   lineage and selected-version identities. A selected settled ancestor need not be a head.
5. Propagate required affiliation, configuration, lineage, record and transport failures. An
   unavailable candidate is not None or a key nonmatch, even if another candidate matches.

For A(alpha) -> B(beta) and A(alpha) -> C(gamma), LatestSettled selects A. Ordinary lookup(alpha)
returns A; lookup(beta) and lookup(gamma) return HolonNotFound. Exact B/C retrieval and explicit
branch exploration remain available. Conversely, a linear change to a differently keyed selected
successor leaves the historical key nonresolving: index entries are not aliases.

Historical key reservations remain associated with their lineages regardless of current
selection or lookup absence. Uniqueness enforcement uses retained key evidence under its owning
contract; read-time result ambiguity is assessed only across matching selected holons. This
contract intentionally supersedes active-head/key filtering for ordinary saved lookup. Exact
references do not rediscover keys, and key composition remains a separate read-only operation.

For untethered query Seed/extent, resolve owned candidate lineages to applicable exact versions.
Within an operation, reuse a determination for repeated occurrences of the same lineage/context.
Do not use root smart properties to filter selected versions. Query integration may extend the
registry with selected-version projection metadata and host/guest transfer. Predicate pushdown,
transport size, delta merging and freshness coordination belong to the query integration plan.

#### DAHN established experiences retain their application contract

Lineage resolution selects applicable exact content for a read; it does not retarget an
already returned reference or authorize application to an open experience. DAHN occurrences
retain established Visualizer/configuration bindings through ordinary rerenders. Usage successor
publication and registry/prepared-result invalidation do not silently remount or replace a valid
mounted experience. Background save completion must not overwrite newer foreground Usage state.

The [existing DAHN open-view application contract](../hx/dahn-design-spec.md#session-choice-and-application-to-open-views)
owns explicit application, readiness, contracted-state preservation and publication atomicity.
This specification introduces no alternative application/adoption policy. Experience Upgrade
Session acceptance versus durable-save completion remains separately owned by that workflow,
not a prerequisite for independent lineage resolution.

### 7.4 Explicit evolutionary exploration

History and active/structural-head discovery may reuse the service's evidence helpers, but
return plural exact results where appropriate. They must not filter out branches merely because
ordinary navigation selects a common ancestor. Exact historical retrieval remains governed by
existing access and storage contracts. Merge-base computation for content reconciliation is not
the LatestSettled algorithm.

LatestSettled may return a common ancestor while competing branches remain. A lookup result
is therefore not evidence that the lineage has one active head or that staging from it will
advance ordinary selection. An additional successor from that ancestor can form another branch
and leave the settled result unchanged. Without multiple-predecessor merge authoring, such
branching may remain unreconciled; retraction alone does not reconcile histories. Explicit
active/structural-head and history operations expose topology independently of ordinary lookup.

### 7.5 Retraction and bounded affected-relationship discovery

**Staged retraction and its affected-relationship discovery are deferred proposals.** The
[investigation draft](../transactions/issues/staged-retraction-through-commit-draft.md) is not a
settled lifecycle contract, implementation commitment or navigation-activation prerequisite.
Ordinary resolution still interprets valid native Delete evidence under the established rules;
deferral does not remove retraction from LatestSettled or erase historical evidence. How domain
retraction should be staged, assessed and persisted together with other mutations needs deeper
review. This specification does not require a new retraction disposition or response protocol.

## 8. Design authority and remaining boundaries

This specification owns LatestSettled, successful-result retention, per-lineage coherence and
the independent-resolution contribution to effective navigation. KEA owns the architectural
identity, ancestry, retraction and ownership model; Runtime Shared Types owns the shared
reference representations; the descriptor kernel owns semantic inheritance; storage owns exact
evidence and physical SmartLinks. Commit and validation continue to own prospective authored
state and persistence outcomes.

This design supersedes the earlier ordinary active-head-count selection alternatives,
LineageReference-as-HolonReference-variant proposal, blanket exact-Owns/Lineage-binding-retirement proposal, and prohibition
on a shared derived lineage-resolution registry. Explicit active-head exploration remains
available. Ordinary saved-key lookup now resolves lineages before actual-key matching; historical
key reservations and exact historical reads remain intact.

EU configuration selection, concrete prospective/inverse integration and registry placement/synchronization remain bounded integration
work. The implementation plan records sequencing, acceptance evidence and code-audit gates.
These boundaries preserve the root affiliation invariant in §2.2 without selecting detailed EU
schema declarations, a new write protocol or a persisted topology model.
