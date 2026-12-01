# MAP Agent Spaces — Reconciled Design Specification

**Version:** 0.14 (stable HolonSpace and shared mutation policies)

**Date:** 2026-11-27

**Project:** MAP / Agent Spaces  
**Status:** Design direction with explicit implementation gates; not a claim of implemented behavior

## 1. Purpose, scope, and architectural narrative

MAP is **Person-Centric rather than App-Centric**. Instead of people occupying application-owned environments, BioSocialAgents acquire sovereign digital interiors, within which application-like software Agents—**Dancers**—operate under delegated authority. This arrangement is grounded in Holochain: HolochainAgents provide cryptographic authorship and the computational means to provision and operate MAP HolonSpaces. A HolochainAgent exists before any MAP PersonAgent identity or sovereign AgentSpace has been established.

A **HolonSpace** is a bounded home for holons and an environment for interaction, not an Agent. Agents exercise agency and participate in We-Spaces; spaces provide environments rather than acting as Agents. An initially unclaimed HolonSpace can be provisioned and made operational under constrained bootstrap authority. Identity and authorization evidence for an existing human being is prepared before the PersonAgent is created and acquires that HolonSpace in one atomic MAP transaction. **AgentSpace is the relational role of that HolonSpace after acquisition, not a separate HolonType or a wrapper.** The HolonSpace retains its identity and home-space semantics. After acquisition, the PersonAgent can authorize Dancers within the AgentSpace. Dancers neither create sovereignty nor become independent Agreement parties.

The conceptual progression is:

**HolochainAgent → operational unclaimed HolonSpace → prepared identity and authorization evidence → atomic BioSocialAgent creation and acquisition → sovereign AgentSpace → delegated operational Dancers.**

**Agents are wholes that act and parts that participate. I-Spaces provide their sovereign interiors; We-Spaces provide environments for their participation.** Every HolonSpace inherently provides a We-Space context for interaction, coordination and self-organization; this does not imply collective agency. When a legitimately constituted BioSocialAgent acquires it, the existing HolonSpace additionally becomes that Agent's I-Space without losing its We-Space aspect. This applies to personal and collective spaces alike.

This specification reconciles the earlier Agent Spaces design draft (2026-11-04), the Agent Spaces implementation plan (2026-11-09), and the bootstrap/acquisition design (2026-11-10). It supersedes the earlier proposed `AgentSpace extends HolonSpace; ISpace extends AgentSpace; WeSpace extends AgentSpace` inheritance hierarchy. It retains the earlier specifications' Persona, participation, privacy, collective agency, and DAHN ownership requirements.

**Scope:** Agent/space ontology, I-Space and We-Space roles, Holochain grounding, CoreSchema access, onboarding and acquisition, authorization, ownership, contextual identity, Agreement eligibility, Dancers, persistence, and staged delivery boundaries. Detailed authentication protocols, general TrustChannel transport, full Promise Weave and collective governance remain separate design work. The bounded additional-space substrate follows §§5.3 and 9; concrete runtime/reference/security mechanisms remain with their owning designs. The initial personal lifecycle covers provisioning, constitution and compatible Open. Upgrade, DHT migration and rehabilitation of incompatible Spaces retain a separate future design boundary (§6.7); retaining an incompatible store does not provide recovery.

**Normative language:** MUST and MUST NOT state target design invariants. Proposed names and deferred capabilities are not implemented contracts until their owning schema/design decisions are approved. An unclaimed HolonSpace may be provisioned before its sovereign association exists. This does not relax the complete-interior requirement for any BioSocialAgent admitted as committed state.

## 2. Foundational ontology

### 2.1 Holon and HolonSpace

A Holon is MAP's general representational unit at any scale. A Holon does not imply an Agent or AgentSpace. A **HolonSpace** is the foundational bounded container for holons and relationships, and the authoritative home of its locally stewarded holons. Every HolonSpace is inherently a We-Space; its existence and participants do not by themselves constitute a BioSocialAgent or establish sovereignty. Each holon has **exactly one Home Space**. References, remote representations, and permissible immutable runtime caches do not transfer authoritative ownership.

Core HolonSpace capabilities—query, validation, transactions, recognition, navigation, and references—MUST remain usable without an associated BioSocialAgent. A HolonSpace may be provisioned before sovereign acquisition; its identity MUST persist through acquisition and restart.

### 2.1.1 Stable HolonSpace and immutable Home Space assignment

**Settled direction:** HolonSpace instances are non-versionable. A HolonSpace has one enduring saved identity rather than a sequence of successor versions. A holon's authoritative Home Space is established at creation and cannot be removed or reassigned by ordinary mutation across that holon's lineage. These restrictions are applications of general descriptor policies, not rules implemented by checking for the name HolonSpace or OwnedBy.

The shared type system must express non-versionability as a type-level policy and write-once relationship membership as a relationship-level policy. Exact descriptor property names, inheritance/default rules and TDL representation remain shared design handoffs; `WriteOnce` is a working label, not an existing approved TDL clause. Initial uncommitted construction can be corrected. Once a value is committed, write-once membership persists across source versions and cannot be bypassed by graph-only updates, successor creation or retyping. Equality follows the relationship's effective target binding; cardinality independently requires the appropriate initial membership. Neither policy determines endpoint deletion, which retains its separate DeletionSemantic contract.

