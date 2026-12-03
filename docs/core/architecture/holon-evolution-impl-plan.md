# Holon Evolution Implementation Plan

**Status:** Planned; no implementation or verification delivery is claimed.
**Authority:** [Holon Evolution Design Specification](holon-evolution-design-spec.md).

## Delivery increments

| Increment | Scope and gates |
| --- | --- |
| IE1 | Standalone LatestSettled resolver, root-only immutable affiliation and basic independent registry. Verify native evidence, error/absence distinction, first-publication affiliation including absence, invalidation and concurrent publication safety. |
| IE2 | Standalone LineageReference over existing identity types and Space handles: derive from an exact reference, read authoritative root affiliation and explicitly resolve to an optional pinned exact reference. Preserve exact forward reads. No HolonReference variant or mandatory LineageCollection. |
| IE3 | Retire Lineage binding in semantic persistence and integrate effective inverse projection: retain per-version exact pairs, resolve whole source lineages, intersect selected versions with occurrence evidence, then assess cardinality. Preserve raw history and Extends provenance. |
| IE4 | Bulk/query and host/guest integration with existing membership-cache freshness. Separate per-version semantic Owns from all historical key-to-root index occurrences, including the initial key. Apply selected-version saved-key matching; preserve historical key reservations. |
| IE5 | Reconcile every canonical/generated/package declaration and affected consumer to exact relationships: Owns/OwnedBy, HasInterior/IsInteriorOf, ProfileOfSpace/HasSpaceProfile, Variants/VariantOf, Theme ownership, Schema membership and DAHN references. Activate schema and runtime changes together; preserve historical interpretation. |

The earlier Issue 885 comparison notes in descriptor, storage, query and validation plans are
superseded as design authority by this plan and its design spec. Existing issue bodies and
implementation status are not changed by this documentation commit.

## Evidence and interface audit

Before coding, locate the existing storage traversal, Delete evidence, runtime cache/context,
freshness and commit completion interfaces. Reuse them; the design spec does not assert their
current Rust signatures or crate placement. Verify how evidence failures are distinguished from
successful empty reads and how invalidation is synchronized with publication. If required
evidence is unavailable through current interfaces, identify the minimal extension rather than
introducing a new storage model.

The concrete registry lifetime, eviction policy, synchronization mechanism and freshness
metadata representation are proposed integration choices, not settled architectural facts. The retirement baseline was inspected at map-holons `104ec3f`; verify it against the implementation
checkout before coding. Resolution-before-key-matching is the approved ordinary saved-key
lookup contract; the baseline still uses active-head filtering and requires a coordinated change. Multi-predecessor write support, if incomplete in the implementation, is an
existing evolutionary write capability gap, not a reason to redesign the resolver or the general
commit protocol here.

## Integration decisions

- Verify concrete registry placement, runtime-space disposal and access-context isolation. The registry retains identities/None, not bound mutable transaction handles or graph state.
- Preserve relationship-cache policy: a permitted exact collection hit may survive registry invalidation; retrieval/re-resolution consults the registry, and RequireFresh bypasses both layers. Confirm this independently of descriptor Session reset.
- Audit/reuse Commit-established lineage membership and native root identity; fill missing publication checks before relying on them. Ordinary traversal must not fetch each domain record just to re-prove membership. Required existence, topology, Delete and decoding failures still propagate.
- Verify root existence and malformed/cyclic topology errors through existing evidence APIs. A successful empty SmartLink bucket alone does not prove an unknown root exists.
- Preserve Complete/Rejected/Incomplete behavior. Partial or uncertain persistence invalidates affected lineages; an abandoned transaction with prior writes is not an unpersisted edit.
- Preserve affected Commit-local bucket assessment, staged successors and defensive reconstructed-workset validation. Ordinary saved resolution does not replace prospective validation inputs.
- In mixed collections, establish independent-resolution eligibility per lineage. Unsupported EU configuration selection must not silently resolve unreleased affiliated versions independently.
- Preserve raw historical/Schema membership access and semantic inheritance. All directions are exact; ordinary selection never invents an occurrence or a current Schema roster.

## Acceptance scenarios

Notation: A -> B means B succeeds A; {B,C} -> D means D has both predecessors; !X denotes valid
visible Delete evidence. Unless noted, required reads succeed.

