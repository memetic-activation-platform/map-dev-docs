# MAP Holon Evolution Design Specification

**Revision:** 0.3 — Draft for review  
**Parent:** [Knowledge Evolution Architecture](knowledge-evolution-architecture.md)  
**Implementation track:** Independent Evolution (IE1)

## 1. Purpose and scope

Introduce a shared **LineageResolution service** that resolves an independently evolving holon lineage to at most one applicable committed version, and a **Lineage Resolution Registry** that retains successful resolution results.

The service interprets existing evolutionary evidence. It does not introduce new persistence primitives, a parallel lineage graph, a new transaction protocol, or a new holon lifecycle. Existing creation, update, deletion, relationship addition/removal, ancestry maintenance and validation contracts remain in force. This specification describes their integration with resolution only where necessary.

IE1 delivers the resolver and basic registry. Forward navigation, effective inverse navigation, query integration and coordinated evolution consume or extend this foundation in later increments.

**Design principle:** evolutionary pluralism, navigational singularity. Competing versions remain accessible through explicit evolutionary exploration; ordinary resolution does not choose a winning branch.

## 2. Service contract

The service accepts the identity of a lineage and returns an exact version identity or a successful determination that no applicable version exists. It does not materialize a holon merely to select its version.

Conceptual interface (Rust-like notation, not a prescribed crate or trait signature):

```rust
resolve_latest_settled(
    lineage_id: LineageId,
    freshness: ExistingFreshnessPolicy,
) -> Result<Option<LocalId>, ResolutionError>

invalidate(lineage_id: LineageId)
```

`LineageId` denotes the root Create identity; `LocalId` denotes the exact selected version. Use existing identity types and conversions rather than introducing redundant wrappers. `ExistingFreshnessPolicy` stands for the existing runtime freshness contract, including RequireFresh, not a new policy enum.

| Result | Meaning |
| --- | --- |
| `Ok(Some(id))` | Successful selection of an exact committed version |
| `Ok(None)` | Successful resolution with no applicable version |
| `Err(error)` | Resolution could not be completed successfully |

No arbitrary branch-selection policy is exposed to ordinary callers. Explicit history, structural-head, active-head and common-ancestry operations remain distinct from LatestSettled. They may reuse internal traversal helpers but do not replace the registry's selected version with their own results.

An exact-version reference bypasses this service. A selected identity is pinned; refreshing a lineage does not retarget a previously returned exact reference.

## 3. Evidence and responsibility boundaries

The service uses existing storage-layer capabilities described by KEA and the [Storage Layer and SmartLink Design Specification](../guest/storage-layer-services/storage-layer-design-spec.md).

| Evidence | Use in resolution |
| --- | --- |
| Runtime VersionMetadata | Obtain effective lineage identity from an exact version when needed |
| Successor SmartLinks | Discover observed descendants and structural heads |
| Predecessor SmartLinks | Discover immediate ancestry for common-ancestor reduction |
| Native Holochain Delete actions | Determine retraction of exact versions |

Predecessor is authoritative immediate ancestry; Successor is its existing materialized inverse. Both are traversed as exact-version topology, never through ordinary effective lineage navigation. The native Update root pointer establishes lineage membership, not immediate ancestry. Existing commit-established membership is trusted; the resolver does not fetch every HolonNode to revalidate it.

A retraction is a valid Delete action targeting an exact version. It withdraws that version from ordinary resolution without erasing it or its ancestry. MAP supports version retraction, not lineage retirement or lineage erasure. No applicable version is a derived resolution outcome, not a persisted lifecycle state.

Storage supplies evidence; LineageResolution interprets it; the registry retains the determination. Consumers apply that determination to their own operations. No new persisted head pointer, settlement index, lineage holon or topology object is required.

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

The registry is derived, disposable runtime state. Its key is the lineage identity, not the key of a holon, a version identity other than the root, or a relationship occurrence. It stores no adjacency lists, historical versions, branch sets or resolution explanation.

