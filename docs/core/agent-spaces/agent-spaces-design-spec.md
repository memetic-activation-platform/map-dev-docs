# MAP Agent Spaces — Reconciled Design Specification

**Version:** 0.14 (fresh reset through system Trash)

**Date:** 2027-01-01

**Project:** MAP / Agent Spaces
**Status:** Design direction with explicit implementation gates; not a claim of implemented behavior

## 1. Purpose, scope, and architectural narrative

MAP is **Person-Centric rather than App-Centric**. Instead of people occupying application-owned environments, BioSocialAgents acquire sovereign digital interiors, within which application-like software Agents—**Dancers**—operate under delegated authority. This arrangement is grounded in Holochain: HolochainAgents provide cryptographic authorship and the computational means to provision and operate MAP HolonSpaces. A HolochainAgent exists before any MAP PersonAgent identity or sovereign AgentSpace has been established.

A **HolonSpace** is a bounded home for holons and an environment for interaction, not an Agent. Agents exercise agency and participate in We-Spaces; spaces provide environments rather than acting as Agents. An initially unclaimed HolonSpace can be provisioned and made operational under constrained bootstrap authority. Identity and authorization evidence for an existing human being is prepared before the PersonAgent is created and acquires that HolonSpace in one atomic MAP transaction. **AgentSpace is the relational role of that HolonSpace after acquisition, not a separate HolonType or a wrapper.** The HolonSpace retains its identity and home-space semantics. After acquisition, the PersonAgent can authorize Dancers within the AgentSpace. Dancers neither create sovereignty nor become independent Agreement parties.

The conceptual progression is:

**HolochainAgent → operational unclaimed HolonSpace → prepared identity and authorization evidence → atomic BioSocialAgent creation and acquisition → sovereign AgentSpace → delegated operational Dancers.**

**Agents are wholes that act and parts that participate. I-Spaces provide their sovereign interiors; We-Spaces provide environments for their participation.** A HolonSpace may support interaction and collective emergence as a We-Space; when a legitimately constituted collective BioSocialAgent acquires it, it becomes that Agent's I-Space without ceasing to function as a We-Space.

This specification reconciles the earlier Agent Spaces design draft (2026-11-04), the Agent Spaces implementation plan (2026-11-09), and the bootstrap/acquisition design (2026-11-10). It supersedes the earlier proposed `AgentSpace extends HolonSpace; ISpace extends AgentSpace; WeSpace extends AgentSpace` inheritance hierarchy. It retains the earlier specifications' Persona, participation, privacy, collective agency, and DAHN ownership requirements.

**Scope:** Agent/space ontology, I-Space and We-Space roles, Holochain grounding, CoreSchema access, onboarding and acquisition, authorization, ownership, contextual identity, Agreement eligibility, Dancers, persistence, and staged delivery boundaries. Detailed authentication protocols, TrustChannel transport, full Promise Weave, collective governance, and multi-AgentSpace runtime infrastructure remain separate design work. The initial personal lifecycle covers provisioning, constitution and compatible Open. Upgrade, DHT migration and rehabilitation of incompatible Spaces retain a separate future design boundary (§6.7); retaining an incompatible store does not provide recovery.

**Normative language:** MUST and MUST NOT state target design invariants. Proposed names and deferred capabilities are not implemented contracts until their owning schema/design decisions are approved. An unclaimed HolonSpace may be provisioned before its sovereign association exists. This does not relax the complete-interior requirement for any BioSocialAgent admitted as committed state.

## 2. Foundational ontology

### 2.1 Holon and HolonSpace

A Holon is MAP's general representational unit at any scale. A Holon does not imply an Agent or AgentSpace. A **HolonSpace** is the foundational bounded container for holons and relationships, and the authoritative home of its locally stewarded holons. Each holon has **exactly one Home Space**. References, remote representations, and permissible immutable runtime caches do not transfer authoritative ownership.

Core HolonSpace capabilities—query, validation, transactions, recognition, navigation, and references—MUST remain usable without an associated BioSocialAgent. A HolonSpace may be provisioned before sovereign acquisition; its identity MUST persist through acquisition and restart.

HolonSpace is non-versionable, keyless and free of domain properties, including inherited
properties. It retains one saved identity. Descriptive content belongs to an optional
versionable SpaceProfile, reusing Core DisplayName.PropertyType and Description.PropertyType.
Both values are required whenever a profile exists; the profile itself may be absent. Their
string values are ordinary versioned content, not the Space's identity. The existing shared
PropertyTypes retain their requiredness; no per-use override or new Name PropertyType is introduced.
SpaceProfile instances select Canonical.NoneRule and carry no Key. Discover them through
HasSpaceProfile. DisplayName is descriptive content; this does not define BioSocialAgent-scoped
We-Space membership keys or an Agreement's shared public name, whose naming contract is separate.
Its fixed ExactlyOne ProfileOfSpace points to the saved Space; the Lineage-bound
HasSpaceProfile inverse is ZeroOrOne after resolving distinct profile lineages.
General retraction, prospective cardinality and deletion rules govern absence/replacement;
no profile-specific reservation or history cleanup is introduced. Presentation can derive a
personal label without storing properties on the Space.

### 2.2 Agent and kinds of agency

**An Agent is anything capable of sensing and responding to its environment.** Agency alone does not establish sovereignty, moral responsibility, or authority to undertake commitments. Agent is a first-class MAP semantic concept, but the complete taxonomy is not a prerequisite for initial delivery.

**HolochainAgent.** A cryptographically identified Holochain participant, signified by an `AgentPubKey`, with access to computational, storage, and communication resources. HolochainAgents author source-chain actions and provide the technical substrate for MAP operations. They do not thereby become sovereign BioSocialAgents or eligible Agreement parties. Whether HolochainAgents require first-class MAP holon representations is deferred; the runtime concept must not be mistaken for an already-declared MAP HolonType.

A HolochainAgent is identified by its AgentPubKey, not by a physical computing device. Its cryptographic identity is not inherently hardware-bound, although key generation and custody may depend on device-associated cryptographic material. Continuity of identity across execution environments requires preservation or recovery of the relevant key material and compatible Holochain source-chain state. MAP MUST NOT presume that such migration is automatically supported.

**BioSocialAgent.** An Agent whose agency is grounded in biological and social life, including PersonAgents and appropriately constituted collective Agents (such as communities, organizations, commons, and bioregions). Every committed BioSocialAgent MUST have exactly one sovereign interior through the constitutive relationship; incomplete construction is permitted only in uncommitted state. Positive Agreement-party eligibility, especially for collective representation, requires explicit rules; classification alone does not authorize any particular commitment.

**PersonAgent.** A BioSocialAgent constituting a human being's digital extension in MAP. A PersonAgent is a durable MAP Agent that inherits BioSocialAgent's mandatory sovereign interior; it may participate in We-Spaces and undertake authorized commitments. It is neither the human being nor a digital twin or descriptive profile.

**Person.** An ordinary domain holon containing information about a person. Person is **not** an Agent subtype, sovereign principal, or Agreement party by virtue of that informational role. A Person holon may be associated with a PersonAgent, but no mandatory Person–PersonAgent association is established here. The human being exists independently of MAP; onboarding establishes the PersonAgent's digital presence, not a second human being.

**Dancer.** An application-like software Agent participating in a HolonSpace's We-Space aspect. Operational execution requires acquired sovereignty, applicable membership/role authority and a runtime context ready for that Dance, not authority inferred from Holochain authorship. Dancer definitions, descriptors, implementation artifacts, and deployable packages MAY exist before sovereign acquisition and may be loaded into an unclaimed HolonSpace. Their availability confers no operational authority. Operational Dancers cannot acquire AgentSpaces or sign MAP Agreements as accountable parties. They execute within an AgentSpace without another hApp or DHT. The retired term *Organ* is not used.

Other technical agents or computing-node representations may be modeled as needed, without creating a sovereign I-Space for each. No `proto-Agent`, universal `MoralAgent` subtype, or complete Agent inheritance tree is required for the first milestone.

### 2.2.1 Approved minimal schema and package

The minimal descriptor lineage is HolonType → **Agent (abstract)** → **BioSocialAgent (abstract)** → **PersonAgent (concrete)**. These are ordinary HolonType descriptors described through the existing MetaHolonType conventions, with one Extends parent each. Agent and BioSocialAgent introduce no additional scalar properties. BioSocialAgent licenses HasInterior; PersonAgent inherits it. Do not introduce another TypeKind anchor, a Person domain type, technical/collective taxonomy, or reparent Dancer in AS1.

