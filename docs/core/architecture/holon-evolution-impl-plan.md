# Holon Evolution Implementation Plan

**Status:** Planned; no implementation or verification delivery is claimed.
**Authority:** [Holon Evolution Design Specification](holon-evolution-design-spec.md).

## Delivery increments

| Increment | Scope and gates |
| --- | --- |
| IE1 | Standalone LatestSettled resolver and basic derived registry. Establish caller eligibility for known-unaffiliated lineages, evidence/error contracts, freshness, invalidation and concurrent publication safety. No EU schema or new storage model. |
| IE2 | Saved forward Lineage-bound navigation through standalone LineageReference/LineageCollection into exact HolonCollection. Preserve authored staged/transient references. Integrate permitted membership-cache reuse and RequireFresh. Review saved-key selection separately before changing its contract. |
| IE3 | Effective Version-bound inverse filtering over complete applicable materialized occurrence evidence. Preserve semantic Extends inheritance and provenance. Gate asymmetric binding cases on their anchoring/participation contracts; do not infer a Schema current roster. |
| IE4 | Host/guest registry integration, bulk resolution, query extent, selected-version projections and predicate evaluation. Reuse per-lineage determinations within the operation/context without promising a global snapshot. |
| IE5 | Review schema TargetBinding declarations against directional physical binding and effective navigation. Apply Version binding to relationships whose declared target type disallows instance versioning, including OwnedBy and ProfileOfSpace targeting HolonSpace; retain HasInterior Version binding. AS2 and SpaceProfile need Version-forward / Lineage-inverse participation design before integration. Schema changes require owning-design agreement and regenerated TDL artifacts in map-holons. |

The earlier Issue 885 comparison notes in descriptor, storage, query and validation plans are
superseded as design authority by this plan and its design spec. Existing issue bodies and
implementation status are not changed by this documentation commit.

## Evidence and interface audit

Before coding, locate the existing storage traversal, Delete evidence, runtime cache/context,
freshness and commit completion interfaces. Reuse them; the design spec does not assert their
current Rust signatures or crate placement. Verify how evidence failures are distinguished from
successful empty reads and how invalidation is synchronized with publication. If required
evidence is unavailable through current interfaces, identify the minimal extension rather than
introducing a new storage model.

The concrete registry lifetime, eviction policy, synchronization mechanism and freshness
metadata representation are proposed integration choices, not settled architectural facts. No
current Rust audit has been performed. Saved-key selection-before-filter remains a separate
review decision. Multi-predecessor write support, if incomplete in the implementation, is an
existing evolutionary write capability gap, not a reason to redesign the resolver or the general
commit protocol here.

## Integration decisions

- Verify concrete registry placement, runtime-space disposal and access-context isolation. The registry retains identities/None, not bound mutable transaction handles or graph state.
- Preserve relationship-cache policy: a permitted exact collection hit may survive registry invalidation; retrieval/re-resolution consults the registry, and RequireFresh bypasses both layers. Confirm this independently of descriptor Session reset.
- Audit/reuse Commit-established lineage membership and native root identity; fill missing publication checks before relying on them. Ordinary traversal must not fetch each domain record just to re-prove membership. Required existence, topology, Delete and decoding failures still propagate.
- Verify root existence and malformed/cyclic topology errors through existing evidence APIs. A successful empty SmartLink bucket alone does not prove an unknown root exists.
- Preserve Complete/Rejected/Incomplete behavior. Partial or uncertain persistence invalidates affected lineages; an abandoned transaction with prior writes is not an unpersisted edit.
- Preserve affected Commit-local bucket assessment, staged successors and defensive reconstructed-workset validation. Ordinary saved resolution does not replace prospective validation inputs.
- In mixed collections, establish independent-resolution eligibility per lineage. Unsupported EU configuration selection must not silently resolve unreleased affiliated versions independently.
- Preserve raw historical inverse access and semantic inheritance. Version/Version is the bounded inverse example; other combinations need explicit anchor/contribution evidence before enablement.

## Acceptance scenarios

Notation: A -> B means B succeeds A; {B,C} -> D means D has both predecessors; !X denotes valid
visible Delete evidence. Unless noted, required reads succeed.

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

### Version-bound inverse integration acceptance scenarios (IE3)

| Populated inverse candidates | Successful lineage selection | Effective result |
| --- | --- | --- |
| A1, A2 | A3 | Empty; registry retains Some(A3) |
| A1, A2 | A2 | A2 |
| A1, A2 | A1 (settlement retreat) | A1 |
| A2 only | A1 | Empty; no fallback to A2 |
| A1, A2 | None | Empty; registry retains None |
| A1, A2 | Resolution error | Error, not empty membership |
| A1, A2, C1 | A2 and C1 for distinct lineages | A2 and C1 |

Also verify that repeated candidates from one lineage require only one resolution, version-bound
forward navigation remains exact, raw evolutionary traversal retains all topology edges, and
RequireFresh coordinates inverse collection and registry refresh.

Additional integration tests in later increments must cover key changes, pinned exact
references, and relationship-cache refresh coordination.

## Additional integration verification

Cover staged-only, saved-only and split graphs; explicit staged successors; absent optional
values; configured cardinality minima/maxima after saved resolution; semantic Extends
inheritance of inverse occurrences; and operational errors that cannot become empty membership.

For cache coherence, retain a permitted exact relationship result, publish a successor, verify
registry invalidation without retargeting that result, then verify fresh retrieval/re-resolution
sees the new determination. Cover concurrent refresh/invalidation, cached Some and None, and an
older failed refresh racing a newer success.

Record actual code revisions, executed checks, and environment limitations as delivery occurs.
This plan does not claim changes to existing GitHub issues, successful benchmarks, or
implemented navigation integration.
## Cardinality timing and retained retry clarification — 2026-12-01

IE2's ordinary get_related_holons retrieves a LineageCollection and resolves it before returning
an exact HolonCollection. All ordinary cardinality assessment follows selection and counts
holons, not versions. Cover optional profile absence/replacement and prospective reactivation
without profile-specific reservation logic. Preserve historical evidence and general deletion
permission.

Reuse existing Commit retry state, including saved identities and outstanding relationship work.
LoadHolons preserves transaction/Nursery state across the transport boundary after Incomplete.
The canonical prepared-load admission guard's refusal of later Commit is a separate bounded
issue; it does not require redesigning Commit or adding a continuation mechanism. Bootstrap
loads remain runtime-relocatable, including a staged keyless Space, with built-in Commit.