| Registry state | Meaning |
| --- | --- |
| Entry with Some | Successful resolution selected a version |
| Entry with None | Successful resolution selected no version |
| No entry | No successful resolution is currently retained |

Both successful outcomes MUST be recorded. Failure MUST NOT produce an entry, including an entry with None. A failed refresh removes the superseded entry; it does not silently return stale data. None does not encode a particular reason for absence.

### 4.2 Scope and lifecycle

The proposed initial placement is the existing Space-scoped runtime context, shared by resolution consumers for that context. Reuse existing cache ownership and freshness mechanisms where possible. Do not create a separate durable cache or require host/guest registry serialization in IE1.

The registry must not share determinations across incompatible Space or access contexts. A cached identity is not authorization to retrieve its content. Registry lifetime, eviction limits and concrete synchronization primitives are implementation integration decisions to verify against the current runtime.

### 4.3 Future extension

A future entry may include the immutable affiliation of a lineage with an Evolutionary Unit (EU), formerly called a Module in the coordinated-evolution design. Affiliation identifies an EU lineage, not its currently adopted version. Known absence of affiliation is distinct from affiliation not yet determined.

EU configuration selection is not a mutable LatestSettled pointer. A context that selects an exact EU version must honor that configuration, including absence of an affiliated lineage from it. The independent resolver must not override it. Context-specific configuration resolution and its caching are deferred; IE1 does not introduce EU fields or schema changes.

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

All required evidence reads follow the applicable freshness contract. RequireFresh bypasses the retained determination and refreshes underlying evidence through existing storage mechanisms. It does not promise globally complete knowledge.

A successful calculation is relative to observed valid evidence. A later observation may advance selection, retreat to common ancestry or return None. Known retrieval, decoding, authorization and integrity failures are errors, not evidence of absence. An unknown root or a failed required read is not an empty lineage.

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

All evidence operations in this pseudocode propagate required read failures. Reuse already obtained Delete evidence within the calculation. A selected non-head requires its own retraction check.

The initial frontier includes **all structural heads**, including retracted ones. The active-head test is an availability gate, not a branch filter. Retraction does not reconcile competing histories or promote a predecessor. If the selected common ancestor is retracted, return None even when active heads exist.

### 5.2 Discover structural heads

Traverse Successor SmartLinks starting at the root using exact identities. A node with no observed successors is a structural head. Deduplicate repeated targets. A depth-first traversal can use a completed set and active-path set: convergence on a completed node is valid; revisiting an active-path node is a cycle error.

Visit each reachable node at most once in this traversal. Do not materialize domain holons or retain a graph in the registry. Use existing SmartLink retrieval and batching affordances where available. Missing not-yet-visible successors are inherent to distributed observation; failed reads must not be interpreted as empty successor collections.

### 5.3 Compute common settled ancestry

An inclusive ancestor set contains the starting version and every version reachable by following exact Predecessor links. For each frontier member, walk backward with a visited set, intersect the resulting sets, and discard temporary sets when no longer needed.

A common ancestor is maximal if no other common ancestor is its strict descendant. This is a partial-order operation, not a timestamp, depth, branch-length or hash comparison.

One implementation of maximal reduction exploits the ancestor-closed common set: for each member of that set, mark its immediate predecessors in the set as non-maximal. The unmarked members are the maximal elements. This works because any path from a common descendant to a common ancestor stays within the common set. Required predecessor reads must succeed; malformed or inconsistent required evidence must not yield a successful selection.

If several incomparable maximal ancestors remain, use them as the next frontier and repeat. For a finite valid single-root DAG, every frontier has a common ancestor and each multi-member reduction retreats strictly in ancestry. The procedure terminates at one version, deterministically for equivalent observed evidence. It is a conservative settlement policy, not a content merge or a claim that the original heads have a greatest common ancestor.