The owning non-Core package is **MAP Agent Spaces Schema v0.1.0**, authored at `schema-src/agent-spaces/schema.tdl`. It depends directly on **MAP Core Schema only**. Core MUST NOT depend on Agent Spaces. The package contains the three HolonTypes, FirstName/MiddleName/LastName PropertyTypes, both sovereign relationship descriptors and an inactive name FormatRule retained from the earlier key proposal. Existing TDL, describing-type, key, dependency and import conventions apply; configured post-Core imports load the package before its consumers, without requiring sovereign acquisition.

The target repeat-import policy is identical-version identity reuse without duplicate logical definitions; changed content and version changes require explicit handling. Current create-based imports do not establish that policy. Until shared loader reconciliation is delivered, a repeated create import may be explicitly rejected without duplicate publication; this is a documented interim limitation, not successful idempotency or an upgrade protocol. The implementation plan owns the bounded delivery/evidence contract.

### 2.2.2 Approved PersonAgent name and key contract

PersonAgent licenses optional `FirstName`, `MiddleName` and `LastName` string properties. All three may be absent, including at initial constitution. These name-property descriptors belong to the Agent Spaces extension and are not required on Agent or BioSocialAgent.

PersonAgent instances select **`Canonical.NoneRule`**, an instance of `NoneRule.KeyRuleType`,
and carry no `Key` property. This supersedes the name-derived key contract for the current Agent Spaces milestone. Names remain ordinary descriptive properties: omitted names remain absent, and supplied strings retain their exact values, including empty strings and whitespace. No placeholder name, normalization or nonempty-string constraint is introduced. Initial setup collects no names; later PersonAgent profile management may edit these properties independently of Agent lineage and Space identity. Optional FirstName personalization is not part of initial setup.

Durable identity is the PersonAgent lineage, independent of names. Discovery of the sovereign principal uses the committed `IsInteriorOf` association and bound references/IDs, not name-key lookup. Keylessness does not replace the Home Space, sovereign-continuity, cardinality or authorization requirements.

Shared key composition in map-holons #868 and map-dev-docs #87 remains independently owned and is not a prerequisite for creating a keyless PersonAgent. The existing `PersonAgentName.FormatRule` may remain as inactive schema content; it does not govern PersonAgent instances. A future decision may adopt name-derived keys after the shared composer exists. No deployed persistent-DHT compatibility obligation currently requires a key migration protocol; retained local test state is handled explicitly without silently changing or resetting it.

### 2.3 AgentSpace and the sovereign interior

**AgentSpace is the relational role of a HolonSpace serving as the sovereign interior of a BioSocialAgent.** It is not the Agent, does not independently exercise agency, and is neither a new HolonType nor a wrapper. Acquisition preserves the existing HolonSpace's identity, type, and preexisting holons.

The constitutive association is conceptually:

**BioSocialAgent — HasInterior → HolonSpace** (inverse: **IsInteriorOf**).

**Approved relationship direction and definitional status:** `HasInterior` is the declared, definitional relationship from BioSocialAgent to HolonSpace. `IsInteriorOf` is its derived, non-definitional inverse from HolonSpace to BioSocialAgent. The constitutive definition belongs to the BioSocialAgent; a HolonSpace exists independently before acquisition. **Target bindings:** HasInterior is Version-bound to the saved Space; IsInteriorOf is Lineage-bound to the Agent root. The required association is fixed across every valid Agent successor, so one shared root membership resolves directly before cardinality. Core OwnedBy/Owns likewise use Version/Lineage, with additional historical key rows excluded from logical membership. **Approved collection policy:** both `HasInterior` and `IsInteriorOf` use `IsOrdered false` and `AllowsDuplicates false`. Neither singleton association has meaningful ordering, and duplicate occurrences are disallowed. **Approved deletion policy:** `HasInterior` uses `DeletionSemantic Block`; `IsInteriorOf` uses `DeletionSemantic Allow`. These relationship policies do not replace other applicable deletion constraints or decide explicit association removal, transfer, or decommissioning. **Approved membership cache policy under the current schema:** `IsInteriorOf` uses `MembershipCacheMaxAgeMillis 86400000` (24 hours), reflecting the expected stability of sovereign membership. Definitional `HasInterior` omits MembershipCacheMaxAgeMillis: its membership is immutable for a given source version. Operations requiring fresh inverse membership use the existing fresh-read mechanism; authorization and Commit validation must establish authoritative validity rather than relying on potentially stale membership.

**Related cache-policy proposal (separate from D1):** replace per-relationship millisecond values with a declarative caching-class enum, with runtime-configurable durations for its variants. The enum, configuration scope and migration contract require separate design; this proposal does not change the current schema contract or introduce expiry for definitional membership. **Approved enforcement and initial mutation restrictions:** cardinality, endpoint compatibility and Home Space correspondence MUST be expressed declaratively and enforced through the existing descriptor-aware validation and Commit machinery. Validation MUST include affected endpoints and inverse occurrences so a mutation cannot leave either endpoint invalid. AS2 MUST establish enforcement rejecting removal or replacement of an established sovereign association before constitution/acquisition is enabled. Authorized succession and decommissioning remain D13. Home Space correspondence enforcement and the general mechanism prohibiting cross-version sovereign replacement are deferred to AS2; their target invariants remain unchanged. AS1 uses conforming schema fixtures and MUST NOT claim those fixtures prove either enforcement. Shared relationship conformance follows Capability 4; unavailable enforcement is recorded as a delivery dependency, not an alternative ontology or an AgentSpace-specific validation bypass.

Their meaning and validity requirements are settled:

- Every committed BioSocialAgent MUST have exactly one sovereign HolonSpace.
- A HolonSpace MAY have zero or one sovereign BioSocialAgent, never multiple simultaneous sovereign Agents.
- Every BioSocialAgent MUST be homed in the HolonSpace that is its sovereign interior: its Home Space and HasInterior target identify the same HolonSpace.
- These requirements are inherited by PersonAgent and all legitimately constituted collective BioSocialAgent subtypes.
- A BioSocialAgent may be incomplete during uncommitted construction but MUST NOT become valid committed state without its interior association.
- A plain unclaimed HolonSpace is independently valid before any BioSocialAgent exists.
- Technical Agents, HolochainAgents, and Dancers do not inherit this requirement.

Home Space correspondence is a semantic identity invariant, not permission to change Core OwnedBy/Owns binding or to equate sovereignty with home-space stewardship. The relationship names, endpoint families, target bindings and continuity invariants are settled here; authoritative historical evidence, binding-aware mutation/traversal, enforcement delivery and authorized succession remain separate concerns.

### 2.3.1 Endpoint evolution and historical sovereign continuity

`IsDefinitional true` makes a change to the Agent's interior membership definitionally significant; it does not establish cardinality, prohibit replacement, or automatically rewrite referring holons when a target publishes a successor. Declared HasInterior identifies the exact stable Space; its Lineage-bound inverse identifies the continuing Agent lineage. Standalone LineageReference selects content without rewriting either relationship or establishing historical sovereignty.

HolonSpace retains its sole saved identity; Agent successors preserve their established exact
Space association. Their shared IsInteriorOf root membership remains at that Space. Ordinary
inverse navigation resolves the Agent lineage, whose required association is invariant.
Neither effective absence nor stale cached membership proves that the Space was never acquired.
Agent lineage continuity and historical acquisition remain independent of content selection.

Two historical invariants apply after completed acquisition:

- **Agent interior continuity:** ordinary mutation cannot remove the established interior association of an Agent lineage or replace its HolonSpace lineage.
- **HolonSpace sovereign continuity:** ordinary mutation cannot establish `HasInterior` from another Agent lineage to a HolonSpace lineage that already has an established sovereign association. This is assessed from the new declared occurrence and its affected endpoints, not by independently assigning `IsInteriorOf`.

Cardinality, definitional status and target binding are each necessary parts of the relationship contract, but none substitutes for historical assessment. Multiple versions of one Agent are one sovereign lineage. Prospective omission, stale caches, current-head selection, rekeying and runtime closure cannot erase an established association. Committed IsInteriorOf establishes acquisition under §6.1; its authoritative lineage/history lookup and deterministic retry mechanics remain shared D1/D4 implementation gates. No separate completion artifact is required. Atomic Commit outcomes follow §6.2: confirmed abort permits retained host-work retry; unknown publication permits neither retry nor competing acquisition and is not completed onboarding. General recovery remains open and deferred.

Prefer configured constraints through the existing descriptor attachment and shared Commit-validation architecture. A reusable historical relationship constraint may be appropriate, but its directional obligations, evidence inputs, extension dispatch and affected-endpoint scheduling require design before activation. A declaration alone supplies neither an evaluator nor concurrency safety. Do not introduce an Agent Spaces-specific validator or a new semantics-driving relationship property merely to name the invariant. Authorized succession and decommissioning remain separately governed.

