# Holon Evolution IE2 — Resolve saved lineage navigation into exact holon collections

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Introduce standalone lineage handles and integrate LatestSettled into supported saved forward Lineage-bound navigation, returning ordinary exact HolonCollection results.

---

### 2. Problem Statement (Required)

[fetch_related_holons_internal](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs) currently expands SmartLinks and mints references from physical target IDs. A Lineage-bound link therefore returns its root, not the applicable settled version. [HolonServiceApi](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/reference_layer/holon_service_api.rs) already exposes generic exact SmartLink operations and saved retrieval boundaries.

---

### 3. Dependencies (Required)

Depends on IE1a and IE1b for the claimed production scope. Establish explicit raw-history/topology access before changing ordinary retrieval. Audit foundation roles DescribedBy, Extends and InstanceRelationships for binding acquisition cycles. Coordinate AS2 readers before enabling changed inverse/navigation behavior: effective emptiness must never authorize acquisition.

---

### 4. Proposed Solution (Required)

Use a standalone LineageReference/LineageCollection boundary that resolves to exact HolonReferences, implementing neither ReadableHolon nor WritableHolon on LineageReference. Successful absence omits an occurrence; required errors propagate. Preserve authoritative occurrence ordering, duplicate semantics, provenance and selected-version projections.

Directional descriptor metadata supplies completed TargetBinding through bounded Core definition lookup where construction needs it. Preserve scope-aware staged-first lookup and errors; do not hard-code relationship names to binding values. Forward Version-bound references, explicit history/topology, authored staged/transient references and prospective validation remain exact under their existing contracts. Integrate existing membership-cache policy and RequireFresh with the shared registry.

---

### 5. Scope and Impact (Required)

Shared Reference Layer, necessary guest/client boundary and descriptor binding acquisition. Exclude LineageReference-as-HolonReference, unresolved ordinary members, saved-key selection changes, general asymmetric inverse participation, and automatic EU fallback.

---

### 6. Testing Considerations (Required)

Cover physical root differing from settled version, branch retreat, successful absence/errors, exact retracted forward targets, mixed saved/staged definitions, occurrence preservation, cache hits/refresh, foundation bootstrap termination and raw topology access. Keep existing saved-key tests unchanged.

---

### 7. Definition of Done (Required)

- [ ] Saved forward Lineage-bound reads return selected exact versions or successful omission.
- [ ] HolonReference retains its existing lifecycle abstraction.
- [ ] Foundation binding acquisition terminates and preserves lookup scope.
- [ ] Raw history/topology and authored staged references are preserved.
- [ ] AS2 history/eligibility consumers are inventoried and protected before affected behavior is enabled.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Closed #885's reference variant and deferred ambiguity are superseded. Returning the root preserves identity but does not implement current navigation.

---

### 9. Risks or Concerns

Blocking enablement: foundational TargetBinding acquisition, raw/effective read separation and affected AS2 consumer audit. Lineage-bound inverse membership is not solved by resolving a root; keep its separate participation contract.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [relationship association/cache policy](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/descriptors/effective_holon_descriptor.rs), [reference enum](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/reference_layer/holon_reference.rs), and existing relationship-anchoring tests. Retain #887's EHD/contextual typing implementation.

</details>
