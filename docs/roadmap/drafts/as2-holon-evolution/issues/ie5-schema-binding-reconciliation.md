# Holon Evolution IE5 — Reconcile approved directional schema bindings

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Implement the explicitly approved binding changes discovered by the stable-Space and evolution audits, with regenerated schema/bootstrap/package assets and consumer tests. This draft remains blocked until the exact declaration changes are selected.

---

### 2. Problem Statement (Required)

The earlier code baseline has Version-bound HasInterior and Lineage-bound IsInteriorOf, OwnedBy and Owns. The approved target-type rule requires Version binding for every relationship targeting a non-versionable type. Retain HasInterior Version binding, change OwnedBy to Version with stable-Space activation, and declare ProfileOfSpace Version-bound. IsInteriorOf, HasSpaceProfile and Owns retain their independently governed Lineage bindings to versionable target types. Remove the stale #870 request for Lineage-bound HasInterior; no implementation delivery is claimed.

---

### 3. Dependencies (Required)

Use the settled non-versionable-target binding rule and exact-governor policy. Coordinate stable-Space activation and the approved keyless naming boundary with #834/#870 before finalizing the implementation declaration inventory. Coordinate schema work with IE2 foundation metadata. This is an allocation slot, not blanket permission to change TargetBinding everywhere.

---

### 4. Proposed Solution (Required)

Inventory each declared/inverse direction and its physical source anchor, target identity, cardinality/history semantics and consumers. Record the selected delta in owning specs first. Implement only that list through schema-src and the existing generation toolchain; retain immutable historical facts and fail closed on incompatible retained state without a migration project.

Keep Owns target lineage ownership and historical keyed entries distinct from inbound Space binding. Stable physical Space identity does not eliminate source-lineage selection for Agent content or historical sovereignty assessment.

---

### 5. Scope and Impact (Required)

Approved schema/producer/reader reconciliation only. It must not duplicate #834's lifecycle enforcement or #870's integrated acceptance. No general EU schema or automatic historical migration.

---

### 6. Testing Considerations (Required)

For each selected change, verify both directions, new and retained supported state, source/target versions, key retention, bootstrap regeneration and the actual AS2 or navigation consumer. No completion claim is possible before the declaration list is fixed.

---

### 7. Definition of Done (Required)

- [ ] Owning specs approve the exact declaration/consumer list.
- [ ] Schema and generated resources agree with that list.
- [ ] Affected AS2 and evolution tests exercise physical and effective semantics separately.
- [ ] No unrelated binding or schema-version change is included.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

A universal Version or Lineage rewrite conflates identity, source anchoring and selection. Leaving contradictory issue requirements unqualified causes repeated implementation.

---

### 9. Risks or Concerns

Blocking: exact binding list, descriptive-name policy and governing-descriptor adoption. This issue should remain a draft until those decisions are closed; some changes may belong directly in #834's producer adaptation rather than a separate code PR.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/99b834a118755f544afaac2bdba299d5d0917ecb/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [Agent Spaces schema](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/schema-src/agent-spaces/schema.tdl), [core relationship declarations](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/schema-src/core/relationship-types.tdl), and [constitution producer](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/host/crates/map_commands_runtime/src/personal_constitution.rs). The current non-Core Agent Spaces schema still depends only on Core despite being packaged in the first-space foundation.

</details>
