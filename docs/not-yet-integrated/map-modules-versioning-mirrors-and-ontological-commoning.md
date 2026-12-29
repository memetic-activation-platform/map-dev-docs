# MAP Modules, Version Binding, Mirror Holons, and Ontological Commoning

**Status:** Non-authoritative exploratory concept; not an active design specification or implementation authorization. The owning specifications take precedence over this preserved inquiry.
**Reconciled:** December 18, 2026, against current Dev Docs main and delivered map-holons foundations.
**Reading-boundary refresh:** December 29, 2026; documentation reconciliation only, without new runtime inspection or tests.
**Decision register:** [Module architecture reconciliation §7](modules-architecture-reconciliation.md#7-design-tensions-requiring-explicit-decisions).

## Reading boundary

The active [Holon Evolution specification](../core/architecture/holon-evolution-design-spec.md)
uses **EvolutionaryUnit (EU)** for coordinated evolution, formerly called Module.
This document retains Module as the historical proposal's packaging/release term;
it does not declare another runtime type or a second version-selection service.
Whether semantic packaging is exactly an EU, a separate grouping, or a release
view is unresolved. The EU affiliation and resolution contracts already settled
by the active spec take precedence over the older narrative below.

In particular, a lineage's EU affiliation, including Unaffiliated, is fixed at
its root's first persisted Commit. Later release inclusion is not permission to
assign, remove or transfer that affiliation. An affiliation points Version-bound
to the EU root; it does not select an adopted EU configuration. Affiliated
navigation uses the utilization context's adopted exact EU configuration;
confirmed unaffiliated navigation uses LatestSettled. Missing affiliation or
configuration evidence fails explicitly rather than choosing a fallback.

The proposed release, Mirror, disclosure and mapping mechanisms below remain
concepts. They add no schema declarations, SmartLink payloads, release gate,
recognition state machine or migration path to the current runtime.

The authoritative [Schema Design specification §14](../core/type-system/schema-design-spec.md#14-schemas-and-dependencies)
retains Schema Modules as an intended containment level with implementation
deferred. The [Proxy Holon baseline](../core/core-runtime/proxy-holon-design-spec.md)
owns the cross-Space reference boundary, including durable local endpoints and
Space/access-binding-scoped reuse. The D1–D13 register separates these settled
constraints from the remaining packaging, release and projection questions.

For the distinction between accepted target constraints, delivered foundations
and these open proposals, see the
[delivery/authority boundary](modules-architecture-reconciliation.md#design-authority-versus-delivered-functionality).
In particular, the unaffiliated resolver and Schema source-package tools do not
establish Module releases, EU configuration materialization or Mirror adoption.

## Purpose and starting point

This inquiry began with a possible refactoring of MAP's schema definitions and TDL source files around **Module boundaries**. It revealed a broader architectural role for Modules: they are semantic units of composition, release, dependency resolution, and coarse-grained version acceptance. That role extends naturally to Mirror Holons and cross-Space references, but the two kinds of boundaries must not be conflated.

The following preserves the proposed model and its rationale. Release-specific statements describe candidate semantics subject to the decision register, rather than accepted core invariants.

## 1. Modules are semantic boundaries, not files

A **Module**, in this broader packaging proposal, groups semantically cohesive holons and may organize non-descriptor holons. For schema definitions, the authoritative Schema Design specification retains **Space → Schema → Module → Type** as the intended hierarchy, with Module implementation deferred. Until then, Schema `Components` hold types directly. This preserves Schema locality and Space-level stewardship. Generic non-schema grouping, nesting and the relationship between packaging, Schema Modules and EU affiliation remain open; the schema-specific hierarchy does not settle them.

A TDL file may conveniently express a Module or a cohesive part of one, but **file boundaries and loading order must not define Module semantics**. Refactoring TDL should group related definitions according to conceptual cohesion, not simply according to parser or bootstrap convenience. Shared reusable ValueTypes, PropertyTypes, rules, and constraints should not automatically be absorbed into each consuming HolonType's Module.

The loader should honor semantic dependencies independently of how source files are arranged. A refactor should preserve the meaning of the compiled descriptor graph unless semantic changes are explicitly intended.

## 2. Two scales of versioning, one manageable acceptance decision

The hybrid design retains relationship bindings to either an exact **Version** or a normalized **Lineage** root, with exact sources. Runtime version selection is distinct from the stored target anchor. Definitional content is versioned; non-definitional relationships may change against an existing source version. The proposed Module release builds on those contracts rather than replacing them.

- **Holon versions** remain the fine-grained units of state evolution.
- **Module versions/releases** identify coherent configurations of member holon versions, their relationship bindings, and the dependencies accepted by that Module.
- **Module bindings** allow consumers to accept a whole coherent configuration rather than manually rebinding every referenced holon.

A Module release is therefore a **unit of coherent acceptance**, not merely a list of changed holons. When Module A accepts Module B's release, A implicitly accepts the holon-level bindings embodied in that release. B's steward decides what configuration constitutes a coherent release; A decides whether and when to adopt it.

This reduces the cognitive and error burden of fine-grained rebinding while preserving MAP's pull-based sovereignty. A release manifest or equivalent immutable resolution record may suffice; the model does **not** require copying the entire relationship graph into every release.

### Binding policies and semantic versions

Policies could automate some acceptance decisions—for example, permitting compatible patch-level releases while requiring review of minor or major changes. Such policies should operate on Module-level semantic compatibility, not simply the number of changed holons. An automatic policy **authorizes an explicit, recorded pull/acceptance transition**; it must not make an Agent's accepted graph change merely because a producer publishes a release.

Version selection, compatibility policy, and the recorded resolved version are distinct concepts. Any automated acceptance must produce an admitted, recorded configuration adoption under the shared EU contract; a release label must not silently substitute a different version for an explicit Version pin.

## 3. Contextual dependency resolution is essential

Consider:

```text
Module A
  ├── direct dependency → Module C @ 1.6
  └── dependency → Module B @ 2.4
                          └── dependency → Module C @ 1.7
```

Accepting B@2.4 **does not silently rebind A's independent direct dependency on C@1.6**. B's accepted dependency on C@1.7 remains valid within B's own resolution context. The same Module lineage—and even the same holon lineage—can consequently be encountered through different accepted contexts.

This is the proposed **contextual resolution**, not globally unified dependency resolution. How these dependency contexts enter the baseline utilization context is open (D5); this example does not introduce a second resolver. Immutable versions make coexistence possible, but coexistence does not itself prove semantic interoperability. When independently resolved contexts interact, their meanings and contracts must be reconciled explicitly rather than assumed equivalent.

Resolution or derived-view reuse may depend on its **resolution context**. This does not make an exact Version-bound reference context-relative or change scoped persisted occurrence identity; the precise dependency/Mirror identity is still open.

### Transitive acceptance

Accepting B includes the coherent configuration and transitive dependencies that B has accepted **within B's context**. It does not automatically alter A's other dependency bindings. A Space likewise need not impose one globally unified version of every dependency across all its Modules.

## 4. Dependency bookkeeping should follow the actual reference graph

Maintaining independent dependency inventories alongside cross-boundary references risks divergence. The emerging direction is to make dependencies **intrinsic to the references that cross boundaries**, so Module and Space dependencies can be discovered from the graph itself.

A Mirror Holon—or a shared dependency context reached through Mirror Holons—can identify the target and the relevant boundary. Multiple holon Mirrors might share one Module-level accepted binding, avoiding repeated independent decisions.

The packaging representation remains open: a shared `ModuleDependency` holon, a Module Mirror, or another dependency-bearing reference structure could implement this. The proposal seeks **dependency discovery and binding coherence**, not a mandatory additional object or hop for every reference. The Proxy Holon baseline already requires a locally saved proxy for persistent cross-Space relationships, permits non-persistent reads and scopes reuse to the Space and complete access binding. It does not require an additional Module-local Mirror; this inquiry cannot reopen that reference boundary.

## 5. Mirror Holons mediate two importantly different boundaries

The proposed same-Space Module Mirror and the cross-Space durable proxy role have different responsibilities. The former remains a packaging question; the latter follows the Proxy Holon baseline. Neither implies one new proxy per reference or per Module, and their concrete runtime types remain unresolved. The following table preserves the proposed distinction within those constraints.

| Concern | Intra-Space, inter-Module Mirror | Inter-Space Mirror |
|---|---|---|
| Boundary | Independently versioned Modules in one Space | Independent Space/Agent membranes |
| Main mediation | Accepted Module release and holon binding context | Agreement-governed visibility, access, and acceptance |
| Authority | Common Home Space authority | Separate Home Space authorities |
| TrustChannel | Not inherently needed | Required for the inter-Space interaction |
| Target dependency | Known target Module and holon | Externally meaningful identity and TrustChannel/shared contract; remote internal Modules need not be exposed |
| Local inverse | Can preserve a local relationship view without forcing another Module's release to change | Memoizes a unilateral local assertion; does not imply remote acknowledgment |
| Semantic interpretation | Local Module/descriptor context | Authorized projection in the shared Agreement ontology |

A cross-Space Mirror should not reveal B's internal Module structure, descriptor versions, or unrelated state merely because A can reference an externally visible holon. **The TrustChannel and shared contract define the external dependency boundary**, rather than an entitlement to inspect the remote implementation.

### Inverses and memoization

MAP relationships have inverse semantics, but eager inverse materialization can inadvertently modify an independently versioned Module, and cross-Space propagation cannot be assumed to be authorized or possible.

A proposed Mirror may support a **local relationship assertion** and its local paired inverse. That assertion is not remote acknowledgment. The release-specific memoization/visibility mechanism is unresolved; it must not replace ordinary exact mutable-inverse evidence with shared lineage-root support. The hybrid design permits shared root support only for eligible fixed associations. No Module release by itself authorizes a write in another Home Space.

This distinguishes local assertion, possible communication, and remote acceptance. The precise storage and reconciliation mechanics remain design questions.

## 6. Ontological commoning resolves inter-Agent semantic interoperability

MAP interactions between Agents occur within a **We-Space**, with each participating sub-agent connected through a **TrustChannel**. A TrustChannel is governed by a multilateral **Agreement** or a unilateral **Declared External Commitment (DEC)**, which establishes the relevant **Information Access Agreement (IAA)** for the Agent's role. The IAA governs what information may be accessed and the responsibilities for safeguarding it.

The Agreement needs a vocabulary in which to express permissions, obligations, and exchanged information. **Ontological commoning** permits that shared vocabulary to differ from each participant's native ontology. Each Agent maps between its own ontology and the agreed shared ontology.

Therefore:

- Agent A may use descriptor versions different from those used by Agent B.
- Neither Agent must accept the other's native descriptor versions or internal Module dependencies merely to interact.
- Both must be able to interpret their interaction through the **shared Agreement ontology** and honor the IAA.
- Semantic compatibility is established at the shared boundary, not by globally synchronizing native ontologies.

The shared vocabulary may also express assurances or claims relevant to the Agreement, without requiring disclosure of the evidence or private internal definitions behind those claims.

Ontological mappings and shared ontologies can themselves evolve and should have explicit version/compatibility semantics. Whether mappings are implemented as reusable versioned Modules referenced by TrustChannels remains an open design choice.

## 7. Membrane opacity and observable versions

**An Agent must not gain knowledge of what happens inside another Agent's membrane merely because it has an authorized reference.** An inter-Space Mirror represents the **authorized observable projection** of a remote holon under the IAA and shared ontology—not a transparent copy of its native state.

If B changes a holon's internal properties, relationships, descriptor, or Module bindings, but the change does not alter what A is authorized to observe, **A has no new observable version of that holon**. A need not know that B changed anything.

If the authorized projection does change, A may have a new representation available to accept, but its accepted Mirror does not automatically advance. The Mirror's accepted history can thus differ from B's internal version history and from the observable histories of other Agents with different IAAs.

This yields three separate controls:

1. **B** controls its authoritative state and the information it warrants and exposes.
2. **The Agreement/DEC and IAA**, expressed in a shared ontology, constrain what crosses the membrane.
3. **A** controls when to accept changes to its authorized representation.

The relevant comparison is between authorized projections, including visible properties **and relationships**, not between B's private version identifiers. A change in the IAA or shared ontology can also alter the projection without a corresponding change to B's native holon.

## 8. Home Space recognition, external warranty, and trust

Every holon has **exactly one Home Space**, which is authoritative for its state and versions. MAP's validation architecture distinguishes:

| Layer | What it establishes | Responsibility |
|---|---|---|
| **Holochain peer validation / PVL** | Structural and cryptographic invariants expressible in the restricted Peer Validation Language | DHT peers |
| **Descriptor-aware pre-Commit assessment** | Applicable MAP descriptor, constraint and validation commitments of the prospective local graph | Existing Commit assessment |
| **TrustChannel verification** | Whether information crossing a membrane is authorized, properly interpreted, and conforms to the shared Agreement/IAA contract | Participating boundary mechanisms |

PVL is **not descriptor-aware** and does not interpret descriptor graphs. The
existing descriptor-aware pre-Commit assessment owns semantic admission; PVL
independently enforces its structural/integrity boundary. Ordinary committed
state does not wait for a mandatory later Recognized stage before use.
Optional later recognition or accountable correction is future governance work,
not a newly imposed part of Commit or release. Local Commit uses Complete/no-write
Rejected, verified abort with retained host pre-call work for supported retry, and
non-retryable OutcomeUnknown. A confirmed abort leaves no persisted local prefix;
unknown publication cannot authorize another attempt. Those delivered guarantees
do not establish cross-call/cross-Space release activation or general user recovery.

An external recipient often cannot validate a remote holon against its native descriptor: the IAA may conceal required properties or relationships. More fundamentally, **that is not the receiving Space's responsibility**. The Home Space's Agent **warrants** the validity of information it shares. The recipient evaluates authorization, shared-contract conformance, and whether to trust and accept the representation—not the hidden completeness of the remote holon.

A warranty is an accountable assertion, not an infallible proof. The Agreement and trust relationship determine how inaccurate or breached warranties are handled.

A locally homed Mirror must satisfy **its own** local descriptor, Commit admission and applicable authority requirements. That does **not** turn its Space into the validator of the represented remote holon's native type.

Likewise, A can admit its own relationship assertion to a Mirror without B acknowledging that relationship. **Local validity does not imply bilateral acknowledgment.**

## 9. Candidate consequences for a future schema/TDL refactor

These are possible directions after the applicable D1–D13 decisions, not an
approved workplan. Current Schema ownership and TDL source-package semantics
remain authoritative; this proposal does not insert a Module ownership layer.

The architectural rationale for Module-oriented source organization is now stronger, but implementation should proceed from the semantic model rather than force the model to match current files.

1. Identify **cohesive semantic Modules** across the schema, recognizing that Modules may also group non-descriptor holons.
2. Define inspectable packaging membership and boundary-crossing dependencies under D1/D9 while preserving the intended Space → Schema → Module → Type hierarchy and Schema locality. Resolve generic grouping, nesting and EU mapping without treating the deferred Schema Module level as an undecided target.
3. Define an immutable **Module release configuration** and its accepted dependency context, without assuming that full graph duplication is required.
4. Preserve existing holon **specific-version versus lineage** binding semantics within that context.
5. Support **coarse-grained Module acceptance** and policy-driven rebinding as recorded pull operations.
6. Derive dependencies from **actual boundary-crossing references** rather than separately maintained lists.
7. Distinguish **inter-Module Mirrors** (version mediation) from **inter-Space Mirrors** (TrustChannel-mediated observable projections).
8. Keep remote native ontologies, descriptors, Module internals, and private version changes **behind the membrane**.
9. Keep **local semantic admission with each holon's Home Space**; enforce the shared contract at inter-Space boundaries.
10. Refactor TDL files for semantic cohesion while keeping **loading mechanics independent** and checking that the compiled graph remains equivalent.

## 10. Questions still requiring design decisions

The [D1–D13 decision register](modules-architecture-reconciliation.md#7-design-tensions-requiring-explicit-decisions)
is the traceability register for these exploratory notes, not a source of normative
authority. It separates settled constraints from remaining decisions in every row;
none of the thirteen rows is wholly unconstrained or fully closed. Remaining work covers:

- Packaging containment, release membership and their relationship to fixed EU affiliation.
- Release/configuration representation, reproducible dependency contexts and exact pins.
- Additional packaging dependency/Mirror objects, within the settled cross-Space proxy boundary and the owning reference design's remaining identity decisions.
- Release visibility and physical inverse maintenance without weakening hybrid evidence.
- Publication activation, cross-call interruption, supported continuation/refusal and idempotent adoption under atomic local Commit boundaries.
- Compatibility, removals, branching and migration consequences.
- Observable projection-version identity, authorized discovery, mapping and optional warranty/recognition governance; ordinary local admission is already settled.
- Capturing non-definitional relationship state so exact member versions alone do not falsely imply a frozen graph.

These are decisions for the proposed capability, not new prerequisites for the
accepted independent-evolution, lifecycle or collection workstreams.

## Core synthesis

**Holons evolve individually; Modules publish coherent, contextually resolved configurations; consumers accept Module releases at a human-manageable granularity.**

**Mirror Holons preserve local reference coherence across independently evolving boundaries, but an inter-Space Mirror is an Agreement-governed observable projection, not a window into the remote Agent's native graph.**

**Ontological commoning allows Agents with independent ontologies and version histories to interact through a shared Agreement vocabulary.**

**The Home Space admits its authoritative holons through existing Commit semantics and warrants shared information; other Spaces verify the shared contract and decide what to accept, without inheriting responsibility for—or visibility into—the remote Space's internal validation.**
