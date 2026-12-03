# MAP Holon Evolution Design Specification

**Revision:** 0.8 — Selected-version saved-key lookup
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
It exposes lineage affiliation and explicit version selection, conceptually:

```rust
lineage_reference.affiliation() -> Result<EuAffiliation, ResolutionError>
lineage_reference.resolve(utilization_context)
    -> Result<Option<HolonReference>, ResolutionError>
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
before first persistence. No later affiliation or transfer mechanism is defined here.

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
| Runtime VersionMetadata | Obtain effective lineage identity from an exact version when needed |
| Successor SmartLinks | Discover observed descendants and structural heads |
| Predecessor SmartLinks | Discover immediate ancestry for common-ancestor reduction |
| Native Holochain Delete actions | Determine retraction of exact versions |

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

// Conceptual map, scoped to the applicable runtime/Space context.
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

The proposed initial placement is the existing Space-scoped runtime context, shared by
resolution consumers for that context. Reuse existing cache ownership and freshness mechanisms
where possible. The registry is not durable. Host/guest transfer is a separate integration
capability.

The registry must not share determinations across incompatible Space or access contexts. A
cached identity is not authorization to retrieve its content. Registry lifetime, eviction limits
and concrete synchronization primitives are implementation integration decisions to verify
against the current runtime.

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
ReadableHolon nor WritableHolon. All persisted occurrences bind exact versions. Ordinary forward traversal returns those exact
references; an explicit lineage operation may select another version without changing the
original reference or relationship. Version-bound inverse occurrences use §7.2. A LineageCollection
is not required: inverse candidates are grouped internally by existing lineage identities, with
a standalone LineageReference used once per distinct lineage. Preserve occurrence provenance,
ordering and actual duplicate semantics.

This committed-state adapter applies to saved navigation. Authored transient and staged
collections retain their explicit bound references, including explicitly selected staged
successors; they are not projected through the committed resolver. Commit retains its
prospective nursery, affected-bucket and candidate-validation model. No staged overlay is added
to ordinary saved navigation.

Root SmartLink properties cannot be treated as selected-version properties. Retrieve the
selected version's projection through existing mechanisms when required. Effective cardinality
uses resolved membership, not unresolved roots or failed reads.

#### Resolve before returning ordinary related holons

Ordinary get_related_holons for a saved inverse retrieves raw exact occurrence evidence
internally, derives Space-qualified lineage identities and resolves each distinct source lineage
through standalone LineageReference. Resolve across the whole lineage, then intersect the selected
exact reference with that inverse's materialized evidence. Return the resulting exact
HolonCollection before assessing ordinary cardinality. None contributes zero; errors propagate.
Actual occurrence multiplicity is separate from historical version multiplicity.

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

Version-bound inverse SmartLinks identify exact historical source versions. Their presence is
evidence of relationship membership, not a determination of which source version currently
represents its lineage. Unlike version-bound forward navigation, ordinary version-bound inverse
navigation requires version selection.

An effective inverse must reflect the corresponding forward relationship in the applicable
utilization context. Select the applicable version across the entire source lineage, then
intersect that selection with the populated inverse membership. Never calculate settlement over
only the inverse candidates.

**Protocol:**

1. Obtain the materialized inverse occurrence candidates through the existing relationship retrieval and kernel EffectiveValues contracts. For a local value, retrieve the exact target version's bucket. Where semantic inheritance applies, preserve the kernel-selected rule across that inverse source's Extends ancestry and the provenance of each actual materialized occurrence. Evolutionary Predecessor ancestry is not Extends inheritance. Never reverse an inherited forward EffectiveValues result to invent inverse occurrences.
2. Determine each candidate's lineage identity using existing version metadata and group candidates by lineage. Retain the exact version identifiers and associated occurrence information.
3. Derive a standalone LineageReference from a candidate exact reference for each distinct lineage. Invoke resolve with the utilization context and applicable freshness once per lineage: LatestSettled when confirmed unaffiliated, adopted EU configuration when affiliated. Reuse compatible determinations within the operation.
4. On `Ok(Some(selected_version))`, retain only inverse occurrences whose exact version identifier equals `selected_version`. If none match, omit that lineage. On `Ok(None)`, omit that lineage. On `Err`, propagate the failure rather than treating it as absent membership.
5. Return an ordinary exact HolonCollection using the retained occurrences and existing collection ordering and duplicate semantics. Use the retained selected-version SmartLink projection where sufficient; materialize holons only as needed.

```text
for (lineage_id, occurrences) in group_by_lineage(inverse_links):
    selected = lineage_reference(lineage_id).resolve(context, freshness)?
    if selected is Some(version_id):
        retain occurrences where occurrence.version_id == version_id
