# Staged exact-version retraction through Commit

**Status:** Deferred, unpublished investigation proposal. No GitHub issue number assigned.
**Authority boundary:** Everything below is a hypothesis for future review, not an accepted
runtime contract, approved implementation unit or prerequisite for #898/RC3 activation.
The earlier proposed implementation handoff is withdrawn from the current delivery sequence.
**Design proposal:** DevDocs PR #101; this draft does not authorize merge or runtime activation.
**Code grounding:** read-only map-holons `1cb52f1febbeb37874b7c86fa5dd0915f3c98c26`.

### 1. Summary (Required)

Stage exact-version retraction as a disposition on the existing saved-source candidate, then
persist native Delete evidence through Commit after prospective assessment. Preserve one
candidate per Space-qualified exact saved source, historical evidence and existing
Complete/Rejected/Incomplete retry semantics. Supply bounded affected-relationship discovery
and retraction outcomes to #898's integrated prospective assessment and activation.

---

### 2. Problem Statement (Required)

`TransactionMutationFacade::delete_holon` currently checks deletion permission and calls the
service immediately. `delete_holon_dance` explicitly documents immediate deletion.
`GuestHolonService::delete_holon_internal` reads the exact version, refuses a visible successor,
recognizes existing Delete evidence and writes a native Delete. None represents pending
retraction in the Nursery or assesses its combined effects with other staged changes.

`StagedState` has create, unchanged, graph-only, successor-producing, abandoned and committed
states, but no pending/completed retraction. `commit_holon` retains a saved ID while Pass 2
can replay relationship work from committed entries. Reusing that outcome for deletion could
recreate links. Wire binding already transports staged state, exact source, deltas and scope.

Retraction can change selected versions and effective forward/inverse cardinality even without
an explicit relationship removal. PendingDelta tracks explicit mutations; graph-only overlap
classification is not a general retraction scheduler. Current stage_new_version also allocates
a candidate; do not claim the planned one-candidate rule is already fully enforced.

---

### 3. Dependencies (Required)

