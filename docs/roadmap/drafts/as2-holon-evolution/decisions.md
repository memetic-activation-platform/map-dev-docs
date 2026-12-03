# AS2 and Holon Evolution decision checkpoint

Status: confirmed discussion decisions captured for review; issue bodies remain drafts. This checkpoint supersedes earlier recommendations or open questions in this draft package where they differ. It does not publish or amend GitHub issues.

- HolonSpace retains one saved identity and is non-versionable, keyless and free of domain properties, including inherited properties. Mutable Name and Description belong to an optional versionable SpaceProfile. Presentation may derive a personal label without persisting a copy.
- InstanceVersioningAllowed defaults to true on MetaHolonType instance properties and combines through inheritance by logical AND. MembershipFixedAtFirstCommit defaults to false on MetaDeclaredRelationshipType instance properties; when true, first publication fixes membership, including an empty membership. Initial construction remains editable and binding-equivalent no-ops are allowed.
- Every relationship is Version-bound, independently of target versionability. Lineage binding is retired. OwnedBy is Version-bound to the sole saved HolonSpace identity; this supersedes the earlier Lineage-binding decision. DescribedBy is Version-bound and preserves the exact governing descriptor version across the instance lineage. Ordinary successor creation cannot adopt a newer governor, even from the same descriptor lineage.
- HasInterior/IsInteriorOf, ProfileOfSpace/HasSpaceProfile and OwnedBy/Owns are Version-bound in both directions. Exact inverse evidence is selected through standalone LineageReference and filtered before cardinality.
- Bootstrap may commit an ordinary HolonSpace first. PersonAgent creation and its required Space association must complete together. This supersedes a requirement to publish the Space and PersonAgent together.
- LoadHolons retains its built-in Commit. Loads remain relocatable and use the runtime-designated Space, including a staged keyless Space during bootstrap. No Space string lookup or new load-scoped import identifier mechanism is required.
- Reuse existing Commit retry semantics and retained transaction/Nursery identities after Incomplete. Track canonical prepared-load admission separately; do not rerun loading or invent a retry protocol. Repeated staging of an editable continuation reuses the candidate for the same exact source while retaining edits; an already persisted partial Commit uses resubmission instead.
- Ordinary effective inverse get_related_holons retrieves exact candidates internally, derives standalone LineageReference per lineage, resolves across the whole lineage and intersects selected exact participation before returning HolonCollection. Cardinality is evaluated afterward and counts holons, not historical versions. None contributes zero; resolution errors propagate.
- ProfileOfSpace is proposed as fixed and ExactlyOne, with approved Version binding to the saved Space identity; inverse HasSpaceProfile is optional, ZeroOrOne and Version-bound. General selection and deletion rules allow a fully retracted profile lineage to contribute no current member while retaining history. A replacement lineage may occupy the slot; reactivation of the former lineage must satisfy prospective inverse cardinality. No profile-specific reservation flag or history cleanup is required. Retraction permission remains subject to general deletion policies.
- An empty ordinary effective inverse is not proof that a Space has never acquired a sovereign. Acquisition eligibility requires authoritative history evidence.
- Shared lifecycle enforcement and loader adaptation belong with #834; #870 integrates Welcome/constitution/Open with security handoffs. Canonical admission is a separate issue draft. Implementation issue drafts must be reviewed against these decisions before publication.

Remaining work includes final cross-spec reconciliation, the complete endpoint deletion policy matrix, runtime registry ownership/coherence details, and review of the grounded implementation slices. Capturing this checkpoint does not declare those designs finalized.


LineageReference is standalone, not a HolonReference variant, and has no readable/writable holon
interface. It encapsulates Space-qualified identity and context; affiliation() reads the root-only
immutable fact, while resolve(context) returns an optional pinned exact reference. Affiliation is
fixed at the root's first Commit, including Unaffiliated. Successors derive it without copying or
overriding; affiliated selection honors the adopted EU configuration, with no LatestSettled fallback.

Owns retains per-version semantic inverse evidence. All historical key-to-root index entries,
including the initial key, have distinct index roles and do not count as membership. Existing
historical uniqueness remains unchanged; ordinary saved-key matching now follows the resolved
selected version, as recorded below. Implementation must coordinate
schema/runtime/index consumers and preserve retained Commit retries; no code delivery is claimed.

Ordinary saved-key lookup uses historical key-index entries only to discover lineages, resolves
each through LineageReference in context, then matches the selected record's actual Key before
result uniqueness. None/keyless/mismatching selection contributes no match; errors propagate.
Historical key reservations remain intact. This decision supersedes the earlier deferred
settlement-before-key-filtering proposal. Key composition remains separate and read-only.
