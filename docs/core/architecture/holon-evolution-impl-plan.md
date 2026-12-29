# Holon Evolution Implementation Plan

**Status:** Partially delivered — cumulative assessment as of December 20, 2026.
**Authority:** [Holon Evolution Design Specification](holon-evolution-design-spec.md).
**Implementation evidence:** map-holons `d7bc24d2c34fe4ce39b565b5405275ed5895d0d7`.
**Closeout:** [DevDocs #135](https://github.com/memetic-activation-platform/map-dev-docs/issues/135).

## Cumulative delivery — December solstice 2026

This plan delivers **KEA-01, independent Holon Evolution**, within the broader
[Knowledge Evolution Architecture](knowledge-evolution-architecture.md#17-subordinate-design-specifications).
The explicit unaffiliated resolution foundation is delivered; ordinary relationship,
query and saved-key integration and the coordinated hybrid cutover remain incomplete.
This assessment recognizes cumulative progress, including delivery before Q4.

The target design is unchanged. In particular, the existing LatestSettled/retraction
contract and the acceptance scenarios below remain the closeout baseline. Broader
EU configuration materialization, artifact composition, merge authoring, release,
compatibility, adoption and mapping capabilities are not claimed complete by this plan.

### Delivered foundation and shared prerequisites

| Delivery | Cumulative result | Evidence |
| --- | --- | --- |
| Version identity, exact reads and native lineage persistence | Native root/version metadata, root-addressed versions, exact/batch reads and branching substrate | [PR #611](https://github.com/evomimic/map-holons/pull/611), merged July 31 |
| Home Space ownership and historical retraction | Space-scoped ownership/discovery, native Delete and retained exact history | [PR #687](https://github.com/evomimic/map-holons/pull/687), merged September 6 |
| IE1/IE2 explicit independent resolution | LatestSettled, standalone LineageReference, affiliation boundary, independent registry, freshness, guarded explicit-service transport and targeted invalidation | [#896 / PR #904](https://github.com/evomimic/map-holons/pull/904), merged December 10 |
| Commit persistence fact reuse | Shared write context, publication/root/descriptor fact reuse and recorded matched-workload measurements | [#892 / PR #905](https://github.com/evomimic/map-holons/pull/905), merged December 10 |
| Atomic Commit and lifecycle/removal safety | Verified rollback and retained host-work resubmission, OutcomeUnknown fencing, lifecycle/governor/fixed-membership safeguards, exact removal preparation, stable keyless Space, loading_space and minimal SpaceProfile substrate | [#834 / PR #910](https://github.com/evomimic/map-holons/pull/910), merged December 14 |

IE1/IE2 delivery is scoped to the supported unaffiliated native/client implementation.
The generic affiliation/configuration boundary does not establish persisted EU
schema/configuration materialization. Explicit resolver support does not establish
automatic lineage-aware ordinary navigation. Supporting deliveries are recognized
here without counting them again as additional IE increments.

### Closeout dashboard, infographics and verification

- [KEA implementation dashboard](evidence/2026-q4/kea-implementation-dashboard.md)
  ([PNG](evidence/2026-q4/kea-implementation-dashboard.png),
  [SVG](evidence/2026-q4/kea-implementation-dashboard.svg)) places the quantified
  Holon Evolution track within the wider KEA implementation landscape.
- [Holon Evolution delivery dashboard and count basis](evidence/2026-q4/holon-evolution-delivery-dashboard.md)
  records **IE1/IE2 delivered and IE3–IE5 partial: 2 of 5 named increments complete
  (40.0%)**. Units are equally counted, not effort-weighted; partial delivery earns
  no completion credit. Selected #834/#892 prerequisites are a separate inventory.
  This is not an overall KEA completion percentage.
- [Part 1 — holon foundations and lineage-resolution infographic](evidence/2026-q4/holon-foundations-and-resolution.md)
  ([PNG](evidence/2026-q4/holon-foundations-and-resolution-final.png)) explains
  staging, Commit, declared/definitional/inverse relationships, binding
  and the existing linear/branched/reconciliation selection examples.
- [Part 2 — EU release versions, exact manifests and explicit adoption](evidence/2026-q4/kea-part-2-release-manifests.md)
  ([PNG](evidence/2026-q4/kea-part-2-release-manifests.png)) shows Rx = A3/B7/C2
  and Ry = A5/B8/D1, and consumers explicitly adopting Ry into new dependent versions.
- [Part 3 — reconciliation, compatibility analysis and release](evidence/2026-q4/kea-part-3-release-manifest.md)
  ([PNG](evidence/2026-q4/kea-part-3-release-manifest.png)) uses the same manifests
  to explain planned KEA-03–05 workflows and their delivered supporting primitives.
  These concept graphics complement the delivery dashboard; they do not establish
  delivered EU release/adoption workflows. Part 3's example was aligned on December 21;
  the delivery assessment remains December 20.
- [Cumulative evidence baseline](evidence/2026-q4/kea-cumulative-delivery-baseline.md)
  and the [archive index](evidence/2026-q4/README.md) preserve scope, source revisions,
  visual assets and reproduction inputs.

![KEA implementation delivery dashboard](evidence/2026-q4/kea-implementation-dashboard.png)

Verification is recorded, not newly executed for this closeout. The
[lineage-resolution evidence](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/docs/testing/lineage-resolution-foundation.md)
and PR #904 record unit/boundary/client/runtime tests, native settlement/retraction
and transport checks, final-head CI and measured carrier limits. PR #905 records
fact-reuse tests and matched performance captures; PR #910 records full checks and
targeted atomic-abort, bootstrap, lifecycle and removal coverage. These results do
not establish unexecuted IE3–IE5 integration coverage or production deployment.

Detailed requirements and historical source audits below remain useful acceptance
material. The dated ledger and increment statuses distinguish delivered foundations
from remaining integration; old audit descriptions are not a new claim that merged
foundation work is still absent.

## DAHN reconciliation status

The [DAHN binding table](../hx/dahn-design-spec.md#dahn-target-binding-contract), root-addressed
inverse discovery, automatic saved Lineage-forward traversal, successful-None defaults and existing
open-experience behavior are accepted. Reconcile implementation against those contracts rather than
reopening their allocation. #834/PR #910 delivered the safety/lifecycle/profile foundation and
converted ChosenByVisualizerPreference and PreferredByVisualizerPreference to Version binding,
with generated artifacts and exact-inverse regression coverage. #897 consumes those conversions and owns the
remaining DAHN declaration/materialization changes; #898/DAHN consumers own integrated navigation
activation. Preserve support scans for remaining current mutable Lineage-bound inverses.
The cumulative ledger above records delivered scope; DAHN/hybrid navigation activation remains
with #897/#898 and its owning consumers.

## Approved hybrid binding

Retain TargetBinding and use Version/Lineage for OwnedBy/Owns, HasInterior/IsInteriorOf and
ProfileOfSpace/HasSpaceProfile, and DescribedBy/Instances. Keep DescribedBy pinned to its exact
governing descriptor version. Keep Variants/VariantOf Version/Version and preserve exact mutable/structural inverse evidence under the accepted DAHN table. Compact LinkTag direction/binding/root metadata supplies
saved navigation policy; stored transient/staged reads preserve authored collections and ordinary
staged reads resolve saved Lineage targets without prospective overlays. Descriptor-level
validation enforces actual link agreement and fixed-association eligibility. No descriptor-aware
peer validation or new in-memory relationship representation is introduced.

## Required map-holons enhancement: non-versionable Lineage targets

**Tracker:** [map-holons #927 — Support Lineage binding for non-versionable Holon targets](https://github.com/evomimic/map-holons/issues/927).

**Status:** Grounded and filed; implementation and regression coverage remain outstanding.
Read-only grounding on December 29, 2026 used map-holons main at
`535820bf8d4e8b021c651b8494f2d0967ed32bdd`. Existing root normalization and restrictive
versioning policy are reusable; authoritative non-versionable resolution and integrated coverage
remain required. #927 records the code evidence and handoffs to #897/#898's metadata/navigation
cutover. This documentation change does not establish runtime support.

**Design authority:**
[Target binding](../type-system/relationship-constraints-design-spec.md#target-binding),
[descriptor validity](../type-system/relationship-constraints-design-spec.md#descriptor-validity),
[non-versionable target resolution](holon-evolution-design-spec.md#non-versionable-target-resolution)
and [runtime relationship reads](../core-runtime/runtime-shared-types.md#binding-aware-relationship-reads).

The previous design required Version binding for non-versionable targets. The revised design
permits either binding, including through a polymorphic Holon endpoint declaration. Documentation
approval alone does not establish that descriptor validation, persistence or runtime navigation
accepts and resolves these targets. The enhancement must identify and close the implementation
gaps against this contract rather than assume that removing one validator check is sufficient.

### Enhancement scope

- Audit TDL/schema completion and descriptor/link conformance for a prohibition on Lineage
  binding to non-versionable types or actual targets. Admit either binding while preserving
  endpoint type compatibility, explicit binding and the ordinary inverse eligibility rules.
- Establish authoritative versionability evidence at the shared identity/resolution boundary,
  including mixed targets admitted through Holon. Normalize a non-versionable saved target to
  its own Space-qualified identity without requiring or fabricating version topology or EU
  affiliation. Missing required evidence must fail explicitly. Keep versionable one-version
  lineages on ordinary selection paths.
- Apply that contract through standalone LineageReference derivation/resolution, forward
  navigation, binding-aware add/remove/matching, inverse pairing/discovery, cache and transport
  paths. Preserve stored binding/direction, exact source occurrence evidence and existing physical
  mutation anchors. Avoid duplicate discovery when exact and root buckets coincide.
- Reconcile any affected schema declarations and generated artifacts identified by the audit.
  Existing Version-bound OwnedBy, HasInterior and ProfileOfSpace remain valid choices and need
  no automatic conversion. A generic Lineage-bound Classifies → Holon motivates polymorphic
  support; choosing or changing Tag/TagSet declarations remains with their domain schema work.

### Acceptance scenarios for the enhancement

1. A relationship explicitly targeting non-versionable HolonSpace accepts both Version and
   Lineage binding; both resolve to the same applicable exact Space identity. Stored reads and
   round trips retain the binding actually authored.
2. A Lineage-bound relationship declared against Holon accepts both a versionable subject and
   a non-versionable Space. Selection follows the former's applicable context; the latter resolves
   without requiring evolutionary metadata, LatestSettled or adopted EU configuration.
3. A versionable subject with one published version follows ordinary selection; publishing a
   successor distinguishes Version from Lineage behavior. Unknown or malformed required
   versionability/identity evidence produces an error instead of singleton fallback.
4. Add/remove and membership matching recognize the non-versionable identity as its root,
   including after cache/transport round trips. Coincident inverse anchors are read once;
   authored occurrences, duplicates, order and directional cardinality remain correct.
5. An exact-source mutable inverse retains its participation evidence: if source successor S2
   removes membership that S1 declared to the stable target, selecting S2 does not return S1
   or infer participation from the source root. Permitting a stable Lineage target does not
   enable unrestricted mutable Lineage-bound inverses.
6. Applicable access, visibility, absence and failure behavior is preserved, and HolonSpace gains
   no new update/delete capability. Existing fixed hybrid bindings and Version-bound navigation
   retain their behavior.

## Stored-occurrence and navigation API integration

- Keep related_holons / all_related_holons as resolved navigation. Add stored_related_holons /
  all_stored_related_holons on the bound reference facade. Named operations return the existing
  HolonCollectionHandle and all-related operations return RelationshipMap. Use existing name
  conversion, authorization, freshness and boundary bind/project mechanisms.
- Retain existing HolonReference/HolonCollection/handle/RelationshipMap shapes and supported
  aligned IDs/order/multiplicity. Withdraw the blanket requirement for full SmartLink metadata
  and a public occurrence view on every collection result. #897/#898 retain compact navigation
  direction/binding/root facts through the actual retrieval/cache pipeline; ground that focused
  handoff rather than prescribe a universal sidecar or unrelated query/SDK expansion. Existing
  persistence/ordered-mutation consumers keep their physical identities, authoritative properties
  and accepted anchors. Selecting a result changes none of those identities.
- Stored reads fetch exactly the requested source bucket(s), without inheritance, combined-root
  projection or version selection. Do not reuse a resolved collection as raw evidence. Preserve
  actual duplicates/order; do not manufacture tags or physical IDs for local authored collections.
- Audit and migrate saved clone/successor construction, lineage topology/head/history traversal,
  descriptor SourceOf/Components/Rules and contract graph acquisition, exact Schema inventories,
  persistence removal/conflict/retry work, and prospective validation preparation. Preserve each
  caller's declared-only versus both-direction evidence requirement. Compute inheritance in its
  owning kernel step, not in the stored-read implementation.
- #897 supplies authoritative occurrence metadata; #898 owns reference/retrieval/consumer
  integration with descriptor and Commit-validation owners. This extends existing types rather
  than creating a second collection/reference system. Public structural/history callers get a
  named API; no relationship-name-based automatic selection bypass is introduced.

- Ground the minimal internal handoff in existing FetchedRelationship and private CachedMembership.
  Extend these containers and intervening boundary projection/binding as needed; keep public
  HolonReference, HolonCollection, HolonCollectionHandle and RelationshipMap unchanged. Retain
  direction, own/paired binding and Version-inverse target roots alongside membership. Reuse the
  physical bucket key for source/name and Lineage-bound stored references for roots. Keep facts
  per occurrence unless validated bucket consistency permits sharing; never infer from the first link.
- Keep navigation facts independent of optional RelationshipPolicyBinding and out of target
  smart_property_values. Verify cold fetch, warm cache hit, transport/rebinding, mixed evidence,
  replacement/invalidation and descriptor-absent reads preserve the same routing/grouping facts.
  Confirm Lineage-root resolution requires no duplicate root field and Version-inverse grouping
  needs no per-candidate SavedHolon hydration. Preserve existing IDs/order/multiplicity and local
  transient reads and staged authored anchors. Ordinary staged reads follow the saved-target
  resolution contract below. Physical link IDs/properties stay with existing persistence consumers.
- Verify clone of a Lineage target resolving None, successful target succession and resolver
  failure: stored anchors survive and only genuine acquisition errors block staging. Verify
  A1 Successor returns A2 through stored reads when A3 is selected; exact descriptor vocabulary
  is independent of domain selection. Cover metadata alignment, duplicate/order preservation,
  root versus selected property projection, new-source identity, transient/staged pools and
  transport. Count cold structural lineage resolutions: stored acquisition introduces none.

## Independent registry admission and Unaffiliated evidence

- #896 checks compatible independent entries before performing affiliation-only root acquisition.
  Both Some and None entries prove the admission precondition; apply existing freshness,
  access/context and generation rules before reusing their selection. No extra Boolean or
  mandatory affiliation cache is needed. Returned entries must pass admission/merge safeguards.
- Cold paths establish eligibility through the current explicitly unaffiliated-only supported
  scope, without probing an EU association whose schema is not implemented. This does not admit
  unknown/unsupported affiliated data by default. Future coordinated-evolution support classifies
  uncached lineages before independent admission and keeps EU-configured results separate.
- Preserve immutable eligibility evidence when already available during a selection refresh;
  topology invalidation is not affiliation change. Do not use an expired selection as fresh.
- Verify warm Some and None require zero affiliation-only record reads; cold independent-only
  paths do not query hypothetical EU fields; forced refresh recalculates selection without
  redundant eligibility acquisition where proof exists. Cover wrong context, absent proof,
  transported-entry admission, stale generation and unknown affiliation in future mixed scope.
  Measure eligibility reads separately from topology/record reads needed for actual resolution.

## Stored membership cache and local-write coherence

- #898 keeps two cache responsibilities: relationship cache stores roots for Lineage targets
  and exact references for Version targets; Lineage Registry stores selected version/None.
  Resolve cached roots on ordinary reads. Version-declared targets stay exact; Version-inverse
  candidates use select-then-intersect. Do not overwrite cached roots or freeze selected results
  for the membership TTL. Preserve required navigation facts and existing occurrence contracts,
  not a general collection rewrite. Previously returned exact results remain pinned.
- Local topology publication invalidates affected selections. Actual link writes separately
  update/invalidate affected physical membership buckets, including inverse/key rows. No-write
  Rejected needs no write-driven invalidation; uncertain effects and in-flight fetch races
  require conservative affected-bucket handling. Ground the source/effect mapping and existing
  response/retained-work handoff through the affected-bucket list below; do not assume SavedHolons
  or a Session reset proves coherence.
- Read-only audit at map-holons 1cb52f1 found no long-lived affected-bucket update/invalidation in
  the inspected Commit path. ClientHolonService::commit_internal reconciles DescriptorResetRequired
  and resets derived Sessions. HolonSpaceManager::reset_session deliberately preserves membership;
  derived_reset_preserves_membership_and_its_retained_scalar_policy asserts that behavior.
  RelationshipCache returns a valid cached collection directly. SmartLinkWriteContext and inverse
  dedup invalidation maintain only Commit-local persistence views, not the Space relationship cache.
  Guest request disposal bounds guest cache lifetime but does not reconcile host membership.
- #897 collects a deduplicated affected physical bucket set (source ID, relationship name), scoped
  to the executing Space, alongside existing write-effect recording. Observe before persistence
  attempts and cover forward/inverse adds, replacements/removals, shared roots and keyed Owns
  writes. Existing DescriptorCommitEffects sees many pairs but currently reduces them to a Boolean;
  extend/reuse the collection point and audit missing paths, including deletion timing and index
  writes. Do not reconstruct these effects on the host through descriptor pairing or root scans.
- #898 and shared Commit/boundary/cache owners return the accumulated list for Complete,
  bind its Space context and invalidate listed host memberships before exposing completion. Add a
  small response/effect carrier through existing transport, not a new publication/retry protocol.
  Conservative attempted/idempotent buckets are acceptable. Preserve unrelated entries, existing
  membership policies and separate descriptor-reset behavior. Reuse effects for same-request guest
  post-write coherence; guest disposal alone does not repair reads made before disposal.
- Fence late pre-invalidation fetches per affected bucket, including absent entries and cached-empty
  results. If persistence may have happened but response/effect information is missing or unusable,
  clear retained relationship memberships for that Space and fence old fetches. Missing list is
  not an empty list. Demonstrated no-write rejection needs no flush. Do not replay Commit or turn
  optional cache reconciliation into persistence failure; preserve pinned results.
- Verify forward/inverse targets outside SavedHolons, graph-only removals, shared-root anchors,
  historical-key writes, confirmed rollback and retained-host retries, same-request guest reads, absent/empty
  buckets, unrelated retained entries and late fetches. Exercise lost/unusable responses and valid
  empty no-write effects. Record list size and invalidation cost. This supersedes the proposed normal
  flush of all max-age memberships; no new work is assigned to #892's optimization-only scope.
- Verify a warmed P1 Orders occurrence resolves to O2 after target publication without membership
  refetch; a warmed O1 OrderedBy bucket observes new P2 evidence before select/intersect; graph-only
  additions/removals and empty cached collections refresh appropriately. Test unchanged unrelated
  buckets, no-write rejection, confirmed rollback, uncertain writes, late stale fetches, RequireFresh, remote permitted
  staleness and immutable old results. DAHN retained choices must not automatically reconsider.
- Measure per-read grouping/filtering/allocation separately from registry lookups, backend link
  reads and topology reads. Warm selection does not imply zero CPU or zero candidate retrieval.

## Capability 4 internal evidence handoff

#898 supplies an internal stored-evidence read using extended FetchedRelationship to Capability 4
and other internal consumers across crate boundaries. Preserve aligned members/navigation facts
and physical scope through cold fetch, cache hit and transport; private CachedMembership remains
private. Public stored_related_holons / all_stored_related_holons return types remain unchanged.
Capability 4 consumes this path and adds staged deltas/derived inverses before prospective
selection and assessment. Verify root grouping needs no candidate hydration solely for lineage,
missing/malformed required metadata fails explicitly, and unrelated rule-required record reads
remain supported. No second public API family, universal metadata bag or fabricated staged tags.

## Staged reads and binding-aware matching integration

#898 owns the complete selected-version matching acceptance matrix below. It is not a #834
completion requirement. #834 preserves physical anchors/occurrence identity and hardens supported
removals under existing bindings; #897 supplies normalized persistence anchors and binding metadata.



- #898 integrates ordinary staged reads that resolve saved Lineage-bound targets; stored reads
  retain authored references. Version-bound and transient/staged targets remain authored. No
  inverse fabrication, saved-source fallback or prospective graph selection. Reuse existing
  descriptor-based staged semantics; saved LinkTag routing does not imply tags for local data.
- Integrate mutation and loader owners: Lineage add/remove and duplicate-disallowed checks compare
  Space-qualified lineage identity, Version checks exact identity. Resolve no selected version for
  equality. Use existing staged-source lineage identity when established, otherwise transaction-local
  unsaved identity; keys never establish equality. Apply the same rule to import reconciliation.
- Baseline staged_reference.rs filters exact reference IDs plus keys; HolonCollection removal uses
  exact equality. Loader relationship-edge deduplication uses exact IDs/key fallbacks. Audit all
  relevant reconciliation paths rather than assuming Commit normalization fixes pre-Commit matching.
- Verify stored U1/selected U3: ordinary staged read returns U3, stored read retains U1, remove U3
  removes that membership, duplicate-disallowed add U3 is a no-op and re-import alone produces no
  successor. Test same/different keys, keyless versions, distinct lineages, different Spaces, None,
  resolver error, unsaved targets and staged successors with established source identity.
- Preserve IDs/order/multiplicity, occurrence-specific mutation and existing bulk-removal semantics
  for duplicate-enabled collections. Test matching never rewrites a stored anchor, mints an ID or
  turns ordinary reads into a prospective Commit evaluator. Coordinate RC2/#894 wording: selected
  references can identify existing membership without substituting for its persistence anchor.

## Registry observation age and transport checks

- #896 implements a configurable Space-wide registry maximum age, default 90000 milliseconds,
  for both Some and None, separate from relationship membership policies. Expiry recalculates on
  demand. Targeted Commit/native Delete invalidation remains immediate; reliable remote notices
  may invalidate earlier. Explicit RequireFresh bypasses reuse; Fresh membership alone does not.
- Reuse host monotonic time. Date host-local calculations from their start. Omit expired outbound
  entries; retain their original observation basis and carry a diminishing guest lifetime budget.
  Echo/bind/hydrate/adopt never reset age. Date genuinely new/refreshed guest results from host
  request dispatch on return. Apply both captured revision guards and host age checks before
  adoption, after persistence-driven invalidation. No cross-clock wall-time comparison or new
  timestamp synchronization protocol is required.
- Verify just-before/at-expiry boundaries for Some and None, configurable age, remote succession
  discovered after expiry, saved-key lookup, immediate local invalidation and failed refresh.
  Exercise unchanged echoes, real refresh, omitted entries, expiry while in flight and concurrent
  invalidation. A 60-second-old entry plus a 10-second round trip has at most 20 seconds left;
  a refreshed entry from that request has at most 80 seconds left under the default.
- Cover 1–3 minute LoadHolons/Commit requests: expired optional returns are not adopted, valid
  exact operation results remain usable, and no read retry, request timeout or Commit replay is
  introduced. Preserve request-local budget checks and record the potential loss of post-request
  cache reuse in IE4 transport measurements. The limit bounds observation reuse, not DHT visibility.
- #898 ordinary navigation and saved-key consumers apply this selection policy without tying it
  to relationship membership TTLs or changing stored-root/exact caching.

## Navigation, ordering and Capability 4 activation boundary

#898 activates correct saved navigation/key lookup and matching hybrid formats, not the complete
Capability 4 relationship validator. Its handoff to RC3 #895 requires #896 resolution/registry,
#897 metadata/pairing/schema preparation and #834's required safety foundation; correct stored
versus resolved reads; cache/transport coherence; and atomic Complete/Rejected/confirmed-rollback outcomes.
Preserve required metadata agreement, intrinsic PVL/storage checks and fixed-association
eligibility. These cutover invariants are not waived by deferring the broader conformance suite.

#896 supplies reusable selection logic that later prospective evaluation can consume, without
placing staged state into the committed registry. Capability 4 is the first/exclusive owner of
general relationship cardinality enforcement, prospective affected-bucket construction and
shared relationship-conformance assessment. #898 supplies selected/scoped evidence and read-level
counting tests; move reject-before-writes cardinality tests to Capability 4 rather than adding
a second evaluator or making all of Capability 4 a new #898/RC3 prerequisite.

RC3 retains RC2 + #897/#898 and its own ID/position/intent, exact arithmetic, capacity-before-affected-
writes, paired replacement, historical evidence and retained-retry guarantees. General endpoint,
duplicate/cardinality conformance and whole-Commit PVL preflight stay with Capability 4. Existing
storage/PVL defenses, collection-operation checks and RC3 metadata validity remain mandatory.
Do not claim position-specific rejection is a complete pre-write validation of the whole Commit.

Keep the existing SpaceProfile production gate: profile creation/replacement/revival flows must
not be enabled as conforming until effective navigation and Capability 4's prospective inverse
cardinality are available. #834's minimal schema/basic persistence fixtures do not waive it.
An absent profile remains valid for provisioning and compatible Open; this specific gate does
not block general navigation or RC3. #870 consumes the eventual enablement evidence.

For E3 dropping selected V1, #898 must read effective VariantOf as empty; Capability 4 rejects
the causative Commit when its validator is delivered. Earlier activation is not a claim that
all target cardinalities are already enforced. Staged retraction remains separately deferred.

## Lineage Registry transport and return reconciliation

- #896 owns the Space-owned registry/service contract and per-lineage installation guards;
  #898 integrates actual consuming requests. Reuse existing multi-owner wire projection,
  restoration/binding and host admission. This requires new coverage beyond today's Commit
  descriptor and composition participants, not another public transaction or retry protocol.
- Inventory where resolution executes. Guest ordinary navigation, saved-key lookup, queries,
  composition and relevant Commit/load paths carry the owner when consumed. Pure stored/raw
  reads and host-only warm reads do not. Batch once per request, preserving separate registry
  and domain pools; never transmit/adopt a redundant registry per child Slot.
- Capture a host revision basis and reconcile returned entries independently. Accept only valid
  admission/context/freshness with unchanged corresponding host state; fence invalidation,
  newer refresh/adoption and absent-entry resurrection. Apply persistence effects before cache
  adoption. Do not use version numbers, wall-clock time or arrival order as freshness ordering.
- Retain invalidation guards while older requests can return, including empty or newly discovered
  lineages. Missing snapshot entries have no deletion authority; explicitly returned failed-refresh
  invalidation acts only against its matching host basis. Preserve successful None separately from
  failure. Keep echoed entries' original observation metadata rather than refreshing TTL on return.
- Adopt into the existing host owner without overwriting live state or importing caller-owned
  public pools. Bind/admit optional return data independently of the authoritative operation result.
  Rejecting optional registry entries causes no read retry, result-publication gate, reference
  retargeting or replay of possibly persisted writes. Do not copy descriptor host-product-wins
  policy; update Descriptors §14.8 to preserve the difference in request and adoption scope.
- Verify P1 revision-7 request returning after host P2 invalidation at revision 8: do not reinstall
  either stale P1 or unproven P2; still return valid pinned P1 to the caller without retry. Next
  demand resolves normally. With no host change, admit a valid guest refresh from P1 to P2.
  Test unaffected entries, Some/None, newer host refresh, missing entries, failed refresh,
  transported admission, invalidation without an existing determination, concurrent returns and
  confirmed abort versus unknown publication. Discard provisional registry returns on abort and
  retain conservative invalidation for uncertainty. General unknown-outcome recovery remains open
  and deferred. Existing authorization/error and DAHN adoption contracts hold.
- IE4 acceptance measures registry population, request/response bytes, capture/serialization,
  ingress reconstruction/binding, per-entry merge and end-to-end time over representative registry
  sizes, repeated warm requests and grouped demands. Count backend resolutions separately from
  wire/CPU cost; no speedup claim without evidence. Ground a transport size/time budget from those
  workloads; if full-owner snapshots dominate, scope optimization under these existing issues
  rather than silently shipping them on every request or inventing a new protocol in this spec.

## Necessary read/metadata changes versus withdrawn expansion

- Keep the stored/resolved API split and caller migration: clones must retain Lineage associations
  through None/errors, and structural inverses must expose actual immediate evidence. A root cache
  alone does not give those callers a selection bypass.
- Keep #897 compact link metadata and the #898 navigation/cache handoff for descriptor-free routing
  and grouping without historical candidate hydration. Physical scope stays in the retrieval
  context; public return types remain existing collection/reference families.
- Keep RC1–RC3 conditional IDs, order/multiplicity, mutation-anchor scope and supported persistence
  properties through existing transformations. Do not reopen RC1 or add RC2 prerequisites for
  this cache correction.
- Withdraw mandatory universal occurrence views and full physical-link/property/provenance bags
  across every collection/query/SDK result. If a consumer needs additional facts, ground the
  smallest carrier at its owning boundary; do not assume all fields exist or can be discarded.

## Delivery increments

| Increment | Cumulative status — December 20, 2026 | Scope and gates |
| --- | --- | --- |
| IE1 | Delivered — #896 / PR #904; supported unaffiliated scope | Standalone LatestSettled resolver, root-only immutable affiliation and basic independent registry. Verify native evidence, error/absence distinction, first-publication affiliation including absence, invalidation and concurrent publication safety. |
| IE2 | Delivered — #896 / PR #904; explicit lineage capability | Standalone LineageReference over existing identity types and Space handles: derive from an exact reference, read authoritative root affiliation and explicitly resolve to an optional pinned exact reference. Preserve exact forward reads. No HolonReference variant or mandatory LineageCollection. |
| IE3 | Partial — remaining preparation #897 and adapter/activation #898 | Integrate compact SmartLink metadata and hybrid inverse projection: resolve fixed Lineage-bound memberships; select-then-intersect Version-bound exact occurrences. Enforce cutover metadata agreement, preserve raw evidence and Extends provenance, and return correctly selected collections; general cardinality enforcement is Capability 4. |
| IE4 | Partial — explicit transport delivered; ordinary consumers/cache integration #898 | Bulk/query and host/guest integration with existing freshness. Reuse root-bound Owns membership and additional historical key rows, deduplicate logical memberships, include keyless roots, and apply selected-version saved-key matching. Verify guest registry reuse and cold/warm costs; persistence remains deferred. |
| IE5 | Partial — lifecycle/declaration substrate delivered; coordinated cutover #897/#898 | Reconcile canonical/generated/package declarations and consumers to approved hybrid bindings. Keep mutable/structural inverses exact, including VariantOf. Activate descriptor constraints, compact tags and runtime navigation together; preserve historical interpretation. |

### Remaining IE3–IE5 work

**#897 — activation-ready persistence, metadata and declarations (IE3/IE5).**
Complete the compact SmartLink direction, own/paired binding and target-root
metadata; descriptor/PVL/storage agreement and replay checks; eligible fixed
Lineage-inverse normalization; exact mutable/structural pairing; root-bound ownership
membership and historical-key treatment; and matching canonical/generated/package
artifacts. Extend the delivered #892 publication/root/descriptor/write-context facts
rather than introducing competing caches. Carry the required affected physical
bucket evidence to the #898 boundary/cache integration. #834 safety is delivered,
but its existence does not complete this coordinated metadata/schema cutover.

**#898 — effective reads and consumers (IE3/IE4).** Integrate combined exact/root
retrieval, automatic saved Lineage-forward resolution, fixed-root inverse projection
and Version-inverse select-then-intersect through the shared resolver. Add the
stored/resolved read split and migrate cloning, topology, descriptor/Schema/history,
persistence and prospective-input callers to the appropriate evidence. Complete
staged saved-target resolution and binding-aware mutation/import matching without
rewriting authored anchors. Replace ordinary saved-key active-head matching with
historical discovery, deduplicated lineage resolution, selected-record actual-key
matching and typed uniqueness; cover ordinary query/extent and bulk consumers.

**#898 — cache, transport and coordinated activation (IE4/IE5).** Cache stored
membership separately from per-read selection; integrate targeted physical-bucket
invalidation and stale-fetch fencing, including missing/uncertain effect fallbacks.
Extend #904's guarded, non-rejuvenating registry transport to actual consuming
requests while preserving owner/context isolation and pinned results. Activate
matching schema, compact tags and readers together in rebuilt development/test
Spaces, and record integrated correctness plus cold/warm and carrier-cost evidence.
Do not claim explicit resolver transport alone completes these consuming paths.

**Acceptance and external boundaries.** Reuse the detailed matrices below and
[#897](https://github.com/evomimic/map-holons/issues/897) /
[#898](https://github.com/evomimic/map-holons/issues/898), both open at closeout.
Record actual matching revisions and end-to-end results before completion. Retain
the existing Reference/Collection surfaces, stored history, exact governors,
occurrence identity, freshness and atomic-Commit safeguards. Capability 4 remains
the exclusive owner of general prospective relationship/cardinality enforcement;
#898 supplies its internal evidence handoff and read-level tests. Production
SpaceProfile creation/replacement/revival retains the effective-navigation plus
Capability 4 gate. RC2/RC3 and Welcome/Open retain their own scope and dependencies.
Merge authoring, EU configuration materialization, staged-retraction activation and
unknown-outcome recovery are not added to this plan's delivery claims.


The earlier Issue 885 comparison notes in descriptor, storage, query and validation plans are
superseded as design authority by this plan and its design spec. Existing issue bodies and
implementation status are not changed by this documentation commit.

## Stable Space and SpaceProfile delivery ownership

| Owner | Required delivery | Boundary |
| --- | --- | --- |
| #834 | Generic non-versionability/fixed-membership/governor/staging/removal/retry safety; stable keyless property-free HolonSpace; minimal Core SpaceProfile, ProfileOfSpace/HasSpaceProfile declarations; bootstrap and generated resources; basic profile persistence verification | Includes the optional descriptive replacement for Space properties; no Welcome/Open UI or independent resolver |
| #870 | Welcome/constitution/Open presentation and orchestration using the existing saved Space and optional profile; remove named-Space-successor workflows; preserve identity through restart | Consumes shared lifecycle and profile schema; does not implement generic validation/navigation |
| Holon Evolution (#897/#898) | Hybrid writes/metadata and effective HasSpaceProfile navigation | Does not implement a second prospective cardinality validator |
| Capability 4 | Prospective profile absence/replacement/revival cardinality | Production profile enablement remains gated; #834 fixtures do not prove enforcement |

Keep minimal SpaceProfile in #834 rather than a separate issue: it completes the stable-Space
foundation without adding a custom profile service. Provisioning remains valid without a profile.
Coordinate activation with #870 so consumer naming cannot attempt a forbidden Space successor.
The [revised #834 issue body](../transactions/issues/834-stable-space-and-relationship-safety-draft.md)
records the agreed implementation boundary. DevDocs PR #101 is merged, and #834 was delivered
through map-holons PR #910; hybrid navigation activation remains separate. Reuse required DisplayName.PropertyType and Description.PropertyType on an optional profile;
no new Name descriptor or requiredness override. SpaceProfile selects Canonical.NoneRule and
has no Key. Verify keyless creation and descriptive succession. Agent-scoped membership naming
and Agreement public names remain separate design work, not an additional #834 deliverable.

### Adopted loading_space target owned by #834

Use the bare reserved TDL loading_space keyword only in relationship-target positions and the
explicit canonical JSON {"$context": "loading_space"} marker. Preserve it in LoaderRefRep and the
LoaderHolonReference schema, mutually exclusive with HolonKey; quoted "loading_space"/$ref stays
an ordinary key. #834 owns syntax/schema/compiler/decompiler/guest-loader integration, including
keyless staged bootstrap designation, type attachment before built-in Commit, replacing existing
Space-key references and generated resources. This is adopted, not an architect-confirmation gate.
No Space aliases, load-set identifiers, key lookup fallback or separate provisioning/retry protocol.
Follow the [TDL plan](../type-system/tdl/tdl-impl-plan-v2.md#adopted-loading_space-contextual-target-834-integration)
and [loader contract](../holon-data-loader-design-spec.md#contextual-target-loading_space).

### Lifecycle authority consumed by #834

#834 owns explicitly declaring MembershipFixedAtFirstCommit true on DescribedBy and HasInterior,
including the Agent Spaces HasInterior TDL and regenerated canonical/bootstrap/package artifacts,
and enforcing it through existing staging/Commit lifecycle validation. HasInterior remains
Version-bound ExactlyOne to the stable Space: initial creation establishes the association, and
graph-only updates and successors retain that exact Space after successful atomic publication.
Verify removal/reassignment refusal before writes and restrictive inheritance; definitional status
alone does not establish fixed membership. #897 consumes this invariant for Lineage-bound
IsInteriorOf persistence; #870 owns constitution/bootstrap consumer orchestration. Keep Version-bound exact governor identity, initial
pre-publication construction, graph-only/successor/NoAction candidates and retained retry behavior.
Retain authoritative saved-governor continuity to prevent policy evasion through retyping; an
independent new lineage may choose its own valid governor. Verify specialization cannot relax
true and failure occurs before writes. #897 consumes this explicit required/fixed policy for
generic Lineage-bound Instances eligibility, metadata agreement and generated/package cutover;
it does not introduce a DescribedBy-name exception or duplicate #834's enforcement engine.


Implement the [instance-versioning policy](../type-system/descriptor-semantics-rules.md#instance-versioning-policy),
[restrictive OR fixed-membership policy](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit),
[exact governing-descriptor continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity)
and [one-candidate rule](../transactions/transactions-design-spec.md#one-staged-candidate-per-exact-saved-source)
through existing descriptor preparation/staging/Commit validation. Keep local property defaults
and named ancestry aggregation separate; no general kernel inheritance change. Verify parent
restriction cannot be relaxed, initial empty membership locks at successful publication, rollback
preserves pre-attempt saved facts and retyping cannot choose a weaker contract. #834/PR #910
delivered these lifecycle safeguards. #897/#898 must consume and regression-test them during
the hybrid cutover; broader prospective cardinality remains with Capability 4.

## Evidence and interface audit

Before coding, locate the existing storage traversal, Delete evidence, runtime cache/context,
freshness and commit completion interfaces. Reuse them; the design spec does not assert their
current Rust signatures or crate placement. Verify how evidence failures are distinguished from
successful empty reads and how invalidation is synchronized with publication. If required
evidence is unavailable through current interfaces, identify the minimal extension rather than
introducing a new storage model.

Space ownership, a dedicated long-lived registry transaction, separation from the Session
registry, freshness/revision guards and explicit resolver-service transport were delivered by
#896/PR #904. Broader consuming-request coverage, membership-cache integration and coordinated
activation remain #898 work; registry persistence and eviction are not claimed delivered.
The historical source audit used map-holons `104ec3f`; the closeout above was checked at
`d7bc24d2c34fe4ce39b565b5405275ed5895d0d7`. Recheck current affected paths before implementation.
Resolution-before-key-matching remains the approved ordinary saved-key lookup contract;
the closeout implementation still uses active-head filtering and requires the #898 cutover.

### Merge authoring boundary

Merge authoring is an explicit non-goal of this implementation plan and is not an activation
prerequisite for LatestSettled. The audited staging/Commit path authors one predecessor; it
cannot currently reconcile branches through a multiple-predecessor successor. Once branching
exists, selection can therefore remain at common settled ancestry until such reconciliation is
available. Further ordinary edits staged from that ancestor can create additional branches.
Do not imply that retraction alone reconciles them or that this plan delivers merge authoring.
Producers intending to advance a lineage should inspect explicit active-head/history results
before staging from an ordinary lookup result; the selected version may be settled ancestry,
not an editable sole head. Preserve structural/retracted branch evidence when explaining the
selection. This guidance adds no automatic branch reconciliation, global staging veto or new
branch-status return contract. Verify that a further successor from a settled ancestor does not
become selected merely because it is newly published.

### Development activation boundary

Use rebuilt development/test Spaces for the coordinated schema, compact-tag and runtime
activation. Do not implement conversion of existing development data, dual-format support or a
legacy Lineage-binding migration layer. Exact historical reads refer to supported evidence
within the rebuilt Space; they do not promise compatibility with pre-activation encodings.
Rebuilding a development Space is an explicit deployment step, not an automatic runtime reset.

## Integration decisions

- Give the Space a dedicated long-lived transaction owning the transient registry holon.
  Keep it distinct from domain and Session-registry transactions. Retain successful identity/None
  entries, not lineage graphs; domain transaction completion and Session reset leave it intact.
- Reuse SessionStateWire pool serialization and existing multi-owner envelope capture, guest
  restoration/binding, return hydration and owner checks. Carry the registry owner's pools/root
  alongside the executing transaction, preserving ownership; do not merge pools or build a new
  native snapshot/delta protocol. Restore the registry on the guest Space before consumers run.
- Cover saved-key lookup, whole-Space Owns/query seeds, ordinary effective inverses and composed
  calls that resolve lineages. Commit/LoadHolons and retraction paths must propagate their targeted
  effects. Exact/history and authored-only reads need no selection merely for transport.
- Use existing Commit response evidence to identify affected lineage roots for host invalidation,
  after successful Commit; confirmed rollback adopts no provisional effects. Do not add an invalidation manifest or clear the whole registry.
  Unaffected entries survive; stale entries are lazily recalculated. Preserve invalidations when
  returned owner state is adopted; guard concurrent returns using the existing §6.3 contract.
- Verify Space/access isolation and teardown; registry-owner updates never invoke domain Commit.
  Local persistence remains deferred; request-local guest reconstruction does not dispose the host owner.
- Preserve relationship-cache policy: a permitted exact collection hit may survive registry invalidation; retrieval/re-resolution consults the registry, and RequireFresh bypasses both layers. Confirm this independently of descriptor Session reset.
- Audit/reuse Commit-established lineage membership and native root identity; fill missing publication checks before relying on them. Ordinary traversal must not fetch each domain record just to re-prove membership. Required existence, topology, Delete and decoding failures still propagate.
- Verify root existence and malformed/cyclic topology errors through existing evidence APIs. A successful empty SmartLink bucket alone does not prove an unknown root exists.
- Apply the atomic Commit contract. Confirmed rollback publishes no lineage effects; uncertain persistence invalidates affected lineages; an abandoned transaction with prior writes is not an unpersisted edit.
- Preserve affected Commit-local bucket assessment, staged successors and defensive reconstructed-workset validation. Ordinary saved resolution does not replace prospective validation inputs.
- In mixed collections, establish independent-resolution eligibility per lineage. Unsupported EU configuration selection must not silently resolve unreleased affiliated versions independently.
- Preserve raw historical/Schema membership access and semantic inheritance. Honor declared binding; ordinary selection never invents participation outside the validated fixed-association contract or exact evidence or a current Schema roster.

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

## Commit persistence fact reuse: #892 → #897

Keep [#892](https://github.com/evomimic/map-holons/issues/892) separate as a bounded,
measurable optimization unit. It was delivered by [PR #905](https://github.com/evomimic/map-holons/pull/905)
before #897's remaining overlapping Pass 2 preparation changes; independent schema/codec
preparation can proceed.
Retained hybrid binding preserves all three optimizations, so #892 is not superseded or folded
into the metadata cutover. This sequencing does not make #834 depend on #897.

- #892 avoids initial expansion only for writes whose source or persisted target is an exact
  version published in this attempt, since a SmartLink's identity includes both endpoints. It
  reuses authoritative publication VersionMetadata, memoizes existing-version root acquisition and
  shares pairing/binding interpretation per exact governor and relationship name. Writes between
  existing endpoints, retained retry sources and buckets invalidated by deletion keep their
  required reads. Earlier Pass 2 writes remain visible through the shared write context; never
  reset a populated bucket to empty.
- #897 consumes these facts for direction, own/paired binding and target-root metadata without
  competing caches or duplicate implementation. A new successor does not imply its root bucket
  is new. #897 owns format/descriptor/schema changes and hands coordinated activation to #898.
- #892 changes no persisted semantics, format, validation or transport. Preserve conflict and
  confirmed-rollback/retry behavior and record before/after bootstrap and ordinary-Commit counters/times.
  #897 carries forward that evidence and checks that its cutover does not restore redundant reads.
- Replace #892's old unresolved-Owns-index framing with the settled root-membership/historical-key
  model. Broader Owns performance work and registry persistence remain outside #892. No startup
  index, separate role namespace or per-version inventory is implied.

## Compact SmartLink navigation metadata (IE3–IE5)

- Extend PreparedSmartLink, codec input/output, decoded SmartLink and any reference/transport
  handoff with direction, target binding and decoded `target_lineage_root`. Preserve relationship/key
  prefix bytes. Reuse PayloadFlags bits 2 (0 Declared / 1 Inverse), 3 (0 Version / 1 Lineage)
  and 4 (explicit root present); bit 5 records the paired forward target binding on inverse links
  (0 Version / 1 Lineage), and must be 0 on declared links. Retain bits 0–1 and reserve bits 6–7. Encode the 39-byte
  root after routing/occurrence fields only when distinct from the target. Omitted root means
  the target itself; decoding always supplies the root. Never omit a distinct root for budget reasons.
- Coordinate codec, storage and PVL activation under storage format-evolution rules. The current
  codec lacks these fields; prefix compatibility alone does not imply byte/Integrity compatibility.
- Retain exact ID -> VersionMetadata from Pass 1 for use in Pass 2. Forward links use the target's
  root; inverse links use the declared source's root. Reuse saved-cache metadata and memoize
  acquisition once per distinct existing version for graph-only, NoAction and retained retries.
  Do not infer roots from keys, selection or immediate predecessors. No new retry protocol.
- Extend PVL's pure comparison and Integrity adapter: one valid exact target-record dependency
  for local SmartLink create, native Create/Update derivation, no ancestry traversal. Preserve
  unresolved dependency behavior and classify non-HolonNode targets and root mismatches.
  Require Lineage-bound targets to be roots; reject redundant explicit root encodings.
  Implement InvalidSmartLinkTargetLineage (MAP-PVL-2005), its transport mappings, and
  codec TargetLineageRoot missing/invalid-field mappings before activation.
- Reuse existing relationship-descriptor acquisition in Commit validation/preparation to derive
  name/direction/binding, check endpoint compatibility and paired inverse agreement. Do not trust
  caller-supplied flags. Validate actual proposed and supplied persisted link metadata against
  descriptors within assessment scope, rather than testing only writer field derivation. Cover
  wrong name, direction, binding, endpoint compatibility and inverse agreement with negative
  validation cases. Descriptor-aware peer validation is not part of the design; PVL performs no descriptor lookup.
- Compare direction, own binding, inverse paired-forward binding and root as authoritative metadata in standalone and Commit-cached AlreadyPresent /
  Conflict checks. Preserve exact occurrence identity; different roots do not create new identities.
- Verify prefix filtering, compact flags, canonical omitted/explicit roots, mandatory packing/overflow,
  declared/inverse combinations, Version/Lineage bindings, descriptor mismatches, roots and successors, incorrect roots,
  unavailable dependencies, exact call counts, paired directions, keyless targets and retry after confirmed rollback.
- Prove inverse grouping does not hydrate historical candidates. Measure coordinator metadata
  misses separately from Integrity dependency acquisitions, candidate links, cold calculations
  and warm registry hits. Publication metadata avoids coordinator rereads, not peer validation.

Lazy registry population/invalidation remains unchanged; registry persistence is deferred.
Root-bound Owns avoids per-version inverse growth. Broad scans still include additional historical
key rows; filter/deduplicate them before counting. No separate index-role prefix is required.
Whole-Space Owns remains the query seed and cold resolution covers every owned lineage.

### Capability 4 acceptance: prospective inverse minimum

Variants is declared and Version-bound; VariantOf is its Version-bound inverse with ExactlyOne.
E3 staged from E2 copies Variants → V1, so omitting V1 requires an explicit removal. Preserve
that removed target in affected-bucket scheduling even though E3's final Variants omits it.
If V1 remains the selected target and prospective selection chooses E3 while V1's inverse
participants are E1/E2, select-then-
intersect gives zero; reject before publication. Retain historical E1/E2 evidence. Verify this
through general prospective inverse-cardinality assessment, not special enum logic or a saved-only
registry lookup. This is planned enforcement, not a claim that current Commit already rejects it.

### Capability 4 acceptance: selected-target cardinality

- Assess effective inverse cardinality only on the selected post-Commit target version; preserve
  superseded targets' historical evidence without reassessing their effective inverse minima.
  Establish selection for affected targets, including sibling branches and None.
- Validate content and structure for every staged candidate, including candidates that will not
  become selected. Do not turn selected-target inverse assessment into a general validation skip.
- Qualify the E3/V1 variant-drop case: rejection applies while V1 remains the selected target.
  Cover selected V2 with historical V1, an ancestor still selected because of branching, and
  None. Preserve zero writes on semantic rejection and normal retained Commit retry semantics.

### Root-addressed inverse discovery integration (IE2–IE5)

- Add the standalone conceptual LineageReference.inverse_related_holons operation without
  implementing ReadableHolon, extending HolonReference variants or adding an in-memory collection type.
- Address the root bucket directly; do not first select the anchor lineage or scan all version buckets.
  Reject retrieved non-inverse / paired-forward Version evidence; an empty bucket returns no candidates
  without certifying descriptor/name validity. Preserve required read failures and authorization boundaries.
- Normalize a Lineage-bound forward target once and use that same root as inverse source for creation,
  removal and retry. Current Commit instead uses the supplied pre-normalized target as inverse source;
  change the coordinated writer/removal paths, not only declarations. Keep inverse targets exact under
  Version binding, including their root metadata for grouping.
- Reuse whole-declared-source-lineage selection and exact intersection for Version inverse targets;
  keep fixed Lineage inverse participation distinct. Transport the new optional paired-forward field
  through PreparedSmartLink, codec/decode, storage, navigation and boundary types. Include it in standalone
  and cached conflict/idempotence checks and actual-link descriptor validation. No new PVL dependency.
- Verify P1 authored with A1 versus A2 in the same Agent lineage produces the same A-root anchor;
  inverse P targets remain exact. Cover P2 selected, selected P3 absent from evidence, branches, None,
  errors, mixed invalid metadata, empty bucket, declared bit-5 misuse, prefix stability and retry.
  Check an inverse with paired-forward Lineage / own Version and non-root exact target is valid.
- DAHN consumes automatic combined retrieval and lineage identity comparisons under its accepted
  binding table; the explicit lineage operation remains available. Do not globally root-normalize
  exact Agent reads. This is #897/#898 integration scope. #834’s two preference inverse conversions
  do not include root-placement or selected-version navigation; #897 consumes them rather than
  reimplementing their declaration change.

### Combined bucket retrieval and prospective scope (IE2–IE5)

- Extend the existing relationship retrieval operation to request exact-version and native-root
  buckets together. Deduplicate identical anchors; preserve per-bucket evidence and failures.
  Keep prefix filtering unchanged. One boundary request may perform two backend reads; do not
  promise atomic cross-bucket snapshots or cache physical buckets as if they were effective results.
- Before target resolution, retain exact-anchor declared occurrences and inverses paired with
  Version forward binding; retain root-anchor inverses paired with Lineage forward binding.
  Use the existing compact metadata without making descriptor preparation mandatory. Existing
  prepared semantics may optimize retrieval but are not a correctness prerequisite.
- Preserve own-target-binding resolution, whole-source-lineage selection and exact intersection,
  fixed-association eligibility, provenance and genuine duplicates. Keep explicit root discovery,
  raw/history and authored transient/staged reads distinct. Coordinate named and all-related
  consumers, collection caching and transport under #897/#898; avoid per-target redispatch.
- Capability 4 assesses prospective inverse cardinality at the root for paired-forward Lineage, and at the exact
  target for paired-forward Version. Include same-Commit copied declarations, derived inverses,
  removals and proposed selection with existing sibling branches. Reuse Commit-local preparation,
  authority, rejection-before-writes and retained retry; do not query saved-only registry results
  as the answer for an uncommitted candidate.
- Verify empty exact/nonempty root, root-only navigation, both empty, excluded Version evidence at
  an ancestor root, root declared-occurrence exclusion, malformed metadata, partial read failure,
  genuine duplicates and no double root count. For Lineage Orders/Version OrderedBy, publishing
  O2 preserves effective Person discovery with a root-scoped count of one without repointing.
  Selected P3 absent from evidence contributes zero; two Person lineages produce a count of two.
  Capability 4 owns rejecting mutations that violate ExactlyOne; #898 verifies the read results. Version-forward controls retain exact-target scope. Measure request and backend
  bucket-read counts separately, including cold/warm and guest paths.

### Deferred staged-retraction investigation

The [unpublished investigation draft](../transactions/issues/staged-retraction-through-commit-draft.md)
preserves a proposed approach for deeper review. It is not an approved implementation unit,
published issue, required #834/#897/#898 deliverable or RC3 activation dependency. No new
candidate states, public API change, discovery scheduler, response protocol or estimate is
selected by this plan. Remove the former mandatory retraction handoff from #898; do not create
another PR merely to keep it on the current delivery path.

Existing native Delete evidence remains an input to saved lineage resolution and targeted
selection invalidation. Supported Commit create/update/relationship-occurrence assessment and
cache-coherence work proceed independently. Revisit staged retraction with the general deletion
semantics and transaction lifecycle once that investigation is explicitly resumed.

## Additional integration verification

Cover staged-only, saved-only and split graphs; explicit staged successors; absent optional
values; configured cardinality minima/maxima after saved resolution; semantic Extends
inheritance of inverse occurrences; and operational errors that cannot become empty membership.

For cache coherence, retain a permitted exact relationship result, publish a successor, verify
registry invalidation without retargeting that result, then verify fresh retrieval/re-resolution
sees the new determination. Cover concurrent refresh/invalidation, cached Some and None, and an
older failed refresh racing a newer success.

Verify the same registry owner across two domain transactions and repeated guest requests,
including read-only/private frames. Restore both owners in one request without pool mixing;
return successful Some/None and refresh removals through existing owner hydration. Commit changes
lineage A while B is cached: invalidate A only and retain B, including successful resubmission after confirmed rollback.
Exercise LoadHolons' built-in Commit, descriptor Session reset, domain completion/disposal and
Space teardown. Verify an obsolete guest return cannot restore A after invalidation. This is
verification of existing transport/coherence integration, not a new transaction protocol.

Record actual code revisions, executed checks, and environment limitations as remaining
integration is delivered. The cumulative ledger records #904/#905/#910 verification and #905's
bounded benchmark evidence; it does not claim these remaining navigation-integration checks
have run or that their owning issues are complete.
## Cardinality timing and retained retry clarification — 2026-12-01

Ordinary effective inverse get_related_holons retains raw exact candidates internally, derives
LineageReference per lineage, resolves and intersects exact membership before returning HolonCollection. All ordinary cardinality assessment follows selection and counts
holons, not versions. Cover optional profile absence/replacement and prospective reactivation
without profile-specific reservation logic. Preserve historical evidence and general deletion
permission.

The atomic Commit follow-up supersedes persisted-prefix continuation. Ordinary Commit retains
host pre-attempt work after confirmed rollback. LoadHolons reruns the same prepared input and
host-designated Space after confirmed rollback, without returning an error-path Nursery snapshot.
The canonical prepared-load admission guard's refusal of later Commit is a separate bounded
issue; it does not require redesigning Commit or adding a continuation mechanism. Bootstrap
loads remain runtime-relocatable, including a staged keyless Space, with built-in Commit.

## Hybrid integration baseline and bounded implementation slices

This is a design/implementation delta, not a claim that current map-holons already uses exact
inverses everywhere. Historical benchmark/evidence files remain unchanged. The code audit baseline
is `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`; recheck affected paths before issue grounding.

1. **Shared identity and root affiliation (IE1/IE2).** Reuse core_types LineageId and
   holons_core LineageIdentity, with existing Space/access context. Add standalone reference-facing
   lineage operations without exposing bare IDs or extending HolonReference variants. The root's
   first persisted Commit fixes affiliation or Unaffiliated; successors derive rather than copy.
   Prove exact/root distinction, known absence versus failure, atomic root/affiliation publication,
   retained host-work retry after verified abort and no replay after unknown publication,
   no later affiliation/transfer and access to historical root facts after retraction.
2. **Hybrid declarations and writes (IE3/IE5).** Retain TargetBinding. Version occurrences
   preserve exact endpoints and paired history; Lineage-bound fixed inverses normalize the declared
   source to its root and ensure one shared membership. Reuse publication metadata and Commit-local
   caches for normalization/idempotence. Validate required fixed association across successors before
   writes; reject invalid removal/transfer rather than scanning historical support for those cases.
   Keep foundational acquisition nonrecursive. Preserve occurrence identity and retries after confirmed rollback.
3. **Ownership discovery (IE3/IE4/IE5).** Keep OwnedBy Version-bound to the saved Space and Owns
   Lineage-bound to each owned root. Initial keyed membership doubles as discovery; additional
   distinct historical keys use existing deterministic index occurrence identities without inverses.
   Filter additional key rows for semantic reads; deduplicate root targets for whole-Space/keyed
   discovery. Establish membership even for keyless roots. Resolve through the shared registry,
   then use selected-record keys/projections. No new index namespace or per-version Owns cutover.
4. **Binding-aware inverse adapter (IE3).** Consume tag direction/binding/root metadata. For fixed
   Lineage-bound inverses, resolve distinct root memberships; enforced required association supplies
   participation. For Version-bound inverses, group by root and intersect selected exact versions
   with actual occurrences. Return exact collections before cardinality; None is absence, errors
   propagate. Raw/history and prospective staged assessment bypass ordinary saved projection.
   Do not extend root-only projection to mutable inverse membership without an explicit contract.
5. **Consumers and source ownership (IE4/IE5).** Adopt the adapter in ordinary inverse navigation,
   queries and supported bulk/transport paths without independent successor walkers. Exact
   historical/schema assembly and declaring-owner publication cohorts bypass ordinary projection.
   HasInterior and ProfileOfSpace use the generic fixed-association Lineage inverse path. Sovereign acquisition reads
   authoritative history, so effective absence does not authorize reacquisition. Profile replacement
   and revival use ordinary prospective cardinality. Keep C3c-2 read-only composition and C3d/e/f
   delivery boundaries; do not activate unrelated key enforcement or redesign Commit retries.

### Concrete code surfaces to reconcile

| Existing surface at the audit baseline | Required delta |
| --- | --- |
| holons_core/reference_layer/smart_reference.rs and lineage_identity.rs | Keep exact Space-scoped reference equality and native root derivation; add standalone lineage operations. |
| holons_core/reference_layer/staged_reference.rs and core_shared_objects/holon_collection.rs | Preserve actual occurrence/duplicate policy; do not mistake historical version multiplicity or same keys for one exact occurrence. |
| holons_validation/assessment/graph_only_deltas.rs | Retain descriptor binding interpretation; validate fixed membership and exact conflict identity without conflating index rows with occurrences. |
| holons_guest/guest_shared_objects/commit_functions.rs | Reuse root materialization for approved fixed inverses, exact pairing for mutable inverses, and Commit metadata; reject forbidden fixed-association removal before support scans. |
| holons_guest/persistence_layer/smartlink.rs | Keep exact target and occurrence insertion identity and existing storage algebra. |
| holons_guest/guest_shared_objects/guest_holon_service.rs | Reuse root-bound membership and additional-key filtering; resolve deduplicated roots and add direction/binding-aware saved projection. |
| schema-src, map-schema output and packaged resources | Regenerate approved hybrid bindings and fixed-association constraints; coordinate compact-tag/schema/runtime activation. |

### Fixed-governor Instances delivery and deletion checks

- #897 owns canonical/generated/package declarations for Version-bound DescribedBy and
  Lineage-bound Instances, including descriptor-level metadata agreement and generic normalized
  inverse deduplication. Include this in the coordinated schema/tag/runtime cutover, not a later
  independent binding migration. #834 supplies exact-governor continuity; #898 consumes roots in
  ordinary navigation, the membership cache and DAHN discovery.
- Audit baseline 1cb52f1: delete_holon_internal rejects non-head deletion and repeats visible
  Delete idempotently; delete_holon_node writes native Delete without SmartLink/index cleanup.
  Reuse that preservation for Instances and Owns. Commit's plan_relationship_removals is a
  distinct graph-mutation path with historical support scans; reject forbidden fixed-association
  removals/replacements before that path instead of introducing reference counts or new scans.
- Verify H1/H2/H3 all governed by exact D1 produce one D1.Instances root membership, including
  same-Commit publications and retry after confirmed rollback. Ordinary reads return the selected version;
  stored reads retain the root. Publishing D2 neither retargets DescribedBy nor moves membership.
- Verify rejected governor removal/retyping for graph-only, successor and retained retry candidates;
  no invalid link changes may precede rejection. An independent new lineage may choose D2.
- Verify deletion of an eligible selected head leaves declared links, shared Instances/Owns rows
  and historical key rows intact, invalidates only the affected registry entry, and omits successful
  None from ordinary reads without predecessor fallback. Include a deleted singleton root, repeated
  Delete, rejected non-head deletion and branched settlement behavior under LatestSettled.
- Audit DAHN usage::instances and fixtures: discovery expects selected instances and retains its
  exact DescribedBy check. Migrate any actual historical-version inventory to explicit stored
  topology/declared-record traversal; stored Instances roots cannot reconstruct collapsed rows.
  Include mutable VariantOf controls: selected E3 absent from exact evidence must not participate.
  These are implementation checks; the source audit does not claim executed coverage or delivery.

### Hybrid binding and ownership verification

- For a Version-bound mutable inverse, persist A1 and A2 related to S: two exact targets, one member after
  selecting A2. Removing A2's supported mutable occurrence does not remove A1's history or require
  a scan to protect a collapsed lineage inverse. Actual duplicate occurrences retain their pairing.
- Select A3 when only A1/A2 have inverse evidence: return empty, retain Some(A3), never fall back.
  Cover settlement retreat, None, failure and multiple distinct lineages with maximum-one inverse.
- Create B1(K1), publish B2(K1), then B3(K2): retain one root-bound Owns membership,
  initial K1 discovery and one additional K2 row. Same-key successors add no rows. Ordinary Owns
  excludes additional index rows; whole-Space/keyed discovery deduplicates roots. Selected-version
  actual-key matching and historical reservations remain independent.
- Create/update keyless content and self-own the bootstrap Space: verify Version OwnedBy,
  Lineage Owns, immutable Home Space and stable host-designated Space identity through retries after confirmed rollback.
- For IsInteriorOf and HasSpaceProfile, verify one shared root membership across successors,
  no per-version inverse growth and no historical support scan for forbidden association removal.
  Two different profile lineages resolving to Some must violate ZeroOrOne; None never reserves a slot.
- Verify profile disappearance/replacement and prospective revival conflict using general
  selection/cardinality. Verify sovereign effective absence never makes an acquired Space unclaimed.
- Reuse an enum variant/Theme assignment across owner versions, retain exact inverse evidence and
  publication-cohort key inputs, and preserve owner-lineage invariants without Lineage binding.
- Read an exact historical Schema's actual Components/Rules; do not substitute a selected member
  assigned to another Schema. Preserve raw Predecessor/Successor and authored staged references.
- Preserve relationship freshness, pinned returned references and selected-version cache provenance.
  Record evidence and limitations without claiming completed benchmarks or code delivery.

## Ordinary saved-key lookup: resolve before matching

#834 owns the independent unsaved-Space guard and zero-storage-read test: an unsaved designated
Space has no saved-key index, so discovery returns no roots and single saved lookup reports
not-found. Preserve staged lookup and direct loading_space resolution; saved-backed staged
Spaces still use their persisted scope. #898 owns the selected-version lookup cutover below.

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
- The schema/affiliation/registry acquisition path must terminate: reuse admitted Unaffiliated proof;
  when classification is required, read authoritative root affiliation and native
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

## DAHN successful absence consumer clarification

DAHN ordinary rendering treats successful PreferredUsage resolution to None like an absent
association: use the chosen Visualizer's effective default configuration without Usage creation,
association rewrite, unavailable-configuration diagnostic or extra fallback approval. This uses
the existing successful-None contract and relationship-cache states. A returned Usage is validated
before use; incompatibility and operational failures retain their diagnostics/errors. The
[DAHN design](../hx/dahn-design-spec.md#general-visualizerpreference) and
[plan](../hx/dahn-implementation-plan.md#preferredusage-successful-none-fallback) own the consumer
behavior and verification. No new resolution outcome, cache state or authored-association probe
is required. DAHN binding and application contracts are settled; coordinated implementation stays separate.

## Preserve DAHN open-experience behavior

No new Usage-adoption decision is required for PR #101. Verify existing DAHN contracts:
ordinary rerenders reuse established bindings; Usage succession, registry invalidation and
prepared-result invalidation do not silently remount a valid experience; background save
completion does not replace newer foreground state. Explicit application to open views retains
its existing readiness, all-target publication and contracted-state preservation requirements.
Treat these as integration conformance tests, not a new adoption protocol. The Experience
Upgrade Session acceptance/durability question stays with DAHN and is not an IE activation gate.

## DAHN implementation verification handoff

Use the [DAHN implementation checks](../hx/dahn-implementation-plan.md#implementation-checks-and-cost-evidence)
for root normalization across write/remove/retry, continuing identity versus exact adoption,
bulk population/prepared-result reuse, graph-only invalidation, shared resolver consolidation,
configuration compatibility and no-remount behavior. Measure registry transport and cold/warm
selection costs separately. These yellow flags are integration/performance evidence obligations,
not reasons to reopen accepted semantics or introduce a second resolver/cache protocol.
