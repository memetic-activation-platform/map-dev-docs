# Ingestor — Technical-Agent Admission Concept

**Version:** 0.4

**Date:** 2026-12-18

**Status:** Exploratory concept; not an active design specification or implementation authorization

## Reading boundary

This document preserves branch 89's technical-agent admission proposal, reconciled
with the active [Agent Spaces design](../../agent-spaces/agent-spaces-design-spec.md),
[Client Security design](../../security/map-client-security-design-spec.md),
[Holon Evolution contract](../../architecture/holon-evolution-design-spec.md) and
[transaction semantics](../../transactions/transactions-design-spec.md).
Those specifications govern identity, sovereignty, authority, binding and Commit.
The [decision register](#10-open-design-decisions) identifies the remaining
Ingestor questions; it does not reopen settled core policies.

The proposed sequence and outcomes below express intent, not implemented APIs,
schema declarations, a selected cryptographic protocol or a new runtime ingress.
Admission is a future capability beyond initial constitution/compatible Open.
It neither broadens CS-L1/AS2 nor depends on the unfinished Module or Participation
concepts becoming runtime types.

## Delivered foundations versus the proposed capability

The December 18 source review inspected map-holons main `d7bc24d2c` against the
then-current Dev Docs contracts.
The inspected schema/runtime roots contain no Ingestor admission implementation
or TechnicalAgent/HolochainAgent/HasRoleIn declarations matching this proposal.
This is source inspection, not a runtime admission or security test.

| Foundation | Current boundary |
| --- | --- |
| Agent Spaces schema and constitution/Open engineering paths | [#871](https://github.com/evomimic/map-holons/pull/871), [#878](https://github.com/evomimic/map-holons/pull/878) and [#880](https://github.com/evomimic/map-holons/pull/880) provide reusable foundations; they do not enroll additional technical agents. |
| Stable Space and local persistence safety | [#910](https://github.com/evomimic/map-holons/pull/910) delivers keyless non-versionable Space, fixed-association/lifecycle safety and atomic local Commit. None establishes distributed admission or new operational authority. |
| Resolution and hybrid navigation | [#904](https://github.com/evomimic/map-holons/pull/904) delivers the standalone resolution foundation. Remaining #897/#898 preparation/activation belongs to its owning track, not an Ingestor-specific resolver. |
| Authorization and lifecycle acceptance | Existing engineering-profile checks are reusable evidence; AS2 #870 and CS-L1 #872 remain separate open work. Initial constitution is not approval of general technical-agent admission. |

At that December 18 baseline, PersonAgent was still name-keyed despite the approved
keyless target. That observation is historical: the
[Agent Spaces completion record](../../agent-spaces/agent-spaces-q4-2026-closeout.md#december-24-runtime-delivery-completion)
records the nameless/keyless implementation and runtime PR #922's December 24 merge,
closing #917. This documentation correction does not repeat the runtime inspection.
Completed constitution work does not deliver technical-agent admission or close
the broader AS2/Client Security gates. Merging this concept preserves the proposal
and its decision register; it resolves none of D1–D8 and authorizes no
implementation, schema activation, credentials, new ingress or deployment.

## 1. Purpose

Ingestor is proposed as a MAP Dancer for securely admitting additional technical Holochain agents into an existing sovereign Agent's I-Space. No Ingestor runtime or admission API is established by this concept.

Its purpose is specifically **technical-agent admission**, not generalized AgentSpace membership management.

The initial motivating use case is a PersonAgent extending its operational capabilities by admitting additional Holochain agents running on laptops, phones, or headless computing appliances.

Ingestor must reuse MAP's existing Agent Spaces ontology, shared security architecture, and Holochain infrastructure.

## 2. Architectural foundations

### 2.1 Holarchy of agency

MAP distinguishes sovereign BioSocialAgents from technical agents.

A PersonAgent is a BioSocialAgent representing a person's digital extension in MAP. It is distinct from an ordinary Person domain holon.

A PersonAgent has exactly one HolonSpace as its interior, established through `HasInterior`.

The PersonAgent is the sovereign whole, not another technical subagent admitted by Ingestor. Its holon remains homed in that interior under the ordinary OwnedBy/Owns contract; this distinction does not exclude it from persisted ownership membership.

The proposal describes two relational perspectives on that HolonSpace:

- The PersonAgent's I-Space, from the perspective of the sovereign whole.
- The shared We-Space of the Holochain subagents participating in its DHT.

These are proposed relational perspectives on the same HolonSpace, not a request to create separate DHTs. Their technical-participation representation remains open under D1.

A HolochainAgent is a technical agent identified by its Holochain `AgentPubKey`. It is distinct from the sovereign PersonAgent and from the physical device or installation hosting it.

### 2.2 Technical authorship versus sovereign authority

Holochain provides cryptographic authorship and DHT participation.

MAP introduces a holarchy of agency in which technical subagents operate within the interior of higher-level sovereign Agents.

Admitting a HolochainAgent into an AgentSpace:

- Establishes its authorized technical participation.
- Does not create another PersonAgent.
- Does not transfer sovereignty.
- Does not inherently authorize every operation within the space.
- Does not grant authority to enter Agreements on behalf of the sovereign Agent.

Technical authorship, semantic participation, operational authorization, and sovereignty remain distinct.

### 2.3 AgentSpace ontology

The Agent Spaces AS1 work establishes the foundational Agent and AgentSpace ontology.

Our architectural understanding is that Agent participation in spaces is mediated through roles, conceptually expressed through relationships such as `HasRoleIn`.

The accepted minimal hierarchy is HolonType → Agent (abstract) → BioSocialAgent
(abstract) → PersonAgent (concrete). HolochainAgent is a technical runtime concept;
AS1 does not establish a TechnicalAgent subtype or a first-class HolochainAgent
HolonType. HasRoleIn is conceptual, not a confirmed relationship identifier.
Technical participation representation and its exact descriptors remain D1;
the accepted sovereign hierarchy is not an open Ingestor decision.

**Design constraint:** Ingestor must reuse the existing Agent Spaces ontology. It must not introduce a parallel Membership holon, membership relationship, or role framework unless verification identifies a concrete deficiency.

Do not treat conceptual relationship names as confirmed schema identifiers.

### 2.4 Stable Space, hybrid binding and scoped identity

The existing acquired HolonSpace retains its non-versionable identity. HasInterior
is the declared definitional Version-bound association to that Space; the derived
IsInteriorOf is Lineage-bound to the sovereign Agent root under fixed-association
continuity. OwnedBy/Owns retain their own Version/Lineage contract. Enrollment
neither reconstitutes the Agent, creates a successor Space nor transfers those
fixed associations. Descriptive SpaceProfile evolution is separate from admission.

A candidate AgentPubKey is a cryptographic identity, not a MAP HolonReference or
an unqualified LocalId. If represented holonically, its identifiers must retain
the authoritative Space and reference-layer context. Do not interpret an identifier
received from a different installation as local to the approving runtime.
LineageReference remains a standalone discovery/resolution handle; exact returned
references remain pinned. Use the admitted utilization context and required fresh
authority evidence, not a retained display selection, to approve admission.

The baseline's Version/Lineage anchors and exact-source evidence apply to any
future participation descriptors. They do not determine their missing endpoint,
duplicate, definitional or binding policies. Mutable participation must not be
assigned shared-root inverse semantics merely by analogy with fixed sovereignty.
D1/D2 must define the actual representation before such declarations exist.


## 3. Scope

### 3.1 Ingestor responsibilities

Ingestor orchestrates the admission of a new technical Holochain agent into an existing AgentSpace.

Its responsibilities are:

1. Initiate a technical-agent enrollment session.
2. Establish the prospective agent's cryptographic identity.
3. Coordinate secure pairing with an authorized existing participant.
4. Support human verification of the pairing.
5. Obtain and verify admission authorization for the specific agent and AgentSpace.
6. Coordinate the Holochain operations required for participation in the existing DHT.
7. Establish the appropriate MAP semantic participation representation using the existing Agent Spaces ontology.
8. Confirm successful admission or report incomplete and failed outcomes.

Ingestor invokes shared security, persistence, and Holochain capabilities rather than independently implementing competing mechanisms.

### 3.2 Explicit exclusions

Ingestor does not own:

- General AgentSpace membership inspection.
- Ongoing role management.
- General membership suspension or removal.
- Revocation or recovery administration.
- BioSocialAgent admission through Promise Weaves and Agreements.
- General AgentSpace governance.
- Persona management.
- Cross-space identity elevation.
- Sovereign constitution of new AgentSpaces.

General participation inspection and management belong to Space Manager or the corresponding shared AgentSpace management capabilities.

Ingestor may display admission results and provide navigation to Space Manager without assuming ownership of ongoing membership management.

## 4. Specialized admission mechanisms

The Agent Spaces architecture anticipates different participation-establishment mechanisms. Ingestor proposes one technical-agent pathway; it does not claim these mechanisms are delivered.

### Technical agents

Ingestor would establish technical Holochain-agent participation through an approved pairing/admission mechanism and DHT provisioning after the relevant decisions are resolved.

### BioSocialAgents

BioSocialAgent participation is established through Promise Weaves, Agreements, and applicable governance processes.

These mechanisms are distinct and must not be conflated.

Once participation is established, however, the resulting relationships should be discoverable through the shared AgentSpace ontology.

**Architectural principle: Admission mechanisms may be specialized by agent kind, while ongoing participation management is generalized across agent kinds.**

## 5. Secure pairing model

### 5.1 Candidate identity

The prospective Holochain agent generates or selects its cryptographic keypair.

The cryptographic identity being admitted is its Holochain `AgentPubKey`, qualified by the intended Space/DNA and admission context. The same key does not imply identical participation rights across contexts; a device name, installation identifier or network address is not the admitted identity.

The candidate must demonstrate possession of the corresponding private key.

### 5.2 Pairing protocol

One candidate is interactive, cryptographically key-bound pairing. The choice of protocol and credential model remains open under D4; this comparison does not select or approve a mechanism.

The proposed sequence is:

1. The prospective Holochain agent initiates enrollment.
2. An existing authorized installation establishes a pairing session with the candidate.
3. The endpoints perform a vetted cryptographic key exchange and appropriate key-possession verification.
4. Both independently derive a Short Authentication String (SAS) bound to the pairing transcript.
5. The human operator compares the SAS values through trusted interfaces.
6. Pairing is confirmed only when the values match.
7. Admission authorization is evaluated for the specific candidate public key and target AgentSpace.
8. Authorized DHT provisioning and semantic participation establishment proceed.

The SAS mechanism and this ordering are proposed design direction, not a finalized cryptographic protocol. Client Security must select and review the actual protocol; this sketch is not cryptographic implementation guidance.

The eventual protocol must address mutual authentication, transcript binding, freshness, replay resistance, verification strength, and attempt limiting.

Successful pairing establishes confidence in the intended cryptographic endpoint. It does not independently grant admission authority.

### 5.3 Admission authorization

Before admission is committed, the trusted authorization mechanism must verify:

- Candidate Holochain identity.
- Target AgentSpace.
- Authority of the approving participant.
- Scope of the requested admission.
- Freshness and validity of the pairing session.

A supplied `AgentPubKey`, Space identifier, or approval flag is not sufficient authorization evidence.

Authorization must be enforced at the appropriate trusted backend boundaries, including relevant conductor and coordinator entrypoints.

## 6. Graphical and headless interfaces

The pairing protocol must be independent of its user interface.

### Graphical experience

An authorized MAP installation presents the candidate identity, pairing verification information, admission approval, and completion outcome.

### Headless experience

A headless appliance must support admission through a command-line interface, including operation over SSH.

The interface can display the same SAS as the graphical client.

Illustrative output (neither the digit count nor this format chooses verification strength):

    Verification code: 482 917

    Compare this code with Ingestor
    on your authorized MAP installation.

SSH authentication protects access to the appliance but does not substitute for the pairing protocol.

No camera, QR code, browser, or graphical desktop is required.

QR codes may be offered as an optional discovery or information-transfer mechanism, not as independent admission authority.

## 7. Admission completion

Admission involves distinct but related outcomes.

### 7.1 Holochain participation

The candidate becomes a participating Holochain agent in the intended existing DHT.

The precise provisioning operations must be verified against the deployed Holochain version.

D6 must distinguish installation, cell/author and source-chain setup, DNA/network
identity and any applicable membrane/admission mechanism. Installing another hApp,
starting a conductor, network reachability or possession of an AgentPubKey alone
does not establish authorized participation in the intended existing DHT. This
concept selects none of those mechanisms and does not provision another sovereign
HolonSpace. It also makes no cross-device key/source-chain migration promise.

### 7.2 MAP semantic participation

The candidate's participation is represented through the established Agent Spaces ontology.

The representation must preserve the distinction between:

- Cryptographic Holochain identity.
- Technical-agent identity, where modeled.
- Hosting device or installation.
- Role-mediated participation in the AgentSpace.
- Operation-specific authorization.

### 7.3 Completion and failure

The design must define when admission is complete and how to handle:

- Interrupted pairing.
- Failed authorization.
- Partial DHT provisioning.
- Failed semantic participation persistence.
- Duplicate or replayed admission requests.
- Divergence between technical DHT participation and MAP semantic participation.

The system must not report successful authorized admission when required completion conditions have not been satisfied.

MAP semantic writes use existing pre-Commit assessment and atomic local Commit.
Complete publishes the local write set; Rejected writes nothing. A verified abort
rolls back the whole local attempt and retains available host pre-call work for
supported correction/resubmission, without provisional guest progress or a saved
prefix to resume. OutcomeUnknown fences mutation and replay. Response loss or an
absent inverse does not authorize another Agent/participation identity or prove a
safely fresh enrollment. Preserve one staged candidate per exact saved source
within its transaction.

Those outcomes describe MAP writes, not atomic completion of pairing, remote
installation, DHT participation and semantic records as one distributed operation.
D7 must define which evidence proves completion and which continuation or refusal
is supported at each boundary. Atomic local rollback does not supply cross-system
rollback or recovery. No compensating deletion,
distributed transaction engine or new durable admission journal is selected.
Ordinary committed semantic state requires no later mandatory Recognized stage.
Current operation authorization remains separate from pairing and domain completion.

Recovery and consistency mechanisms should reuse shared infrastructure.

## 8. Ownership boundaries

| Concern | Owning capability |
|---|---|
| Technical-agent admission orchestration | Ingestor |
| Agent hierarchy and participation ontology | Agent Spaces |
| Authentication, authorization, credentials | Client Security |
| Cryptographic authorship and DHT participation | Holochain infrastructure |
| General membership inspection and management | Space Manager |
| BioSocialAgent participation and commitments | Promise Weaves / Agreements |
| Durable state changes and recovery | Shared Transactions / Persistence |
| Cross-space sovereign identity transitions | TrustChannel and Persona architecture |

Ingestor must not create competing implementations of these responsibilities.

## 9. Relationship to Client Security

Client Security owns the shared security mechanisms that Ingestor consumes.

Ingestor requires secure admission authorization but does not define an independent authentication framework or general policy engine.

The CS-L1 contract is narrowly scoped to initial local constitution and the bounded AS2 lifecycle; its remaining implementation and acceptance work is not completed by this concept.

General Dancer authorization, multi-device continuity, and broader delegation capabilities remain separately scoped.

**Ingestor must not silently expand CS-L1 or AS2.**

Its eventual implementation requires an explicitly defined security capability sufficient to authorize and enforce technical-agent admission.

Holochain technical invocation rights must not be confused with MAP semantic authority.

## 10. Open design decisions

The register distinguishes accepted constraints from the unresolved capability.
These decisions belong to Ingestor and its named shared owners; they are not new
gates on initial constitution, the hybrid baseline or ordered collections.

| ID | Open decision | Fixed baseline / boundary | Owning design |
| --- | --- | --- | --- |
| D1 | **Open:** Technical-agent and role-mediated participation representation: first-class holon or runtime identity, semantic records, endpoint and relationship policies | Reuse Agent → BioSocialAgent → PersonAgent. No TechnicalAgent/HolochainAgent type or concrete HasRoleIn schema is established by AS1; fixed sovereignty is not technical membership. | Agent Spaces; Ingestor supplies the required admission effects. |
| D2 | **Open:** Binding candidate AgentPubKey to the target Space/DNA, pairing transcript and any MAP representation, including duplicate detection and identifier transport | Keep key, sovereign identity, device, cell and Space-qualified holon identity distinct. Preserve exact Version/Lineage anchors and pinned references; no new meaning for a bare LocalId. | Shared identity/reference and Agent Spaces owners. |
| D3 | **Open:** Which participant may approve; scoped authority, credential handling, enforcement boundaries and current-authority verification | Pairing, supplied keys and approval flags grant no authority. No bootstrap reopening, sovereignty transfer or implicit grant of all operations. | Client Security beyond its bounded CS-L1 scope. |
| D4 | **Open:** Vetted pairing protocol, authentication, SAS strength/UI trust, freshness, replay/attempt handling and transcript/key/target binding | The SAS sketch is illustrative. SSH/QR transport does not substitute for cryptographic pairing or authorize admission. | Client Security / cryptographic protocol review. |
| D5 | **Open:** Authorized enrollment endpoint discovery for local and remote candidates, privacy and authenticated endpoint selection | Discovery and reachability confer no admission authority; no general inter-Space TrustChannel protocol is inferred. | Shared runtime/network and security owners. |
| D6 | **Open:** Version-specific same-DHT participation: cell/source-chain setup, exact DNA/network context and applicable membrane/admission mechanism | Existing acquired Space identity is preserved. Extra installation is not another sovereign Space or proof of authorized DHT participation; identity migration is not promised. | Holochain integration and Client Security. |
| D7 | **Open:** Completion evidence, sequencing, duplicate/replay/lost-response behavior, partial provisioning/semantic divergence and supported continuation/refusal | Consume atomic local Commit, verified-abort host-work retry and non-retryable OutcomeUnknown. Preserve write authority; local rollback does not imply cross-system atomicity/recovery, new Commit semantics or mandatory post-Commit recognition. | Ingestor defines domain completion; shared security/runtime/persistence own mechanisms. |
| D8 | **Open:** Smallest useful admission slice and its actual-boundary evidence, including graphical/headless scope | No implementation is authorized here. It must not expand AS2/CS-L1, general membership administration, credential recovery or multi-Space infrastructure. | Ingestor plan after applicable decisions are resolved. |

Any participation model must also respect fixed Home Space and EU affiliation.
A release, role assignment or enrollment record cannot transfer a persisted
lineage to a different Space or EU, or affiliate a previously Unaffiliated root.
The admitted configuration and authority context must be explicit where version
selection affects a supporting definition; no parallel selector is introduced.

## 11. Target acceptance outcomes

A future implementation should demonstrate that:

1. An authorized participant can initiate technical-agent admission into an existing acquired AgentSpace.
2. A prospective Holochain agent can complete cryptographically authenticated pairing.
3. Both graphical and headless interfaces use the same admission protocol.
4. Unauthorized candidates cannot obtain valid admission.
5. Admission authorization is bound to the candidate's public key and the target AgentSpace.
6. The candidate participates in the intended existing Holochain DHT.
7. Semantic participation is established using the existing Agent Spaces ontology.
8. Admission does not confer sovereignty or unrestricted operational authority.
9. Interrupted or failed admission does not silently produce an unauthorized successful participant.
10. The admitted agent is subsequently discoverable through general AgentSpace management capabilities.

These are candidate outcomes for a future implementation after applicable D1–D8 decisions are resolved. They are not evidence of delivered functionality, approval of a pairing protocol or a requirement to complete the capability in this documentation PR.

## 12. Governing principle

**Ingestor proposes a specialized technical-agent admission Dancer for MAP AgentSpaces.**

It would establish the participation of additional Holochain agents within an existing sovereign Agent's interior under the eventually approved admission contract.

It reuses the Agent Spaces ontology, MAP Client Security, Holochain infrastructure, and shared persistence capabilities.

It does not own generalized membership management.

## 13. Next design activity

Before implementation planning:

1. Reuse the settled AS1 hierarchy and decide the missing technical participation representation (D1/D2).
2. Verify Holochain multi-agent DHT provisioning mechanisms.
3. Identify the security capabilities required beyond CS-L1.
4. Select the cryptographic pairing protocol.
5. Define the minimum admission completion and recovery contract.

Do not begin implementation or introduce new ontology solely on the basis of this concept specification.