### 2.4 I-Space, We-Space, and holonic participation

**I-Space** denotes a HolonSpace as the sovereign interior of exactly one BioSocialAgent. It supports the Agent's internal organization, information, resources, and operational Dancers; it does not exercise the Agent's agency.

**We-Space** denotes a HolonSpace as a shared environment for interaction and coordination among participating Agents. A HolonSpace can provide this context without a sovereign BioSocialAgent. An unclaimed HolonSpace may therefore function as a We-Space, subject to its applicable bootstrap/admission authority.

**I-Space and We-Space are complementary, potentially simultaneous aspects of the same HolonSpace.** Acquisition adds the I-Space aspect without removing the shared-context capacity. Neither aspect requires a separate HolonType, aspect holon, wrapper, or replacement space merely to distinguish its meaning.

The conceptual participation contract is **Agent — HasRoleIn → We-Space**. An Agent may participate in zero or more We-Spaces. The participating entity is the Agent, not its I-Space. Participation does not move its sovereign interior, merge spaces, or transfer authoritative Home Space ownership.

**Holonic whole/part duality belongs to the Agent:** a BioSocialAgent is a whole with a sovereign interior and may participate as a part in larger holonic structures. Its I-Space provides its interior; We-Spaces provide environments for participation.

A shared We-Space does not automatically constitute a collective Agent. Collective membership, We-Space participation, emergence of organization, legitimate collective constitution, and sovereign acquisition remain distinct. A guest can participate without becoming a constituent member; a collective Agent can itself participate in other We-Spaces.

### 2.5 Collective emergence in an existing We-Space

Agents may interact, coordinate, and self-organize within an unclaimed HolonSpace functioning as a We-Space. If a collective is legitimately constituted as a BioSocialAgent, its creation and authorized acquisition of that same space occur in one atomic MAP transaction. The collective Agent is distinct from the space and is homed in it.

The space becomes the collective's sovereign I-Space **without ceasing to be its participants' We-Space**, preserving its identity and existing holons. Emergence is a developmental process, not a mandatory persistent sovereignty state. No Emergent state is prescribed.

HasRoleIn is a conceptual name, not a finalized simple-edge or Role schema. Qualified participation may be needed for status, roles, Agreements, admission, and authorization. Detailed shared-context representation, collective constitution, and governance remain deferred; the ontology supports this pathway without requiring their implementation for the first personal deployment.

## 3. Identity, Personas, and accountable agency

### 3.1 Distinct identities

| Identity | Meaning | Not equivalent to |
| --- | --- | --- |
| Holochain `AgentPubKey` | Cryptographic Holochain author | PersonAgent, device, sovereign MAP principal |
| MAP Agent identity | Durable semantic identity of a represented Agent | Holochain key or account |
| Persona | Cryptographically backed contextual identity presented by an Agent | Agent, Profile, universally public Agent mapping |
| HolonSpace identity | Persistent identity of a bounded authoritative space | Its sovereign Agent or conductor |
| Installation / conductor / device | Deployment and execution infrastructure | MAP Agent or HolonSpace identity |

The active MAP Agent MUST NOT be inferred solely from a Holochain key, process, host, account, Persona, subject Home Space, or caller-supplied ID. Runtime context must explicitly resolve the authorized principal and applicable space.

### 3.2 Personas and Profiles

A Persona is a cryptographically backed identity through which an Agent presents itself in a participation context; a keypair is the initial working model. An Agent may use multiple Personas, and a Persona may be reused across Agreements and Promise Weaves to expose intended continuity. A new Persona per Agreement is not required. A Profile describes an identity; it is not the Persona or the Agent.

The Agent-to-Persona mapping belongs within its interior context and MUST NOT become universally traversable merely because a Persona is externally visible. Persona reuse makes attribution possible but does not transfer trust or permissions automatically. A durable Persona independent of its current keys, key rotation/revocation, device use, selected proofs, and mapping to Holochain identity remain open design matters. No SSI standard, zero-knowledge system, or credential framework is imposed here.

### 3.3 Operational agency versus moral agency

Software Agents, AI models, and simulation models MUST NOT sign Agreements or be treated as accountable commitment parties. Cryptographic signing capability does not constitute moral authority or assent. Delegated software may execute activities in fulfillment of another Agent's commitments; records must distinguish the accountable principal, its representing Persona, the executing technical/software Agent, and the authority under which execution occurs.

Eligibility for PersonAgents, collective Agents, bioregions, and representatives requires explicit positive rules. Neither a generic Agent type nor possession of an I-Space, Persona, or signing key automatically establishes Agreement-party eligibility.

## 4. Collective identity, Agreements, and participation

A group can have both constituent PersonAgent identities and a distinct collective Agent identity. Recognizing a collective Agent is a constitutive modeling act, not proof that the group already possesses every capacity of a living social organism. A We-Space MUST NOT automatically generate collective identity, collective membership, or a sovereign I-Space.

Agreement participation is contextual. Roles belong to participation within an Agreement, not intrinsically to a Persona. A candidate `AgreementParticipation` holon may associate an Agreement, participating Persona, Roles, commitments, and authorizations; this is **proposed**, not a required type. The accountable Agent remains distinct from the Persona presented to counterparties and from software executing activities.

Promise Weave supports richer Agreement formation but is not a prerequisite for the first persistent AgentSpace. Detailed admission rules, representative authority, governance, and positive Agreement eligibility are later-stage design gates.

## 5. CoreSchema and Holochain foundation

### 5.1 Runtime boundaries

