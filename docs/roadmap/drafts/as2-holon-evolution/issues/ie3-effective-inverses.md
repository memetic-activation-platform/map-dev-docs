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

Depends on IE1a/IE1b and IE2 standalone lineage operations plus the raw/effective boundary. Exact inverse persistence and the ownership-index distinction must be available before ordinary consumers rely on per-version evidence. Coordinate schema activation with IE5 and protect AS2 historical eligibility.

---

### 4. Proposed Solution (Required)

Persist exact forward/inverse source-target pairs for each version and preserve actual occurrence identity. Remove generic Lineage normalization and shared-root inverse dedup/removal scans. Keep raw historical evidence.

For ordinary inverse retrieval, group exact candidates by source lineage, derive standalone LineageReference, resolve once in context and retain actual occurrences matching the selected exact reference. None omits; errors propagate. A nonmatching selection does not overwrite Some(selected) with None. Preserve Extends provenance and prospective Commit assessment. Index entries do not become candidates.

---

### 5. Scope and Impact (Required)

Exact inverse persistence, ordinary effective projection and its integration tests. Coordinate per-version Owns and all root key-index roles, including the initial-key entry, with IE4/IE5. Leave saved-key adapter activation to IE4; preserve exact Schema/history reads and Commit retries and ordered-occurrence ownership boundaries; do not invent a current Schema roster.

---

### 6. Testing Considerations (Required)

Cover A1/A2 related but selected A3 unrelated; selection of A1/A2; retraction; resolution failure; multiple source lineages; repeated/ordered occurrences where supported; semantic inheritance; raw topology; and coherent refresh. Verify no forward traversal is needed only for profiles whose inverse evidence is complete.

---

### 7. Definition of Done (Required)

- [ ] Selection uses the entire source lineage, not the historical related subset.
- [ ] Filtering preserves occurrence provenance and effective cardinality semantics.
- [ ] A nonmatching selection does not overwrite the registry with None.
- [ ] Every persisted direction is exact; actual duplicate/ordered occurrences retain their independent supported-operation gates.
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

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [inverse materialization and cleanup](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/commit_functions.rs), [guest membership retrieval](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs), and [prospective assessment](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_validation/src/assessment/commit.rs). Existing removal coverage must remain meaningful.

</details>
