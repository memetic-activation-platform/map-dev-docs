# AS2 and Holon Evolution reconciliation

> Review checkpoint: [confirmed decisions](decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Review draft, 2026-11-30. No issue has been created or edited from this package.

The confirmed direction is one non-versionable saved HolonSpace identity. Branch 89 contains useful unpublished work for that direction, alongside superseded #885 navigation proposals and independent future multi-space/external-reference work. Publish the useful lifecycle policies separately from the already-open Holon Evolution PR. Keep AS2 history/authorization assessment distinct from ordinary LatestSettled navigation.

## Sources and authority

- Current map-holons main: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`, including #880, #887 and #883. Inspection establishes source behavior, not a new passing runtime test.
- [Current AS2 #870](https://github.com/evomimic/map-holons/issues/870): supported lifecycle choices; no Upgrade or rehabilitation requirement. Its remaining-scope section still requires Space evolution and a HasInterior binding change that need stable-Space reconciliation.
- [Current lifecycle/removal #834](https://github.com/evomimic/map-holons/issues/834): now includes non-versionability, write-once ownership, stable governing DescribedBy, one exact-source continuation, removal hardening and Welcome adaptation. These are already tracked; do not create duplicate Holon Evolution issues for them.
- [Security #872](https://github.com/evomimic/map-holons/issues/872): bounded admission, custody, principal binding, retirement and retained Open. Existing engineering restart is not its complete acceptance.
- [#885 closure](https://github.com/evomimic/map-holons/issues/885#issuecomment-7285733467): closed as Not Planned. Standalone lineage handles, LatestSettled and a derived registry replace the candidate approach; lineage-aware navigation itself remains needed.
- [DevDocs PR #101](https://github.com/memetic-activation-platform/map-dev-docs/pull/101), head `de84b289295846a9a7037ebb1b13f776c898365a`: Holon Evolution design revision 0.4, an initial implementation plan, and related reconciliations. The PR is open. The branch-89 staged/working Holon Evolution revision 0.3 is an older copy, not an additional authority to publish.
- Branch-89 unpublished Agent Spaces v0.14 and transaction/validation amendments are inspected local design inputs. The user's confirmation in this chat settles stable Space identity; it does not settle all descriptor naming, binding, key or schema-adoption questions.

## Disposition of branch 89 work

This table classifies hunks, not whole files; several files mix retained and obsolete material.

| Change group | Disposition | Owning work |
| --- | --- | --- |
| Stable HolonSpace, fixed Home Space, immutable governing contract, exact-source continuation limit | Preserve and publish focused amendments; define missing policy representation before implementation | #834 and shared descriptor/validation owners; #870 consumes them |
| Graph-only removal delivered-status correction | Preserve: #880 already delivered ordinary replacement/removal/inverse cleanup | #834 now covers remaining physical-effect, ambiguous-removal and retry safety |
| #870's valid-choice flow, engineering evidence, exclusion of Upgrade | Preserve; much already agrees with current issue | AS2 integration and #872 handoffs |
| Active-head-count default, LineageReference inside HolonReference, deferred ambiguity and no-resolution-registry requirements | Retire as superseded | #885 closure and PR #101 |
| Commit-established lineage membership, exact topology, required-error propagation, staged/transient preservation and existing cache-policy invariants | Preserve the semantic needs; reuse code already present and integrate with the new resolver | Holon Evolution / shared publication owners |
| Saved-key actual-key matching and retained historical index evidence | Preserve existing contract; do not silently apply LatestSettled-before-key-filter | Separate saved-key decision in PR #101 |
| Contextual ValueTypes and EHD consumer migration | Already implemented in #887 and separately documented; do not reopen | Prior focused DevDocs commit/PR #99 |
| Multi-space MS1–MS5 replan | Keep as independent planning work; not an AS2 or IE1 prerequisite | Agent Spaces multi-space track |
| Space Mirrors / external references | Keep as independent target design; no need to invent them for local lineage resolution | External-reference/TrustChannel track |
| Deprecated Module draft rename | Historical organization only; no runtime implementation dependency | Separate documentation cleanup |
| Harper dictionary / Python bytecode | Outside this reconciliation | Local tooling artifacts |

The shared #885 read-time membership invariant survives the issue's closure. Its proposed reference variant, ambiguity handling and ban on a separate registry do not. Preserve legitimate physical inverse cleanup/contributor accounting in #834; ordinary effective inverse filtering is a different read concern.

## AS2 decisions to settle before more schema churn

| Decision | Current evidence | Required reconciliation |
| --- | --- | --- |
| Space identity | Confirmed non-versionable direction; current constitution stages a named Space successor and resource successors | #834 removes those successor writes and adapts Open to the adopted identity; #870 must stop requiring independent Space-successor evolution |
| Sovereign/profile bindings | All relationship directions are Version-bound | Integrate exact inverse evidence and standalone LineageReference selection/filtering; remove obsolete Lineage declarations |
| Ownership | OwnedBy/Owns are Version-bound | Separate per-version semantic inverse membership from all root-targeted historical key-index entries |
| Durable name versus presentation | Code updates Key/HolonSpaceName/DisplayName/Description by publishing a successor | Prefer deriving the personal presentation label from PersonAgent while preserving provisioned durable Space fields, if accepted. A new mutable Description holon is unnecessary unless an editable persisted description is required |
| PersonAgent identity/key policy | Authoritative older DevDocs says NoneRule/keyless; current producer uses PersonAgentName.FormatRule | Choose and record policy explicitly. #883's renderer delivery does not decide Agent identity policy |
| Foundation packaging | Agent Spaces is a separate schema depending only on Core, while the packaged bootstrap foundation includes it | Distinguish schema ownership/dependency from installation timing. Inclusion in the foundation alone does not make Agent Spaces part of the Core schema |
| Immutable DescribedBy | #834 requests a stable governor; code's DescribedBy physical binding is Lineage | Define whether the exact selected governor contract is pinned/adopted, or immutable lifecycle restrictions survive descriptor successors. A fixed descriptor-lineage link alone does not prevent a later selected descriptor version weakening policy |
| Generic write-once policy | Required Home Space is assigned at creation; optional initially-empty membership semantics remain unclear | Nail the required-at-creation case needed for ownership; explicitly decide or defer general optional activation rules rather than inventing them in AS2 |
| Historical eligibility | Current sovereign_agent reads fresh ordinary IsInteriorOf; its caller labels an empty observation unclaimed | Acquisition admission must use authoritative history/continuity evidence. LatestSettled/filtered-empty/current inverse cannot prove a Space has never been acquired |

A retracted or unselected Agent version may disappear from an ordinary effective collection. That is not permission to acquire its Space again. Keep historical sovereignty facts and current content selection as different read purposes. The implementation must inventory and gate the AS2 consumer before enabling any new navigation behavior that affects it.

Target fresh environments for #834's new lifecycle policy. Preserve existing artifacts and supported compatible behavior; explicitly reject incompatible state. Do not smuggle migration or rehabilitation back into #870.

## What the code already supplies

| Surface | Existing capability | Actual gap |
| --- | --- | --- |
| core_types/holon_storage/types.rs | LineageId, VersionMetadata and PublishVersion with predecessor IDs | No need for new identity wrappers or lineage holons |
| holons_validation/assessment/commit.rs | ensure_staged_ancestry_invariant requires one untouched exact saved Predecessor on update candidates, including reconstructed ones | Audit supported write paths; general authored multi-parent merge publication remains separate |
| guest persistence_layer/holon_storage.rs | Native metadata derivation, shared predecessor-root check, exact historical reads and native Delete evidence | has_visible_holon_delete returns Option<bool>; the resolver must preserve missing versus undeleted. Delete checks use record details and are not proven metadata-only |
| guest_holon_service.rs | Active-head DFS/key filtering, physical membership expansion, active-presence/root GetAllHolons | No LatestSettled, generic effective navigation or shared registry |
| HolonSpaceManager / SpaceReadHandle / service API | Space ownership, restricted saved reads, cache/Session infrastructure and generic SmartLink capabilities | Choose registry ownership and minimal production acquisition/invalidation route; guest state is request-local |
| query_layer/query_core.rs | SeedHolons expands Owns; Expand uses bound reference traversal | Consume selected exact content before predicates; do not build a query-local resolver |
| personal_constitution.rs / agent_spaces.rs | Real constitution, named Space/resource successors, retained outcomes and structural-head Space walk | Stable-Space workflow adaptation, historical eligibility, security handoffs and integrated fault evidence |
| staged_reference.rs / nursery.rs / commit_functions.rs | Existing mutation and removal/retry baseline | #834's fixed ownership, exact-source uniqueness and remaining physical removal safety |

## Recommended work sequence

1. Land or review PR #101 as the resolution authority. Keep its existing implementation plan and refine it using the grounded proposal in this package; do not create a second competing plan.
2. Publish a focused branch-89 lifecycle amendment covering #834 and the agreed stable-Space changes to #870. Start from current main, select useful hunks, and omit the stale #885 blocks and old Holon Evolution copy. Keep multi-space and Mirrors separate.
3. Close the Space naming/binding/governor/key decisions above. Update existing #870/#834 scope together. Keep #872 as the shared security owner and reuse #880/#887 rather than restaging delivered work.
4. Deliver #834 in bounded reviewed increments: source-candidate uniqueness; approved lifecycle policies plus Welcome/Open adaptation; removal/contributor/retry hardening. Preserve one issue/owner unless an explicit split is agreed. Atomic delivery of Space-policy activation and its producer adaptation avoids breaking constitution.
5. In parallel, IE1a can implement/test the pure selection algorithm and guest evidence against the existing substrate. It does not need full AS2, multi-space, a merge UI or EU schemas. Audit existing ancestry guards instead of creating a new write protocol.
6. IE1b supplies actual runtime retention and cross-boundary coherence. Resolve the owner and minimal service/Dance acquisition/invalidation before cached consumers depend on it. Defer only bulk/serialization optimizations, not correctness, to IE4.
7. IE2 integrates standalone lineage handles and raw/effective separation without binding-policy discovery. IE3 applies supported inverse filtering; IE4 adopts selected results in queries and optimizes measured costs. Query forward work need not wait for all inverse profiles.
8. #870 integrates the bounded #834/validation and #872 handoffs with current valid choices and real-boundary acceptance. It need not wait for all Holon Evolution features. Its history-critical paths must be safe before any changed navigation is enabled for those paths.

```mermaid
flowchart LR
  D[Stable Space and binding decisions] --> P[Publish focused lifecycle specs]
  P --> R[834 lifecycle and removal work]
  S[872 security handoffs] --> A[870 integrated AS2 acceptance]
  R --> A
  H[AS2 raw history and eligibility contract] --> A
  E[IE1a resolver and evidence] --> G[IE1b registry coherence]
  G --> F[IE2 forward navigation]
  H --> F
  F --> I[IE3 supported inverses]
  F --> Q[IE4 query forward and bulk]
  I --> IQ[IE4 inverse query adoption]
```

IE5 is the approved schema-binding reconciliation slot. Execute only the decisions needed by a consumer at its proper point; it is not a reason to postpone a required foundation binding audit until after all query work.

## Draft package

- [Grounded replacement implementation-plan proposal](holon-evolution-impl-plan-proposed.md)
- [IE1a resolver and evidence](issues/ie1a-resolver-and-evidence.md)
- [IE1b registry and coherence](issues/ie1b-registry-and-coherence.md)
- [IE2 forward navigation](issues/ie2-forward-navigation.md)
- [IE3 effective inverses](issues/ie3-effective-inverses.md)
- [IE4 query and bulk adoption](issues/ie4-query-and-bulk-adoption.md)
- [IE5 schema binding reconciliation — blocked draft](issues/ie5-schema-binding-reconciliation.md)
- [Amendment proposals for existing #870 and #834](existing-issue-amendments.md)

IE1a is the nearest implementable slice after its bounded evidence/admission review. IE1b requires an ownership/transport decision. IE2/IE3 have consumer/anchoring enablement gates. IE5 intentionally lacks an approved declaration list and is not ready to publish as an executable implementation issue.

## Review boundary

No existing working file, GitHub issue, branch ref or PR has been changed. This package is uncommitted review material. Existing staged branch-89 work remains intact. Source-level grounding was performed; no code was changed and no runtime suite was rerun.

The lineage-binding retirement scope and current implementation slices are recorded in the [Holon Evolution plan](../../../core/architecture/holon-evolution-impl-plan.md). Review the draft issues against those slices before publication; historical code baselines are evidence, not target declarations.
