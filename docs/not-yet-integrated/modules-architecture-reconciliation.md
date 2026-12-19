# MAP Modules Architecture — Reconciliation of the Working Design and Subsequent Inquiry

**Status:** Exploratory concept; unresolved decisions below are not accepted runtime contracts.
**Reconciled:** December 18, 2026, against current Dev Docs main and delivered map-holons foundations.
**Sources:** [earlier working design](module-arch.md) and
[versioning/Mirror inquiry](map-modules-versioning-mirrors-and-ontological-commoning.md),
extracted from branch 89. The earlier source remains historical; this document
does not promote all of its mechanics into the active design.

## Baseline and terminology

[Holon Evolution](../core/architecture/holon-evolution-design-spec.md) and
[Knowledge Evolution Architecture](../core/architecture/knowledge-evolution-architecture.md)
are authoritative. Coordinated evolution now uses **EvolutionaryUnit (EU)**,
formerly Module. Module below is the historical packaging/release proposal, not
a newly approved type alongside EU. How packaging and releases map to EUs is
explicitly open (D1/D9); the shared resolver remains the version-selection owner.

The baseline already fixes root affiliation, including Unaffiliated, at first
persistence. The root affiliation is Version-bound to the EU root; successors
derive it and cannot transfer it. An adopted exact EU configuration determines
affiliated selection, independently of that affiliation anchor. Confirmed
unaffiliated selection uses LatestSettled; unavailable required evidence is an
error. Packaging/release inclusion must not be used as later affiliation.

These documents propose release/disclosure concepts without activating release
gates, changing core schema membership, replacing Commit or imposing retrospective
recognition. Their unresolved decisions do not reopen accepted hybrid contracts.

## Design authority versus delivered functionality

The baseline paragraphs above summarize the authoritative target design, not a
claim that every affiliated or hybrid path is active. Source was inspected on
map-holons main `d7bc24d2c` for this reconciliation; no runtime tests were rerun.

