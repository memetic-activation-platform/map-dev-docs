# Holon Evolution Implementation Plan — Grounded proposal

> Review checkpoint: [confirmed decisions](decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Draft replacement for the plan in PR #101; not yet adopted. Source-grounded against map-holons main 104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3. No implementation delivery or new runtime verification is claimed.
**Authority:** [Holon Evolution Design Specification](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-design-spec.md).

## Delivery increments

| Increment | Scope and gates |
| --- | --- |
| IE1a | Shared LatestSettled calculation and production guest evidence adapter. Reuse native identity/topology/Delete substrate. Audit existing single-source ancestry guards; do not introduce merge publication or a new transaction protocol. Establish supported independent-only admission. |
| IE1b | Derived registry, actual Space/access-context ownership, minimal production acquisition/invalidation, freshness and concurrent refresh. Guest state is request-local: prove the retained runtime scope. |
| IE2 | Standalone LineageReference over existing identity types and Space handles: derive from an exact reference, read authoritative root affiliation and explicitly resolve to an optional pinned exact reference. Preserve exact forward reads. No HolonReference variant or mandatory LineageCollection. |
| IE3 | Retire Lineage binding in semantic persistence and integrate effective inverse projection: retain per-version exact pairs, resolve whole source lineages, intersect selected versions with occurrence evidence, then assess cardinality. Preserve raw history and Extends provenance. |
| IE4 | Bulk/query and host/guest integration with existing membership-cache freshness. Separate per-version semantic Owns from all historical key-to-root index occurrences, including the initial key. Apply selected-version saved-key matching; preserve historical key reservations. |
| IE5 | Reconcile every canonical/generated/package declaration and affected consumer to exact relationships: Owns/OwnedBy, HasInterior/IsInteriorOf, ProfileOfSpace/HasSpaceProfile, Variants/VariantOf, Theme ownership, Schema membership and DAHN references. Activate schema and runtime changes together; preserve historical interpretation. |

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
current Rust audit has been performed. Ordinary saved-key resolution before actual-key matching is approved; historical reservations remain intact. Multi-predecessor write support, if incomplete in the implementation, is an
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
## Code-grounded inventory and issue allocation

Use the reconciliation report's current-code inventory and the six linked issue drafts as the implementation gap, not the older #885 comparison body. The existing single-source ancestry invariant and native predecessor-root check are delivered mechanisms. General multi-parent publication is not yet supplied by the ordinary Commit path, which constructs a one-element predecessor_ids list.

- [IE1a resolver/evidence](issues/ie1a-resolver-and-evidence.md) reuses that substrate and exercises DAG semantics through a provider. Production multi-parent authorship is a separate follow-up if required by a consumer.
- [IE1b registry/coherence](issues/ie1b-registry-and-coherence.md) records an actual owner and minimum cross-boundary route before navigation relies on retention. Full serialized capture, delta transport and bulk tuning can remain IE4.
- [IE2 forward navigation](issues/ie2-forward-navigation.md) adds standalone reference operations and raw/effective read distinction without recursive binding acquisition. Preserve #887 EHD acquisition and staged references.
- [IE3 effective inverses](issues/ie3-effective-inverses.md) requires complete per-version exact inverse evidence and the ownership-index cutover. Ordinary projection does not create a current Schema roster.
- [IE4 query adoption](issues/ie4-query-and-bulk-adoption.md) applies predicates to selected content. Ordinary saved-key integration resolves candidate lineages before matching the selected record's actual key; the policy decision is closed.
- [IE5 binding reconciliation](issues/ie5-schema-binding-reconciliation.md) implements the approved all-Version declaration change; final artifact inventory and activation remain grounding work. Run prerequisite binding audits before the consuming increment, even if their issue grouping is labeled IE5.

## AS2 and shared lifecycle dependencies

The confirmed target is one saved HolonSpace identity. Shared non-versionability, fixed ownership, governing-contract continuity and exact-source continuation uniqueness belong to existing #834. Do not recreate them as evolution issues. Shared admission/custody/retirement/Open authorization belongs to #872; #870 owns integrated lifecycle choices and evidence.

AS2 historical eligibility is not ordinary LatestSettled content selection. Before enabling changed navigation for an AS2 reader, prove that filtered-empty/retracted/unselected membership cannot authorize reacquisition. Keep authoritative history and prospective validation separate. Stable-Space direct lookup may remove the need for the special Space successor walker; do not replace it with a generic settled selector solely to preserve an obsolete workflow.

The approved Space is keyless, domain-property-free and non-versionable. All relationships are Version-bound; the exact governing descriptor is fixed across instance versions. Coordinate these shared policies and their producer/schema activation with #834/#870. PersonAgent keylessness remains the approved target; no new policy decision is introduced here.

## Delivery evidence

Record source revision, actual interface decisions, owner/lifetime, runtime configuration and executed validation per issue. This proposal was grounded by source inspection only. It creates no GitHub issues and claims no new tests or implementation.

The canonical [Holon Evolution implementation plan](../../../core/architecture/holon-evolution-impl-plan.md) owns the retirement slices, ownership-index distinction and verification matrix. This draft refines issue grouping without restoring binding modes or claiming runtime delivery.

The approved saved-key lookup adapter belongs in IE4: historical index candidates -> deduplicated LineageReference -> context-selected exact version -> actual stored key match -> result uniqueness. Keep the shared composer separate; see the canonical plan for the error/recursion and verification matrix.
