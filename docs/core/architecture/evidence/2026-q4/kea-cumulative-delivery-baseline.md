# Knowledge Evolution Architecture — cumulative delivery baseline

**Assessment date:** December 20, 2026  
**Purpose:** December solstice / Q4 2026 closeout; cumulative delivery, including earlier quarters.  
**Tracking:** [DevDocs issue #135](https://github.com/memetic-activation-platform/map-dev-docs/issues/135)  
**Implementation snapshot:** map-holons main at [`d7bc24d2c34fe4ce39b565b5405275ed5895d0d7`](https://github.com/evomimic/map-holons/commit/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7). The GitHub main SHA matched the locally inspected origin/main; the working checkout is an older feature branch and was not used as the delivery baseline.  
**Design snapshot:** map-dev-docs [`f12031809f86e43cd779fc39fc6251d5d7a8cb6f`](https://github.com/memetic-activation-platform/map-dev-docs/commit/f12031809f86e43cd779fc39fc6251d5d7a8cb6f).

## Finding

MAP has delivered a substantial independent-evolution foundation: native version identity and ancestry storage, branching, historical reads, Space ownership and native retraction, explicit LatestSettled resolution, a standalone LineageReference, and a separately owned resolution registry with targeted invalidation and transport. Atomic Commit and lifecycle safeguards strengthen that foundation.

The foundation is not yet the ordinary navigation policy throughout MAP. Hybrid relationship metadata/persistence preparation and coordinated navigation/key-lookup activation remain open. The wider KEA composition, merge-authoring, release, compatibility, adoption and mapping architecture remains largely a design horizon.

## Assessment method

“Delivered” requires implementation on main and supporting delivery/test evidence, within the stated boundary. “Partial” means usable substrate exists but the architectural capability or coordinated activation is incomplete. “Planned” means the reviewed evidence does not establish delivery of that capability.

A design document, schema declaration, unit-test seam, storage primitive and application-integrated capability are different evidence levels. They are not interchangeable completion credit. The classifications below are a source/evidence review, not a fresh execution of the test suites or a claim of production deployment.

## Cumulative capability ledger

| Capability | Baseline | Delivered boundary and remaining limit |
| --- | --- | --- |
| Exact version identity and native lineage membership | Delivered | Record-derived VersionMetadata; root Create and root-addressed Update; exact and positional-batch reads. Version metadata is not domain property state. |
| Successor publication and concurrent branching | Delivered | Staging/Commit publishes successors with ordinary Predecessor/Successor topology, including non-root succession and branching. Multiple versions coexist; ordinary authoring still supplies one predecessor. |
| Historical access, Home Space ownership and retraction | Delivered | Version-bound OwnedBy, root-bound Owns discovery, native Delete, structural/active-head distinction, historical exact access and idempotent repeated head deletion. Ordinary discovery still has pre-activation selection limits. |
| Explicit LatestSettled selection | Delivered | Whole-lineage common-ancestry selection; recursive settlement; Some/None/error distinction; retraction does not promote a predecessor or arbitrate a branch. |
| Standalone LineageReference | Delivered foundation | Derivation from an exact saved reference; affiliation and explicit resolution return a pinned exact reference. No new HolonReference variant. Broader root-addressed inverse navigation is not activated. |
| Registry, freshness and cross-boundary resolution | Delivered foundation | Separate owner lifetime, successful Some/None reuse, configurable 90-second observation limit, revision fencing, selective carrier transport and targeted Commit/LoadHolons/Delete invalidation. Ordinary consumer activation, generalized EU routing and registry persistence are not delivered by this slice. |
| Atomic publication and lifecycle safety | Delivered prerequisite | Atomic Commit/LoadHolons with verified abort and retained host work; OutcomeUnknown fences mutation; fixed-membership/governor/versioning rules and one candidate per exact saved source. Unknown-outcome recovery remains deferred. |
| Hybrid relationship persistence and compact navigation metadata | Partial | Existing binding-aware writes, ownership roots, exact removal safety and Commit-local fact reuse are usable foundations. Required compact direction/binding/paired-forward/root metadata and coordinated schema/write/read cutover remain with #897/#898. |
| Ordinary effective navigation and selected-version query/key discovery | Partial; new policy not activated | Existing relationship reads and Space/key discovery work, but ordinary saved-key lookup still selects active heads. Automatic Lineage-forward resolution, hybrid inverse projection, stored/resolved API separation, membership-cache integration and selected-record-key matching remain #898 work. |
| EU affiliation and coordinated selection | Boundary delivered; feature planned | Generic affiliation validation and adopted-configuration selection/exclusion boundaries exist. Native/client providers currently support the explicitly unaffiliated-only scope; persisted EU schemas/configurations, affiliation authoring and utilization integration are outside the delivered slice. |
| Knowledge artifact composition | Partial substrate; KEA capability planned | Existing schemas and component relationships are useful substrate. They do not establish stewarded working compositions, exact coordinated composition configurations, nested releases or artifact lifecycle governance. |
| Merge and reconciliation | Partial substrate; authoring planned | Storage accepts multiple same-lineage predecessors and the resolver handles reconvergent DAGs. Normal staging/Commit still publishes one predecessor; there is no delivered KEA merge workspace, content/relationship merge engine, arbitration flow or multi-parent reconciliation authoring API. |
| Publication and release | Publication foundation delivered; release planned | Staging and atomic publication exist. Adoptable immutable artifact releases, stewardship approval, release channels and release provenance are not established by ordinary Commit. |
| Compatibility and evolution analysis | Planned as KEA capability | Existing descriptor validation does not establish change-impact analysis, dependent-relative compatibility, migration analysis or compatibility receipts. |
| Dependency and adoption workflows | Planned as KEA capability | Existing schema dependency declarations/checks are substrate, not a delivered release-discovery, explicit downstream adoption, migration and adoption-provenance workflow. |
| Versioned knowledge mappings and commoning | Planned | No implementation evidence found for the KEA mapping/release/transformation/commoning capability. |

“Immutable version” must not be presented as a claim that every relationship bucket is frozen: the runtime deliberately supports graph-only changes to permitted non-definitional relationships. KEA release reproducibility is a broader contract than persisted version identity.

## Delivery chronology and evidence

| Delivery | Date merged | Credit |
| --- | --- | --- |
| [#598](https://github.com/evomimic/map-holons/pull/598) | July 21, 2026 | Predecessor made definitional in the schema. Supporting ancestry declaration. |
| [#611 / Storage SL2](https://github.com/evomimic/map-holons/pull/611) | July 31, 2026 | Native root/version persistence, VersionMetadata, root-addressed Update, exact/batch reads and lineage-integrity tests. |
| [#629 / Storage SL3](https://github.com/evomimic/map-holons/pull/629) | August 11, 2026 | Occurrence-aware storage behavior verified. This does not itself deliver coordinator occurrence pairing or manual ordering. |
| [#636 / Storage SL4](https://github.com/evomimic/map-holons/pull/636) | August 16, 2026 | Legacy SmartLink facade retired. Infrastructure consolidation, not a new KEA capability. |
| [#687 / #642](https://github.com/evomimic/map-holons/pull/687) | September 6, 2026 | Space-scoped ownership/discovery, retirement of global enumeration, native deletion and preserved history. |
| [#904 / #896](https://github.com/evomimic/map-holons/pull/904) | December 10, 2026 | IE1/IE2 explicit resolution foundation, standalone lineage capability, registry, affiliation boundary and transport/coherence. |
| [#905 / #892](https://github.com/evomimic/map-holons/pull/905) | December 10, 2026 | Commit persistence fact reuse, shared write context and root/descriptor memoization. Performance prerequisite, not separate completion of IE3/IE4. |
| [#910 / #834](https://github.com/evomimic/map-holons/pull/910) | December 14, 2026 | Atomic Commit/LoadHolons, lifecycle safeguards, exact removals, loading_space, stable keyless HolonSpace and minimal optional SpaceProfile. |

The chronology is a selected evidence chain, not an exhaustive list of every contributing PR. Several deliveries belong jointly to storage, validation, Agent Spaces and KEA; recognize their enabling role without counting them repeatedly as independent KEA roadmap units.

## Reconciliation with the Holon Evolution implementation plan

| Increment | Cumulative assessment |
| --- | --- |
| IE1 | Resolution/registry foundation delivered by #904 for supported unaffiliated lineages. Full persisted EU affiliation/configuration is outside that delivery. |
| IE2 | Standalone exact-to-lineage derivation and explicit pinned resolution delivered by #904. Ordinary navigation/root-inverse discovery integration remains a later activation responsibility. |
| IE3 | Existing SmartLinks, hybrid binding support and #834/#892 prerequisites are delivered; compact metadata and hybrid effective inverse adapter are not complete. Preparation: #897; activation: #898. |
| IE4 | Explicit resolver host/guest transport and measured carrier costs are delivered. Bulk/query/ordinary saved-key integration, membership-cache coherence and their integrated cost evidence remain #898. |
| IE5 | Selected declaration changes and lifecycle prerequisites landed, including Version-bound preference inverses in #910. The coordinated canonical/generated/package/schema/runtime cutover remains #897/#898. |

[#896](https://github.com/evomimic/map-holons/issues/896) is closed. [#897](https://github.com/evomimic/map-holons/issues/897) and [#898](https://github.com/evomimic/map-holons/issues/898) remain open as of the assessment. Their prerequisite #834 is now delivered.

Do not label IE1–IE5 collectively complete, or report “two of five = 40% of KEA.” The increments overlap, have different scope, and cover only part of the KEA family. A future dashboard should show the delivered foundation, pending integration and broader planned capabilities separately, with explicit denominators if counts are used.

## Source checks that establish the boundaries

- [Storage persistence](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/happ/crates/holons_guest/src/persistence_layer/holon_storage.rs) maps PublishRoot to Create and PublishVersion to root-addressed Update, deriving runtime metadata from records.
- [Commit's new-version path](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/happ/crates/holons_guest/src/guest_shared_objects/commit_functions.rs#L1014) supplies `predecessor_ids: vec![predecessor_id.clone()]`. Storage multi-parent acceptance does not imply ordinary merge authoring.
- [LineageReference](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/reference_layer/lineage_reference.rs) exposes affiliation and explicit resolution.
- [Selection kernel](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/lineage_resolution/selection.rs), [native evidence](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/happ/crates/holons_guest/src/guest_shared_objects/lineage_evidence.rs) and [registry](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/lineage_resolution/registry.rs) implement the independent resolution foundation.
- [Ordinary saved-key lookup](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/happ/crates/holons_guest/src/guest_shared_objects/guest_holon_service.rs#L685) still calls get_lineage_heads_by_key and can return MultipleLineageHeads. It does not yet apply LatestSettled before matching the selected version's actual Key.
- Searches of implementation/schema surfaces found no compact `target_lineage_root` / `paired_forward_binding` handoff or public `stored_related_holons` APIs, consistent with #897/#898 remaining open.
- The KEA framework's [seven subordinate families](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/architecture/knowledge-evolution-architecture.md#17-subordinate-design-specifications) remain the architecture-wide scope. The named Holon Evolution spec/plan are present; equivalent dedicated KEA-02–KEA-07 delivery plans were not found in the reviewed core documentation. Their absence is a planning gap, not proof that every reusable primitive is absent.

## Verification evidence and limits

The [lineage implementation evidence](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/docs/testing/lineage-resolution-foundation.md) records 867 core, 31 boundary, 23 host-client and 106 command-runtime passing tests at the original foundation checkpoint, plus a passing live native settlement/retraction matrix, WASM checks and carrier measurements. #904 records final-head CI run 739 passing light, formatting and all heavy shards; dance was workflow-skipped. These are historical delivered results, not tests rerun during this review.

The matrix covers native roots/Updates, branching, recursive common ancestry, native Delete evidence, historical reads, pinned results, invalidation, selective transport and zero-request warm Some/None reuse. Some reconvergent ancestry is authored through low-level storage test paths: that is evidence for interpretation/storage, not a shipped merge-authoring workflow.

#910 records successful repository checks/full tests and targeted abort, bootstrap rollback, fixed-membership, governor, removal and profile-persistence tests. Basic SpaceProfile persistence does not establish production profile replacement/revival: effective navigation and prospective inverse-cardinality enforcement retain their separate gates. The pure prospective selection seam is delivered; general Capability 4 enforcement is not credited here.

Carrier and warm-resolution timings are local samples, not performance guarantees or full startup measurements. #905 has repeated matched workload measurements, but those are Commit/bootstrap improvements and must not be rebranded as KEA-wide scaling or UI gains.

## Documentation corrections for the closeout

1. Replace the Holon Evolution plan's opening “Planned; no implementation or verification delivery is claimed” with a dated delivery summary and links to #904/#910/#905, while retaining remaining integration obligations.
2. Reconcile stale #834 lifecycle-gap language and old persisted-prefix/Incomplete retry instructions with delivered atomic Commit semantics. Confirmed abort permits explicit retained-work resubmission; unknown outcomes fence mutation and do not authorize replay.
3. Update the storage plan's old “Planned” table and SL5/global-index statements against merged storage/ownership work. Preserve historical evidence as historical rather than rewriting dated captures.
4. Record that DevDocs #101's merge hold is resolved; old issue text describing it as open must not be treated as a current activation blocker.
5. Keep ordinary navigation, selected-key matching, EU coordination and merge authoring visibly unfinished. Preserve the separate Capability 4 and production SpaceProfile gates.
6. Add the dated baseline and eventual infographic/dashboard archive without inserting delivery checklists or temporary status claims into normative design contracts.

This baseline does not modify normative design or close implementation issues. It provides the cumulative evidence boundary for the next closeout artifacts.