- [Map-holons #904](https://github.com/evomimic/map-holons/pull/904) delivered the
  standalone lineage-resolution/registry foundation, immutable root-affiliation
  checks and explicit unaffiliated-only native/client scope. It did not deliver
  EU schema/configuration materialization or a Module release/adoption service.
- [#910](https://github.com/evomimic/map-holons/pull/910) delivered atomic local
  Commit, lifecycle/removal safety and OutcomeUnknown fencing. It did not resolve
  release-wide publication, remote acknowledgment or interrupted adoption.
- [#915](https://github.com/evomimic/map-holons/pull/915) delivered authored-reference
  binding and direct Schema-dependency tooling. Its source-package closure is
  based on Schema ownership/DependsOn; a TDL source package is not evidence of a
  Module/EU packaging, release or Mirror runtime capability.
- [Hybrid preparation #897](https://github.com/evomimic/map-holons/issues/897) and
  [navigation/activation #898](https://github.com/evomimic/map-holons/issues/898)
  remain separate delivery owners. This concept neither delivers those paths nor
  adds Module decisions as prerequisites for them.

No delivered implementation of the proposed release/Mirror/adoption capability
was identified in this source review. References, schemas, immutable versions,
queries and loader packages are reusable foundations, not proof of that capability.
Merging these notes preserves inquiry; it accepts no new runtime type, containment
layer, reference carrier, publication gate or implementation sequence.

## 1. What the earlier design established

The earlier proposal contributes the following candidate principles, subject to the decision register:

1. A **Module** is a sub-Space unit of coordinated development, release, publication, dependency management, and adoption—not a Space, Agent, namespace, or merely an arbitrary collection.
2. **Commit is not release.** A Module Workspace may contain durable, committed but unreleased holon versions; intermediate versions must not become externally published through inverse side effects.
3. A **Module Release** is an immutable, validated, deterministically resolved configuration of member HolonVersions and dependency bindings. A manifest/release package expresses its closure without requiring physical copies of externally homed holons.
4. **Publication is not adoption.** Stewardship Anchors/release lineage support successor discovery, while consumers retain control over adopting a successor. Adoption produces new local versioned state rather than mutating existing released state.
5. **Packaging does not change intrinsic holon identity.** Module membership belongs primarily to the containing release; ordinary relationship identifiers and syntax need not be module-qualified. A HolonVersion's inclusion in a release need not re-version the holon.
6. Boundary-crossing inverse *visibility* must be governed by release/publication rather than unconditional holon commit. Historical, released-head, and locally adopted inverse views are different projections.
7. Proposed release activation should be coherent, validated, idempotent and recoverable across its defined boundaries. Atomic local Commit does not establish multi-call, cross-Space or release-wide atomicity. Workspace representation, nesting, exports, and release branching remain open.

The newer inquiry **extends** these principles; it does not replace the commit/workspace/release/publication/adoption lifecycle.

## 2. Revised core model

### 2.1 Semantic Modules, independent of files

A Module groups holons into a semantically cohesive body that can evolve privately and release coherently. Modules apply to arbitrary holons, not only schema descriptors. TDL files and loader passes are representations and mechanisms, not Module boundaries. Reorganizing the Core Schema TDL should follow semantic cohesion while preserving the compiled graph unless a separate semantic change is approved.

For schema definitions, **Space → Schema → Module → member types** is one candidate containment model, not an accepted intermediate ownership layer. The earlier document's generic **AgentSpace → Module → Holon** and possible *nested Modules* are not necessarily contradictory: they describe a more general packaging model. However, whether a Schema is always an obligatory intermediate container for a Module, and whether nested Modules are legal within schema containment, **must be specified rather than inferred**. Do not silently implement either tree as universal.

A Module is not a new Home Space or authority membrane. Holons retain exactly one Home Space. Module membership should not be embedded in holon identity or ordinary relationship syntax. Whether membership is exclusive, and how generic Modules outside schema definitions are contained, remain open.

### 2.2 Two levels of versioning

- **HolonVersion:** immutable fine-grained content; non-definitional relationship populations may still change without a new source version.
- **Relationship binding:** exact Version target or normalized Lineage root, with exact source and binding-aware runtime selection. A release must not rewrite those anchors or treat every direction as Version-bound.
- **Module Workspace:** mutable/durable unpublished configuration.
- **Module Release:** immutable validated configuration identifying exact member versions and effective resolved dependencies.
- **Module binding:** proposed accepted release/configuration context; policy and recorded adoption are distinct from both affiliation and the shared resolver.
- **Stewardship Anchor/release lineage:** enduring discovery channel for published successors, not a mutable binding that changes existing releases.

The key advance is **coarse-grained acceptance**: accepting B's release means accepting the constituent holon versions and dependency configuration B released, rather than rebinding each constituent separately. Semantic-version compatibility policies may authorize automatic acceptance, but the result is still an explicit, recorded adoption transition. Human-readable SemVer labels are optional; deterministic release identity is essential.

**Determinism versus lineage:** The earlier rule against mutable `latest` in released graphs is retained. A lineage-bound relationship may retain its lineage *intent*, but its effective resolution **within a particular immutable release context** must be reproducible. An adopted successor creates new local versioned/released state; it does not retroactively change an old release. Exact version pins that conflict with a Module release's included versions require an explicit resolution rule; do not silently reinterpret them. Exact member versions alone do not freeze non-definitional relationship state; reproducible release capture must address that separately (D13).

### 2.3 Contextual dependency resolution

```
Module A @ R3
  |-- direct dependency: C @ R1
  `-- dependency: B @ R4
                         `-- dependency: C @ R2
```

A's adoption of B@R4 accepts B's dependency on C@R2 **within B's context**; it does not change A's independent binding to C@R1. Multiple versions of a Module or holon lineage may coexist in a larger Space. This is a deliberate alternative to global dependency unification.

Coexistence does not guarantee semantic compatibility. When data interpreted in different contexts interacts, a contract, mapping, or validation rule must establish the required compatibility. Resolution context is therefore part of reference interpretation, even when it is not encoded in ordinary holon identity or relationship syntax.

**Transitive closure** is a deterministic closure of *bindings in their respective contexts*, not a command to flatten every dependency lineage into one Space-wide version.

## 3. References, dependencies, and Mirrors

### 3.1 Preserve direct references; derive dependency context

The earlier design explicitly protects ordinary direct references (`X@v4 → Y@v2`) and warns against rewriting them into `Module::Y` or changing holon identity when packaging changes. The newer inquiry insists that dependencies be discoverable from the *actual cross-boundary reference graph*, rather than maintained in parallel lists.

These requirements can coexist if **semantic target identity remains independent of dependency-resolution metadata**. A reference can retain its direct semantic target while its resolution/publication context is discovered or represented through a dependency-bearing Mirror or shared binding context.

**Not yet settled:** whether *every* cross-Module reference must route physically through a Mirror/ModuleDependency. That stronger requirement could contradict the earlier direct-reference principle and create packaging-induced reference churn. Treat mandatory indirection as a design candidate, not an established invariant. An explicit Module-export reference remains a distinct optional feature.

### 3.2 Two Mirror roles

| Dimension | Same Space, different Modules | Different Spaces |
|---|---|---|
| Boundary | Versioned publication/acceptance context | Authority and information membrane, plus version acceptance |
| Target knowledge | Native holon/Module may be known | Only externally authorized identity and semantics need be known |
| Mediation | Accepted Module release and contextual holon resolution | TrustChannel, Agreement/DEC, IAA, shared ontology, observable projection |
| Inverse | Local memoization avoids forcing target Module release changes | Local unilateral assertion; not remote acknowledgment |
| Validation | Shared Home Space applies existing Commit admission | Remote Home Space admits authoritative state; receiver validates local Mirror and authorized shared contract |

Both may provide local relationship endpoints and dependency discovery, but **do not assume they must be one concrete HolonType**. A shared Module dependency context may support several Mirrors; whether to materialize a Mirror for each reference is open.

An inter-Space Mirror should **not require disclosure of the remote native Module, descriptor lineage, or internal version history**. The external dependency may be on a TrustChannel and shared semantic contract rather than on a remote internal Module. This is a substantive refinement of the earlier sketch in which a foreign reference could directly resolve a remote `HolonVersion`.

### 3.3 Relationship assertions, inverses, and release gates

Distinguish:

1. **Local commit:** persist a working assertion in its Home Space; do not expose unreleased intermediate versions across publication boundaries.
2. **Module release:** validate and establish the immutable published assertion set. This is the earliest point at which a cross-boundary assertion becomes eligible for publication.
3. **External communication:** transmit or expose an authorized assertion or projection, if the governing TrustChannel/IAA permits it.
4. **Remote acknowledgment/recognition:** optional and separately governed; it does not follow from an inverse being locally memoized.
5. **Consumer adoption:** separately accept an offered successor or observable projection into new local versioned state.

The earlier document's phrase **"publish inverses at release" must be read as "make eligible released assertions and their authorized derived inverse views available"**, **not** as an instruction to write inverse links into a foreign authoritative holon or to assume remote acknowledgment. Release is necessary but not sufficient for inter-Space disclosure: TrustChannel authority and the IAA also apply.

Historical, released-head, and adopted views must remain distinguishable. Successor availability belongs to release lineage/Stewardship Anchors, not to domain inverse semantics.

These are proposed visibility projections, not physical deletion or replacement
of historical SmartLinks. Mutable and structural inverse buckets retain exact
source-version evidence under the hybrid contract. Shared Lineage-root membership
is reserved for eligible fixed associations. Effective reads resolve and intersect
actual participation evidence; a root alone does not prove membership. Release
filtering must compose with that behavior rather than repurpose it. A committed
working version must not be hidden from ordinary authorized local reads merely
because release gates are proposed here.

## 4. Ontological commoning and membrane opacity

Inter-Agent interactions take place within a **We-Space**. Each participating sub-agent has a TrustChannel into that We-Space, governed by a multilateral Agreement or unilateral Declared External Commitment (DEC). The applicable Information Access Agreement (IAA) specifies accessible information and safeguarding responsibilities according to the participant's role.

**Ontological commoning** provides a shared Agreement vocabulary to which each Agent maps its native ontology. Agent A and Agent B need not share native descriptor versions, Module releases, or internal dependency graphs to interact. The shared ontology is the interoperability contract; native ontologies remain sovereign.

Consequently, an inter-Space Mirror is best understood as **A's accepted authorized projection of B's externally shared information**, not a replica of B's native holon. It may expose only a subset of properties and relationships, expressed in the shared vocabulary. Different participants can have different projections and observable version histories under different IAAs.

If B changes an internal holon version but the authorized projection to A is unchanged, **A has no new observable version to accept and should not learn of the private change merely through the reference**. A new authorized projection can become available without automatically replacing A's accepted Mirror. Changes to the IAA or shared ontology may also change the projection.

The older document's release discovery and update-candidate machinery remains applicable, but **cross-Space candidates must be described in terms of authorized observable changes**, not necessarily B's private native version identifiers. Release notifications themselves must respect membrane opacity.

## 5. Validation, recognition, warranty, and acceptance

A holon has one authoritative Home Space. Descriptor-aware pre-Commit assessment
and PVL have distinct roles under the active
[transaction contract](../core/transactions/transactions-design-spec.md) and
[validation design](../core/validation/commit-validation-design-spec.md).
PVL does not interpret descriptor graphs. Ordinary committed use does not require
a universal later recognition stage. The older post-replication recognition
pipeline is superseded; optional recognition/warranty governance remains future work.

| Responsibility | Meaning / boundary |
| --- | --- |
| Pre-Commit semantic assessment | Existing descriptor-aware admission of the prospective local graph; no Module-specific bypass. |
| Peer validation | Existing structural/integrity boundary, independent of descriptor-graph interpretation. |
| Commit persistence | Atomic local Commit: Complete/no-write Rejected, verified abort retaining host pre-call work for supported retry, and non-retryable OutcomeUnknown. No persisted-prefix continuation. |
| Proposed release validation | Reproducible membership, bindings and publishability; it adds to rather than replaces existing admission. |
| Cross-Space warranty and verification | Origin warrants shared information; recipient checks the authorized shared contract without requiring hidden native descriptor data. |
| Local acceptance | Proposed recorded adoption of an authorized projection or release; local Mirror state uses ordinary admission. |

Release validation must not pretend exact member IDs capture mutable relationship
populations. External release validation must also respect hidden native state.
Any later accountable recognition record or warranty reconciliation needs its own
contract; it is not a new prerequisite for committed local use.

## 6. Reconciled lifecycle

```
LOCAL AUTHORITATIVE SPACE
  edit / stage
      -> existing descriptor-aware pre-Commit assessment
      -> atomic local Commit / PVL boundary
         Complete proceeds; Rejected or verified abort does not publish a prefix
         OutcomeUnknown fences mutation/replay; general user recovery is deferred
      -> durable Module Workspace (not externally published)
      -> Module release validation
      -> immutable Module Release + manifest / exact contextual bindings
      -> release activation / publication eligibility
      -> Stewardship Anchor successor availability

SAME-SPACE CONSUMING MODULE
  discover released successor
      -> assess candidate under policy
      -> rebind accepted Module context in local working state
      -> validate and release new consuming Module version

CROSS-SPACE PARTICIPANT
  authorized TrustChannel / Agreement or DEC / IAA
      -> map to shared ontology and enforce disclosure contract
      -> expose authorized projection (not native internal graph)
      -> consumer detects meaningful observable successor
      -> consumer verifies shared contract and chooses acceptance
      -> local Mirror / accepted state through ordinary admission

RELATIONSHIP INVERSES
  local memoization may preserve graph coherence
      != remote communication
      != remote recognition
      != adoption
```

The diagram illustrates a proposed release lifecycle around atomic local Commit. A confirmed abort rolls back that local attempt; retry consumes retained host pre-call work, not partly persisted release effects. Unknown publication cannot be replayed or treated as proof of a complete release. Complete local Commit alone does not establish complete release activation, disclosure or remote acknowledgment. Cross-call activation, interrupted adoption and any recovery beyond the shared boundary remain open under D12.

## 7. Design tensions requiring explicit decisions

| ID | Tension | Reconciled position / open question |
|---|---|---|
| D1 | Packaging versus EU | **Open:** decide whether packaging is an EU, a separate grouping or a release view; reconcile schema/generic containment and nesting without changing current Schema ownership. |
| D2 | Semantic cohesion versus release cohesion | **Open:** choose the relationship between semantic groups and coordinated release boundaries. Neither file layout nor domain taxonomy alone settles membership. |
| D3 | Direct references versus mandatory Mirror routing | **Open:** whether any boundary requires a Mirror/dependency object, its scoped identity and canonical reuse. Preserve stable direct target anchors and ordinary relationship syntax; no new provenance on HolonReference or SmartLinks is selected. |
| D4 | Release representation and configuration | **Open:** choose manifest/configuration representation and reproducible contextual closure using the shared resolver. **Fixed baseline:** explicit Version pins cannot silently retarget; affiliation is not configuration adoption. |
| D5 | Transitive contexts versus utilization context | **Open:** define how independently adopted dependency configurations enter explicit utilization contexts without changing the shared resolver or conflating EU affiliation. The example proposes coexistence, not an already available multi-context API; interoperability needs its own compatibility contract. |
| D6 | Inverse visibility and release gates | **Open:** compose historical/released/adopted visibility with hybrid navigation. **Fixed baseline:** retain exact mutable/structural evidence, eligible fixed-root support and write authority; visibility does not authorize remote mutation. |
| D7 | Discovery versus membrane opacity | **Open:** release lineage/Stewardship Anchor representation and authorized discovery. Proposed disclosure is limited to observable projection changes, not private native versions. |
| D8 | Admission versus future recognition/warranty | **Fixed baseline:** pre-Commit assessment/PVL, ordinary committed use and atomic Commit outcomes. **Open:** optional accountable warranty or later recognition records, without a mandatory post-Commit gate. |
| D9 | Inclusion versus affiliation | **Open:** distinguish release inclusion, dependency use, exclusive ownership and aggregate releases. **Fixed baseline:** root EU affiliation/Unaffiliated status cannot change; inclusion is not transfer or reassignment. |
| D10 | Semantic versions and automated policies | **Open:** optional labels/policies, compatibility criteria and migration/removal behavior. Proposed adoption yields recorded local state rather than publication-driven rebinding. |
| D11 | Projection identity and versioning | **Open:** stable external identity, observational equivalence (visible properties and relationships), mapping/IAA changes, and acceptance histories without exposing private native IDs. |
| D12 | Release activation and interrupted work | **Open:** complete release evidence, staging/activation, idempotency, branching, cross-call interruption and supported continuation/refusal. Consume atomic local Commit, verified-abort host-work retry and OutcomeUnknown fencing; local rollback does not supply distributed release/recovery guarantees. |
| D13 | Mutable relationship state | **Open:** define which non-definitional facts a release captures, how they are represented/reconstructed and which reads are reproducible. Exact member versions alone do not supply a frozen graph. |

Rows marked **Open** describe this future capability. D2's semantic cohesion,
contextual coexistence and opacity are proposed direction, not complete
mechanisms. D10 and D11 retain their explicit representation/compatibility
questions. No schema or implementation sequence is authorized by this register.

## 8. Candidate implementation boundaries after design resolution

**A possible minimal slice**, after its applicable decisions are resolved, would explore:

1. Explore the identity and membership/release representation selected through D1/D4/D9, without presuming a new Module HolonType or changing ordinary holon identities.
2. Distinguish committed/unreleased working versions from released versions.
3. Produce immutable Module Releases with exact member versions and reproducible contextual dependency bindings.
4. Gate cross-Module and cross-Space *publication eligibility* on release; prevent unreleased inverse leakage.
5. Preserve authoritative local inverse evidence and distinguish external visibility from remote acknowledgment; do not assume a release can write another Home Space.
6. Support Stewardship Anchor successor discovery, recorded pull-based adoption, and historical/released-head/adopted views.
7. Test release atomicity, idempotency, recovery, and the absence of intermediate-version leakage.

**Then specify and implement the dependency-resolution layer**: contextual resolution, shared Module bindings, holon pin/lineage interaction, optional Mirror materialization, and compatibility/removal cases. Avoid forcing Module-qualified identity or universal physical indirection before those semantics are tested.

**Treat the cross-Space projection/TrustChannel layer as a distinct integration track**: Agreement/DEC/IAA vocabulary, mapping, authorization, projection identity, membrane opacity, remote warranty, and local Mirror admission. The Module vertical slice should not falsely claim these are already implemented.

**Finally, reorganize schema TDL by cohesive Modules** once the semantic membership and dependency rules are stable. Use graph-equivalence checks against the current compiled Core Schema and keep loader staging/ordering independent of the chosen Module boundaries.

## 9. Candidate invariants constrained by the accepted baseline

The owning specifications retain authority for Home Space, identity, binding,
admission and write boundaries. Release/Mirror/disclosure properties below are
proposed outcomes subject to D1–D13, not an additional normative specification.

1. **Single Home Space:** Packaging never changes a holon's authoritative Home Space.
2. **Admission, Commit, proposed release/publication and adoption are distinct:** no mandatory later Recognized stage is added to committed local use.
3. **Deterministic releases:** Every immutable Module Release reproducibly identifies exact effective versions and dependency bindings, even where source relationships express lineage intent.
4. **Contextual acceptance:** A consumer accepts a Module's coherent configuration without globally rebinding other independent dependency contexts.
5. **Identity neutrality:** Ordinary holon identity and relationship syntax are not rewritten merely because packaging changes.
6. **No intermediate leakage:** Unreleased working versions do not cross Module publication boundaries through inverse side effects.
7. **Non-authoritative inverse:** A locally memoized or externally discoverable inverse is not proof of remote re-authoring or acknowledgment.
8. **Agreement-governed membrane:** Cross-Space visibility is limited to authorized shared-ontology projections; remote native ontology and version history remain private unless separately authorized.
9. **Observable evolution:** Private remote changes that leave an authorized projection unchanged do not generate a new observable version for that recipient.
10. **Home Space admission and warranty:** Existing Commit admits authoritative state; receivers verify shared contracts rather than hidden native descriptor completeness. Accountable warranty machinery remains open.
11. **Pull-based adoption:** Publication and successor discovery do not mutate existing consumer bindings; automated policies authorize recorded local transitions.
12. **Safe publication:** Release activation is semantically atomic, idempotent, validated, and recoverable.

## 10. Overall conclusion

The earlier proposal sketches **candidate lifecycle mechanics**: private Module work, immutable releases, deterministic manifests, release-gated publication, Stewardship Anchors, and pull-based adoption. The later inquiry supplies the **semantic boundary model**: contextual dependency resolution, coarse-grained binding, two Mirror roles, ontological commoning, membrane opacity, and Home Space validation sovereignty.

These are broadly complementary. The substantive corrections are that cross-Space inverse publication cannot imply remote authoritative mutation or recognition; cross-Space Mirrors need not expose remote native Modules or versions; direct references must not be casually replaced by mandatory packaging-qualified indirection; and schema-specific containment must be reconciled with the earlier generic/nested Module model.

**Working architectural summary:** *Holons evolve under the accepted affiliation, resolution and admission contracts in their unique Home Space. Modules develop privately and publish deterministic, contextually resolved configurations. Consumers adopt coherent releases by pull. Mirrors mediate reference boundaries without compromising authoritative ownership. Across Agent membranes, TrustChannels expose only Agreement-governed shared-ontology projections, whose validity is warranted by the originating Agent rather than revalidated against inaccessible native descriptors by the recipient.*