- Authority: [transaction retraction](../transactions-design-spec.md#staged-version-retraction),
  [Holon Evolution](../../architecture/holon-evolution-design-spec.md#75-retraction-and-bounded-affected-relationship-discovery),
  [Commit validation](../../validation/commit-validation-design-spec.md#retraction-aware-affected-relationship-discovery)
  and [implementation plan](../../architecture/holon-evolution-impl-plan.md#staged-retraction-and-bounded-discovery-delivery).
- #834 supplies candidate safety, exact-source uniqueness, lifecycle permissions and retained
  removal/retry foundations. Do not expand its published scope silently.
- #896 supplies root identity and resolution; #897 supplies compact occurrence metadata and
  normalized hybrid pairing, consuming separate #892 performance work.
- The potential implementation ownership and interfaces below require future grounding/review.
  #898 and RC3 do not depend on this proposal. No preparatory retraction implementation or public
  cutover is committed by the current plan.
- PR #101 remains held pending Rashaan's review. No production retraction cutover is authorized
  by publishing or implementing an upstream preparation slice alone.

---

### 4. Proposed Solution (Required)

**Candidate lifecycle.** Reuse the transaction's candidate for the exact saved source. An
unchanged candidate can become pending retraction; repeated requests reuse it. Existing edits
must be explicitly discarded before switching, or the request rejects. Never silently drop edits
or combine successor publication and retraction in one disposition. A never-saved create is
abandoned. Preserve exact governor/source and the source reservation, including after NoAction,
abandonment and retained partial work. Already-persisted outcomes cannot be reinterpreted.

**Operation-specific assessment inputs.** Include proposed Delete evidence in shared prospective
selection; retain content/structural assessment of every staged candidate. Preserve deletion
permission, local authority and structural-head eligibility. No implicit cascade, ancestor
promotion or branch reconciliation. The constructor-recorded Predecessor on an update clone is
not a topology write for a retraction candidate. #898 applies selected-post-Commit-target inverse
cardinality and counts same-Commit copied declarations and derived inverses in the proper scope.

**Bounded discovery.** Start with exact source/root and before/proposed-after selections. Inspect
actual declared occurrences on selected versions and applicable fixed root associations to
identify affected paired inverse buckets. Inspect root inverse evidence for Lineage-forward
referrers; resolve source lineages and verify actual selected participation before scheduling
forward commitments. Merge explicit staged deltas, omitted predecessor targets and copied
declarations; deduplicate subjects/buckets while preserving genuine occurrence multiplicity.
Use source-local all-link expansion or named/batched-prefix reads and prepared descriptor pairing.
An authoring clone omits inverses; an effective collection can hide historical candidates. Neither
is a complete discovery inventory. Do not scan the whole Space or build a global reverse index.

**Authority.** Required unavailable evidence remains an error. Deferred remote inverse realization
does not establish complete incoming membership. Retain the existing rule-specific coordination
finding when aggregate authority is required; do not block ordinary local forward Commit merely
because remote inverse realization is deferred.

**Persistence and retry.** Retain pending versus completed retraction distinctly from ordinary
Committed(saved_id). Persist native Delete on acceptance, preserving exact historical nodes,
links and key reservations. A completed retraction enters neither node/key publication nor
ordinary relationship replay. Recognize valid Delete evidence when persistence succeeded before
acknowledgement, without issuing a duplicate Delete or reevaluating the completed effect as a
new operation. Existing remaining-work validation and retry boundaries still apply. Incomplete
retains successful effects and unfinished work; Rejected writes nothing; Complete finishes the
accepted work. No rollback, separate queue or new retry protocol.

**Transport and responses.** Extend existing staged wire/state projection and binding. Return
exact retraction effects and affected lineage identities through Commit responses, including
partial outcomes, for targeted invalidation. Do not report retracted versions as new SavedHolons
or clear the entire registry. Historical reads and retained DAHN choices keep their contracts.

---

### 5. Scope and Impact (Required)

- Shared candidate lifecycle, mutation facade and classification; Nursery and boundary wire
  binding; guest Commit and native Delete integration; response projection and invalidation.
- Retraction-specific discovery/preparation adapter and the #898 handoff. Reuse shared assessment,
  descriptors and resolution; do not duplicate generic cardinality or lineage algorithms.
- Update the public DeleteHolon path to stage intent and require Commit at coordinated activation;
  reconcile Dance/host/SDK consumers and results rather than silently changing completion meaning.
- Exclude merge authoring, cascade/deletion-policy matrices, global dependency closure, whole-Space
  scans, persistent indexes, migrations, automatic DAHN reconsideration and architecture-pattern work.

---

### 6. Testing Considerations (Required)

- Candidate uniqueness through repeated staging, wire reconstruction and retries; explicit edit
  conflicts/discard, never-saved abandonment, immutable exact source/governor and reserved sources.
- Permission/authority/head failures reject before writes. Test sibling branches and distinguish
  structural heads from current selection; retracting one head does not necessarily yield None.
- Selected V1 losing its only VariantOf rejects; superseded V1 with valid selected V2 does not
  reserve a historical inverse minimum; None has no selected Variant minimum. Still validate all
  staged content/structure and other affected commitments.
- With #898 integration, test source retraction changing inverse minima and Lineage-target
  retraction changing forward minima, same-Commit additions/removals, fixed root memberships,
  no double counting and missing/remote evidence. Version-bound targets remain exact.
- Retry before Delete, after Delete but before acknowledgement, and after later work fails.
  Assert one native Delete, no duplicate nodes/links/key entries, no relationship replay from a
  completed retraction and targeted response-driven invalidation across host/guest round trips.
- Verify strict bootstrap and existing Commit rejection/conflict/Incomplete/loader tests remain
  green using repository npm entrypoints. Add focused shared/unit, guest WASM and public-boundary
  tests; do not treat schema-only or mocked preparation tests as activation proof.
- Measure cold/warm topology and adjacency reads, endpoint hydration, high-fanout neighborhoods,
  serialized Nursery bytes and retry work. Count backend reads separately from request count.

---

### 7. Definition of Done (Required)

- [ ] One existing candidate carries pending/completed exact-version retraction and its outcomes
  survive transport and Incomplete without changing source identity or bypassing uniqueness.
- [ ] Bounded underlying-evidence discovery supplies affected subjects/buckets with provenance;
  no global scan, inverse-erasing clone assumption or saved-only prospective selection shortcut.
- [ ] Accepted retraction persists native Delete idempotently; historical evidence remains and
  completed retractions cannot replay ordinary relationships or publication work.
- [ ] Responses carry exact effects for targeted invalidation, including partial outcomes.
- [ ] If this investigation is resumed, establish reviewed ownership, interfaces and independent
  activation evidence. This prospective checklist is not a current #898/RC3 gate.
- [ ] Shared/unit, guest WASM and applicable public Commit tests pass; test/measurement limits and
  reviewed code heads are recorded. No new runtime performance claim without fresh evidence.
- [ ] Public DeleteHolon consumers use the reviewed staged-intent/Commit completion contract at
  coordinated activation; immediate domain deletion cannot bypass assessment.

---

<details>
<summary>Optional Details (Expand if needed)</summary>

### 8. Alternatives Considered

Immediate deletion cannot participate in a combined prospective Commit. A separate deletion
queue duplicates transaction ownership/retry. Modeling retraction as Abandoned loses the saved
effect; ordinary Committed(saved_id) risks relationship replay. Scanning Owns discovers unrelated
holons and still does not replace actual participation evidence.

---

### 9. Risks or Concerns

High-fanout neighborhoods and cold topology walks can be costly despite bounded scope. Deferred
remote inverses cannot establish completeness. Partial persistence is visible and not rolled
back; response and retained-state evidence must distinguish a completed Delete from pending work.
Exact state variant names, response field names and write ordering require implementation
grounding under the settled contracts, not a new persistence or retry design.

---

### 10. Additional Context

Inspected paths in map-holons:

- `shared_crates/holons_core/src/core_shared_objects/holon/{state,staged}.rs`
- `shared_crates/holons_core/src/core_shared_objects/{nursery,pending_relationship_deltas}.rs`
- `shared_crates/holons_core/src/core_shared_objects/transactions/{mutation_facade,transaction_context}.rs`
- `shared_crates/holons_boundary/src/context_binding/staged_wire.rs`
- `shared_crates/holons_validation/src/assessment/{commit,graph_only_deltas}.rs`
- `shared_crates/holons_core/src/dances/holon_dance_adapter.rs`
- `happ/crates/holons_guest/src/guest_shared_objects/{commit_functions,guest_holon_service}.rs`
- `happ/crates/holons_guest/src/persistence_layer/{smartlink,holon_node}.rs`

This file is review material, not a published GitHub issue. No issue closure, runtime delivery,
benchmark execution or PR merge is claimed.

---

</details>
