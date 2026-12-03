# Holon Evolution IE2 — Standalone lineage references and exact navigation

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Introduce standalone lineage handles and integrate LatestSettled into supported saved explicit lineage resolution and exact inverse navigation, returning ordinary exact HolonCollection results.

---

### 2. Problem Statement (Required)

[fetch_related_holons_internal](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs) currently expands SmartLinks and mints references from physical target IDs. A Lineage-bound link therefore returns its root, not the applicable settled version. [HolonServiceApi](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/reference_layer/holon_service_api.rs) already exposes generic exact SmartLink operations and saved retrieval boundaries.

---

### 3. Dependencies (Required)

Depends on IE1a and IE1b for the claimed production scope. Establish explicit raw-history/topology access before changing ordinary retrieval. Preserve exact foundational reads for DescribedBy, Extends and InstanceRelationships without binding-mode acquisition. Coordinate AS2 readers before enabling changed inverse/navigation behavior: effective emptiness must never authorize acquisition.

---

### 4. Proposed Solution (Required)

Add standalone LineageReference over existing LineageId/LineageIdentity and Space handles. Derive it from an exact saved reference, distinguish root-version content from lineage identity, read affiliation only from the root and resolve explicitly to an optional pinned exact HolonReference. Root first publication fixes EU affiliation or Unaffiliated; successors derive without copying or overriding. EU-affiliated selection honors the context's adopted configuration; missing evidence is an error.

Keep ordinary forward relationships exact. Raw inverse retrieval retains version-specific occurrence evidence for IE3. No HolonReference variant, mandatory LineageCollection or recursive TargetBinding acquisition is introduced. Preserve canonical foundational identity lookup, staged-first/saved-only scope and cache policy.

---

### 5. Scope and Impact (Required)

Standalone reference operations and the raw/effective retrieval boundary. Keep this slice's prospective Commit inputs and exact topology stable; activate the approved saved-key policy with IE4. Root affiliation is part of this integration; detailed EU schema/configuration implementation remains explicitly gated.

---

### 6. Testing Considerations (Required)

Cover physical root differing from settled version, branch retreat, successful absence/errors, exact retracted forward targets, mixed saved/staged definitions, occurrence preservation, cache hits/refresh, foundation bootstrap termination and raw topology access. Keep baseline lookup tests until IE4 activates the approved policy; add new-policy tests with that adapter.

---

### 7. Definition of Done (Required)

- [ ] Exact reference derives a standalone lineage reference without exposing bare IDs.
- [ ] Root-only affiliation is immutable including absence, and successors derive it.
- [ ] Resolve returns pinned exact reference, None or error using the applicable context.
- [ ] Forward content access remains exact; no HolonReference variant or required collection wrapper.
- [ ] Raw/effective retrieval and AS2 historical eligibility remain distinct.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Closed #885's reference variant and deferred ambiguity are superseded. Returning the root preserves identity but does not implement current navigation.

---

### 9. Risks or Concerns

Enablement depends on raw/effective separation, root authority and context isolation. Retire obsolete foundational binding-policy acquisition; preserve ordinary canonical lookup and error behavior. Coordinate schema/exact inverse and ownership-index cutover with IE3/IE5.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [relationship association/cache policy](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/descriptors/effective_holon_descriptor.rs), [reference enum](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/reference_layer/holon_reference.rs), and existing relationship-anchoring tests. Retain #887's EHD/contextual typing implementation.

</details>