```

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

#### Exact relationships, lineage references and ownership

Lineage binding is retired for every target type. HasInterior/IsInteriorOf,
ProfileOfSpace/HasSpaceProfile and OwnedBy/Owns are Version-bound in both directions. A stable,
non-versionable Space has one exact identity; Agent and SpaceProfile successors each retain
their own materialized inverse occurrence at that Space. Their ordinary inverse reads follow
the same select-then-intersect protocol. Domain invariants preserve the established Space;
selection does not authorize moving a profile or Agent. Sovereign eligibility separately reads
authoritative acquisition history, never treating an empty effective inverse as unclaimed.

Standalone LineageReference encapsulates derived lineage identity and access context. It is
neither a persisted relationship binding nor a readable/writable holon variant. Resolving one
returns a new pinned exact HolonReference, None or error. Exact root-version content and lineage
selection remain distinct operations.

Owns is the exact inverse of each version's OwnedBy occurrence. The effective collection selects
one applicable owned version per lineage, tests exact ownership evidence and then assesses
cardinality. Raw Owns retains historical version-specific ownership. Home Space remains fixed
across a holon's lineage, independently of binding or selection.

Key-to-lineage-root discovery entries share the existing ownership indexing infrastructure but
are metadata, not semantic inverse occurrences. Their role must distinguish them from ordinary
Owns membership, including the initial-key entry. Index entries retain root targets and
historical keys; they never create inverses or contribute cardinality. Saved-key lookup follows
§7.3 resolution-before-matching; historical key uniqueness retains its KEA contract. Publishing a successor does not
rewrite earlier relationships or keys. Retraction or an empty effective Owns result does not
remove historical index evidence.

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

### 7.3 Saved-key lookup and query extent

Ordinary saved-key lookup MUST resolve candidate lineages before matching the requested key.
The historical keyed Owns index discovers candidates; it neither asserts the current key nor
selects a branch. The lookup protocol is:

1. Retrieve key-to-root discovery entries for the requested canonical key, excluding semantic
   Owns occurrences from index interpretation, and deduplicate Space-qualified lineage identities.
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

### 7.4 Explicit evolutionary exploration

History and active/structural-head discovery may reuse the service's evidence helpers, but
return plural exact results where appropriate. They must not filter out branches merely because
ordinary navigation selects a common ancestor. Exact historical retrieval remains governed by
existing access and storage contracts. Merge-base computation for content reconciliation is not
the LatestSettled algorithm.

## 8. Design authority and remaining boundaries

This specification owns LatestSettled, successful-result retention, per-lineage coherence and
the independent-resolution contribution to effective navigation. KEA owns the architectural
identity, ancestry, retraction and ownership model; Runtime Shared Types owns the shared
reference representations; the descriptor kernel owns semantic inheritance; storage owns exact
evidence and physical SmartLinks. Commit and validation continue to own prospective authored
state and persistence outcomes.

This design supersedes the earlier ordinary active-head-count selection alternatives,
LineageReference-as-HolonReference-variant proposal, Lineage relationship binding, and prohibition
on a shared derived lineage-resolution registry. Explicit active-head exploration remains
available. Ordinary saved-key lookup now resolves lineages before actual-key matching; historical
key reservations and exact historical reads remain intact.

EU configuration selection, concrete prospective/inverse integration and registry placement/synchronization remain bounded integration
work. The implementation plan records sequencing, acceptance evidence and code-audit gates.
These boundaries preserve the root affiliation invariant in §2.2 without selecting detailed EU
schema declarations, a new write protocol or a persisted topology model.
