# MAP Holon Evolution Design Specification

**Revision:** 0.11 — Combined navigation, prospective cardinality and staged retraction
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
root identity, retaining the Space/access context needed for lineage operations. A root-version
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

resolve first establishes affiliation through the authoritative root fact. Known unaffiliated
lineages use LatestSettled. Affiliated lineages use the utilization context's adopted exact EU
configuration and that configuration's selection for the lineage. An applicable configuration
that excludes the lineage returns None. Missing required configuration, unknown eligibility and
operational failures return errors. They never trigger a fallback to LatestSettled. The selected
HolonReference is exact and pinned; later resolutions do not change its referent. EU configuration
selection does not use the EU's independent LatestSettled version in place of explicit adoption.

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
established affiliation, or transfer it to another EU. A retained partial Commit cannot choose a
different affiliation on resubmission after the root has been persisted; existing Commit retry
semantics preserve the original root identity and affiliation fact. Root creation remains editable
before first persistence. No later affiliation or transfer mechanism is defined here. Combined with historical key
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
serialization, reference binding and response hydration. Resolution-consuming requests
carry the registry owner's state alongside the executing domain/read transaction;
the restored guest Space makes that registry available across the request. Registry
holons stay in their own owner's pool, never copied into the domain transaction's
Nursery or transient pool. Returned owner state updates the same long-lived host owner;
new guest contexts do not imply a cold host registry. No separate registry snapshot
protocol, registry-specific retry engine or new public transaction lifecycle is required.

Registry updates are derived runtime state, not domain publications. Maintaining the
registry does not Commit its owning transaction or persist it to the DHT. Local
persistence remains a deferred optimization. Existing concurrency protection in §6.3
also governs returned owner state; an obsolete return cannot restore invalid entries.

### 4.3 Affiliation retention and coordinated evolution

A future registry extension may retain the root-derived immutable affiliation specified in §2.2.
It must distinguish confirmed Unaffiliated from affiliation not yet determined. Affiliated
identifies an EU lineage, not its currently adopted version. Retention does not create a second
authoritative affiliation fact or permit successor-specific affiliation.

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

    invalidate(root)
    result = calculate_latest_settled(root, freshness)
    if result is Err:
        return result
    retain successful result(root, result.value, observation_metadata)
    return result