Example: A precedes B and C; both D and E have B and C as immediate predecessors. The first reduction produces {B,C}; the second produces {A}. A is selected if applicable. Neither D nor E nor either incomparable merge base is privileged.

Temporary identifier sets, traversal stacks and optional operation-local memoization of SmartLink reads are algorithm working state only. Do not construct a persistent or session-retained LineageTopology object. Avoid repeated storage reads within a calculation where existing caches or temporary memoization suffice. The exact traversal optimization may evolve without changing the reference result.

## 6. Registry coherence protocol

### 6.1 Local evolutionary activity

Integrate with existing successful publication/commit and Delete completion paths, rather than redesigning those paths.

| Event | Required registry effect |
| --- | --- |
| New lineage committed | No stale entry may survive; lazy resolution is sufficient |
| Successor or reconciliation committed | Invalidate its lineage entry |
| Retraction committed | Invalidate its lineage entry |
| Ordinary relationship add/remove without evolutionary topology change | No lineage-resolution invalidation solely for that change |
| Staged edit or abandoned transaction | No committed-state selection change |
| Exact-version read | No resolution required |

Invalidate when new evolutionary evidence becomes visible to the runtime. If an operation reports failure after partial persistence, use existing recovery/publication semantics and invalidate any lineage whose evidence may have changed. Do not assume every failed transaction leaves storage unchanged.

Prefer invalidation to eager recalculation. A newly committed version is not necessarily LatestSettled: other branches may already exist. Do not initialize an entry from a write alone unless the full resolution result is justified.

### 6.2 Remote activity and freshness

Remote successors and Delete evidence can become visible without local writes. Apply existing freshness policy; consume reliable existing change notifications if available, but do not require a new notification protocol. Expired entries are not usable as fresh results. A failed refresh returns an error and leaves no retained determination for that refresh.

### 6.3 Concurrent resolution and invalidation

A calculation begun before invalidation must not repopulate the registry with an obsolete result after invalidation. Use existing synchronization or a per-lineage generation guard (proposed implementation option). Under a generation guard, capture the generation before calculation, publish only if unchanged, and retry or report a retryable failure if invalidated during calculation. Coordinate concurrent refreshes so an older failed or successful refresh cannot remove or overwrite a newer successful entry. No global DHT snapshot is implied.

### 6.4 Other caches

Relationship caches can retain collections of exact selected references. Invalidating a registry entry alone does not update those collections. IE2/IE3 must reconcile their freshness and invalidation behavior with the registry; RequireFresh must bypass both retained collection and retained resolution where selection is needed. Already returned exact references remain pinned.

## 7. Service usages and integration sequence

| Increment | Usage |
| --- | --- |
| IE1 | Standalone LatestSettled resolution and registry; direct tests against existing evolutionary evidence |
| IE2 | Forward lineage-bound navigation and saved-key integration review |
| IE3 | Effective inverse navigation |
| IE4 | Host/guest registry integration, bulk resolution, query extent and predicate pushdown |
| IE5 | Reconcile existing schema TargetBinding declarations |

### 7.1 Forward navigation (IE2)

A standalone LineageReference identifies a lineage; a LineageCollection resolves to an ordinary exact HolonCollection. LineageReference is not a HolonReference variant and implements neither ReadableHolon nor WritableHolon. For each lineage-bound occurrence, obtain the selected identity from LineageResolution, omit on Ok(None), and propagate errors. Preserve occurrence ordering and duplicate semantics under existing collection contracts. Exact version-bound forward occurrences bypass selection. Version-bound inverse occurrences are subject to the effective selection protocol in §7.2.

Root SmartLink properties cannot be treated as selected-version properties. Retrieve the selected version's projection through existing mechanisms when required. Effective cardinality uses resolved membership, not unresolved roots or failed reads.

### 7.2 Version-bound effective inverse navigation (IE3)