MAP retains its single **AgentSpace hApp architecture**, with the existing MAP DNA, target coordinator zome `holon_space`, integrity zome `holons_integrity`, Holochain EntryType `HolonNode`, and LinkType `SmartLink`. Current manifests still name the hApp `map-holons` and coordinator `holons`; the settled AgentSpace/holon_space rename is deferred implementation work (see the [architecture state note](agent-space-arch.md#holochain-naming-and-provisioned-spaces)). Semantic HolonTypes are descriptors, not additional Holochain EntryTypes. Independently provisioned spaces will correspond to distinct space/DHT contexts when multi-AgentSpace infrastructure is implemented. Dancers execute inside an AgentSpace without additional hApps/DHTs.

Every operation affecting authoritative distributed MAP state ultimately requires authorized HolochainAgent execution. The implementation MUST distinguish:

- **Principal:** MAP Agent whose authority governs an operation.
- **Executor:** component/Dancer performing the operation.
- **Author:** HolochainAgent whose key authors the Holochain action.

During bootstrap no sovereign BioSocialAgent principal has yet acquired the space; only narrowly scoped bootstrap authority is available. After acquisition, Dancer authority derives from We-Space membership and roles under the space's authority, not from Holochain authorship. The House Troupe comprises built-in Dancers conceptually provided by the MAP stewards. For the initial personal deployment, admitted House Troupe Dancers may perform the supported local operations and access information in their containing HolonSpace, subject to existing execution-environment boundaries and Client Security admission. This bounded policy requires neither fine-grained roles nor negotiated Dancer Agreements or TrustChannels. A caller-supplied Dancer name does not establish membership or authority.

Dancers use the existing hApp/DNA and executing cell: no additional hApps, DHTs, cells or cryptographic identities are created for them. Writes are authored by the executing cell's HolochainAgent. Existing Dance execution-context machinery owns placement; no parallel execution-context framework is prescribed. Holochain authorship is not MAP sovereign authorization.

### 5.2 CoreSchema availability and ownership

Every operational HolonSpace requires access to a compatible authoritative CoreSchema, but does not necessarily own its descriptors. All CoreSchema holons retain one authoritative Home Space. Locally cached immutable versions and external references do not constitute new authoritative copies.

**Initial single-space deployment:** provision one personal HolonSpace, bootstrap packaged CoreSchema locally and load Agent Spaces before constituting the PersonAgent and its sovereign interior. Locally created holons are homed in that space. Hosting CoreSchema does not require the personal space's display name or durable identity to be `MAP.CoreSchemaSpace`; its durable identity is independent of its Welcome-supplied or default display name. Existing code uses that bootstrap name/key; reconciling those assumptions belongs to AS2, preserving existing content and lineage rather than creating another space. Future local bootstrap versus authoritative remote CoreSchema sourcing is deployment configuration, not a Welcome question. Remote sourcing and a second DHT are outside AS1.

Acquisition preserves the keyless, domain-property-free Space identity. Mutable descriptive
state belongs to the optional versionable SpaceProfile. An Agent-derived label may be computed
for presentation without rewriting persistent Space properties or publishing a Space successor.

The existing CoreSchema bootstrap and readiness behavior MUST be preserved through the transition to sovereign acquisition. Concrete functions, repository touchpoints, and migration tasks belong in `agent-spaces-impl-plan.md`; this specification does not claim onboarding or acquisition is already implemented.

### 5.3 Future multi-AgentSpace CoreSchema access

Future independently provisioned HolonSpaces resolve the existing authoritative CoreSchema
instead of creating another authoritative graph. The source binding must identify the
stewarding Space, execution context and compatible schema/version basis. Read admission,
unavailable or ambiguous source behavior, and exact identity-preserving node and relationship
access must be explicit. Routing to a source does not grant write or sovereign authority there.

A trusted, locally configured source is a possible bounded deployment contract before general
network discovery. The initial connection cannot depend circularly on a PersonAgent in the new
Space, an ordinary Agreement or a preexisting general TrustChannel. The precise bootstrap
admission and transport remain open under their owning runtime/reference/security contracts;
a development profile does not authorize arbitrary cross-cell calls or bypass the normal
reference and validation boundaries.

Descriptors must be available where interpretation and validation execute, including the guest.
Host-cached descriptors alone do not establish that capability. References and cached content
must preserve the source Home Space, selected exact identities and required dependency closure.
An unavailable dependency must not trigger local Core import, local-ID reinterpretation or a
relaxed validator.

Persisted descriptor relationships needed to describe an additional Space require the shared
external-reference persistence contract as well as reads. The
[Proxy Holon baseline](../core-runtime/proxy-holon-design-spec.md) defines the target separation
between remote referents, disposable cached state and durable local endpoints; concrete
normalization, schema and bootstrap integration remain open. The
[Core bootstrap specification](../core-schema-bootstrap/core-schema-bootstrap-design-spec.md)
owns first-origin versus later-Space provisioning and readiness.

These future contracts are not prerequisites for the first personal deployment. Early APIs
preserve ownership, locality, version and context distinctions without claiming that remote
resolution, additional-Space provisioning or general TrustChannel governance is implemented.

## 6. Provisioning, acquisition, and runtime readiness

### 6.1 Independent lifecycle dimensions

The supported first-space lifecycle distinguishes **Provision** (durable installation/space identity, initial content and completion evidence), **constitution** (establishing the sovereign association under the approved contracts), and **Open** (reuse compatible completed state and rebuild runtime/caches without reprovisioning). Upgrade is a separate future version-transition capability, not an implicit part of Open or a prerequisite for this initial lifecycle (§6.7). Once startup has adopted the local Space identity, host consumers reuse its bound reference rather than repeating persisted-designation discovery. Ordinary holon content reads retain the existing Reference Layer/cache-manager routing and automatic backend fetch on a content-cache miss; application call sites must not implement a separate host/guest fallback. An initially unknown Space identity is resolved from the persisted local designation by the infrastructure resolver. Reusing Space identity does not establish sovereign authority or replace any explicitly required fresh sovereign-membership read.

Possible reference-backed HolonSpace and aspect-specific I-Space/We-Space
wrappers are under [design discussion](../architecture/holon-layered-representation-design-spec.md#holonspace-domain-wrapper).
Wrapper boundaries and APIs are not settled and do not imply adoption of new
schema subtypes. Domain observation remains distinct from authorization and
schema compatibility checks.

The sovereignty lifecycle is:

| State | Meaning |
| --- | --- |
| Provisioning | Foundational HolonSpace identity and infrastructure are being established |
| Unclaimed | An operational HolonSpace exists without a sovereign BioSocialAgent |
| Acquired | A valid BioSocialAgent has acquired the HolonSpace as its sovereign interior |

Acquisition is the constitutive transition establishing AgentSpace. Its completed-constitution predicate is the committed `IsInteriorOf` association to a BioSocialAgent, read through the owning lineage-aware relationship contract. `HasInterior` remains the authored constitutive fact; `IsInteriorOf` remains its derived persisted inverse. No separate constitution-completion record or Recognized lifecycle stage is required. Authoritative absence indicates an unacquired Space; a stale/empty successor bucket or unavailable lookup is not authoritative absence. A valid unclaimed HolonSpace may be fully operational as a We-Space. A persisted sovereign association remains authoritative if another required onboarding effect is incomplete; operational authorization is checked separately, and remediation must retain that association rather than acquire the Space again.

There is no separate persistent Active sovereignty state. Runtime conditions such as **Closed, Opening, Ready, and Closing** are independent: an acquired space remains acquired while closed, and reopening it does not authorize or require reacquisition. These conceptual states do not imply new HolonTypes. Readiness is contextual to the dependencies of a Dance; it is not a global assertion that every schema and operation is available. Dependency-driven schema availability is the future direction: existing local schemas satisfy declared needs, missing dependencies may come from registered sources and future spaces may use remotely stewarded schemas. No general resolver or distributed registry is required for the initial deployment.

Available lifecycle actions MUST be derived from authoritative durable evidence, current code/schema compatibility and applicable authority, independently of runtime readiness. Welcome communicates the choices that are valid now. Detailed diagnostics may support that determination internally, but do not constitute a continuation or recovery capability. The required distinctions and safety outcomes are:

| Evidence classification | Required behavior |
| --- | --- |
| Never provisioned | Provision may be admitted under the permitted bootstrap authority. |
| Provisioning incomplete | Use an approved deterministic resume/reconciliation path or refuse; incidental schema presence is insufficient. |
| Provisioned and unclaimed | Admit only scoped foundational operations and eligible initial acquisition. |
| Acquisition rejected or confirmed rolled back | Rejected retains findings; a verified MAP abort retains host pre-attempt work with no newly published prefix. Correct the cause and retry under the shared contract; do not report completed onboarding or bypass authority. |
| Acquisition request outcome unknown | Enter OutcomeUnknown, prohibit retry/durable mutation, and preserve available inspection/disposal. Preserve any established sovereign association; unavailable/ambiguous evidence does not authorize fresh acquisition. User recovery remains open and deferred. |
| Acquired and closed | Open reconstructs the existing authority without reacquisition or bootstrap escalation. |
| Acquired and ready | Admit operations only under applicable sovereign/delegated authority. |
| Incompatible persistent state | Refuse incompatible Open or constitution without replacing identities or reopening bootstrap privileges. Where supported, offer an explicit choice to start a separate fresh environment; this does not recover the old Space. |
| No supported continuation established | Withhold the unavailable action. Do not offer speculative repair/retry or infer permission to acquire again. |

These distinctions determine the permitted choices; they are not additional sovereignty states or HolonTypes. Provisioning/loading evidence and lookup/retry mechanics retain their owning implementation gates. Complete/no-write Rejected, confirmed-abort retry and non-retryable OutcomeUnknown remain distinct from rehabilitation of an incompatible Space. If a supported continuation is not established, refusal is a valid outcome rather than a promise of recovery. Initial personal authority is resolved in §6.4. Compatibility includes installation and HolonSpace identity, Agent lineage, the code that consumes the CoreSchema and Agent Spaces definitions, established-association evidence and authorization-state interpretation. Compatible acquired state permits authorized Open; eligible compatible unclaimed state permits admitted constitution. Creating a separate fresh environment is a distinct choice and transfers neither the prior identity nor its contents. The stable HolonSpace identity and fixed Home Space/interior associations in §2.3 remain authoritative. Optional SpaceProfile evolution does not version or replace the Space; neither compatibility handling nor fresh-environment creation authorizes reassignment of those associations.

### 6.2 Creation, acquisition and Commit remediation

Initial BioSocialAgent creation and sovereign acquisition MUST constitute one logical MAP transaction establishing the Agent, its authoritative Home Space, required interior association and corresponding sovereign authorization state. Its local persistence attempt follows the atomic Commit contract: all required local writes publish together or the call aborts without publishing that attempt’s write set. This does not assert distributed atomicity or simultaneous DHT observation.

A human exercising legitimate control over a MAP installation initiates first-space setup through the trusted packaged MAP application. Within that admitted setup, the native backend completes personal self-constitution automatically, without a name-entry form or a separate Make This Space Mine action. Provisioning precedes constitution; PersonAgent creation and acquisition of the installation's eligible, unclaimed HolonSpace then form one logical onboarding operation. This unilateral founding act requires neither external identity recognition nor a preexisting MAP Agent, Agreement or WeSpace admission. It confers no authority over another Agent or an already acquired space. Authorization of the human's constitution act does not depend circularly on an already established PersonAgent principal. The PersonAgent and its interior association are staged and committed together. General Declaration or CommitmentStructure implementation is not required to persist explicit constitutional evidence. Trusted boundaries, commitment evidence and recovery remain required; logical atomicity does not prove a physical atomicity mechanism. The separate collective pathway may acquire an already operating unclaimed We-Space under legitimate collective authority. The acquisition flow MUST NOT intentionally create an interior-less PersonAgent in a separate completed transaction. A confirmed atomic rollback retains available host pre-call work for correction and retry of the same logical acquisition; it leaves no partially published Agent/association prefix.

A failure after PersonAgent node creation but before required association or
governor links finish aborts the entire local attempt; it does not leave a saved
Agent prefix to resume. After confirmed rollback, retry uses the original host
pre-call candidate, admitted association and exact governor under the shared
[fixed-membership](../type-system/relationship-constraints-design-spec.md#fixed-membership-at-first-commit)
and [governor-continuity](../transactions/transactions-design-spec.md#governing-descriptor-continuity)
contracts. Changed-association/governor resubmission must reject before writes.
An unknown outcome fences resubmission; an absent inverse or unavailable evidence
does not authorize another Agent or prove the Space safely unclaimed. Provision
may commit the Space before constitution; PersonAgent creation and its required
association still constitute one complete atomic local operation.

Acquisition MUST:

- Establish semantic Agent identity independently of Holochain author identity.
- Confirm that the target HolonSpace is operational, unclaimed, eligible, and legitimately acquirable by this principal.
- Validate the complete prospective Agent, Home Space, interior relationship, inverse uniqueness, and authorization state.
- Prevent conflicting sovereign associations and duplicate successful acquisitions.
- Preserve the existing space's identity, type, and preexisting content.
- Use committed constitutive state as completion evidence when available; interruption or response loss does not itself authorize retry. General unknown-outcome recovery remains open and deferred, without adopting a separate constitution-completion artifact.
- Never report Rejected, rolled-back or unknown attempts as completed onboarding, bypass required operational authorization, or reset an established sovereign association to Unclaimed.

Initial PersonAgent creation/acquisition uses ordinary staging and pre-Commit validation within the executing-cell/write-authority boundary. Complete adopts successful publication; Rejected returns findings and staged work without persistence. A verified MAP abort permits retry from retained host pre-call work. Unknown publication enters OutcomeUnknown, refusing retry and further durable mutation while preserving available inspection/disposal. Existing saved identities and associations remain authoritative; do not repeat acquisition or manufacture replacement Agents after an unknown result. The shared transaction contract owns error classification and atomic persistence.

The actual outer guest error boundary establishes rollback of the local normal-order call, but not every conductor/IPC error proves that boundary was reached. A post-flush error, response loss or Tauri/host panic after possible dispatch may leave publication unknown. DHT propagation remains separate. Read committed association evidence through the ordinary reference layer without treating missing or unavailable evidence as permission to reacquire. Unknown-outcome user recovery remains open and deferred; no automatic recovery mechanism is implied. Concurrent local requests require conflict handling; cross-cell uniqueness remains outside the first-space scope.

Descriptor-aware pre-Commit validation assesses the complete prospective constitutive graph; the committing cell warrants its semantic validity. PVL independently enforces the mandatory structural/integrity boundary, not comprehensive transaction-wide semantics. Ordinary reads rely on committed state without reconstructing the acquisition transaction or repeating cardinality, Home Space, historical or original-acquisition authorization validation. Normal Open also reuses committed packaged definitions: it does not reload their import files or repeat their type/relationship graph audit. First provisioning may verify newly loaded packages once; ordinary dependency resolution and shared Commit validation remain at their established use/mutation boundaries. Open still performs current access authorization and compatibility checks. No universal Staged → Committed → Recognized process is required; committed state is available for use subject to applicable access controls. Later discovery of semantic violations may inform trust/correction; retrospective transaction verification, TransactionWarrant artifacts and recognition thresholds remain deferred. This does not redefine unrelated contextual governance recognition in its owning specification.

Ordinary relationship mutation MUST NOT leave a committed BioSocialAgent without its interior or violate Home Space correspondence. Unrestricted removal or reassignment is not permitted. Transfer, succession, lost-credential recovery, and decommissioning require separately authorized procedures; no normal path may reopen bootstrap authority to perform them.

### Continuous first-space experience

The initial experience progresses from the invitation and preparation directly to
**You're on the MAP**, followed by **Enter my space**. It includes no name-entry
form, Make This Space Mine action or optional personalization prompt. The native
workflow creates the nameless PersonAgent and its exact association with the
existing Space through ordinary staging and atomic Commit, then verifies saved
association evidence before reporting readiness. Status polling does not initiate
constitution. Compatible acquired installations reopen without creating another
Agent or repeating bootstrap. Rejected, retained, ambiguous or unknown outcomes
remain unavailable for automatic recreation; existing admission and lifecycle
guarantees still apply.

The application retains one continuous native OS window from the invitation
through initialization, readiness and entry into Navigator. Content transitions
preserve that native window's identity, user-selected bounds, monitor and
fullscreen state. Initial placement may fit the screen once; ordinary transitions
must not close, replace, hide/re-show or recenter the native window. Welcome and
Navigator retain separate packaged WebViews and command capabilities inside this
persistent shell; a content transition does not combine their privileges.
A shared native window service owns the shell lazily. Approved callers request
Welcome or Navigator, not arbitrary windows, URLs or permissions. It serializes
creation and surface transitions, reuses the one existing shell, fits its initial
Navigator-capable size to the monitor once, and preserves subsequent user placement.
Backend readiness and authorization remain prerequisites for operational entry;
obtaining a window never grants authority.

Reset and restart is an explicit choice to start a fresh Space. Before initiation,
Welcome explains that the current environment and its data will move to system
Trash. The native window remains alive and visible throughout. Close operational
ingress, exclude overlapping launch/reset requests, invalidate old readiness and
in-flight observations, and confirm old conductor shutdown before moving its
store to Trash and initializing the fresh environment. Hold installation exclusion
through disposal; another supported runtime must block reset. Never empty Trash as part
of reset. Reset does not expose an app-managed inventory or reactivation of prior
environments and does not promise that an incompatible environment can be reopened.

Publish fresh readiness only after ordinary compatibility, schema/import and
saved-association checks succeed. Unknown backend outcomes or retained pending
work refuse reset. A known read-only incompatibility rejected before backend
startup does not create an uncertain backend and must permit explicit reset.
A failed Trash operation must stop reset and retain the previous selection when
its directory is known to remain. Never silently retry, reconstitute, or fall
back to an old session. No runtime/session/credential or readiness evidence may
leak between environments. Ordinary quit/reopen of the current compatible
environment retains its exact identities and content without bootstrap replay.

Actual application quit, crash or explicit whole-process restart remains a separate
lifecycle operation and necessarily ends the native window lifetime. Window-based
conferencing capture depends on native-window continuity; shared title/position
alone does not establish that continuity.

### 6.3 Bootstrap and Welcome

The first personal HolonSpace is provisioned with local CoreSchema before a PersonAgent exists; its target identity/name is not prescribed by its CoreSchema-hosting role. It remains an ordinary HolonSpace under narrowly scoped bootstrap authority until atomic PersonAgent creation/acquisition establishes its sovereign association. Provisioning establishes the HolochainAgent and execution environment, local CoreSchema and Agent Spaces foundation, eligible unclaimed space, Welcome capability and narrowly scoped constitution authorization. It does not establish a sovereign PersonAgent or grant unrestricted access to ordinary mutations or operational Dancers.

**Welcome to the MAP is a foundational onboarding capability, not an operational Dancer.** It may prepare identity/authorization evidence and initiate acquisition in an unclaimed space. Operational Dancers cannot supply the sovereignty on which their own authorization depends.

### 6.4 Identity and authorization boundary

**Local Sovereign Constitution is the intended production authority model for initial personal AgentSpace acquisition.** The human's legitimate control of the installation is the basis for self-constitution; MAP or an application operator does not grant identity or sovereignty. External identity providers, KYC or legal identity verification, proof of unique biological personhood, prior MAP membership, third-party attestation, recognition by another Agent, WeSpace admission and Agreements are not prerequisites. Constitution establishes only a personal sovereign presence within the installation, not legal identity, biological uniqueness, authority over other Agents or entitlement to enter another Agent's space.

The human initiates first-space setup; the admitted native workflow completes constitution, and the resulting PersonAgent is the sovereign principal. Authentication, credential/capability lifecycle, principal/author/executor/delegation resolution, trusted enforcement and security assurance belong to [MAP Client Security](../security/map-client-security-design-spec.md). Agent Spaces supplies eligibility, constitution-specific operation/resource scope and the domain preconditions below; it consumes the shared initial local authorization contract rather than defining security mechanisms.

Constrained local authorization implements the production-oriented Local Sovereign Constitution model. Production readiness is an assurance conclusion under Client Security, not another sovereignty model. After acquisition, operations require the existing sovereign association, an authorized principal/executor context, runtime readiness and applicable operation authority. Acquisition does not grant every operation automatically.

### 6.5 Authorization matrix

| Capability | Provisioning | Unclaimed | Acquired |
| --- | --- | --- | --- |
| Initialize local HolonSpace | Bootstrap only | Denied | Denied |
| Establish/read CoreSchema | Bootstrap only | Scoped reads | Authorized access |
| Welcome/onboarding | Not yet | Scoped | Optional, separately authorized |
| Prepare initial PersonAgent identity evidence | Denied | Scoped, without an interior-less committed Agent | Governed operation; no duplicate initial acquisition |
| Create initial PersonAgent and acquire this space | Denied | Authorized once, atomically | Denied |
| Ordinary holon mutation | Provisioning-only | Onboarding/admitted-context scope only | Sovereign/delegated authority |
| Load Dancer definitions/packages | Bootstrap-content scope | Scoped schema/package imports | Authorized imports |
| Provision or invoke operational Dancers | Denied | Denied | Authorized delegation and runtime readiness |
| Undertake MAP Agreements | Denied | Denied | Eligible accountable Agents under applicable authority |

The acquired column is conditional on runtime readiness and applicable authorization. Loading Dancer content confers no execution authority. An unclaimed We-Space is not an unrestricted mutation environment.

The matrix is Agent Spaces domain policy. [Client Security](../security/map-client-security-design-spec.md) owns trusted enforcement and durable retirement of acquisition privileges. No lifecycle transition or restart may reopen bootstrap authority.

### 6.6 Restart and recovery integration

Open consumes Client Security's valid-credential authorization contract and shared persistence's completed-acquisition evidence. It reopens the same PersonAgent and HolonSpace lineages and reconstructs runtime context without reacquisition, initial-content reload or bootstrap reopening. Missing credentials fail closed under Client Security; missing, partial or incompatible domain evidence follows the lifecycle classification in §6.1.

Credential-loss/compromise recovery and rotation/revocation belong to Client Security and future authorized recovery work; they are not ordinary Open. General Declaration/Agreement implementation, collective governance, external identity proofing and cross-device sovereign recovery are not prerequisites for the initial personal lifecycle. Deferred capabilities do not relax required restart authorization or sovereign continuity.

### 6.7 Future Upgrade, migration and rehabilitation design

An incompatible Space retained outside the active application, including in system Trash, is an artifact rather than a supported recovery path. Listing or selecting its directory does not establish that available code can reconnect to it, interpret its schemas or rehabilitate its state. The current runtime MUST NOT imply recoverability from retention alone. Starting a fresh environment is not an Upgrade, identity continuation or transfer of the old Space's contents.

Upgrade and rehabilitation require design at the boundaries between code, schema components and persisted state. CoreSchema components are correlated with the coordinator/host code that relies on their definitions; compatibility cannot be established from a retained directory or schema version label alone. An integrity-definition change that changes DNA identity requires a new DHT; it cannot be treated as an in-place coordinator-only update.

Future design must determine which compatible combinations and transitions can be supported. Possibilities include selecting or rebuilding a prior compatible code state, updating older schema elements, or moving data to a new DHT. None is selected or promised here. The design must define component boundaries, authorization, identity/content treatment, transition prerequisites, interruption behavior and evidence of compatibility before offering such a choice. In particular, migration must not assume that technical identity or the existing sovereign lineage pair automatically carries across DHTs.

The first-space lifecycle does not depend on implementing these capabilities. Its obligations are accurate supported choices, compatible authorized Open, safe refusal of incompatible operation and no false recovery claim. Existing Commit remediation/resubmission remains baselined and is not an incompatible-Space rehabilitation mechanism.

## 7. Stewardship, semantic ownership, and contextual disclosure

### 7.1 Distinct ownership facts

The implementation MUST preserve three independent facts:

1. **Home Space:** where the holon's authoritative state is stewarded; existing Core `OwnedBy`/`Owns` relationships have HolonSpace semantics.
2. **Semantic Agent owner:** the Agent whose personal configuration or responsibility the holon expresses.
3. **Applicable context/scope:** the circumstances in which that configuration or authority applies.

For example, a VisualizerUsage may be homed in a HolonSpace, owned by a PersonAgent, and scoped to a subject type, Slot, or composition context. Agent ownership MUST NOT retarget or replace Core Home Space ownership.

### 7.2 Agent-owned VisualizerUsages

The first AgentSpace must provide an explicit, authorized path to its sovereign PersonAgent so that DAHN can discover personal VisualizerUsages from that Agent rather than treating public Visualizers or subject ancestry as authoritative personal ownership indexes.

The integration contract must define Agent-to-Usage relationship direction/inverse, multiplicity, context scope, home-space placement, reassignment/deletion, keys, and existing-record migration. Shared Visualizers and subject types MUST NOT cause different Agents' configurations to collide or leak. Default-only rendering MUST NOT create durable personal Usages. Background saves must retain the correct principal/context and must not block foreground usability.

Selection may bulk-acquire authorized personal state and build a reusable Rust-derived index. It must preserve specialization, applicable Visualizers, explicit pins, ValueType preferences, composition-local overrides, Slot contracts, Themes, runtime compatibility, and authorization. Index validity must respond to Agent/context changes, edits, background persistence, schema/policy changes, and Space Session reset. TypeScript consumes Rust-authorized results; no parallel ownership mechanism should be introduced in the host adapter.

### 7.3 Disclosure and TrustChannels

Persona identity does not define a global permission set. Effective disclosure depends on Agreement and participation context. Proposed reusable disclosure selections may group permissions, but editing a reused selection MUST NOT silently enlarge an existing Agreement's grant.

TrustChannels are the intended Agreement-governed boundary for inter-space exchange; Declared External Commitments may govern relevant Exosphere interactions. Their detailed endpoints, routing, and transport are deferred. Permission to invoke a Dance does **not** automatically authorize every returned datum. Type/property/relationship checks are necessary but cannot prove arbitrary values contain no sensitive derivations. These detailed boundary capabilities are deferred beyond the initial local personal-configuration delivery.

## 8. Candidate schema and relationship inventory

This inventory preserves the earlier design's useful associations while reflecting the relational AgentSpace model. **Except for explicitly approved decisions below, names and concrete descriptors remain provisional** until reconciled with canonical TDL, single inheritance, direct dependencies, inverse materialization, and existing contracts.

| Source | Candidate association | Target | Meaning / status |
| --- | --- | --- | --- |
| BioSocialAgent | `HasInterior` | HolonSpace | Approved declared, definitional relationship; exactly one for committed Agents; target equals authoritative Home Space |
| HolonSpace | `IsInteriorOf` | BioSocialAgent | Approved derived, non-definitional inverse; zero or one sovereign Agent |
| Agent | `HasRoleIn` | HolonSpace in We-Space role | Agent participation in a shared context; exact qualified representation deferred |
| Agent | `HasPersona` | Persona | Contextual identities; mapping visibility restricted |
| Persona | `HasProfile` | Profile | Contextual description; proposed |
| Agent | `HasLifeCode` | LifeCode | Optional values/goals/governance |
| We-Space context | `HasLifeCode` | LifeCode | Optional shared contextual commitments |
| CollectiveAgent | `HasMember` | Agent | Constituent membership, not venue participation |
| We-Space context | `HasCollectiveIdentity` | CollectiveAgent | Optional association; semantics (emergence, governance, or venue) deferred |
| AgreementParticipation | `InAgreement` | Agreement | Proposed qualified participation |
| AgreementParticipation | `UsesPersona` | Persona | Proposed participating identity |
| AgreementParticipation | `AssignedRole` | Role | Proposed Agreement-scoped Role |
| HolonSpace in AgentSpace role | `GovernedBy` | Agreement | Candidate governance association, not signing eligibility |
| Sovereign interior | `HasTrustChannel` | TrustChannel | Governed boundary exchange |
| TrustChannel | `GovernedBy` | Agreement | Agreement-governed exchange |
| TrustChannel | `BoundByExternalCommitment` | DeclaredExternalCommitment | Candidate Exosphere boundary |
| HolonSpace in AgentSpace role | `HostsDancer` | Operational Dancer | Hosting under delegated authority; not mere definition/package availability |
| Agent | `DelegatesTo` | Agent | Proposed delegation; scope and authority required |
| Agent | `OwnsPersonalUsage` | VisualizerUsage | Candidate semantic ownership, distinct from Home Space |

The table's role-qualified sources and targets are semantic descriptions, **not proposed new HolonTypes**. Exact descriptor identities, inverse names, bindings, and enforcement placement remain design gates; the mandatory BioSocialAgent interior and zero-or-one space sovereign cardinalities are settled. Additional associations to Enquiries, Offers, Promises, Promise Weaves, Modules, descriptors, and DAHN preferences belong to their respective owning designs. Association does not imply authorization to traverse or disclose private identity mappings.

## 9. Deployment compatibility and deferred multi-AgentSpace infrastructure

The first personal deployment operates one authoritative HolonSpace that stewards CoreSchema.
Independent-space provisioning, remote CoreSchema resolution and cross-space admission remain
future infrastructure. They are not prerequisites for initial sovereignty or Agent-owned
personal configuration. Conversely, an additional-Space substrate does not inherently require
personal VisualizerUsages, Slot preferences, generalized DAHN Agent/context selection or profiling.

Provisioning a context, accessing CoreSchema, selecting a context for permitted local operations,
constituting another sovereign Agent, authorizing acquired-space Open and conducting governed
cross-space interactions are distinct capabilities. Each requires its actual authority,
reference and availability contracts. A bounded development installation/read profile is not
production inter-space admission or permission to constitute another Agent. General Agreement
negotiation and collective governance are not blanket prerequisites for every infrastructure
experiment, but remain required wherever the chosen operation consumes them.

Early interfaces preserve distinct Agent, HolonSpace, HolochainAgent, Persona, conductor, CellId
and device identities; one authoritative Home Space; explicit sovereign context; local stewardship
versus external references/caches; and acyclic schema dependencies. Transactions, caches,
readiness and local identifiers must not leak between selected execution contexts. Additional
provisioning must preserve the first Space's identities, content and retained Open on success
and failure.

A raw cell, a list of saved environment directories, or several Agent holons in one Space does
not establish independently operating semantic Spaces. Local collective constitution does not
inherently require inter-space transport; crossing a Space boundary introduces its applicable
authorization, disclosure and reference contracts. Upgrade and rehabilitation remain separate
future design under §6.7, not an implied result of provisioning another Space.

## 10. Persistence and runtime requirements

Provisioning MUST record durable completion independently of incidental schema presence. Compatible authorized Open MUST reconstruct the same installation, HolonSpace, Agent association, and saved holons without reprovisioning. Interrupted provisioning/acquisition, duplicate calls, conflicting associations and partial durable state use the existing shared evidence and Commit contracts to determine supported continuation or refusal; neither an in-memory space ID nor a successful transport response alone proves readiness. Incompatible versions require safe refusal, not an implied repair or Upgrade. Future version transitions and rehabilitation follow the separate design boundary in §6.7.

Existing Reference Layer binding, TransactionContext mutation/Commit, and wire projection boundaries must be preserved. No direct-storage shortcut or competing mutation API should be introduced. Descriptor recognition and validation follow their owning specifications; opening is not permission to replay initial content acceptance on every startup.

Schema descriptors should be introduced through non-Core packages and ordinary configured imports, with direct dependencies, single `extends` declarations where applicable, and both relationship directions declared consistently with the TDL/descriptor rules. Generated JSON/manifests are produced by repository tooling, not manually edited. The relational AgentSpace model removes the earlier requirement to create an AgentSpace/ISpace/WeSpace inheritance hierarchy.

## 11. Constraint enforcement responsibilities

The existing descriptor-aware validator and transaction machinery own enforcement; no parallel semantic validation system is introduced.

- Descriptor contracts express actual type lineage, declared/inverse endpoint compatibility, committed BioSocialAgent interior requiredness, and the space-side zero-or-one sovereign constraint.
- Prospective Commit assessment includes affected local declared and derived inverse occurrences, Home Space correspondence, and the effect of removal or replacement. Incomplete staged construction is not admitted as valid committed state.
- [Client Security](../security/map-client-security-design-spec.md) owns acquisition admission and execution authority; structural validity alone is not authorization.
- Commit orchestration and its owning persistence contracts establish the complete atomic local acquisition outcome: Complete publishes the local write set, Rejected writes nothing, confirmed abort retains host pre-call work for supported resubmission, and OutcomeUnknown fences further mutation and replay. Conflict handling and completion evidence retain those shared boundaries; this does not imply distributed atomicity or general recovery.
- Client Security resolves sovereign principal, Holochain author, executor and delegation; operational readiness does not change persistent sovereignty.
- Holochain integrity validation remains within its owning architectural boundary; descriptor-dependent semantics must not be silently moved into integrity validation.

**AS1/AS2 enforcement boundary.** General relationship pairing, mirrored endpoints, occurrence compatibility, order/duplicate policy, binding-aware cardinality, affected saved/inverse buckets and add/remove/replace effects are already specified by the [relationship constraints](../type-system/relationship-constraints-design-spec.md), [descriptor rules](../type-system/descriptor-semantics-rules.md) and [Commit validation §7.2](../validation/commit-validation-design-spec.md#72-bounded-aggregate-and-inverse-evaluation). Their complete Commit enforcement is shared Capability 4 work, not Agent Spaces design to reopen. Discovery and inverse materialization do not prove cardinality enforcement. Pairwise holon-deletion execution remains explicitly proposed in its owning specification; the approved directional values do not settle that algorithm.

Home Space correspondence enforcement and both historical sovereign-continuity obligations are prerequisites before constitution/acquisition. Reusable historical relationship evaluation, authoritative evidence preparation, extension dispatch and affected-endpoint scheduling belong to shared validation/persistence capabilities; Agent Spaces supplies its declarative commitments and authorized acquisition orchestration. AS1 declares the target contracts and uses conforming fixtures, with evidence clearly limited to delivered shared capabilities. Agent Spaces owns completed-acquisition semantics; shared persistence owns physical commitment and conflict/recovery mechanisms, and Client Security owns authorization. Complete collective, transfer and remote-coordination protocols are deferred, but ordinary local mutation cannot admit an invalid committed BioSocialAgent.

## 12. Architectural invariants

1. **Technical grounding:** authoritative distributed MAP state changes require authorized HolochainAgent execution.
2. **Single Home Space:** each holon has one authoritative Home Space; references/caches do not transfer ownership.
3. **Space/Agent separation:** a HolonSpace is not an Agent.
4. **Relational AgentSpace:** AgentSpace is a HolonSpace role established through legitimate sovereign association, not a HolonType.
5. **BioSocial sovereignty:** every committed BioSocialAgent has exactly one interior and is homed there; each HolonSpace has at most one sovereign Agent. Technical Agents and Dancers do not inherit the requirement.
6. **Unclaimed operation:** constrained bootstrap may provision an operational HolonSpace before atomic PersonAgent creation/acquisition.
7. **Authorization separation:** Holochain authorship, bootstrap capability, sovereign principal, and delegated execution are distinct.
8. **No software moral agency:** Dancers, AI models, and simulations cannot become accountable Agreement parties by delegation or possession of keys.
9. **Dancer authority:** definitions/packages may preexist acquisition; operational Dancers require acquired sovereignty, delegated authority and runtime readiness, without another hApp/DHT.
10. **Persistent identity:** acquisition and restart preserve HolonSpace identity; MAP PersonAgent identity is not a device or AgentPubKey.
11. **No bootstrap escalation:** unclaimed-space privileges cannot authorize ordinary sovereign operations after acquisition.
12. **Collective distinction:** We-Space participation does not automatically constitute a collective Agent, membership, or I-Space.
13. **Agent participation:** Agents, not their I-Spaces, participate in We-Spaces through contextual roles; participation does not transfer Home Space ownership or sovereign interiors.
14. **Holonic duality:** the Agent is a whole with an interior and may be a part through participation; an AgentSpace does not independently exercise agency.
15. **PersonAgent/Person distinction:** PersonAgent is a BioSocialAgent and digital extension; Person is an ordinary informational domain holon, not a sovereign Agent.
16. **Contextual privacy:** public Persona or Visualizer references do not expose private Agent identity mappings or configuration.
17. **Independent ownership:** Home Space, semantic Agent owner, and applicable configuration scope remain separate.
18. **Deployment independence:** initial sovereignty and personal configuration do not depend on independent-space infrastructure, while preserving future compatibility.
19. **Complementary aspects:** a HolonSpace may simultaneously be a sovereign I-Space and a shared We-Space; collective acquisition preserves its existing shared-context capacity.
20. **Atomic acquisition:** BioSocialAgent creation, Home Space, sovereign association and authorization state form one atomic MAP transaction.
21. **Sovereignty continuity:** acquisition persists independently of runtime readiness; there is no separate persistent Active sovereignty state.

## 13. Open design decisions and gates

### Initial schema and sovereign acquisition

- **D1 — Sovereign relationship semantics and shared enforcement.** §2.3 settles endpoints, Version/Lineage binding, definitional status, cardinalities and historical continuity. Agent Spaces owns those declarations. Shared relationship/reference/validation/persistence owners resolve source-version and inverse traversal, authoritative history, current-version/branch resolution and reusable historical enforcement. Home Space correspondence and both continuity invariants remain prerequisites, not an AS2-local validator. Pairwise deletion execution remains separately owned.
- **D2 — Initial constitution authority: architecturally resolved.** Local Sovereign Constitution (§6.4) is the intended production model. Remaining local authorization and assurance decisions belong to Client Security §8. Commitment/conflict/recovery mechanisms belong to shared transactions/persistence. Agent Spaces defines constitution eligibility, required effects and completion semantics and consumes these contracts.
- **D3 — Sovereign execution integration.** Client Security owns trusted principal/author/executor/delegation resolution. Agent Spaces integrates that authority with acquired sovereignty and runtime readiness; it does not design a general authorization engine.
- **D4 — Lifecycle evidence and recovery.** The completed-constitution predicate is committed IsInteriorOf, with no separate constitution-completion artifact or Recognized stage. Consume atomic local Commit, typed abort classification and OutcomeUnknown safety boundaries. Confirmed rollback retains host pre-attempt work; unknown publication cannot be retried merely by starting a fresh transaction. General user recovery, including Tauri/host crash and restart, remains open and deferred. Existing-state lookup and competing-attempt handling remain shared mechanism gates; Agent Spaces owns their lifecycle outcomes. Provisioning/schema completion and compatible authorized Open retain bounded evidence contracts. Withhold unsupported continuation; incompatible-Space rehabilitation remains separate future design (§6.7). Current restart authorization belongs to Client Security; no persistent Active state or reacquisition is introduced.
- **D5 — Architectural choices resolved; bounded delivery checks remain.** §§2.2.1–2.2.2 approve hierarchy/abstractness, name properties, keyless PersonAgent instances, package identity/location, Core-only dependency and configured import route. Shared optional-template composition belongs to #868/#87 and is not required by the current NoneRule contract. Tooling/packaging compatibility is checked during implementation without another type system or loader. Identical-version reuse is the target; current repeated-create rejection must be disclosed until shared loader reconciliation exists.
- **D6 — Existing CoreSchema integration:** preserve the same designated keyless first personal HolonSpace and locally bootstrapped content through constitution, without name-derived Space lookup or creating a replacement Space. Establish compatible Open over the consuming code, local schemas, association evidence and authorization state, without duplicate canonical content. Incompatibility permits refusal or a supported explicit fresh-environment choice, not inferred recovery. Upgrade/rehabilitation component boundaries and transitions are deferred under D14. Deployment-controlled future sourcing remains distinct.

### Personal state and DAHN integration

- **D7 — Personal Usage semantics:** approve ownership/inverse, multiplicity, Home Space, applicable scopes, key isolation, deletion/reassignment and migration of existing records.
- **D8 — DAHN integration:** resolve index validity, selection precedence, background persistence and context changes consistently with owner-directed composition.

### Deferred capabilities

- **D9 — Independent-space infrastructure:** resolve cell/DHT lifecycle and admitted installation profile, durable Space/context binding, explicit context selection, trusted CoreSchema source/version binding, guest-capable descriptor reads, persisted external descriptor references, cache isolation and per-operation authority/readiness. A configured-source deployment is a candidate under §5.3, not an enabled route. Personalization is not a blanket dependency; constitution/acquired Open and general cross-space interaction retain their own gates.
- **D10 — Persona lifecycle:** durable Persona/key relation, rotation, revocation, Holochain identity mapping and private disclosure.
- **D11 — We-Space participation:** qualified roles, admission, routing and shared/personal configuration; complementary space aspects and Agent-side participation are settled.
- **D12 — Agreements and collective governance:** accountable-party eligibility, constitution and representative authority, AgreementParticipation, Roles, TrustChannels and external commitments. Collective emergence and acquisition of an existing We-Space are supported architecturally; exact governance remains open.
- **D13 — Sovereignty succession:** authorized transfer, recovery and decommissioning without reopening bootstrap privileges.
- **D14 — Upgrade, DHT migration and rehabilitation:** establish compatible code/schema component boundaries, supported transitions, identity/content treatment and interruption policies (§6.7). Consider prior-code selection/rebuild and schema updates without presuming either is a supported repair. Retaining an incompatible store does not resolve this gate.



## 14. Design provenance

- Supported first-space lifecycle reconciliation, 2026-11-25: available choices derive from compatibility, durable evidence and authority; incompatible-Space retention provides no recovery. Upgrade, DHT migration and rehabilitation retain a separate future design boundary. Baselined Commit semantics and shared validation/security ownership are unchanged.

Conformance requires evidence that the stated invariants hold, including persistent identity, authorization separation, acquisition uniqueness, restart continuity, and Agent-owned DAHN isolation. The concrete validation procedures, test suites, profiling, and implementation sequencing are defined only in `agent-spaces-impl-plan.md`.

**Reconciliation sources:**

- `agent-spaces-design-spec.md`, initial discussion draft dated 2026-11-04: foundational Agent/space separation; Personas; Agreements; collectives; disclosure; candidate relationships; persistence.
- `agent-spaces-impl-plan.md`, initial delivery plan dated 2026-11-09: initial implementation slices; schema and DAHN integration; Agent-owned VisualizerUsages; restart and profiling evidence.
- `agent-space-bootstrap-and-acquisition-spec.md`, design dated 2026-11-10: HolochainAgent grounding; relational AgentSpace; constrained bootstrap; PersonAgent acquisition; CoreSchema bootstrap pathways.
- AS1 reconciliation, 2026-11-12: minimal package/name/key contracts approved; optional template language owned by #868; two enforcement mechanisms deferred to AS2; general relationship conformance remains Capability 4; personal-space naming is independent of CoreSchema hosting.
- Reconciliation decision, 2026-11-10: **anticipate independent-space capability architecturally while keeping it separate from the initial personal deployment**.

**Governing principle:** Agents are wholes that act and parts that participate. I-Spaces provide their sovereign interiors; We-Spaces provide environments for their participation. A HolonSpace may become a collective BioSocialAgent's interior without ceasing to serve as a We-Space. The Agent is distinct from and homed in that space, has exactly one sovereign interior, and may participate in other We-Spaces. Operational Dancers extend authorized sovereign agency through delegation.

- Sovereign-continuity reconciliation, 2026-11-13: target HasInterior binding amended to Lineage while retaining definitional semantics; both endpoint-lineage historical invariants and evidence-based lifecycle/compatibility obligations made explicit. Evidence representation, shared historical evaluation, authority and physical commitment/recovery remain named design gates.

- Local Sovereign Constitution decision, 2026-11-13: initial personal authority resolved architecturally as unilateral self-constitution without external identity recognition; constrained local enforcement retains implementation-security and production-assurance gates, distinct from commitment/recovery decisions.

- Scope reconciliation, 2026-11-14: Agent Spaces retains domain authority and lifecycle outcomes; MAP Client Security owns shared security, and transaction/validation mechanisms remain in their owning specifications. The initial local implementation is a bounded dependency, not delivery of every future security capability.

- Atomic Commit reconciliation, 2026-12-09: the historical remediation/partial-persistence assumptions in earlier AS2 notes are superseded by the shared atomic local Commit, versioned MAP abort and OutcomeUnknown contracts. General user recovery after unknown publication remains open and deferred. This records intended semantics, not runtime delivery.
- AS2 resolutions, 2026-11-15: completion uses committed IsInteriorOf with no repeated read-time acquisition validation; acquisition uses one logical MAP transaction with accepted Commit remediation/resubmission, distinct from DHT visibility and without a new rollback prerequisite. House Troupe execution uses a bounded local policy and existing contexts. Readiness is per-Dance; no general resolver or global activation/completion marker is prescribed. AS1's type-free key is retained. Supplemental D1/D2 names refer to completion/commitment topics and do not renumber unrelated register entries. Open CS-L1, concurrency and retry mechanisms are not resolved by these decisions.

- Keyless PersonAgent decision, 2026-11-16: select NoneRule for the current milestone; retain required/optional names and lineage-based sovereign identity, removing key-composer and Apple signing from the isolated creation implementation path. Production authorization assurance remains independently required.

## Hybrid inverse resolution and sovereignty

HasInterior and ProfileOfSpace are Version-bound to the stable Space. IsInteriorOf and
HasSpaceProfile are Lineage-bound to their Agent/profile roots. Required fixed association across
valid successors establishes participation; ordinary navigation resolves distinct memberships and
returns exact selected references before cardinality. None is absence; errors are not absence.
Several historical profile roots may remain, but at most one may resolve to an applicable profile.
Prospective revival/replacement uses general cardinality, without special reservation or cleanup.
Retained sovereign acquisition independently prevents reacquisition after effective absence.
Commit assesses staged intent and affected inverse buckets through existing mechanisms; no
relationship-name-specific navigation or new retry protocol is introduced.
