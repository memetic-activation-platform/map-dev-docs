# Holon Evolution IE1a — Resolve LatestSettled from existing evolutionary evidence

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Implement one WASM-safe independent-lineage resolver returning an exact selected LocalId, successful absence, or an error, backed by existing guest evidence. Preserve explicit history and active-head exploration.

---

### 2. Problem Statement (Required)

[GuestHolonService](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs) has a private active-head DFS for saved-key lookup, but ordinary relationship fetch returns physical targets and GetAllHolons returns roots. It does not calculate common settled ancestry. [Storage](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/persistence_layer/holon_storage.rs) already derives VersionMetadata, expands exact topology and exposes native Delete evidence. Reuse that substrate.

---

### 3. Dependencies (Required)

Adopt the Holon Evolution direction in DevDocs PR #101. No dependency on complete #870, #872, multi-space infrastructure, or #834's full removal work. Before dropping read-time membership rechecks, verify the existing publication guards for the supported write path and fill any precise gap. Affiliation admission must establish a supported independent-only context; unknown affiliation is not absence.

---

### 4. Proposed Solution (Required)

Implement the shared LatestSettled algorithm behind a bounded evidence interface, with a guest adapter using existing exact storage/service operations. Include all structural heads in recursive maximal-common-ancestor reduction; the active-head set is an availability gate. Check retraction of the selected version even when it is not a head. Distinguish unknown root/missing required evidence from successful absence.

Reuse LineageId and VersionMetadata; do not create lineage holons or persisted topology. Do not fetch every domain node solely to revalidate membership. Existing required get_details/Delete work remains potentially record-bearing. Expose only the minimal existing service/Dance extension necessary for this slice; this foundational slice leaves activation of the approved saved-key adapter to IE4.

---

### 5. Scope and Impact (Required)

Shared core resolution and guest evidence acquisition, plus their focused tests. Exclude registry retention, ordinary navigation migration, saved-key selection changes, EU configuration and multi-predecessor publication. A provider-backed DAG test is not a claim that production Commit already authors merges.

---

### 6. Testing Considerations (Required)

Run the spec's linear, divergent, retracted, partial-merge and recursive-merge-base cases through a deterministic evidence provider. Add actual guest evidence coverage for a root, linear history, separate-transaction branching, retraction and required-read failures. Preserve cycle/convergence and exact historical-read behavior. Use the repository's scoped npm/workspace checks.

---

### 7. Definition of Done (Required)

- [ ] One resolver reproduces every selected/absent semantic example and propagates required errors.
- [ ] Guest evidence adapter reuses existing topology, metadata and Delete mechanisms.
- [ ] Supported publication checks and any missing gate are documented/tested before relying on trusted membership.
- [ ] No saved-key behavior, staged-reference behavior, or persistence model is changed.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Reusing the old active-head selector as the ordinary result cannot express settled common ancestry. A new graph store duplicates existing evidence.

---

### 9. Risks or Concerns

Blocking enablement: independent-only admission and exact evidence/error contracts. Multi-predecessor production writes remain a separate capability; do not make them a prerequisite for testing the resolver's DAG semantics.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [ancestry guard](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_validation/src/assessment/commit.rs), [write request and metadata](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/type_system/core_types/src/holon_storage/types.rs), and [existing storage integration tests](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/tests/sweetests/tests/holon_storage_tests.rs). Updates currently require one untouched exact saved Predecessor; storage separately checks the supplied predecessor roots. Neither needs to be rebuilt as a new transaction system.

</details>