```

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

Invalidate when new evolutionary evidence becomes visible to the runtime. If an operation
reports failure after partial persistence, use existing recovery/publication semantics and
invalidate any lineage whose evidence may have changed. Do not assume every failed transaction
leaves storage unchanged.

Existing domain Commit responses supply the evidence for assessing impacted lineages.
Guest publication paths invalidate affected entries while executing; host outcome handling
uses those responses to invalidate the same affected entries in the Space-owned registry,
including Incomplete outcomes and retained resubmission. LoadHolons' built-in Commit follows
the same contract. Invalidation is targeted: no whole-registry reset and no new invalidation
manifest is required. Staged edits alone are not evidence of saved-state change; ordinary
non-evolutionary relationship mutations do not invalidate LatestSettled solely for that change.
Returning registry-owner state must preserve these targeted effects rather than restore an
older determination. Domain outcome and registry-owner lifetime remain independent.

Prefer invalidation to eager recalculation. A newly committed version is not necessarily
LatestSettled: other branches may already exist. Do not initialize an entry from a write alone
unless the full resolution result is justified.

### 6.2 Remote activity and freshness

Remote successors and Delete evidence can become visible without local writes. Apply existing
freshness policy; consume reliable existing change notifications if available, but do not
require a new notification protocol. Expired entries are not usable as fresh results. A failed
refresh returns an error and leaves no retained determination for that refresh.

### 6.3 Concurrent resolution and invalidation

A calculation begun before invalidation must not repopulate the registry with an obsolete result
after invalidation. Use existing synchronization or a per-lineage generation guard (proposed
implementation option). Under a generation guard, capture the generation before calculation,
publish only if unchanged, and retry or report a retryable failure if invalidated during
calculation. Coordinate concurrent refreshes so an older failed or successful refresh cannot
remove or overwrite a newer successful entry. No global DHT snapshot is implied.

### 6.4 Other caches

Relationship caches can retain collections of exact selected references. Their existing
membership policy continues to govern reuse: a permitted hit may return its retained exact
collection after the registry has been invalidated. Registry invalidation alone neither
retargets those references nor forces a membership refetch. On a collection miss, expiry,
explicit refresh or explicit re-resolution, navigation obtains a determination satisfying the
caller's applicable freshness requirement from LineageResolution.

RequireFresh bypasses both retained collection and retained determination, and refreshes the
underlying evidence where selection is needed. An entry observed under a weaker freshness
requirement cannot satisfy a stronger one merely because it exists. No new-transaction refresh
override or additional invalidation of physical membership caches is introduced.

Already returned exact references remain pinned. A fresh registry determination and an older
collection permitted by its membership policy can coexist; there is no Space-wide latest-version
snapshot. The registry's per-lineage invalidation is distinct from Space Session retirement of
prepared descriptor/Visualizer products. It does not retire, retarget or reconstruct those
products, whose owners retain their existing lifecycle and adoption contracts.

For example, an inverse collection cached as [A1] may remain reusable under its membership policy
after a successor invalidates A's registry entry. A permitted cached read can still return A1;
RequireFresh refreshes membership evidence and resolution before returning the applicable exact
participating version or absence. This is an explicit freshness contract, not a coherent snapshot
across separate lookup/navigation calls. A required refresh failure is an error rather than a
fallback to stale cached membership. Historical sovereignty and prospective Commit assessment
retain their separate authoritative inputs.

## 7. Navigation and consumer contracts

### 7.1 Forward navigation

A standalone LineageReference identifies a lineage and resolves explicitly to an optional exact
HolonReference. Ordinary relationship APIs return an exact HolonCollection. LineageReference is not a HolonReference variant and implements neither
ReadableHolon nor WritableHolon. Persisted occurrences carry explicit direction and target
binding. Version-bound forward traversal returns exact stored targets. Ordinary saved
Lineage-bound forward traversal resolves each target lineage automatically under the utilization
context, omits successful None and propagates errors, then returns selected pinned exact targets.
The persisted binding/root association does not change; explicit resolve() is not required at
every traversal call site. Existing cache freshness, actual duplicate semantics and authored
transient/staged behavior remain unchanged. Root properties never substitute for selected content. Version-bound effective
inverses use §7.2; the approved Lineage-bound fixed-association inverses resolve distinct root
memberships as described below. Returned collections contain exact selected HolonReferences,
not lineage-reference variants. No LineageCollection is required. Preserve genuine occurrence
provenance, ordering and duplicate semantics independently of discovery-row duplication.

This committed-state adapter applies to saved navigation. Authored transient and staged
collections retain their explicit bound references, including explicitly selected staged
successors; they are not projected through the committed resolver. Commit retains its
prospective nursery, affected-bucket and candidate-validation model. No staged overlay is added
to ordinary saved navigation.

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
Transient and uncommitted staged reads keep their authored local collections; Commit uses its
separate prospective model.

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
unchanged. Both directions preserve exact occurrence evidence. Mutable non-definitional
relationships retain their ordinary exact-pair persistence and prospective validation contracts.

#### Hybrid binding for fixed associations

| Declared relationship | Target binding | Inverse relationship | Target binding |
| --- | --- | --- | --- |
| OwnedBy → stable Home Space | Version | Owns → owned lineage | Lineage |
| HasInterior → stable interior Space | Version | IsInteriorOf → Agent lineage | Lineage |
| ProfileOfSpace → stable Space | Version | HasSpaceProfile → profile lineage | Lineage |
| Variants → exact variant | Version | VariantOf → exact enumeration versions | Version |

A Lineage-bound inverse stores the declared source's root as its target. Its membership is
shared by source versions; it does not preserve per-version inverse contributions. Exact
historical declared associations remain available on those versions. A root-version reference
and a lineage target remain distinct through explicit binding metadata.

For the three approved Lineage-bound inverses, the declared association is required and fixed
across every valid source successor. Generic descriptor-level validation enforces cardinality
and fixed membership; no navigation branch tests relationship names to infer continuity. Every
valid selected source version necessarily participates, so resolution needs no additional
forward participation read. Invalid removal or transfer is rejected before writes rather than
triggering historical support scans. Retraction and resolution to None do not delete shared
historical membership. No generic Lineage-bound mutable-inverse behavior is authorized by this
rule: such membership would require separate participation evidence or verification. VariantOf
remains Version-bound and follows select-then-intersect even when multiple versions share a root.
Lineage binding is not used for non-versionable targets such as HolonSpace.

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

The [transaction contract](../transactions/transactions-design-spec.md#staged-version-retraction)
owns staging and retry of exact-version retraction through Commit. Retraction contributes
proposed Delete evidence to prospective selection; it does not erase topology, historical
relationships or key reservations, promote a predecessor, or reconcile competing branches.

Discovery starts with the candidate's exact saved source, native root and before/proposed-after
selection. Inspect actual declared occurrence evidence on the previously and prospectively
selected versions, where present, and applicable fixed root associations. Their endpoints and
paired inverse descriptors identify inverse buckets whose effective membership may change.
Inspect root-addressed inverse evidence to identify declared sources whose Lineage-bound targets
resolve through the affected lineage. Resolve candidate source lineages and verify actual
participation before scheduling their affected forward commitments. Version-bound references
remain exact; retraction does not silently redirect or remove them.

Merge this neighborhood with ordinary staged additions/removals and copied declarations.
Deduplicate affected subjects and directional buckets while preserving occurrence multiplicity
and provenance. Use underlying occurrence evidence rather than an authoring clone that omits
inverses or an effective result that hides historical candidates. Lineage topology traversal
and high-fanout adjacency can still be substantial; no whole-Space membership scan or new
Space-wide reverse index is required by this discovery rule.

The rule relies on materialized paired evidence within the existing authority boundary, not an
assumption that deferred remote inverses are complete. Required unavailable evidence or aggregate
coordination rejects under the validation contract. Only affected lineage registry entries are
invalidated from Commit effects; this does not reconsider retained DAHN choices.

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
