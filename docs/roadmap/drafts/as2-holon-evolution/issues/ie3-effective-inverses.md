# Holon Evolution IE3 — Filter exact inverse evidence by whole-lineage selection

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Implement bounded effective Version-bound inverse navigation for known-unaffiliated sources: select across the source's whole lineage, then retain matching exact inverse occurrences.

---

### 2. Problem Statement (Required)

Materialized inverses preserve historical source occurrences. Ordinary retrieval currently returns those stored target IDs. Selecting only among those related versions can resurrect a relationship removed by the selected newer version. The existing inverse materialization and contribution-accounting code is persistence infrastructure, not an effective-navigation selector.

---

### 3. Dependencies (Required)

Depends on IE1a/IE1b and the raw/effective retrieval boundary established with IE2; the forward adapter need not otherwise be a semantic prerequisite. Audit AS2/descriptor/history consumers before enablement. Only enable directional combinations with complete anchor/provenance contracts; the Version/Version example is the initial bounded profile.

---

### 4. Proposed Solution (Required)

Obtain actual materialized inverse candidates under existing kernel EffectiveValues inheritance, retaining each occurrence's origin. Group exact candidates by source lineage; resolve once per distinct compatible lineage/context; retain candidates equal to the selected exact identity. None omits; failure propagates. A selected version absent from the candidate set produces empty membership but leaves Some(selected) in the registry.

Preserve semantic Extends inheritance without manufacturing reverse inherited forward edges. Raw history and Predecessor/Successor bypass filtering. Do not extend this exact-identity intersection to collapsed Lineage-bound inverse evidence without the requisite contributor/participation contract.

---

### 5. Scope and Impact (Required)

Read projection and its integration tests. Keep physical TargetBinding, Commit-local prospective inverse preparation, contribution cleanup, exact history and #834 removals separate. No Schema current roster, cross-Space inverse propagation or EU configuration implementation.

---

### 6. Testing Considerations (Required)

Cover A1/A2 related but selected A3 unrelated; selection of A1/A2; retraction; resolution failure; multiple source lineages; repeated/ordered occurrences where supported; semantic inheritance; raw topology; and coherent refresh. Verify no forward traversal is needed only for profiles whose inverse evidence is complete.

---

### 7. Definition of Done (Required)

- [ ] Selection uses the entire source lineage, not the historical related subset.
- [ ] Filtering preserves occurrence provenance and effective cardinality semantics.
- [ ] A nonmatching selection does not overwrite the registry with None.
- [ ] Unsupported asymmetric/mutable membership profiles remain explicit.
- [ ] History-based AS2 eligibility cannot interpret effective emptiness as never acquired.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Choosing the newest related candidate resurrects removed relationships. Rewriting all inverse links on every successor would destroy the historical evidence this design preserves.

---

### 9. Risks or Concerns

Blocking enablement: authoritative descriptor direction, supported source anchors and complete materialized membership. Mutable non-definitional relationships and collapsed inverse contributors need separate participation rules.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [inverse materialization and cleanup](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/commit_functions.rs), [guest membership retrieval](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs), and [prospective assessment](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_validation/src/assessment/commit.rs). Existing removal coverage must remain meaningful.

</details>
