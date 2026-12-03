# MAP External References — Design Specification

**Version:** 0.1
**Date:** 2026-11-25
**Status:** Architectural decisions agreed; implementation contracts and deferred questions identified
**Scope:** Persistent cross-Space holon references, Space Mirrors, TrustChannel-mediated resolution, and integration with the existing holon reference layer.

## 1. Purpose and boundaries

This specification defines how a MAP Space establishes and resolves persistent relationships to holons stewarded by another Space. It is a cross-cutting specification, not a subsection of Agent Spaces. It depends on, but does not redefine, the reference layer, TrustChannels, Agreements, Dance Capsules, HolonsCache, or Promise Weave.

Each holon has exactly one authoritative **Home Space**. An external reference does not transfer stewardship, create a second authoritative holon, or confer access rights. An AgentSpace is a role of a HolonSpace, not a prerequisite for the general holon-reference semantics specified here.

**Normative language:** MUST and MUST NOT express agreed design invariants. Names for newly required descriptors, relationships, and APIs are illustrative until reconciled with the canonical schema. The document specifies intended behavior, not a claim that all components are implemented.

## 2. Core model

A persistent cross-Space relationship terminates locally at a **Space Mirror**. A Space Mirror is a locally persisted holon representing a target reachable in the context of one local TrustChannel. It is an endpoint for local relationships, not an authoritative copy of the external target.

The minimal binding information is:

| Component | Semantics |
| --- | --- |
| Local TrustChannel reference | A holonic path to the context through which the remote Space can be addressed and accessed. It is **not** a network path. |
| Target opaque identifier | An uninterpreted value passed unchanged to the remote Space's resolver in that TrustChannel context. |

The Mirror itself has its own local holon identity. That local identity MUST NOT be confused with the target identifier.

**Canonical Space Mirror binding within the referencing Space:** `(TrustChannel, TargetOpaqueId)`.

The target identifier MAY be TrustChannel-relative. Two TrustChannels to the same Space MAY expose the same authoritative holon under different opaque identifiers. The referencing Space MUST NOT assume cross-channel equivalence or attempt to infer it. The target Space owns the mapping from the opaque value to its stewarded holon. For the first implementation, the transmitted opaque value is the target Space's existing `LocalId`; this is an initial resolver choice, not a requirement of the permanent external-reference contract.

## 3. Scope, reuse, and creation

Space Mirrors are **Space-scoped, not Module-scoped**. Any Modules within Space S may establish relationships to the same Space Mirror when their references use the same `(TrustChannel, TargetOpaqueId)` binding. References through different TrustChannels use distinct Space Mirrors, even if the remote Space knows they address the same holon. Different target identifiers through the same TrustChannel likewise denote distinct bindings.

Space Mirrors are created **lazily**: merely discovering, browsing, inspecting, or transiently dereferencing a remote holon MUST NOT create a persistent Mirror. When a persistent relationship to a remote holon is established, the local Space MUST find or create the canonical Mirror and persist the relationship to it. Mirror creation and relationship establishment SHOULD be one logical transaction so failed establishment does not leave an unintended orphan.

This rule does **not** require a Mirror for every inter-Module relationship. Whether a Module needs a separate Module-local Mirror is a Module-level dependency and packaging decision, explicitly **unresolved**. A Module Mirror is not required as an intermediate hop between a local holon and a Space Mirror.

Example:

    Space S                                      Space Q
      Module X: X1 ──relationship──┐
                                  ├── Space Mirror M1 ──(TC-A, opaque-1)──> H1
      Module Y: Y1 ──relationship──┘
      Module Y: Y2 ──relationship───── Space Mirror M2 ──(TC-A, opaque-2)──> H2
      Module X: X2 ──relationship───── Space Mirror M3 ──(TC-B, opaque-X)──> H1

M1 and M3 are distinct because their TrustChannels differ; the local Space need not know whether they denote the same remote H1.

## 4. Resolution through TrustChannels

A cross-Space dereference uses the ordinary reference-layer semantics, with a TrustChannel-mediated remote retrieval when necessary:

