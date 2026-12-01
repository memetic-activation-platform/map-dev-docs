# AS2 and Holon Evolution decision checkpoint

Status: confirmed discussion decisions captured for review; issue bodies remain drafts. This checkpoint supersedes earlier recommendations or open questions in this draft package where they differ. It does not publish or amend GitHub issues.

- HolonSpace retains one saved identity and is non-versionable, keyless and free of domain properties, including inherited properties. Mutable Name and Description belong to an optional versionable SpaceProfile. Presentation may derive a personal label without persisting a copy.
- InstanceVersioningAllowed defaults to true on MetaHolonType instance properties and combines through inheritance by logical AND. MembershipFixedAtFirstCommit defaults to false on MetaDeclaredRelationshipType instance properties; when true, first publication fixes membership, including an empty membership. Initial construction remains editable and binding-equivalent no-ops are allowed.
- Every relationship targeting a non-versionable type must use Version binding. OwnedBy is Version-bound to the sole saved HolonSpace identity; this supersedes the earlier Lineage-binding decision. DescribedBy is Version-bound and preserves the exact governing descriptor version across the instance lineage. Ordinary successor creation cannot adopt a newer governor, even from the same descriptor lineage.
- HasInterior is Version-bound; IsInteriorOf is Lineage-bound. Every relationship targeting the non-versionable HolonSpace uses Version binding; the inverse direction follows its own target type.
- Bootstrap may commit an ordinary HolonSpace first. PersonAgent creation and its required Space association must complete together. This supersedes a requirement to publish the Space and PersonAgent together.
- LoadHolons retains its built-in Commit. Loads remain relocatable and use the runtime-designated Space, including a staged keyless Space during bootstrap. No Space string lookup or new load-scoped import identifier mechanism is required.
- Reuse existing Commit retry semantics and retained transaction/Nursery identities after Incomplete. Track canonical prepared-load admission separately; do not rerun loading or invent a retry protocol. Repeated staging of an editable continuation reuses the candidate for the same exact source while retaining edits; an already persisted partial Commit uses resubmission instead.
- Ordinary lineage-bound get_related_holons first retrieves a LineageCollection, resolves each lineage to zero or one selected version and returns an exact HolonCollection. Cardinality is evaluated afterward and counts holons, not historical versions. None contributes zero; resolution errors propagate.
- ProfileOfSpace is proposed as fixed and ExactlyOne, with approved Version binding to the saved Space identity; inverse HasSpaceProfile is optional, ZeroOrOne and Lineage-bound. General selection and deletion rules allow a fully retracted profile lineage to contribute no current member while retaining history. A replacement lineage may occupy the slot; reactivation of the former lineage must satisfy prospective inverse cardinality. No profile-specific reservation flag or history cleanup is required. Retraction permission remains subject to general deletion policies.
- An empty ordinary effective inverse is not proof that a Space has never acquired a sovereign. Acquisition eligibility requires authoritative history evidence.
- Shared lifecycle enforcement and loader adaptation belong with #834; #870 integrates Welcome/constitution/Open with security handoffs. Canonical admission is a separate issue draft. Implementation issue drafts must be reviewed against these decisions before publication.

Remaining work includes final cross-spec reconciliation, the complete endpoint deletion policy matrix, runtime registry ownership/coherence details, and review of the grounded implementation slices. Capturing this checkpoint does not declare those designs finalized.

HasInterior/IsInteriorOf and ProfileOfSpace/HasSpaceProfile both require Version-forward /
Lineage-inverse navigation. The stable saved Space removes target-successor anchor ambiguity;
the selected Agent/profile participation contract remains under discussion. Do not treat this
binding reconciliation as approval of an inverse-resolution algorithm.
