# Holon Evolution IE4 — Adopt settled exact members in query extent and expansion

> Review checkpoint: [confirmed decisions](../decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Grounded draft for review; no issue number assigned.

### 1. Summary (Required)

Integrate shared settled navigation into query SeedHolons/Expand and add measured bulk/transport optimization where needed, preserving selected-version predicate semantics.

---

### 2. Problem Statement (Required)

[query_core.rs](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/shared_crates/holons_core/src/query_layer/query_core.rs) seeds by expanding FocalSpace.Owns and filters the resulting references. Ordinary storage membership currently returns roots. GetAllHolons separately tests active-head presence but also returns roots. A predicate evaluated on root smart properties can therefore disagree with the selected version.

---

### 3. Dependencies (Required)

Depends on IE2 for forward/Owns resolved results. Depends on IE3 only for effective inverse query traversal. The minimum registry acquisition/invalidation path belongs to IE1b; this slice adds bulk/capture/transport optimization as justified. Resolution-before-key-matching is approved for ordinary saved lookup and is part of this integration; preserve historical key reservations.

---

### 4. Proposed Solution (Required)

Consume exact resolved ordinary collections and apply predicates to the actual selected version. Deduplicate compatible resolution work per lineage/context without collapsing legitimate occurrences. Preserve query ElementType, attached-predicate validation, ordering, duplicates, and explicit Distinct/OrderBy semantics. Resolve repeated operation inputs consistently when required by capturing their determinations.

Measure service calls, topology reads, Delete-detail requests, projection volume and repeated lineages before optimizing. Reuse existing service/Dance/SDK boundaries. Align GetAllHolons only under an explicit matching extent contract; do not silently change a distinct public API.

---

### 5. Scope and Impact (Required)

Query integration, bulk paths and selected-version projections. Exclude independent Query resolvers, global snapshots, new query freshness schema, EU release configuration. Include ordinary saved-key resolution before matching; explicit head/history APIs remain separate.

---

### 6. Testing Considerations (Required)

Use existing query_qry2_seed_expand fixtures and query_core tests, adding root-versus-selected property differences, rekeyed settled versions, branching/retraction, inverse nonparticipation when IE3 is enabled, repeat lineages, occurrence preservation and RequireFresh. Record costs rather than assume a speedup.

---

### 7. Definition of Done (Required)

- [ ] Seed/Expand predicates read the selected exact version.
- [ ] No query-specific successor walker or mutable latest pointer is introduced.
- [ ] Required operation-local consistency and occurrence semantics are explicit/tested.
- [ ] Production reuse/invalidation from IE1b remains correct under bulk calls.
- [ ] Saved-key lookup resolves whole lineages before actual selected-key matching, then checks uniqueness; failures propagate and historical reservations remain intact.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Pushing root cached-property predicates below selection is unsound. Eagerly hydrating all versions adds unnecessary work without establishing selection.

---

### 9. Risks or Concerns

Non-blocking optimization choices: bulk sizes and projection payload. Saved-key policy is settled; coordinate the service and typed-ambiguity transport change with registry/affiliation integration. Exact inverse integration must precede consumers that rely on per-version participation evidence.

---

### 10. Additional Context

Design authority: [Holon Evolution design](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-design-spec.md) and [published proposed implementation plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/395a13e6605067e8ee6c9a409de8de50b6466873/docs/core/architecture/holon-evolution-impl-plan.md). The [code-grounded plan proposal](../holon-evolution-impl-plan-proposed.md) refines their delivery sequence without claiming that this draft is already adopted.

Inspected map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`. Draft only; no GitHub issue has been created. The repository enhancement template supplies the section structure.

Inspect [query fixtures](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/tests/sweetests/tests/fixture_cases/query_qry2_seed_expand_fixture.rs), [existing key lookup/extent](https://github.com/evomimic/map-holons/blob/104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs), and service transport consumers. Do not refactor every query operator to implement one shared navigation contract.

</details>

Saved-key acceptance includes A(alpha) branching to B(beta)/C(gamma): alpha returns A and beta/gamma are not found. Also cover duplicate index roots, two distinct matching lineages, a keyless/configuration-excluded selection, stale root key hints, and a failed candidate alongside a successful match. Match exact stored keys without invoking compose_key.