Version-bound inverse SmartLinks identify exact historical source versions. Their presence is evidence of relationship membership, not a determination of which source version currently represents its lineage. Unlike version-bound forward navigation, ordinary version-bound inverse navigation requires version selection.

An effective inverse must reflect the corresponding forward relationship in the applicable utilization context. Select the applicable version across the entire source lineage, then intersect that selection with the populated inverse membership. Never calculate settlement over only the inverse candidates.

**Protocol:**

1. Retrieve the populated exact-version inverse SmartLinks for the exact target version, using the existing relationship retrieval contract.
2. Determine each candidate's lineage identity using existing version metadata and group candidates by lineage. Retain the exact version identifiers and associated occurrence information.
3. Invoke LineageResolution once per distinct lineage, using the applicable freshness policy. Reuse the successful determination for that lineage within the operation.
4. On `Ok(Some(selected_version))`, retain only inverse occurrences whose exact version identifier equals `selected_version`. If none match, omit that lineage. On `Ok(None)`, omit that lineage. On `Err`, propagate the failure rather than treating it as absent membership.
5. Return an ordinary exact HolonCollection using the retained occurrences and existing collection ordering and duplicate semantics. Use the retained selected-version SmartLink projection where sufficient; materialize holons only as needed.

```text
for (lineage_id, occurrences) in group_by_lineage(inverse_links):
    selected = resolve_latest_settled(lineage_id, freshness)?
    if selected is Some(version_id):
        retain occurrences where occurrence.version_id == version_id
```

The registry remains keyed by lineage identity, not relationship identity or candidate set. A successful selection that does not match any inverse occurrence remains a successful registry determination; it must not be replaced with `None`. Membership filtering belongs to relationship navigation, not LineageResolution. Effective cardinality is evaluated after filtering.

For example, A1 and A2 both relate to B1, but A3 removes that relationship. B1's historical inverse membership is {A1, A2}. If A3 is LatestSettled, the effective inverse returns zero holons from A's lineage, not A2. If A2 is LatestSettled, it returns A2. If settlement retreats to A1, it returns A1. No additional forward traversal is required where the existing inverse evidence completely represents the corresponding forward membership.

Explicit historical retrieval and raw Predecessor/Successor topology traversal bypass effective inverse selection. Future Evolutionary Unit integration replaces independent LatestSettled selection with applicable configuration selection where required; the exact membership test is unchanged. Detailed lineage-bound forward inverse evidence and mutable non-definitional relationship handling remain separate design work.

### 7.3 Saved-key lookup and query extent

Existing keyed Owns SmartLinks discover candidate lineage roots; historical index entries do not assert a current key. Proposed integration: deduplicate candidate roots, resolve each through LineageResolution, omit None, compare the actual selected version's Key to the requested key, then apply existing uniqueness requirements across candidates. This changes KEA v0's active-head key filtering and needs explicit approval before changing saved-key behavior. Exact references do not perform key rediscovery.

For untethered query Seed/extent, resolve owned candidate lineages to applicable exact versions. Within an operation, reuse a determination for repeated occurrences of the same lineage/context. Do not use root smart properties to filter selected versions. Query integration may extend the registry with selected-version projection metadata and host/guest transfer; neither is required in IE1. Predicate pushdown, transport size, delta merging and freshness coordination are IE4 concerns.

### 7.4 Explicit evolutionary exploration

History and active/structural-head discovery may reuse the service's evidence helpers, but return plural exact results where appropriate. They must not filter out branches merely because ordinary navigation selects a common ancestor. Exact historical retrieval remains governed by existing access and storage contracts. Merge-base computation for content reconciliation is not the LatestSettled algorithm.

## 8. Acceptance scenarios

Notation: A -> B means B succeeds A; {B,C} -> D means D has both predecessors; !X denotes valid visible Delete evidence. Unless noted, required reads succeed.