| Scenario | Expected result |
| --- | --- |
| A | Some(A) |
| A -> B -> C | Some(C) |
| A -> B; A -> C | Some(A) |
| A -> B -> D; A -> C | Some(A), regardless of branch length |
| A -> B; A -> C; !C | Some(A), not B |
| A -> B; A -> C; !B; !C | None; cache entry exists |
| A -> B; !B | None; no predecessor promotion |
| A -> B; A -> C; !A | None despite active heads |
| A -> B; A -> C; {B,C} -> D | Some(D) |
| A -> B; A -> C; A -> E; {B,C} -> D | Some(A) |
| A -> B; A -> C; {B,C} -> D; C -> E | Some(C) |
| A -> B; A -> C; {B,C} -> D; {B,C} -> E | Some(A), recursive reduction |
| Initially A -> B; later A -> C becomes visible | B then A after refresh |
| Required SmartLink or Delete read fails | Err; no registry entry |
| Unknown root or detected cycle | Err; no registry entry |
| Convergent traversal reaches same merge node twice | Valid convergence, not cycle |
| Equivalent evidence in different traversal orders | Identical selection |
| Fresh Some or None registry hit | Return retained result without topology traversal |
| RequireFresh after remote change | Recalculate using refreshed evidence |
| Refresh fails after prior successful entry | Err; superseded entry removed |
| Local successor/retraction becomes visible | Affected entry invalidated |
| Invalidation during in-flight calculation | Obsolete result cannot repopulate registry |
| Exact read of retracted B | Existing historical retrieval contract; no registry selection |

### Version-bound inverse integration acceptance scenarios (IE3)

| Populated inverse candidates | Successful lineage selection | Effective result |
| --- | --- | --- |
| A1, A2 | A3 | Empty; registry retains Some(A3) |
| A1, A2 | A2 | A2 |
| A1, A2 | A1 (settlement retreat) | A1 |
| A2 only | A1 | Empty; no fallback to A2 |
| A1, A2 | None | Empty; registry retains None |
| A1, A2 | Resolution error | Error, not empty membership |
| A1, A2, C1 | A2 and C1 for distinct lineages | A2 and C1 |

Also verify that repeated candidates from one lineage require only one resolution, version-bound
forward navigation remains exact, raw evolutionary traversal retains all topology edges, and
RequireFresh coordinates inverse collection and registry refresh.

Additional integration tests in later increments must cover key changes, pinned exact
references, and relationship-cache refresh coordination.

## Additional integration verification

Cover staged-only, saved-only and split graphs; explicit staged successors; absent optional
values; configured cardinality minima/maxima after saved resolution; semantic Extends
inheritance of inverse occurrences; and operational errors that cannot become empty membership.

For cache coherence, retain a permitted exact relationship result, publish a successor, verify
registry invalidation without retargeting that result, then verify fresh retrieval/re-resolution
sees the new determination. Cover concurrent refresh/invalidation, cached Some and None, and an
older failed refresh racing a newer success.

Record actual code revisions, executed checks, and environment limitations as delivery occurs.
This plan does not claim changes to existing GitHub issues, successful benchmarks, or
implemented navigation integration.
## Cardinality timing and retained retry clarification — 2026-12-01

Ordinary effective inverse get_related_holons retains raw exact candidates internally, derives
LineageReference per lineage, resolves and intersects exact membership before returning HolonCollection. All ordinary cardinality assessment follows selection and counts
holons, not versions. Cover optional profile absence/replacement and prospective reactivation
without profile-specific reservation logic. Preserve historical evidence and general deletion
permission.

Reuse existing Commit retry state, including saved identities and outstanding relationship work.
LoadHolons preserves transaction/Nursery state across the transport boundary after Incomplete.
The canonical prepared-load admission guard's refusal of later Commit is a separate bounded
issue; it does not require redesigning Commit or adding a continuation mechanism. Bootstrap
loads remain runtime-relocatable, including a staged keyless Space, with built-in Commit.

## Retirement baseline and bounded implementation slices

This is a design/implementation delta, not a claim that current map-holons already uses exact
inverses everywhere. Historical benchmark/evidence files remain unchanged. The code audit baseline
is `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`; recheck affected paths before issue grounding.

1. **Shared identity and root affiliation (IE1/IE2).** Reuse core_types LineageId and
   holons_core LineageIdentity, with existing Space/access context. Add standalone reference-facing
   lineage operations without exposing bare IDs or extending HolonReference variants. The root's
   first persisted Commit fixes affiliation or Unaffiliated; successors derive rather than copy.
   Prove exact/root distinction, known absence versus failure, retained partial-Commit identity,
   no later affiliation/transfer and access to historical root facts after retraction.
