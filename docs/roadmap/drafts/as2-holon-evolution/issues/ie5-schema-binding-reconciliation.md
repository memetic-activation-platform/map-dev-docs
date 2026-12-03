# Holon Evolution IE5 — Reconcile approved directional schema bindings

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Implement the explicitly approved binding changes discovered by the stable-Space and evolution audits, with regenerated schema/bootstrap/package assets and consumer tests. The all-Version decision is settled; final runtime/schema inventory and coordinated activation remain implementation grounding work.

---

### 2. Problem Statement (Required)

The target design retires Lineage binding for every relationship. Existing runtime code and canonical/generated schemas still contain root-normalized modes and consumers that assume Owns targets are roots. Changing declarations alone would break enumeration, key discovery and inverse interpretation.

---

### 3. Dependencies (Required)

Coordinate IE2 standalone lineage operations, IE3 exact pair/projection work and IE4 ownership/query consumers with #834/#870 producer integration. The all-Version decision and exact-governor policy are settled; execution order and the complete generated-artifact inventory remain implementation grounding work.

---

### 4. Proposed Solution (Required)

Reconcile Owns/OwnedBy, sovereign/profile pairs, enum ownership, Theme assignments, Schema Components/Rules and DAHN relationships to Version in both directions. Regenerate canonical/bootstrap/packaged assets; remove the Lineage enum alternative and binding-mode runtime branches. If TargetBinding metadata remains, permit only Version. Preserve exact structural reads, logical-owner invariants and historical keys. Activate exact semantic Owns and distinguish every key-to-root index entry before consumer cutover. No runtime delivery is claimed.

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

The binding decision is closed. Remaining gates are coordinated schema/runtime activation, occurrence support, ownership-index roles and compatibility disposition. Reject unsupported retained root-collapsed evidence or define a separately approved conversion; no general migration framework is required.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/de84b289295846a9a7037ebb1b13f776c898365a/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/de84b289295846a9a7037ebb1b13f776c898365a/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [Agent Spaces schema](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/schema-src/agent-spaces/schema.tdl), [core relationship declarations](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/schema-src/core/relationship-types.tdl), and [constitution producer](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/host/crates/map_commands_runtime/src/personal_constitution.rs). The current non-Core Agent Spaces schema still depends only on Core despite being packaged in the first-space foundation.

</details>
