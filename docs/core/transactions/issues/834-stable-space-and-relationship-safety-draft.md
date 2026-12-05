# Issue #834 — Stable Space, minimal SpaceProfile and relationship removal safety

**Status:** Approved implementation-issue body for [map-holons #834](https://github.com/evomimic/map-holons/issues/834).
**Design basis:** the pushed reconciliation at DevDocs commit
[`a0a9947`](https://github.com/memetic-activation-platform/map-dev-docs/commit/a0a99476bbca49b944cf87938f9d7937f03b8bb8),
proposed by [PR #101](https://github.com/memetic-activation-platform/map-dev-docs/pull/101).
**PR #101 remains unmerged pending review; issue publication does not merge or activate it.**
**Code audit:** read-only `map-holons` commit `c10342ee081448e960acebb350230069a49defdf`.
Recheck the implementation branch before coding; this revision does not claim implementation delivery.

### 1. Summary (Required)

Harden supported graph-only removals/replacements and retained Commit retries. Deliver reusable
saved-holon lifecycle policies, one staged candidate per exact saved source per transaction,
and a stable, non-versionable, keyless HolonSpace. Include the minimal Core SpaceProfile schema
so descriptive information can evolve without creating Space successors.

Preserve PR #880's user-visible removal/replacement and retry behavior while adopting the
hybrid contract: OwnedBy/Owns, HasInterior/IsInteriorOf and ProfileOfSpace/HasSpaceProfile use
Version/Lineage; mutable inverse relationships such as VariantOf retain Version-bound evidence.
This issue supplies safety and schema foundations, not the resolver or general navigation activation.

---

### 2. Problem Statement (Required)

The audited baseline has these concrete gaps:

- `StagedReference::ensure_current_space_ownership` can replace cloned ownership with the current
  Space even for updates, conflicting with immutable Home Space.
- `Nursery::stage_new_version` creates distinct candidates on repeated calls for the same saved
  version. Multiple candidates can interfere through touched collections and netted deltas.
- Removal planning can select physical links by normalized target without sufficiently distinguishing
  semantic occurrences and historical key-discovery rows. Ambiguous removals must reject before writes.
- Partial replacement can delete the old forward link before inverse cleanup/replacement finishes.
  Retry must preserve the original identity and intent even when the forward link is already absent.
- `schema-src/core/root.tdl` gives HolonSpace HolonSpaceName, DisplayName and Description and uses
  HolonSpaceNameRule. Bootstrap populates them; its key also participates in Commit's bootstrap
  index-anchor discovery. No Core SpaceProfile or ProfileOfSpace/HasSpaceProfile declarations exist.
- Personal constitution stages a named Space successor and updates referring associations. That
  consumer workflow belongs to #870 and must change before stable-Space activation is exposed there.

The fixed-association inverses do not need per-version rows. Their required declared association
must remain invariant across valid successors; validation must reject removal/transfer instead of
using historical support scans to permit it. Mutable Version-bound inverse history remains exact.

---

### 3. Dependencies (Required)

- Authority: [Holon Evolution spec](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/architecture/holon-evolution-design-spec.md) and
  [plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/architecture/holon-evolution-impl-plan.md), [relationship constraints](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/type-system/relationship-constraints-design-spec.md),
  [relationship persistence](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/transactions/relationship-persistence-design-spec.md),
  [transactions](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/transactions/transactions-design-spec.md), and [Commit validation](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/validation/commit-validation-design-spec.md).
  Authority links are pinned to the pushed a0a9947 reconciliation, not the superseded ed7c8f4 proposal.
- The authoritative policies are [instance versioning](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/type-system/descriptor-semantics-rules.md#instance-versioning-policy),
  [fixed membership](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit),
  [governing descriptor continuity](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/transactions/transactions-design-spec.md#governing-descriptor-continuity),
  and [one-candidate staging](https://github.com/memetic-activation-platform/map-dev-docs/blob/a0a99476bbca49b944cf87938f9d7937f03b8bb8/docs/core/transactions/transactions-design-spec.md#one-staged-candidate-per-exact-saved-source).
  Implement these existing contracts; the issue is not their sole specification.
- Build on #829 and PR #880. #834 owns bounded staging/removal/retry safety and generic lifecycle
  enforcement; it need not wait for the complete resolver/navigation implementation.
- #897 must be reconciled separately to hybrid writes, compact SmartLink metadata and coordinated
  artifacts, including the accepted DAHN binding table and normalized root discovery. #834 does
  not own DAHN binding conversion; it uses suitable fixtures and preserves supported current
  semantics or explicitly rejects unsupported mutations. It must not await #897 for that bounded
  safety delivery. #897 must not implement a second ownership-index redesign. #898 owns effective navigation
  and integrated activation. This revision does not update either issue or assume its current body conforms.
- Shared prospective inverse-cardinality delivery remains required before claiming full profile
  replacement/revival correctness. Schema delivery and basic persistence tests do not establish it.
  Do not enable production profile creation/replacement flows as conforming until shared effective
  selection and prospective inverse cardinality are available. Coordinate that enablement with
  #870/#898; it does not move the resolver or general cardinality implementation into #834.
- #870 owns Welcome/constitution/Open integration with the adopted stable Space and optional profile.
  Coordinate activation so the old Space-successor workflow cannot run against non-versionable Spaces.

---

### 4. Proposed Solution (Required)

#### Generic lifecycle and staging safety

1. Deliver `InstanceVersioningAllowed`: allowed by default, inherited restrictively, with an ancestor's
   denial binding descendants (restrictive AND of completed local values, without changing Local
   member inheritance). Apply denial to HolonSpace. Creation, no-op Commit, permitted graph-only
   changes and incoming derived membership remain valid; successor-producing edits reject before writes.
2. Deliver `MembershipFixedAtFirstCommit`: local default false, effective restrictive OR across
   relationship-descriptor specialization; a descendant cannot relax an ancestor's true. This
   named aggregation leaves the kernel's Local rule unchanged. When enabled, first publication locks
   membership, including an initially empty collection. Apply it to OwnedBy and ProfileOfSpace and
   expose the generic mechanism for HasInterior. Required ExactlyOne associations are established at
   creation. Updates and successors preserve the same exact stable Space; removals/reassignments reject.
3. Preserve the exact governing DescribedBy version across a saved source lineage. Assess against
   authoritative saved-source evidence so a proposed retype cannot weaken its own governing policy.
4. Enforce one distinct staged candidate per Space-qualified exact saved source per transaction across
   no-op, graph-only and successor-producing outcomes. Repeated staging preserves existing edits and
   returns the existing editable candidate or explicitly exposes it for recovery. Reconstructed worksets
   containing distinct candidates reject before writes, including retained Incomplete work. Independent
   clones may start new lineages. This is not cross-transaction branch prevention or merge authoring.

#### Stable Space and minimal Core SpaceProfile

- Make HolonSpace non-versionable, keyless and free of domain properties, including inherited properties.
  Retain infrastructure relationships, saved identity, bootstrap self-ownership and the existing runtime
  Space anchor. Use Canonical.NoneRule for Space instances; no name-derived Space key remains.
- Add optional versionable SpaceProfile reusing DisplayName.PropertyType and Description.PropertyType,
  both required strings whenever a profile exists. No new Name PropertyType or per-use requiredness
  override. Generalize their descriptor documentation beyond the current property/type-only wording
  without changing their shared requiredness. Declare ProfileOfSpace as Version-bound ExactlyOne to HolonSpace, fixed at
  first Commit, and HasSpaceProfile as derived Lineage-bound ZeroOrOne. Select Canonical.NoneRule
  for SpaceProfile instances, with no Key; discover profiles through HasSpaceProfile. Use ordinary ownership and
  descriptor/deletion conventions; do not add a profile-specific service, state flag or counter.
- A profile is optional. Strict Core provisioning must work with no profile. If bootstrap retains its
  current descriptive label, place that content on an optional profile rather than on the Space.
  Do not require profile creation before the Space can be committed or used.
- Remove Space-property/key assumptions from generic bootstrap and Commit index-anchor resolution.
  Reuse the runtime-designated Space, including a staged keyless Space during bootstrap; do not
  introduce string Space aliases, load-set identifiers or a second provisioning flow.
- Regenerate canonical imports, bootstrap manifest and packaged resources with existing schema tooling.
  Keep minimal profile schema/Core bootstrap work here. #870 creates/edits/displays the optional profile
  through ordinary transaction APIs and preserves identity through Open/restart; UI workflows stay there.

#### Removal, ownership rows and retained retry

- Support local unordered, duplicate-disallowing removals/replacements when exact occurrence identity,
  authority and paired inverse effects are established. Preserve set-style no-ops. Reject unsupported
  ordered, occurrence-specific or ambiguous removals before persistence; retain required discriminators.
- Mutable Version-bound inverses remove only their exact paired effects. Use the existing
  ReferencesProperty/ReferencedByBook Version-bound fixture for independent safety/retry evidence.
  DAHN's accepted inverse declaration conversion belongs to #897; do not assume that current
  DAHN pairs already have those bindings or change them here for test convenience. Preserve supported
  current DAHN behavior and reject unsupported/ambiguous mutation before writes rather than claim
  delivery of the future declaration baseline. Preserve predecessor history and unrelated pairs. Ordinary effective selection does
  not govern physical deletion.
- Retain one root-bound Owns membership per lineage, including keyless content. The initial keyed
  membership also supports discovery. Additional historical key rows keep deterministic index occurrence
  identities, create no inverse and do not add members. Protect both initial membership and additional
  rows from unrelated removal. New/same/historical keys retain the agreed reservations and idempotence.
- Keep Complete/Rejected/Incomplete semantics. Preserve removal intent and execution progress through
  transport after node publication. Resubmission must finish inverse cleanup if the old forward is absent,
  retain unrelated history/index rows and persist replacement once. No new retry protocol is introduced.

---

### 5. Scope and Impact (Required)

Includes shared staging/Commit lifecycle enforcement, supported removal safety, Core lifecycle/profile
schema, keyless Space bootstrap and generated resources. Integrate with existing descriptor-level
validation; no relationship-name-specific navigation or validator bypass.

Excludes Welcome/Open UI and orchestration (#870), LatestSettled/LineageReference/registry delivery,
compact tag codec/PVL implementation, general effective-navigation activation, full ordered/duplicate
editing, ownership/sovereignty transfer, merge authoring, cross-cell coordination and Client Security.
Use rebuilt development/test Spaces; no conversion of existing stores or automatic reset mechanism.

---

### 6. Testing Considerations (Required)

- Policies: restrictive AND versioning and OR fixed-membership inheritance; prove parent-true/child-false
  cannot relax fixed membership, child-true can tighten it, and completed defaults differ from missing
  evidence. Cover fixed absence, required creation membership, removal/transfer refusal,
  exact governor preservation, reconstruction bypass attempts and non-versionability with permitted
  graph-only changes. Test a different current Space without changing established ownership.
- Initial-publication retry: exercise Incomplete after the source node is published but before
  its required fixed-membership links finish. Resubmit the same retained transaction/candidate to
  finish the original association without new node identity or duplicate membership. Reject attempts
  to change that fixed association (or its already established governor) on retry before further
  writes. Incomplete physical link materialization must not be mistaken for an unfixed empty slot.
- Staging: repeated requests preserve edits; duplicate reconstructed candidates reject in either order,
  including empty deltas and graph-only/successor combinations. Different exact sources remain allowed.
- Core/profile: bootstrap a keyless self-owned Space with no domain properties; optional profile absence
  is valid. Verify Canonical.NoneRule and absent Key. Reject a profile missing DisplayName or Description. Create a complete profile and publish
  a descriptive successor without changing Space ID or association;
  verify one shared inverse root membership and refusal of profile reassignment. Check generated artifacts.
- Removal/retry: preserve replacement/last-member behavior under the tested descriptors, with
  existing DAHN behavior preserved or unsafe operations explicitly gated until coordinated activation.
  Assert exact durable links,
  unsupported-operation rejection, initial and additional key-row protection, and real guest Incomplete
  recovery after forward deletion. Measure supported removal cost and no-removal overhead separately.
- Integration handoff: #870 proves constitution/Open/restart and presentation. #898/shared prospective
  validation proves resolved profile absence, replacement and revival conflict. Do not count those as
  delivered by schema fixtures or root-only raw reads in #834.

---

### 7. Definition of Done (Required)

- [ ] Owning DevDocs contracts are published and the #870/#897/#898 handoffs are reconciled.
- [ ] Generic lifecycle policies and one-candidate-per-exact-source enforcement work through public
      staging and reconstructed Commit inputs without discarding existing edits.
- [ ] Restrictive AND versioning and OR fixed-membership policies match their authoritative specs;
      defaults, unreadable evidence and specialization non-relaxation are tested without changing Local inheritance.
- [ ] Updates preserve Home Space and exact DescribedBy, including refusal to adopt a newer governor
      in the same descriptor lineage; invalid fixed-association edits reject before writes.
- [ ] HolonSpace is non-versionable, keyless and domain-property-free; fresh strict bootstrap and self-ownership pass.
- [ ] Minimal Core SpaceProfile reuses required DisplayName and Description, with missing-value
      rejection, Canonical.NoneRule/absent Key and Version/Lineage association declarations; basic creation,
      descriptive succession and fixed-association refusal pass without a custom lifecycle mechanism.
- [ ] Generated imports, bootstrap manifest and packaged resources agree with canonical declarations.
- [ ] Supported mutable removals preserve exact history and ownership rows; unsupported cases reject before writes.
- [ ] Guest Incomplete/resubmission evidence proves cleanup and replacement idempotence through retained transport state.
- [ ] Initial node publication followed by Incomplete fixed-link persistence resumes the original
      association with stable identity, while changed-association retry is rejected before further writes.
- [ ] No-removal overhead and multi-version removal cost are measured; focused schema/unit/guest checks pass.
- [ ] #870 has a concrete stable-Space/profile contract. Production profile creation/replacement
      is gated on shared effective selection/prospective cardinality; #834 schema fixtures do not waive that gate.

---

<details>
<summary>Optional Details</summary>

### 8. Alternatives Considered

A separate minimal SpaceProfile issue would separate the replacement location for descriptions from
Space non-versionability. Keep that small Core foundation in #834; separate UI and resolver delivery.
Per-version Owns plus a separate index cutover is superseded by the approved hybrid.
DAHN bindings follow their accepted domain contract; no declaration conversion is justified solely
by making this issue's removal tests simpler.

### 9. Risks or Concerns

Schema activation must not strand the old constitution workflow or bootstrap's string-key anchor.
Coordinate consumer and runtime revisions without making #834 depend on an entire evolution workstream.
Generic fixed association must be enforced before relying on root-only inverse projection.

SpaceProfile uses Canonical.NoneRule under the approved current scope. DisplayName is not a
membership identifier. BioSocialAgent-scoped We-Space naming and Agreement-established public
names are separate design work; do not introduce a naming/key subsystem in this issue.

### 10. Additional Context

Grounding surfaces at the audit commit:

- `shared_crates/holons_core/src/reference_layer/staged_reference.rs`: ensure_current_space_ownership,
  mutation policy and exact duplicate filtering.
- `shared_crates/holons_core/src/core_shared_objects/nursery.rs`: stage_new_version and its distinct-candidate tests.
- `shared_crates/holons_validation/src/assessment/graph_only_deltas.rs`: source grouping and overlap assessment.
- `happ/crates/holons_guest/src/guest_shared_objects/commit_functions.rs`: relationship removal planning,
  root materialization, key-index maintenance, bootstrap Space selection and retained two-pass outcomes.
- `happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs`: key-row filtering and root discovery.
- `schema-src/core/root.tdl`, `relationship-types.tdl`, `core-schema-bootstrap.tdl`, `keyrules.tdl`:
  current Space schema, ownership bindings and named bootstrap content.
- `host/crates/map_commands_runtime/src/personal_constitution.rs` and
  `shared_crates/holons_core/src/agent_spaces.rs`: current named-Space-successor consumer assumptions (#870).

Related #870/#897/#898 issue bodies require their separately scoped reconciliation. This issue's
publication does not update those issues or authorize PR #101 merge or runtime activation.

</details>