2. **Exact relationship declarations and writes (IE3/IE5).** Remove the Lineage enum alternative,
   target-to-root normalization for semantic occurrences and binding-dependent shared-inverse
   dedup/removal branches. If TargetBinding metadata remains, Version is its only valid value;
   it is not needed to choose navigation policy. Keep canonical role recognition and descriptor
   lookup precedence while removing recursive foundational binding-policy acquisition. Every
   published source version, including unchanged copied relationships, materializes its own exact
   inverse. Preserve occurrence identity, idempotence, keyless endpoints and Commit resubmission.
3. **Ownership/index cutover (IE3/IE4/IE5).** Introduce the new semantic/index distinction together
   with exact Owns, before consumers see mixed endpoint assumptions. Each version has OwnedBy to
   the stable Space and an exact reverse Owns. Every key-to-root discovery entry has a distinct
   index occurrence role, including the initial-key entry; no index entry materializes an inverse.
   Enumeration/membership excludes index metadata. Key lookup selects index entries and deduplicates
   roots rather than assuming every Owns target is a root. Preserve retained historical keys,
   historical uniqueness while changing ordinary matching to the resolved version's actual key. A keyless version still
   contributes ownership. Do not silently reinterpret old root-collapsed semantic links as complete
   per-version evidence. Define compatibility rejection or a separately approved conversion scope;
   no general migration framework or new storage encoding is required by this plan.
4. **Effective inverse adapter (IE3).** Retrieve exact candidates through the existing service,
   group by Space-qualified lineage identity, call LineageReference.resolve once per lineage and
   intersect the exact selected reference with actual occurrences. Preserve selected-version
   projection provenance; root hints are not selected content. Return exact HolonCollection before
   cardinality. Failure is not None. Ordinary saved projection never replaces staged/transient
   candidates or prospective affected-bucket assessment.
5. **Consumers and source ownership (IE4/IE5).** Adopt the adapter in ordinary inverse navigation,
   queries and supported bulk/transport paths without independent successor walkers. Exact
   historical/schema assembly and declaring-owner publication cohorts bypass ordinary projection.
   HasInterior and ProfileOfSpace use the same generic inverse adapter. Sovereign acquisition reads
   authoritative history, so effective absence does not authorize reacquisition. Profile replacement
   and revival use ordinary prospective cardinality. Keep C3c-2 read-only composition and C3d/e/f
   delivery boundaries; do not activate unrelated key enforcement or redesign Commit retries.

### Concrete code surfaces to reconcile

| Existing surface at the audit baseline | Required delta |
| --- | --- |
| holons_core/reference_layer/smart_reference.rs and lineage_identity.rs | Keep exact Space-scoped reference equality and native root derivation; add standalone lineage operations. |
| holons_core/reference_layer/staged_reference.rs and core_shared_objects/holon_collection.rs | Preserve actual occurrence/duplicate policy; do not mistake historical version multiplicity or same keys for one exact occurrence. |
| holons_validation/assessment/graph_only_deltas.rs | Remove binding-selected physical-target interpretation; retain exact conflict identity and explicit lineage grouping where an invariant needs it. |
| holons_guest/guest_shared_objects/commit_functions.rs | Replace materialize_target_binding and shared-root inverse support scans with exact pair persistence; retain native lineage derivation for the independent key index. |
| holons_guest/persistence_layer/smartlink.rs | Keep exact target and occurrence insertion identity and existing storage algebra. |
| holons_guest/guest_shared_objects/guest_holon_service.rs | Separate semantic Owns from all root index occurrences; update enumeration/key-discovery assumptions and add effective inverse projection above raw retrieval. |
| schema-src, map-schema output and packaged resources | Regenerate exact bindings and reject obsolete declarations; coordinate schema/runtime activation. |

### Retirement and ownership verification

- Persist A1 and A2 related to S: two exact inverse version targets, one effective member after
  selecting A2. Removing A2's supported mutable occurrence does not remove A1's history or require
  a scan to protect a collapsed lineage inverse. Actual duplicate occurrences retain their pairing.
- Select A3 when only A1/A2 have inverse evidence: return empty, retain Some(A3), never fall back.
  Cover settlement retreat, None, failure and multiple distinct lineages with maximum-one inverse.