1. Resolve the external reference to the local Space Mirror and its associated TrustChannel.
2. Determine the requested operation, exact-version addressing, and applicable explicit lineage-resolution policy.
3. Prepare a **Dance Capsule** for the TrustChannel containing the requested operation and parameters, including the target opaque identifier **unchanged**.
4. Dispatch through the TrustChannel. Its infrastructure establishes the appropriate communication and Agreement-governed access context; the Mirror does not embed a network endpoint or transport-specific routing logic.
5. The receiving Space interprets the opaque identifier under that context. Initially it resolves the identifier as its own `LocalId`; future resolver methods remain its prerogative.
6. The receiving Space executes the authorized Dance and returns the permitted result through TrustChannel validation and disclosure controls.
7. The local reference layer makes the resulting authorized holon available through its normal interfaces and caching behavior.

A resolvable identifier is **not** an access capability. Authorization and recognition occur at the TrustChannel boundary. The receiving Space retains authority over identifier interpretation and its own holons.

The exact Dance names, capsule field layout, TrustChannel dispatch API, error model, and transport mechanism are integration details to be reconciled with their owning specifications; this document does not invent them.

## 5. Target binding and version resolution

**Target Binding is orthogonal to locality.** Local and external references use the same two binding semantics:

- **Version-bound:** identifies a particular immutable holon version.
- **Lineage-bound:** identifies a lineage; the applicable resolution policy determines which version is selected.

Space Mirrors MUST NOT introduce a separate version-selection model. The target binding and resolution policy remain reference-layer concerns. The target opaque identifier is passed unchanged; its interpretation and any target-side version resolution are handled by the relevant resolver contract. The precise encoding or propagation of binding and policy in Dance Capsules remains an integration detail.

## 6. Authorized projection and caching

A fetch from the remote Space returns the holon with **all property values authorized under the governing Agreement populated**. That returned holon is placed in the **HolonsCache for the TrustChannel**. Subsequent requests for the same target can be satisfied locally according to standard reference-layer cache and resolution behavior.

The `ReadableHolon` trait's `project_property_values` operation is implemented by reference-layer variants and works independently of whether the holon was sourced locally or externally. External references MUST use that existing projection mechanism; no parallel external-only projection API or data model is required.

The **persisted Space Mirror** and the **cached fetched holon** are distinct: the Mirror is the durable local relationship endpoint and binding; the TrustChannel-scoped cache holds the authorized fetched representation. Caches for different TrustChannels MUST NOT accidentally expose one channel's authorized data through another channel.

Agreements, like all holons, are immutable. A newly negotiated Agreement establishes a new Agreement context and obtains its own cache upon use; an existing Agreement is not modified in place. Cache handling for lineage-bound resolution or new immutable target versions is governed by ordinary reference-layer target binding and resolution policy, not a special Space Mirror coherence rule.

## 7. Relationships and inverse maintenance

For a local relationship `A --R--> Mirror(B)`, the local Space MAY maintain the descriptor-defined inverse `Mirror(B) --R-inverse--> A` through its normal local relationship machinery.

**Inverse propagation MUST stop at the Space boundary.** Creating, updating, or removing a relationship to a Space Mirror MUST NOT automatically modify the authoritative holon B or its relationships in the target Space. This is consistent with Mirror-based inverse-propagation suppression already contemplated in MAP versioning.

An explicitly requested remote Dance MAY establish or modify a relationship in the target Space if authorized by its Agreement and accepted by that Space. That is a distinct cross-Space operation, not implicit inverse maintenance.

## 8. Chained references and downstream disclosure

Cross-Space resolution is not categorically either mediated or direct. Suppose S1 accesses S2, and S2 has separate TrustChannels to S3, S4, and S5. S2 can access holons in those Spaces only under its respective Agreements. Those Agreements govern what retrieved information S2 may disclose onward; the S1–S2 Agreement independently constrains what S2 may return to S1.

Accordingly:

- S2 MAY return information derived from S3/S4/S5 only when the upstream Agreements permit onward sharing and the S1–S2 Agreement permits the disclosure.
- Permission to share selected data does not by itself grant S1 a directly resolvable reference or a TrustChannel to the source Space.
- Direct S1-to-S3 resolution is possible when S1 independently has the necessary TrustChannel and authorization; it is not inferred from S2's rights.
- Forwarded representations, identifiers, and relationships MUST NOT circumvent any applicable Agreement or TrustChannel disclosure checks.

The precise representation of forwarded remote references and any provenance requirements remain detailed protocol work.

## 9. Recognition, validation, and semantic contract

**Recognition happens in the TrustChannel.** The TrustChannel validates inbound Dance Capsules and exchanged information against the governing Agreement, including its referenced TypeDescriptors and permitted operations. Outbound responses are also checked for Agreement conformance and prohibited data disclosure. The Space Mirror and generic reference layer MUST NOT implement a competing independent recognition policy.

