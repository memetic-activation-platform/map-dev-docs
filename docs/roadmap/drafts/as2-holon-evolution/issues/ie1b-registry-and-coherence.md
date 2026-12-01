# Holon Evolution IE1b — Retain coherent Space-scoped lineage determinations

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Add the derived Lineage Resolution Registry for the IE1a resolver, retaining successful Some/None results and coordinating freshness, evolutionary invalidation and concurrent refresh.

---

### 2. Problem Statement (Required)

[HolonSpaceManager](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/core_shared_objects/space_manager.rs) already coordinates Space/cache/Session state and descriptor/Visualizer participants, but has no resolution registry. Guest execution is request-local. A new map allocated for every guest call cannot provide cross-request reuse, and a host cache without publication/Delete invalidation can serve obsolete determinations.

---

### 3. Dependencies (Required)

Depends on IE1a's result and evidence contracts. Before implementation, record the initial registry owner and the minimal production acquisition/invalidation route. The recommended starting point is the existing Space runtime ownership, with resolution behind the existing service/Dance ingress. Do not defer correctness of that route to IE4. Full serialized registry transfer and bulk optimizations may remain later work.

---

### 4. Proposed Solution (Required)

Retain identities/None, freshness metadata and narrow generation/concurrency state. Isolate Space and access context. Record successful absence; never cache failure as absence. An older in-flight calculation or failed refresh cannot overwrite/remove a newer successful determination.

Invalidate on affected lineage publication/retraction and uncertain partial persistence. Preserve exact references and existing relationship-cache policy: a permitted retained collection hit may survive invalidation, while RequireFresh bypasses both collection and determination reuse. Keep descriptor/Visualizer Session retirement distinct. Define and test how host and guest observe writes without requiring a new journal or transaction protocol.

---

### 5. Scope and Impact (Required)

Runtime ownership, resolution reuse, minimum service/Dance acquisition and write-response/invalidation integration. No HolonReference variant, graph cache, EU configuration, global snapshot, or new relationship-cache lifetime.

---

### 6. Testing Considerations (Required)

Test cached Some and None, failure after a prior success, publication and Delete invalidation, Incomplete/uncertain-write invalidation, Space isolation, disposal and in-flight races. Demonstrate reuse across two actual calls in the claimed retained runtime scope; a unit test retaining one local struct is insufficient to claim host/guest reuse.

---

### 7. Definition of Done (Required)

- [ ] Registry owner, supported lifetime and production boundary are explicit.
- [ ] Success/absence/failure and concurrent invalidation meet the shared spec.
- [ ] Local writes and Delete cannot leave a reusable obsolete entry.
- [ ] Permitted relationship-cache hits remain pinned; RequireFresh obtains fresh evidence across required layers.
- [ ] No descriptor Session or transaction lifecycle is redesigned.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

A per-query cache duplicates the shared authority. Transporting all registry state on every operation is unnecessary unless the selected ownership contract requires it.

---

### 9. Risks or Concerns

Blocking: exact owner, minimal cross-boundary acquisition/invalidation and freshness inputs. The current generic Whole-Session reset does not automatically invalidate a separate resolution registry. Do not claim coherent cross-request retention from guest-local allocation.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [SpaceReadHandle](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/core_shared_objects/space_read_handle.rs), [Commit persistence](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/commit_functions.rs), and [guest Delete path](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs). Existing scalar and Visualizer registries are lifetime patterns, not substitutes for resolution semantics.

</details>