- Create B1(K1), publish B2(K1), then B3(K2): retain per-version semantic Owns and historical
  K1/K2-to-root index entries. Semantic enumeration excludes every index entry. Same-key versions
  do not create duplicate logical members after selection. Ordinary lookup matches only the resolved version's actual key; historical uniqueness still
  observes retained associations even for a currently nonresolving key.
- Create and update keyless owned content; self-own the staged bootstrap Space; verify exact
  OwnedBy/Owns, identity preservation and retained Incomplete resubmission through real guest reads.
- Verify profile disappearance/replacement and prospective revival conflict using general
  selection/cardinality. Verify sovereign effective absence never makes an acquired Space unclaimed.
- Reuse an enum variant/Theme assignment across owner versions, retain exact inverse evidence and
  publication-cohort key inputs, and preserve owner-lineage invariants without Lineage binding.
- Read an exact historical Schema's actual Components/Rules; do not substitute a selected member
  assigned to another Schema. Preserve raw Predecessor/Successor and authored staged references.
- Preserve relationship freshness, pinned returned references and selected-version cache provenance.
  Record evidence and limitations without claiming completed benchmarks or code delivery.

## Ordinary saved-key lookup: resolve before matching

Implement the approved §7.3 policy in the existing saved-holon lookup service/Dance path, not
inside the key composer. At the audited baseline, get_saved_holon_by_key_internal calls
get_lineage_heads_by_key and chooses matching active heads. Replace that selection path with:
historical index candidates -> deduplicated LineageReference -> resolve(context) -> selected
record's actual Key -> matching-result uniqueness. Coordinate IE2/IE4 and the ownership-index
consumer cutover; update host/guest and structured error transport together. An earlier IE1/IE2
slice may keep old lookup until this adapter activates, but the target behavior is not deferred.

- Reuse the exact-record key acquisition pattern supplied by PR #891's shared composer if landed;
  do not call compose_key during lookup or use occurrence/root cached keys. This is lookup policy,
  not another composition strategy, automatic rekeying or Commit key-enforcement activation.
- Preserve staged/Nursery lookup, authored import keys, exact descriptor/source bindings and
  historical reservations. This change applies to ordinary saved lookup, not explicit branch/history
  exploration. Required failure of any candidate prevents a falsely successful unique result.
- The schema/affiliation/registry acquisition path must terminate: read root affiliation and native
  lineage evidence through exact primitives without recursively invoking ordinary saved-key lookup.
  Preserve foundational Core role lookup and bootstrap; fail closed on unavailable evidence instead
  of falling back to active-head filtering.
- Reconcile the old MultipleLineageHeads/head_ids diagnostic contract with key-lookup ambiguity
  across selected holons from distinct lineages. A selected settled ancestor need not be a head.
  Preserve typed failures and all service, Dance, host/IPC and wire mappings; do not report ordinary
  single-lineage branching as lookup ambiguity. Concrete Rust/wire naming belongs to implementation.

Verification must cover:

| Scenario | Ordinary lookup outcome |
| --- | --- |
| A(alpha) -> B(beta), A(alpha) -> C(gamma) | alpha returns A; beta/gamma not found |
| Linear V1(K1) -> V2(K2) | K1 not found; K2 returns V2; historical K1 reservation remains |
| One lineage, several same-key branches settling to a same-key ancestor | Return the settled ancestor, not an ambiguity error |
| Duplicate index entries for one lineage | Resolve once; one result at most |
| Two distinct lineages resolve to versions with requested K | Typed matching-result ambiguity, even when those versions are not heads |
| One historical candidate selects a different key | Omit before result uniqueness |
| Selected version keyless, retracted settlement or configuration excludes lineage | Nonmatch/None; do not use a historical key as an alias |
| Applicable EU configuration selects a non-LatestSettled version | Match only that exact configured version's actual key |
| Unknown affiliation, missing configuration, root/record/read failure | Error, even if another candidate matches |
| Stale index/root smart key differs from selected record | Use selected record's key |
| RequireFresh or invalidation during lookup | Honor the shared registry/collection contract; preserve pinned returned references |

Explicitly request active-head/history operations in tests that intend branch exploration rather
than retaining old ordinary lookup semantics. Record the source revision and actual end-to-end
checks when implementation is delivered; this update claims no runtime behavior change.
