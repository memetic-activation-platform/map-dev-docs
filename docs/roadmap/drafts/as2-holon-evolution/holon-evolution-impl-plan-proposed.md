# Holon Evolution Implementation Plan — Grounded proposal

> Review checkpoint: [confirmed decisions](decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Draft replacement for the plan in PR #101; not yet adopted. Source-grounded against map-holons main 104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3. No implementation delivery or new runtime verification is claimed.
**Authority:** [Holon Evolution Design Specification](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-design-spec.md).

## Delivery increments

| Increment | Scope and gates |
| --- | --- |
| IE1a | Shared LatestSettled calculation and production guest evidence adapter. Reuse native identity/topology/Delete substrate. Audit existing single-source ancestry guards; do not introduce merge publication or a new transaction protocol. Establish supported independent-only admission. |
| IE1b | Derived registry, actual Space/access-context ownership, minimal production acquisition/invalidation, freshness and concurrent refresh. Guest state is request-local: prove the retained runtime scope. |
| IE2 | Saved forward Lineage-bound navigation through standalone LineageReference/LineageCollection into exact HolonCollection. Preserve authored staged/transient references. Integrate permitted membership-cache reuse and RequireFresh. Review saved-key selection separately before changing its contract. |
| IE3 | Effective Version-bound inverse filtering over complete applicable materialized occurrence evidence. Preserve semantic Extends inheritance and provenance. Gate asymmetric binding cases on their anchoring/participation contracts; do not infer a Schema current roster. |
| IE4 | Adopt selected exact members in query extent/expansion and add justified bulk/transport optimization. Minimum production registry acquisition/invalidation is IE1b, not deferred here. Forward queries depend on IE2; effective inverse queries additionally depend on IE3. |
| IE5 | Review schema TargetBinding declarations against directional physical binding and effective navigation. Schema changes require owning-design agreement and regenerated TDL artifacts in map-holons. |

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
## Code-grounded inventory and issue allocation

Use the reconciliation report's current-code inventory and the six linked issue drafts as the implementation gap, not the older #885 comparison body. The existing single-source ancestry invariant and native predecessor-root check are delivered mechanisms. General multi-parent publication is not yet supplied by the ordinary Commit path, which constructs a one-element predecessor_ids list.

- [IE1a resolver/evidence](issues/ie1a-resolver-and-evidence.md) reuses that substrate and exercises DAG semantics through a provider. Production multi-parent authorship is a separate follow-up if required by a consumer.
- [IE1b registry/coherence](issues/ie1b-registry-and-coherence.md) records an actual owner and minimum cross-boundary route before navigation relies on retention. Full serialized capture, delta transport and bulk tuning can remain IE4.
- [IE2 forward navigation](issues/ie2-forward-navigation.md) includes the necessary foundation binding acquisition and raw/effective read distinction. Preserve #887 EHD acquisition and staged references.
- [IE3 effective inverses](issues/ie3-effective-inverses.md) starts with complete supported Version/Version evidence. It does not turn collapsed Lineage-bound inverse history into a current Schema roster.
- [IE4 query adoption](issues/ie4-query-and-bulk-adoption.md) applies predicates to selected content. Saved-key LatestSettled integration remains blocked on its separate policy decision.
- [IE5 binding reconciliation](issues/ie5-schema-binding-reconciliation.md) remains a blocked allocation draft until exact declaration changes are approved. Run prerequisite binding audits before the consuming increment, even if their issue grouping is labeled IE5.

## AS2 and shared lifecycle dependencies

The confirmed target is one saved HolonSpace identity. Shared non-versionability, fixed ownership, governing-contract continuity and exact-source continuation uniqueness belong to existing #834. Do not recreate them as evolution issues. Shared admission/custody/retirement/Open authorization belongs to #872; #870 owns integrated lifecycle choices and evidence.

AS2 historical eligibility is not ordinary LatestSettled content selection. Before enabling changed navigation for an AS2 reader, prove that filtered-empty/retracted/unselected membership cannot authorize reacquisition. Keep authoritative history and prospective validation separate. Stable-Space direct lookup may remove the need for the special Space successor walker; do not replace it with a generic settled selector solely to preserve an obsolete workflow.

Resolve durable naming, inbound Space bindings and the governing descriptor's selected-version/adoption rules before activating non-versionability. The current DescribedBy Lineage binding makes a fixed physical association insufficient by itself to freeze policy across descriptor evolution. Existing keyless-versus-named PersonAgent policy needs its own explicit reconciliation.

## Delivery evidence

Record source revision, actual interface decisions, owner/lifetime, runtime configuration and executed validation per issue. This proposal was grounded by source inspection only. It creates no GitHub issues and claims no new tests or implementation.