| Scenario | Expected result |
| --- | --- |
| A | Some(A) |
| A -> B -> C | Some(C) |
| A -> B; A -> C | Some(A) |
| A -> B -> D; A -> C | Some(A), regardless of branch length |
| A -> B; A -> C; !C | Some(A), not B |
| A -> B; A -> C; !B; !C | None; cache entry exists |
| A -> B; !B | None; no predecessor promotion |
| A -> B; A -> C; !A | None despite active heads |
| A -> B; A -> C; {B,C} -> D | Some(D) |
| A -> B; A -> C; A -> E; {B,C} -> D | Some(A) |
| A -> B; A -> C; {B,C} -> D; C -> E | Some(C) |
| A -> B; A -> C; {B,C} -> D; {B,C} -> E | Some(A), recursive reduction |
| Initially A -> B; later A -> C becomes visible | B then A after refresh |
| Required SmartLink or Delete read fails | Err; no registry entry |
| Unknown root or detected cycle | Err; no registry entry |
| Convergent traversal reaches same merge node twice | Valid convergence, not cycle |
| Equivalent evidence in different traversal orders | Identical selection |
| Fresh Some or None registry hit | Return retained result without topology traversal |
| RequireFresh after remote change | Recalculate using refreshed evidence |
| Refresh fails after prior successful entry | Err; superseded entry removed |
| Local successor/retraction becomes visible | Affected entry invalidated |
| Invalidation during in-flight calculation | Obsolete result cannot repopulate registry |
| Exact read of retracted B | Existing historical retrieval contract; no registry selection |

### 8.1 Version-bound inverse integration acceptance scenarios (IE3)

| Populated inverse candidates | Successful lineage selection | Effective result |
| --- | --- | --- |
| A1, A2 | A3 | Empty; registry retains Some(A3) |
| A1, A2 | A2 | A2 |
| A1, A2 | A1 (settlement retreat) | A1 |
| A2 only | A1 | Empty; no fallback to A2 |
| A1, A2 | None | Empty; registry retains None |
| A1, A2 | Resolution error | Error, not empty membership |
| A1, A2, C1 | A2 and C1 for distinct lineages | A2 and C1 |

Also verify that repeated candidates from one lineage require only one resolution, version-bound forward navigation remains exact, raw evolutionary traversal retains all topology edges, and RequireFresh coordinates inverse collection and registry refresh.

Additional integration tests in later increments must cover key changes, pinned exact references, and relationship-cache refresh coordination.

## 9. Implementation review gates

Before coding, locate the existing storage traversal, Delete evidence, runtime cache/context, freshness and commit completion interfaces. Reuse them; this draft does not assert their current Rust signatures or crate placement. Verify how evidence failures are distinguished from successful empty reads and how invalidation is synchronized with publication. If required evidence is unavailable through current interfaces, identify the minimal extension rather than introducing a new storage model.

The concrete registry lifetime, eviction policy, synchronization mechanism and freshness metadata representation are proposed integration choices, not settled architectural facts. No current Rust audit has been performed. Saved-key selection-before-filter remains a separate review decision. Multi-predecessor write support, if incomplete in the implementation, is an existing evolutionary write capability gap, not a reason to redesign the resolver or the general commit protocol here.

## 10. Documentation reconciliation

This revision supersedes the earlier Holon Evolution draft's unresolved multiple-common-ancestor rule, empty-active-head behavior and deferred basic registry. It deliberately does not relocate or duplicate established write contracts.

Update KEA sections 5.6–5.7 and its subordinate-spec roadmap to reference this specification for LatestSettled and registry semantics. Retire the earlier ordinary active-head selection and LineageReference-as-HolonReference-variant alternatives. Preserve existing identity, ancestry, ownership, key-index and write contracts; flag saved-key selection changes for separate approval. Review Runtime Shared Types and Storage Layer specifications for compatibility when integrating the service. The parent and related documents are not modified by this file.