**Enforcement from creation:** Home Space assignment follows the general
[write-once membership contract](../type-system/relationship-constraints-design-spec.md#write-once-membership-and-fixed-home-space)
from its first persisted assignment. The governing DescribedBy association is immutable across the
source lineage, so a successor or retyping cannot weaken that rule. Shared mutation and defensive
Commit assessment reject removal/reassignment before any Commit writes. Initial infrastructure
creation and binding-equivalent no-ops remain supported. There is no legacy ownership-data
compatibility, grandfathering, backfill or migration path. This boundary prevents the forbidden
ownership edit from triggering destructive inverse cleanup; retained initial and later key entries
still exist in fresh environments and must remain intact.

**Definitional relationships on non-versionable types:** definitional relationships may be sourced from a non-versionable HolonType. Their committed membership is effectively write-once: a definitional change would require a new source version, and the type-level policy forbids that version. This is a general consequence of the two policies, not an authored WriteOnce flag automatically inserted into the schema. Initial uncommitted construction remains editable. No-op membership edits remain no-ops under the applicable target-binding semantics.

HolonSpace therefore retains inherited definitional DescribedBy and directly declared definitional AffordsTransactionModel; neither needs to be weakened or given a Space-specific override. Non-definitional relationships may still change without producing a Space successor, subject to cardinality, endpoint compatibility, authority and any explicit write-once policy. An explicit relationship-level write-once policy remains independently useful for non-definitional relationships, such as fixed Home Space assignment, and for relationships whose source type is versionable. The same source-type policy must govern classification and Commit validation so graph-only changes or retyping cannot bypass the restriction.

**Descriptive state:** properties stored directly on the non-versionable Space cannot be edited by publishing a successor. Mutable description/configuration should be carried by separately versionable holons linked through non-definitional relationships, or be computed presentation where appropriate. Moving the existing Description property to a related holon is a candidate; `Description` is a possible HolonType name, not an approved declaration. Its relationship name, cardinality, ownership, descriptive fields and version-selection policy remain open. Stable naming/key fields, DisplayName and existing Space-renaming flows also require explicit reconciliation; do not assume that properties become mutable in place.

**Inbound binding proposal:** references targeting a non-versionable HolonSpace can use Version binding to name its sole saved identity. Review all declared and inverse inbound relationships, including OwnedBy and HasInterior, against their owning contracts before adopting that binding uniformly. The current Lineage-bound declarations remain the recorded implementation/design baseline until this proposal is reconciled. Owns targets contained holons, which may still be versionable; their lineage accounting and historical key retention are unaffected by the Space's non-versionability.

These decisions do not rewrite or replace an already saved Space or authorize migration of existing Space successors. Compatibility treatment of such retained state remains separate future design. Initial provisioning, constitution and compatible Open must preserve the original Space and use the supported availability boundary; no implicit rebootstrap or rehabilitation is introduced.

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

PersonAgent licenses optional `FirstName` and `MiddleName` string properties and required `LastName`. These name-property descriptors belong to the Agent Spaces extension and are not required on Agent or BioSocialAgent.

PersonAgent instances select **`NoneRule.KeyRuleType`** and carry no `Key` property. This supersedes the name-derived key contract for the current Agent Spaces milestone. Names remain ordinary descriptive properties: missing required LastName is invalid; absent optional names remain absent. No extra normalization or nonempty-string constraints are introduced.

Durable identity is the PersonAgent lineage, independent of names. Discovery of the sovereign principal uses the committed `IsInteriorOf` association and bound references/IDs, not name-key lookup. Keylessness does not replace the Home Space, sovereign-continuity, cardinality or authorization requirements.

Shared key composition in map-holons #868 and map-dev-docs #87 remains independently owned and is not a prerequisite for creating a keyless PersonAgent. The existing `PersonAgentName.FormatRule` may remain as inactive schema content; it does not govern PersonAgent instances. A future decision may adopt name-derived keys after the shared composer exists. No deployed persistent-DHT compatibility obligation currently requires a key migration protocol; retained local test state is handled explicitly without silently changing or resetting it.

### 2.3 AgentSpace and the sovereign interior

**AgentSpace is the relational role of a HolonSpace serving as the sovereign interior of a BioSocialAgent.** It is not the Agent, does not independently exercise agency, and is neither a new HolonType nor a wrapper. Acquisition preserves the existing HolonSpace's identity, type, and preexisting holons.

The constitutive association is conceptually:

**BioSocialAgent — HasInterior → HolonSpace** (inverse: **IsInteriorOf**).

**Approved relationship direction and definitional status:** `HasInterior` is the declared, definitional relationship from BioSocialAgent to HolonSpace. `IsInteriorOf` is its derived, non-definitional inverse from HolonSpace to BioSocialAgent. The constitutive definition belongs to the BioSocialAgent; a HolonSpace exists independently before acquisition. **Target bindings:** both `HasInterior` and `IsInteriorOf` use `TargetBinding Lineage`. The declared association identifies the HolonSpace lineage; its inverse identifies the BioSocialAgent lineage. This supersedes the earlier Version/Lineage sovereign binding contract. Home Space correspondence compares the authoritative HolonSpace lineage, not equality of particular version references. Core `OwnedBy`/`Owns` retain their own directional bindings and meanings. **Approved collection policy:** both `HasInterior` and `IsInteriorOf` use `IsOrdered false` and `AllowsDuplicates false`. Neither singleton association has meaningful ordering, and duplicate occurrences are disallowed. **Approved deletion policy:** `HasInterior` uses `DeletionSemantic Block`; `IsInteriorOf` uses `DeletionSemantic Allow`. These relationship policies do not replace other applicable deletion constraints or decide explicit association removal, transfer, or decommissioning. **Approved membership cache policy under the current schema:** `IsInteriorOf` uses `MembershipCacheMaxAgeMillis 86400000` (24 hours), reflecting the expected stability of sovereign membership. Definitional `HasInterior` omits MembershipCacheMaxAgeMillis: its membership is immutable for a given source version. Operations requiring fresh inverse membership use the existing fresh-read mechanism; authorization and Commit validation must establish authoritative validity rather than relying on potentially stale membership.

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

`IsDefinitional true` makes a change to the Agent's interior membership definitionally significant; it does not establish cardinality, prohibit replacement, or automatically rewrite referring holons when a target publishes a successor. `TargetBinding Lineage` preserves the target-lineage association; it does not itself select a current version, define source-lineage membership, or establish historical immutability.

The earlier design allowed both endpoint holons to evolve through ordinary versioning. The stable-HolonSpace direction in §2.1.1 supersedes ordinary Space-successor creation; Agent successors still retain the same established Space association. Current binding/traversal declarations below remain subject to the explicit inbound-binding reconciliation, not an implicit corpus change. Declared membership must be preserved in ordinary Agent successors. Replacing a reference to a version with another reference to the same lineage must not be mistaken for a new sovereign membership. Inverse realization and traversal must agree with the declared association across endpoint versions; an empty inverse bucket on a successor cannot prove that the space is unclaimed. Selecting current endpoint content follows an explicit version-resolution policy, including its treatment of multiple heads, rather than silently treating a lineage root as the latest version.

Two historical invariants apply after completed acquisition:

- **Agent interior continuity:** ordinary mutation cannot remove the established interior association of an Agent lineage or replace its HolonSpace lineage.
- **HolonSpace sovereign continuity:** ordinary mutation cannot establish `HasInterior` from another Agent lineage to a HolonSpace lineage that already has an established sovereign association. This is assessed from the new declared occurrence and its affected endpoints, not by independently assigning `IsInteriorOf`.

Cardinality, definitional status and target binding are each necessary parts of the relationship contract, but none substitutes for historical assessment. Multiple versions of one Agent are one sovereign lineage. Prospective omission, stale caches, current-head selection, rekeying and runtime closure cannot erase an established association. Committed IsInteriorOf establishes acquisition under §6.1; its authoritative lineage/history lookup and deterministic retry mechanics remain shared D1/D4 implementation gates. No separate completion artifact is required. Partial persistence is a recoverable Commit outcome under §6.2; it must not authorize a competing acquisition or be presented as fully completed onboarding.

Prefer configured constraints through the existing descriptor attachment and shared Commit-validation architecture. A reusable historical relationship constraint may be appropriate, but its directional obligations, evidence inputs, extension dispatch and affected-endpoint scheduling require design before activation. A declaration alone supplies neither an evaluator nor concurrency safety. Do not introduce an Agent Spaces-specific validator or a new semantics-driving relationship property merely to name the invariant. Authorized succession and decommissioning remain separately governed.

### 2.4 I-Space, We-Space, and holonic participation

**I-Space** denotes a HolonSpace as the sovereign interior of exactly one BioSocialAgent. It supports the Agent's internal organization, information, resources, and operational Dancers; it does not exercise the Agent's agency.

**We-Space** is the inherent aspect of every HolonSpace as a context for interaction, coordination and self-organization among constituent or participating agents. It exists whether or not a sovereign BioSocialAgent has been constituted. This inherent aspect grants neither membership nor execution authority; operations and admission remain subject to their applicable contracts.

**I-Space and We-Space are complementary, simultaneous aspects of an acquired HolonSpace.** Before acquisition its We-Space aspect already exists. Acquisition adds the I-Space aspect without removing that inherent shared-context capacity. Neither aspect requires a separate HolonType, aspect holon, wrapper, or replacement space merely to distinguish its meaning.

The conceptual participation contract is **Agent — HasRoleIn → We-Space**. An Agent may participate in zero or more We-Spaces. The participating entity is the Agent, not its I-Space. Participation does not move its sovereign interior, merge spaces, or transfer authoritative Home Space ownership.

**Holonic whole/part duality:** as a whole, a HolonSpace is a We-Space containing participating agents and their interactions. As the sovereign interior of a BioSocialAgent it supports that Agent's participation as a part of larger holarchical structures. The BioSocialAgent, not its I-Space, participates in higher-level We-Spaces. Neither the environment nor its I-Space aspect independently exercises the Agent's agency.

A shared We-Space does not automatically constitute a collective Agent. Collective membership, We-Space participation, emergence of organization, legitimate collective constitution, and sovereign acquisition remain distinct. A guest can participate without becoming a constituent member; a collective Agent can itself participate in other We-Spaces.

### 2.5 Collective emergence in an existing We-Space

Agents may interact, coordinate, and self-organize within an unclaimed HolonSpace through its inherent We-Space aspect. Collective agency may emerge through this process; emergence is distinct from formal recognition and constitution in MAP and does not itself establish a sovereign association. If a collective is legitimately constituted as a BioSocialAgent, its creation and authorized acquisition of that same space occur in one atomic MAP transaction. The collective Agent is distinct from the space and is homed in it.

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

MAP retains its single **AgentSpace hApp architecture**, with the existing MAP DNA, target coordinator zome `holon_space`, integrity zome `holons_integrity`, Holochain EntryType `HolonNode`, and LinkType `SmartLink`. Current manifests still name the hApp `map-holons` and coordinator `holons`; the settled AgentSpace/holon_space rename is deferred implementation work (see the [architecture state note](agent-space-arch.md#holochain-naming-and-provisioned-spaces)). Semantic HolonTypes are descriptors, not additional Holochain EntryTypes. Independently provisioned spaces require appropriate distinct cell/DHT contexts under that same hApp architecture. An installed hApp instance, a CellId, a HolonSpace identity and a sovereign BioSocialAgent identity remain distinct. Another installed instance or DNA modifier does not introduce a new hApp type. DHT isolation requires the appropriate distinct DNA identity; an additional author or application label alone is insufficient. Dancers execute inside an AgentSpace without additional hApps/DHTs.

Every operation affecting authoritative distributed MAP state ultimately requires authorized HolochainAgent execution. The implementation MUST distinguish:

- **Principal:** MAP Agent whose authority governs an operation.
- **Executor:** component/Dancer performing the operation.
- **Author:** HolochainAgent whose key authors the Holochain action.

During bootstrap no sovereign BioSocialAgent principal has yet acquired the space; only narrowly scoped bootstrap authority is available. After acquisition, Dancer authority derives from We-Space membership and roles under the space's authority, not from Holochain authorship. The House Troupe comprises built-in Dancers conceptually provided by the MAP stewards. For the initial personal deployment, admitted House Troupe Dancers may perform the supported local operations and access information in their containing HolonSpace, subject to existing execution-environment boundaries and Client Security admission. This bounded policy requires neither fine-grained roles nor negotiated Dancer Agreements or TrustChannels. A caller-supplied Dancer name does not establish membership or authority.

Dancers use the existing hApp/DNA and executing cell: no additional hApps, DHTs, cells or cryptographic identities are created for them. Writes are authored by the executing cell's HolochainAgent. Existing Dance execution-context machinery owns placement; no parallel execution-context framework is prescribed. Holochain authorship is not MAP sovereign authorization.

### 5.2 CoreSchema availability and ownership

Every operational HolonSpace requires access to a compatible authoritative CoreSchema, but does not necessarily own its descriptors. All CoreSchema holons retain one authoritative Home Space. Locally cached immutable versions and external references do not constitute new authoritative copies.

**Initial single-space deployment:** provision one personal HolonSpace, bootstrap packaged CoreSchema locally and load Agent Spaces before constituting the PersonAgent and its sovereign interior. Locally created holons are homed in that space. Hosting CoreSchema does not require the personal space's display name or durable identity to be `MAP.CoreSchemaSpace`; its durable identity is independent of its Welcome-supplied or default display name. Existing code uses that bootstrap name/key; reconciling those assumptions belongs to AS2, preserving existing content and lineage rather than creating another space. Future local bootstrap versus authoritative remote CoreSchema sourcing is deployment configuration, not a Welcome question. Remote sourcing and a second DHT are outside AS1.

Acquisition itself requires no change to HolonSpaceName, DisplayName, Description, Key or identity. The non-versionable-Space direction (§2.1.1) excludes renaming by publishing a Space successor; mutable descriptive state needs its own supported representation. Initial provisioning properties remain independently meaningful. An Agent-derived display label may be computed in presentation without rewriting persistent properties. Making currently required properties optional or changing the space key rule requires a separate explicit schema decision; it is not implied by acquisition.

The existing CoreSchema bootstrap and readiness behavior MUST be preserved through the transition to sovereign acquisition. Concrete functions, repository touchpoints, and migration tasks belong in `agent-spaces-impl-plan.md`; this specification does not claim onboarding or acquisition is already implemented.

### 5.3 CoreSchema access from additional HolonSpaces

Additional independently provisioned HolonSpaces MUST reference the existing authoritative CoreSchema rather than bootstrap competing authoritative copies. The first HolonSpace retains its existing identity, locally bootstrapped CoreSchema, Agent Spaces definitions and established PersonAgent association; introducing another space does not replace, retype or reprovision it. A CoreSchema descriptor retains its authoritative Home Space, exact version identity and lineage when accessed elsewhere. Immutable caches are representations of that authority, not newly homed instances.

Additional-space provisioning distinguishes execution-cell creation, schema availability, semantic HolonSpace creation, sovereign constitution, authorized acquired-space Open and inter-space interaction. An empty Holochain cell is not yet a fully provisioned semantic HolonSpace. Provisioning an unacquired HolonSpace establishes neither a PersonAgent nor HasInterior/IsInteriorOf, and grants no unrestricted Dancer execution. It can later be acquired in place under the existing sovereign contracts.

A bounded local deployment MAY configure a trusted reference to the already provisioned CoreSchemaSpace before generalized network discovery exists. The binding must identify the source Space and execution context and the supported schema/version basis. Read scope, caller admission, failure behavior and identity-preserving node/relationship resolution must be explicit. Access to CoreSchema confers no write or sovereign authority over its Home Space. Merely passing a Space ID, resolving a route or selecting another cell supplies no authorization.

Descriptor access must work where interpretation and validation execute, including guest execution; host cache availability alone is insufficient. External references must not be silently interpreted as locally owned IDs. Exact immutable cache content, its reference provenance and schema dependencies must preserve the source identities. An unavailable descriptor dependency blocks the affected operation instead of causing a local canonical import, invented fallback or relaxed validation.

The initial connection cannot depend circularly on an existing PersonAgent in the new Space, ordinary Agreement or general TrustChannel. A constrained local read/provisioning contract can precede production inter-space trust, subject to its own admission and isolation guarantees. General network discovery, arbitrary remote queries, write interaction and negotiated governance remain separate capabilities. A generalized schema registry is not prescribed.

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
| Acquisition Commit incomplete | Retain saved identities, staged work and diagnostics; remediate and resubmit the same acquisition through the existing Commit contract. Do not report full onboarding success or admit operations lacking required authority. |
| Acquisition request outcome unknown | Query existing committed constitutive state under the approved lookup/retry contract; unavailable or ambiguous evidence must not trigger a fresh acquisition. Preserve any established sovereign association while recovering remaining work. |
| Acquired and closed | Open reconstructs the existing authority without reacquisition or bootstrap escalation. |
| Acquired and ready | Admit operations only under applicable sovereign/delegated authority. |
| Incompatible persistent state | Refuse incompatible Open or constitution without replacing identities or reopening bootstrap privileges. Where supported, offer an explicit choice to start a separate fresh environment; this does not recover the old Space. |
| No supported continuation established | Withhold the unavailable action. Do not offer speculative repair/retry or infer permission to acquire again. |

These distinctions determine the permitted choices; they are not additional sovereignty states or HolonTypes. Provisioning/loading evidence and lookup/retry mechanics retain their owning implementation gates. Existing Complete/Rejected/Incomplete remediation remains distinct from rehabilitation of an incompatible Space. If a supported continuation is not established, refusal is a valid outcome rather than a promise of recovery. Initial personal authority is resolved in §6.4. Compatibility includes installation and HolonSpace identity, Agent lineage, the code that consumes the CoreSchema and Agent Spaces definitions, established-association evidence and authorization-state interpretation. Compatible acquired state permits authorized Open; eligible compatible unclaimed state permits admitted constitution. Creating a separate fresh environment is a distinct choice and transfers neither the prior identity nor its contents.

### 6.2 Creation, acquisition and Commit remediation

Initial BioSocialAgent creation and sovereign acquisition MUST constitute one logical MAP transaction establishing the Agent, its authoritative Home Space, its required interior association, and the corresponding sovereign authorization state. Atomic acquisition in this specification means that complete semantic unit, using the existing MAP Commit outcomes and remediation/resubmission contract; it does not require all-or-nothing physical persistence on every attempt.

A human exercising legitimate control over a MAP installation may explicitly initiate personal self-constitution through its trusted Welcome experience. Provisioning precedes constitution; PersonAgent creation and acquisition of the installation's eligible, unclaimed HolonSpace then form one logical onboarding operation. This unilateral founding act requires neither external identity recognition nor a preexisting MAP Agent, Agreement or WeSpace admission. It confers no authority over another Agent or an already acquired space. Authorization of the human's constitution act does not depend circularly on an already established PersonAgent principal. The PersonAgent and its interior association are staged and committed together. General Declaration or CommitmentStructure implementation is not required to persist explicit constitutional evidence. Trusted boundaries, commitment evidence and recovery remain required; logical atomicity does not prove a physical atomicity mechanism. The separate collective pathway may acquire an already operating unclaimed We-Space under legitimate collective authority. The acquisition flow MUST NOT intentionally create an interior-less PersonAgent in a separate completed transaction. An Incomplete Commit may retain partially persisted work for remediation within the same logical acquisition.

Acquisition MUST:

- Establish semantic Agent identity independently of Holochain author identity.
- Confirm that the target HolonSpace is operational, unclaimed, eligible, and legitimately acquirable by this principal.
- Validate the complete prospective Agent, Home Space, interior relationship, inverse uniqueness, and authorization state.
- Prevent conflicting sovereign associations and duplicate successful acquisitions.
- Preserve the existing space's identity, type, and preexisting content.
- Support determining the durable outcome from committed constitutive state after interruption or response loss, without a separate constitution-completion artifact.
- Never report an Incomplete attempt as fully completed onboarding, use it to bypass required operational authorization, or reset an established sovereign association to Unclaimed.

Initial PersonAgent creation/acquisition uses ordinary MAP staging, pre-Commit validation and Commit within the existing executing-cell/write-authority boundary. Commit may return Complete, Rejected or Incomplete. Incomplete is an accepted partial-persistence outcome: successful writes remain saved, staged work and diagnostics remain available, and correctable failures may be remediated and resubmitted. Acquisition MUST preserve saved identities and existing associations across those attempts rather than create replacement Agents or repeat acquisition. No rollback extension or replacement transaction mechanism is required. The owning transaction and relationship-persistence contracts govern write authority, relationship completion, conflicts and retries.

A normal-order zome call that aborts has source-chain transaction semantics; a successful call carrying Incomplete has not aborted and may retain writes. Call-level atomicity therefore must not be inferred from a MAP Commit status. DHT propagation is separate: peers may observe saved operations at different times. After a lost response, query existing committed association state under the approved retry contract. Neither eventual visibility nor response loss requires transaction-wide recognition/replication. Concurrent local requests require conflict handling; cross-cell uniqueness is outside the first-space scope.

Descriptor-aware pre-Commit validation assesses the complete prospective constitutive graph; the committing cell warrants its semantic validity. PVL independently enforces the mandatory structural/integrity boundary, not comprehensive transaction-wide semantics. Ordinary reads rely on committed state without reconstructing the acquisition transaction or repeating cardinality, Home Space, historical or original-acquisition authorization validation. Normal Open also reuses committed packaged definitions: it does not reload their import files or repeat their type/relationship graph audit. First provisioning may verify newly loaded packages once; ordinary dependency resolution and shared Commit validation remain at their established use/mutation boundaries. Open still performs current access authorization and compatibility checks. No universal Staged → Committed → Recognized process is required; committed state is available for use subject to applicable access controls. Later discovery of semantic violations may inform trust/correction; retrospective transaction verification, TransactionWarrant artifacts and recognition thresholds remain deferred. This does not redefine unrelated contextual governance recognition in its owning specification.

Ordinary relationship mutation MUST NOT leave a committed BioSocialAgent without its interior or violate Home Space correspondence. Unrestricted removal or reassignment is not permitted. Transfer, succession, lost-credential recovery, and decommissioning require separately authorized procedures; no normal path may reopen bootstrap authority to perform them.

### 6.3 Bootstrap and Welcome

The first personal HolonSpace is provisioned with local CoreSchema before a PersonAgent exists; its target identity/name is not prescribed by its CoreSchema-hosting role. It remains an ordinary HolonSpace under narrowly scoped bootstrap authority until atomic PersonAgent creation/acquisition establishes its sovereign association. Provisioning establishes the HolochainAgent and execution environment, local CoreSchema and Agent Spaces foundation, eligible unclaimed space, Welcome capability and narrowly scoped constitution authorization. It does not establish a sovereign PersonAgent or grant unrestricted access to ordinary mutations or operational Dancers.

**Welcome to the MAP is a foundational onboarding capability, not an operational Dancer.** It may prepare identity/authorization evidence and initiate acquisition in an unclaimed space. Operational Dancers cannot supply the sovereignty on which their own authorization depends.

### 6.4 Identity and authorization boundary

**Local Sovereign Constitution is the intended production authority model for initial personal AgentSpace acquisition.** The human's legitimate control of the installation is the basis for self-constitution; MAP or an application operator does not grant identity or sovereignty. External identity providers, KYC or legal identity verification, proof of unique biological personhood, prior MAP membership, third-party attestation, recognition by another Agent, WeSpace admission and Agreements are not prerequisites. Constitution establishes only a personal sovereign presence within the installation, not legal identity, biological uniqueness, authority over other Agents or entitlement to enter another Agent's space.

The human initiates constitution; the resulting PersonAgent is the sovereign principal. Authentication, credential/capability lifecycle, principal/author/executor/delegation resolution, trusted enforcement and security assurance belong to [MAP Client Security](../security/map-client-security-design-spec.md). Agent Spaces supplies eligibility, constitution-specific operation/resource scope and the domain preconditions below; it consumes the shared initial local authorization contract rather than defining security mechanisms.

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

Retaining an incompatible Space preserves an artifact, not a supported recovery path. Listing or selecting its directory does not establish that available code can reconnect to it, interpret its schemas or rehabilitate its state. The current runtime MUST NOT imply recoverability from retention alone. Starting a fresh environment is not an Upgrade, identity continuation or transfer of the old Space's contents.

Upgrade and rehabilitation require design at the boundaries between code, schema components and persisted state. CoreSchema components are correlated with the coordinator/host code that relies on their definitions; compatibility cannot be established from a retained directory or schema version label alone. Integrity-zome changes require migration to a new DHT rather than an in-place coordinator update.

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

## 9. Incremental multi-space environments and deployment compatibility

The first personal HolonSpace remains the authoritative CoreSchema host. A minimum additional-space substrate can be established independently of personal VisualizerUsages, Slot preferences, generalized DAHN Agent/context selection, profiling, Personas, shared admission and collective constitution. Its genuine dependencies are independent durable execution contexts, schema/reference availability, safe routing and the authority required for each exposed operation. The inherent We-Space aspect of every HolonSpace requires none of that infrastructure to exist conceptually.

A supported local deployment can distinguish multiple provisioned spaces, rediscover their identities after restart, select the intended execution context and use the permitted operations there. This does not imply that every space supports the same operations. Additional-space provisioning, CoreSchema access, explicit local routing, repeatable constitution and governed inter-space interaction retain separate capability boundaries. Basic infrastructure and nonprivileged discovery may proceed while first-space security/validation integration is unfinished; additional constitution and acquired-space Open remain gated on their applicable Client Security and shared enforcement contracts. Even development cell installation requires a bounded trusted provisioning path; development mode is not a general authority bypass.

Early interfaces MUST preserve distinct Agent, HolonSpace, HolochainAgent, Persona, conductor, CellId and device identities; one authoritative Home Space; explicit sovereign context; local stewardship versus remote references/caches; and acyclic schema dependencies. Per-space transactions, caches, schema evidence and runtime decisions must not leak across selected contexts. The original first Space's content and identities must survive both successful and failed additional-space provisioning.

Generalized cross-space policy, Agreement negotiation, production TrustChannels, multi-device identity continuity, complete remote query traversal and full DAHN multi-space navigation are not prerequisites for the bounded substrate. Each later workflow depends only on the mechanisms it actually uses. Collective constitution within an existing We-Space does not inherently require inter-space transport; crossing a space boundary introduces the corresponding authorization and reference contracts. Upgrade and rehabilitation remain separate future design (§6.7), not an implicit purpose or result of provisioning another Space.

## 10. Persistence and runtime requirements

Provisioning MUST record durable completion independently of incidental schema presence. Compatible authorized Open MUST reconstruct the same installation, HolonSpace, Agent association, and saved holons without reprovisioning. Interrupted provisioning/acquisition, duplicate calls, conflicting associations and partial durable state use the existing shared evidence and Commit contracts to determine supported continuation or refusal; neither an in-memory space ID nor a successful transport response alone proves readiness. Incompatible versions require safe refusal, not an implied repair or Upgrade. Future version transitions and rehabilitation follow the separate design boundary in §6.7.

Existing Reference Layer binding, TransactionContext mutation/Commit, and wire projection boundaries must be preserved. No direct-storage shortcut or competing mutation API should be introduced. Descriptor recognition and validation follow their owning specifications; opening is not permission to replay initial content acceptance on every startup.

Schema descriptors should be introduced through non-Core packages and ordinary configured imports, with direct dependencies, single `extends` declarations where applicable, and both relationship directions declared consistently with the TDL/descriptor rules. Generated JSON/manifests are produced by repository tooling, not manually edited. The relational AgentSpace model removes the earlier requirement to create an AgentSpace/ISpace/WeSpace inheritance hierarchy.

## 11. Constraint enforcement responsibilities

The existing descriptor-aware validator and transaction machinery own enforcement; no parallel semantic validation system is introduced.

- Descriptor contracts express actual type lineage, declared/inverse endpoint compatibility, committed BioSocialAgent interior requiredness, and the space-side zero-or-one sovereign constraint.
- Prospective Commit assessment includes affected local declared and derived inverse occurrences, Home Space correspondence, and the effect of removal or replacement. Incomplete staged construction is not admitted as valid committed state.
- [Client Security](../security/map-client-security-design-spec.md) owns acquisition admission and execution authority; structural validity alone is not authorization.
- Commit orchestration and its owning persistence contracts establish the required all-or-nothing acquisition outcome, conflict handling, completion evidence, and retry/recovery behavior.
- Client Security resolves sovereign principal, Holochain author, executor and delegation; operational readiness does not change persistent sovereignty.
- Holochain integrity validation remains within its owning architectural boundary; descriptor-dependent semantics must not be silently moved into integrity validation.

**AS1/AS2 enforcement boundary.** General relationship pairing, mirrored endpoints, occurrence compatibility, order/duplicate policy, binding-aware cardinality, affected saved/inverse buckets and add/remove/replace effects are already specified by the [relationship constraints](../type-system/relationship-constraints-design-spec.md), [descriptor rules](../type-system/descriptor-semantics-rules.md) and [Commit validation §12](../validation/commit-validation-design-spec.md#12-multi-hop-relationship-validation). Their complete Commit enforcement is shared Capability 4 work, not Agent Spaces design to reopen. Discovery and inverse materialization do not prove cardinality enforcement. Pairwise holon-deletion execution remains explicitly proposed in its owning specification; the approved directional values do not settle that algorithm.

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
12. **Inherent We-Space and collective distinction:** every HolonSpace is a We-Space; neither its existence nor participation automatically constitutes a collective Agent, membership or I-Space.
13. **Agent participation:** Agents, not their I-Spaces, participate in We-Spaces through contextual roles; participation does not transfer Home Space ownership or sovereign interiors.
14. **Holonic duality:** the Agent is a whole with an interior and may be a part through participation; an AgentSpace does not independently exercise agency.
15. **PersonAgent/Person distinction:** PersonAgent is a BioSocialAgent and digital extension; Person is an ordinary informational domain holon, not a sovereign Agent.
16. **Contextual privacy:** public Persona or Visualizer references do not expose private Agent identity mappings or configuration.
17. **Independent ownership:** Home Space, semantic Agent owner, and applicable configuration scope remain separate.
18. **Deployment independence:** initial sovereignty and personal configuration do not depend on independent-space infrastructure, while preserving future compatibility.
19. **Complementary aspects:** every HolonSpace inherently has a We-Space aspect; authorized acquisition adds an I-Space aspect while preserving the existing shared context. Emergent agency and formal constitution remain distinct.
20. **Atomic acquisition:** BioSocialAgent creation, Home Space, sovereign association and authorization state form one atomic MAP transaction.
21. **Sovereignty continuity:** acquisition persists independently of runtime readiness; there is no separate persistent Active sovereignty state.

## 13. Open design decisions and gates

### Initial schema and sovereign acquisition

- **D1 — Sovereign relationship semantics and shared enforcement.** §2.3 settles endpoints, Lineage/Lineage binding, definitional status, cardinalities and historical continuity. Agent Spaces owns those declarations. Shared relationship/reference/validation/persistence owners resolve source-version and inverse traversal, authoritative history, current-version/branch resolution and reusable historical enforcement. Home Space correspondence and both continuity invariants remain prerequisites, not an AS2-local validator. Pairwise deletion execution remains separately owned.
- **D2 — Initial constitution authority: architecturally resolved.** Local Sovereign Constitution (§6.4) is the intended production model. Remaining local authorization and assurance decisions belong to Client Security §8. Commitment/conflict/recovery mechanisms belong to shared transactions/persistence. Agent Spaces defines constitution eligibility, required effects and completion semantics and consumes these contracts.
- **D3 — Sovereign execution integration.** Client Security owns trusted principal/author/executor/delegation resolution. Agent Spaces integrates that authority with acquired sovereignty and runtime readiness; it does not design a general authorization engine.
- **D4 — Lifecycle evidence and recovery.** The completed-constitution predicate is resolved as committed IsInteriorOf, with no completion artifact or Recognized stage. Existing Complete/Rejected/Incomplete Commit semantics, including partial-persistence remediation and resubmission, are accepted; an all-or-nothing rollback correction is not a prerequisite. Existing-state lookup, competing attempts and retry identity remain shared mechanism gates; Agent Spaces owns their lifecycle outcomes. Provisioning/schema-loading completion and compatible authorized Open still require bounded evidence contracts, not a global schema-readiness marker. Unsupported continuation is withheld; incompatible-Space rehabilitation is separate future design (§6.7). Current restart authorization belongs to Client Security. No persistent Active state or reacquisition is introduced.
- **D5 — Architectural choices resolved; bounded delivery checks remain.** §§2.2.1–2.2.2 approve hierarchy/abstractness, name properties, keyless PersonAgent instances, package identity/location, Core-only dependency and configured import route. Shared optional-template composition belongs to #868/#87 and is not required by the current NoneRule contract. Tooling/packaging compatibility is checked during implementation without another type system or loader. Identical-version reuse is the target; current repeated-create rejection must be disclosed until shared loader reconciliation exists.
- **D6 — Existing CoreSchema integration:** preserve the same first personal HolonSpace and locally bootstrapped content through constitution; reconcile current MAP.CoreSchemaSpace naming assumptions without creating a replacement space. Establish compatible Open over the consuming code, local schemas, association evidence and authorization state, without duplicate canonical content. Incompatibility permits refusal or a supported explicit fresh-environment choice, not inferred recovery. Upgrade/rehabilitation component boundaries and transitions are deferred under D14. Deployment-controlled future sourcing remains distinct.

### Personal state and DAHN integration

- **D7 — Personal Usage semantics:** approve ownership/inverse, multiplicity, Home Space, applicable scopes, key isolation, deletion/reassignment and migration of existing records.
- **D8 — DAHN integration:** resolve index validity, selection precedence, background persistence and context changes consistently with owner-directed composition.

### Incremental infrastructure and later capabilities

- **D9 — Incremental independent-space substrate:** resolve independent cell/DHT lifecycle, durable Space/context binding, explicit local selection, bounded access to the existing authoritative CoreSchema, guest-side external descriptor interpretation and reference persistence. A trusted locally configured source is permitted under §5.3; exact admission, routing and cache contracts require owning runtime/reference/security design. Personalization and generalized inter-space governance are not blanket prerequisites. General remote interaction remains separately gated.
- **D10 — Persona lifecycle:** durable Persona/key relation, rotation, revocation, Holochain identity mapping and private disclosure.
- **D11 — We-Space participation:** qualified roles, admission, routing and shared/personal configuration; complementary space aspects and Agent-side participation are settled.
- **D12 — Agreements and collective governance:** accountable-party eligibility, constitution and representative authority, AgreementParticipation, Roles, TrustChannels and external commitments. Collective emergence and acquisition of an existing We-Space are supported architecturally; exact governance remains open.
- **D13 — Sovereignty succession:** authorized transfer, recovery and decommissioning without reopening bootstrap privileges.
- **D14 — Upgrade, DHT migration and rehabilitation:** establish compatible code/schema component boundaries, supported transitions, identity/content treatment and interruption policies (§6.7). Consider prior-code selection/rebuild and schema updates without presuming either is a supported repair. Retaining an incompatible store does not resolve this gate.



## 14. Design provenance

- Stable-Space decision, 2026-11-27: general type-level non-versionability and relationship-level write-once policy are the intended mechanisms for stable HolonSpace identity and fixed Home Space assignment. Refinement: definitional relationships remain valid on non-versionable types and their committed membership is effectively write-once; the earlier requirement to make every outgoing Space relationship non-definitional is superseded. Related descriptive holons and uniformly Version-bound inbound Space references remain proposals (§2.1.1).

- Multi-space reconciliation, 2026-11-25: every HolonSpace is inherently a We-Space; acquisition adds the I-Space aspect without changing Agent-side participation. The bounded additional-space substrate is independent of personalization; provision, schema access, routing, constitution and governed interaction remain distinct capabilities. Existing authority and first-space identity are preserved.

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

- AS2 resolutions, 2026-11-15: completion uses committed IsInteriorOf with no repeated read-time acquisition validation; acquisition uses one logical MAP transaction with accepted Commit remediation/resubmission, distinct from DHT visibility and without a new rollback prerequisite. House Troupe execution uses a bounded local policy and existing contexts. Readiness is per-Dance; no general resolver or global activation/completion marker is prescribed. AS1's type-free key is retained. Supplemental D1/D2 names refer to completion/commitment topics and do not renumber unrelated register entries. Open CS-L1, concurrency and retry mechanisms are not resolved by these decisions.

- Keyless PersonAgent decision, 2026-11-16: select NoneRule for the current milestone; retain required/optional names and lineage-based sovereign identity, removing key-composer and Apple signing from the isolated creation implementation path. Production authorization assurance remains independently required.