The **Promise Weave** process establishes the shared semantic vocabulary for the Agreement. The Agreement references TypeDescriptors from an existing schema or from a schema negotiated for that Agreement. Both parties promise that they can map their native data to that agreed vocabulary.

The mechanics of ontology mapping (including any ontological calming transformations) are **deferred from the initial slice**. The Agreement establishes the semantic contract; the Space Mirror neither negotiates the ontology nor performs the mappings itself.

## 10. Initial implementation slice

The first cross-Space external-reference slice should establish the smallest end-to-end behavior consistent with these decisions:

1. Persist a canonical Space Mirror only upon establishment of a persistent cross-Space relationship; reuse it for the same TrustChannel/opaque-identifier pair across Modules in the Space.
2. Represent the binding as a local TrustChannel relationship plus an opaque target identifier.
3. Resolve by preparing and dispatching a Dance Capsule through that TrustChannel, passing the identifier unchanged; initially use the remote holon's `LocalId` as the identifier.
4. Receive the Agreement-authorized holon and cache it in the TrustChannel's `HolonsCache`.
5. Expose the result through existing reference-layer `ReadableHolon` behavior, including `project_property_values`, and preserve exact Version-bound relationship semantics and explicit standalone LineageReference selection.
6. Maintain any local inverse relationships without automatically propagating inverses across the Space boundary.
7. Apply the TrustChannel's inbound recognition, authorization, and outbound disclosure checks using the Agreement's TypeDescriptors.

This is a **target scope**, not a representation that all supporting TrustChannel, Agreement, or Dance Capsule infrastructure already exists. Actual implementation sequencing must be established by repository inspection and a separate implementation plan.

## 11. Deferred and open decisions

| Topic | Status / boundary |
| --- | --- |
| Module Mirrors | Their necessity for inter-Module references is not established; Module-local choice if needed. |
| Module release/version binding | Deferred to Module architecture. |
| Module export dependencies | Whether instance-level external references appear in portable Module manifests remains open. |
| Ontology mapping implementation | Deferred; negotiated shared TypeDescriptors and mapping commitments are the agreed contract. |
| Space Mirror cleanup | Deletion or retention after removal of the last persistent relationship remains open. |
| Cross-channel equivalence | No assumption or required disclosure that two Mirrors identify the same target. |
| Forwarded-reference protocol | Detailed representation, provenance, and relay mechanics remain open. |
| Protocol/schema names | Final descriptor, relationship, Dance Capsule, and resolver API names require reconciliation with canonical definitions. |
| Cache lifecycle beyond Agreement immutability | Ordinary reference-layer resolution policy applies; operational details are owned elsewhere. |

## 12. Consolidated invariants

1. Every holon has one authoritative Home Space.
2. A Space Mirror is a persistent **local** relationship endpoint, not a second authoritative copy.
3. Space Mirrors are shared across Modules within a Space and canonically bound by `(TrustChannel, TargetOpaqueId)`.
4. Distinct TrustChannels can yield distinct Mirrors for the same authoritative holon; target identifiers may be channel-relative.
5. Mirrors are created only when persistent external relationships are established, not on transient discovery.
6. The TrustChannel is a **local holonic resolution context**, not a network path stored in the Mirror.
7. The opaque identifier is transmitted unchanged and interpreted only by the receiving Space; initially it is the receiving Space's `LocalId`.
8. External and local references share exact-version addressing, standalone lineage-resolution, and `ReadableHolon` projection semantics.
9. Fetched authorized holons are cached per TrustChannel in `HolonsCache`.
10. Inverse relationship maintenance never implicitly crosses the Space boundary.
11. Onward disclosure across chained Spaces is governed by all applicable Agreements; access to a reference does not itself grant remote access rights.
12. TrustChannels perform recognition, Agreement validation, and outbound disclosure enforcement.
13. Promise Weave establishes the Agreement's TypeDescriptor vocabulary; detailed ontology mapping is deferred.
14. Module dependency/version semantics are not prerequisites for the Space Mirror model.

## 13. Relationship to Agent Spaces

Agent Spaces may reference this specification for cross-Space holon references. `agent-spaces-design-spec.md` should not duplicate these semantics. Its bootstrap and sovereign-acquisition milestones remain distinct from subsequent cross-Space TrustChannel infrastructure. The present specification does not revise AgentSpace acquisition, BioSocialAgent authority, or the one-Home-Space invariant.
