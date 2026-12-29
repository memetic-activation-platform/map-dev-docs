# MAP Core Document Role Manifest

## Purpose

This manifest defines the target organization, ownership boundaries, and
authority of the MAP Core documentation. It governs where a design claim
belongs; it does not itself define MAP behavior.

The manifest is intended to keep the documentation concise and DRY as the MAP
evolves. Each normative claim should have one authoritative home. Other
documents may summarize that claim, but should delegate to its owner rather
than restating the full rule.

## Target Structure

```text
core/
  type-system/
    guides/
    tdl/
  core-runtime/
    descriptors/
  commands/
  dances/
  map-queries/
  transactions/
  core-schema-bootstrap/
  agent-spaces/
  security/
  validation/
  adaptive-systems/
  performance/
```

These are documentation ownership boundaries, not Rust crate or package
boundaries.

Component-specific schema documentation belongs with the component whose
concepts it defines. The physical TDL source files are organized under
`map-holons/schema-src/` by owning schema package.

## Section Responsibilities

| Section | Owns | Does not own |
|---|---|---|
| `type-system/` | Universal schema model, descriptor semantics, extension-schema rules, schema catalog, TDL language, and schema-authoring guidance | General Rust runtime representation or component-specific behavior |
| `core-runtime/` | Holons, references, runtime states, typed wrapper conventions, collections, and cross-cutting runtime contracts | Universal schema semantics or feature-specific execution models |
| `core-runtime/descriptors/` | Runtime descriptor subsystem, graph preparation, completion boundary, descriptor-kernel integration, and descriptor-specific runtime access | The structural schema model or representation-neutral semantic algorithms |
| `commands/` | Command model, dispatch, runtime command structures, undo/redo behavior, and command-owned schema | General runtime infrastructure |
| `dances/` | Dance definitions, invocation and execution behavior, capsules, and dance-owned schema | Generic command or query semantics |
| `map-queries/` | Query model, query engine, planning, execution, distribution, and query-owned schema | General storage or collection contracts except where consumed by queries |
| `transactions/` | Transaction lifecycle, staging, commit, rollback, recovery, occurrence persistence, and transaction-owned schema | Descriptor semantics or generic storage implementation |
| `core-schema-bootstrap/` | First-space Core Schema provisioning, the first Space's stewardship role and readiness, bootstrap recovery, and later-space Core Schema source contracts | Generic loader mechanics, transaction/commit semantics, descriptor semantics, or storage implementation |
| `agent-spaces/` | Agent/Space ontology, Local Sovereign Constitution, sovereign lifecycle, domain policy and agent-space-owned schema | Shared client security mechanisms, general transaction/validation or reference behavior |
| `security/` | MAP Client Security: shared authentication/authorization, trusted execution, credential/capability lifecycle, principal/author/executor/delegation and assurance | AgentSpace ontology, transaction commitment or descriptor validation |
| `validation/` | Validation architecture, PVL, validation execution, and validation-owned schema | Descriptor-dependent semantics that PVL intentionally excludes |
| `adaptive-systems/` | Extension-schema usage, observation and usage capture, personalization, adaptive evolution, and supporting background activity | Universal rules governing whether and how schemas may extend one another |
| `performance/` | Empirical investigations, measurement methodology, experiment results, rejected approaches, and evidence provenance | Normative runtime semantics, validation guarantees, or implementation delivery tracking |

## Scoped Authorities

Authority is assigned by concern. No single document is the authority for the
whole type system or runtime.

| Concern | Canonical document or source | Role |
|---|---|---|
| Type-system orientation | `type-system/map-type-system.md` | Concise conceptual overview and navigation |
| Stable descriptors and contextual variation | `architecture/stable-descriptors-and-contextual-contracts.md` | Architectural modeling guidance; component specs retain authority over contextual validation, schema and lifecycle contracts |
| Schema locality and ownership | `type-system/schema-design-spec.md` | Normative Schema/Component stewardship boundary and cross-Schema reference model |
| Structural schema model | `type-system/schema-design-spec.md` | Normative meta-model, relationships, declaration surfaces, and structural invariants |
| Descriptor invariants | `type-system/descriptor-semantics-rules.md` | Normative representation-neutral algorithms and stable `DS-*` invariants |
| Value constraints | `type-system/value-constraints-design-spec.md` | Normative value-constraint model and specialized conformance semantics |
| Positional string templates | `type-system/positional-string-template-spec.md` | Normative template grammar, schema representation, parameter checks, and rendering semantics |
| Relationship constraints | `type-system/relationship-constraints-design-spec.md` | Normative relationship constraint surface and conformance boundaries |
| Extension schemas | `type-system/extension-schema-design.md` | Non-authoritative WIP placeholder; no accepted extension-specific ownership, compatibility, or evolution rules yet |
| Schema ripple process | `type-system/schema-ripple-design-spec.md` | Schema-change derivation, impact analysis, and consistency workflow |
| Schema inventory and ownership | `type-system/schema-catalog.md` | Logical schema catalog and mapping to centrally stored TDL sources |
| External referents and local proxy endpoints | `core-runtime/proxy-holon-design-spec.md` | Unified target design baseline for external references and Space Mirror/proxy roles: TrustChannel/steward-contextual identity, Agreement-scoped projections, Space-scoped reuse, lazy materialization, durable local endpoints and chained disclosure; concrete schema/runtime/protocol and naming decisions remain open, with existing scoped authorities retained |
| Exact MAP schema declarations | `map-holons/schema-src/**/*.tdl` | Authoritative type, property, relationship, key-rule, and schema declarations |
| TDL language | `type-system/tdl/tdl-spec.md` | Normative syntax, binding, omission, and translation behavior |
| Schema authoring workflow | `type-system/guides/map-schema-authoring-guide.md` | Operational use of the current schema tooling |
| Independent holon evolution | `architecture/holon-evolution-design-spec.md` | Standalone lineage references, immutable root EU affiliation, LatestSettled, registry coherence, exact inverse projection and selected-version saved-key lookup; physical identity, semantic inheritance and Commit remain with their owners |
| Holon evolution delivery | `architecture/holon-evolution-impl-plan.md` | Increment sequencing, interface audits, acceptance and delivery evidence; does not redefine the target design |
| Core runtime | `core-runtime/core-holonic-runtime-design-spec.md` | Master runtime concepts, invariants, and boundaries |
| Runtime shared types | `core-runtime/runtime-shared-types.md` | Shared Rust/runtime representations and contracts |
| Saved-Holon cache | `core-runtime/saved-holon-cache-design-spec.md` | Rust cache ownership, bulk population, partial outcomes, and residency contract |
| Space Session | `core-runtime/space-session-design-spec.md` | Space-management Session identity, cache reset, retirement, and Commit capture boundaries |
| Descriptor runtime | `core-runtime/descriptors/descriptors-design-spec.md` | Master runtime descriptor design and delegation point |
| Descriptor processing layers | `descriptors/layered-desc-arch.md` | Construction, loader assembly, and kernel invocation architecture |
| Default-population workflow | `descriptors/layered-desc-arch.md` §6 | Best-effort attachment, construction, staging, clone, and final loader-pass contract |
| Validation layers and guarantees | `validation/validation-arch.md` | Normative guarantee names, execution layers, and their boundaries |
| Validation dependency placement | `validation/dependency-gravity.md` | Normative dependency classes and placement decision test |
| Commit validation behavior | `validation/commit-validation-design-spec.md` | Normative Commit assessment, outcome, state, and public persistence-gate contract |
| Relationship occurrence persistence | `transactions/relationship-persistence-design-spec.md` | Normative local bucket, paired persistence, concurrency retry, and deferred cross-Space inverse contract |
| Validation rule vocabulary and inventory | `validation/validation-schema-design-spec.md` | Core/extension package boundary, rule identities, bindings, and current/target corpus inventory |
| Commit-validation delivery closeout | `validation/commit-validation-closeout.md` | Closeout checklist and decision, baseline evidence, full enforcement inventory, transferred obligations and delivery history |
| Commit-validation infrastructure implementation | `validation/commit-validation-impl-plan.md` | Candidate PR bundles and dependencies for completing the shared validation infrastructure; references design-spec contracts |
| Validation obligation progress | `validation/validation-obligation-status.md` | Current unfinished obligations, consuming delivery references and completion evidence; not a validation-track implementation sequence |
| Core Schema bootstrap | `core-schema-bootstrap/core-schema-bootstrap-design-spec.md` | One-time first-space provisioning of the keyless first Space and the Core Schema, readiness, recovery, and later-space schema-source contracts |
| Agent and AgentSpace domain model | `agent-spaces/agent-spaces-design-spec.md` | Authoritative Agent/Space semantics, Local Sovereign Constitution and lifecycle; remaining design gates are explicit. |
| MAP Client Security | `security/map-client-security-design-spec.md` | Shared security authority and required guarantees; minimum local implementation contract remains open. |
| Client Security delivery | `security/map-client-security-impl-plan.md` | Bounded initial local capability and assurance handoff, separate from later capabilities. |
| Agent Spaces delivery | `agent-spaces/agent-spaces-impl-plan.md` | Incremental schema, provisioning, Agent-owned personal Usage access, selection profiling, and later identity/governance delivery; records design gates and implementation evidence. |
| Component behavior and schema | Owning component section | Component-specific design authority |

Paths for documents not yet created or moved describe the target state. Their
presence in this table does not make a placeholder or superseded document
authoritative.

## DAHN and Visualizer Families

The [Visualizer family index](hx/visualizers/index.md) organizes specifications
by VisualizerKind. A kind classifies semantic subject shape; an owner-defined
VisualizerSlot establishes a local contract, subject binding, and selection
boundary. Kind membership does not replace the slot's participation requirements.

| Concern | Intended home | Current authority / migration status |
| --- | --- | --- |
| Shared DAHN composition and runtime | `hx/dahn-design-spec.md`; `hx/dahn-arch.md` | Canonical shared mechanisms and subsystem responsibilities; former architecture path is a relocation page. |
| Structure and RootedNavigation kinds | `hx/visualizers/structure/kind-spec.md` and `hx/visualizers/structure/rooted-navigation/kind-spec.md` | Normative kind boundaries; shared runtime mechanisms remain in the DAHN spec. Graph and Geospatial are peer Structure specializations. |
| Node and Collection kinds | `hx/visualizers/node/kind-spec.md`, `hx/visualizers/collection/kind-spec.md` | Normative kind boundaries; Collection supports homogeneous Holon or value subjects. |
| Space Navigator Dancer | `space-navigator/space-navigator-design-spec.md` and its interaction grammar | Direct roles, subject bindings, action coordination, and transaction experience; child realization delegates to its owner. |
| Path Inspector | `hx/visualizers/structure/rooted-navigation/path-inspector/design-spec.md` | Canonical design plus adjacent `interaction-grammar.md`; former grammar path preserves relocation links. |
| Holon Inspector | `hx/visualizers/node/holon-inspector/design-spec.md` | Canonical concrete slots, descriptor projection, responsive realization, and editing presentation. |
| Table Collection | `hx/visualizers/collection/table/design-spec.md` | Canonical tabular presentation, sorting, metadata, restoration, and editing controls; shared mutation semantics belong to Collection kind. |
| PropertyMap, Value, and String kinds | `hx/visualizers/property-map/kind-spec.md`, `hx/visualizers/value/kind-spec.md`, and `hx/visualizers/value/string/kind-spec.md` | Accepted target composition: PropertyMap directly composes label/value roles; no Property VisualizerKind. Shared DAHN selection now follows this model; delivery-plan reconciliation is complete through DOC5. |
| Slot contracts | The specification of the Dancer or Visualizer defining each slot | Owner inventories identify bindings and selector boundaries; exact undeclared accepted types remain explicit open design details. |

Kind-level contracts and shared DAHN mechanisms now have canonical authority.
Path Inspector and relocated concrete sections now own their behavior; Holon Inspector and Collection consolidation is complete through DOC4.
The [refactor plan](hx/dahn-docs-refactor-impl-plan.md) and
[migration ledger](hx/dahn-docs-refactor-ledger.md) track transfer of authority.

The [completed refactor audit](hx/dahn-docs-refactor-ledger.md#doc6-final-acceptance-audit)
records source disposition and acceptance evidence. Deferred schema/invocation
design remains explicit; historical source inventory labels are not active migration tasks.

## DAHN delivery planning

The [foundation roadmap](hx/dahn-implementation-plan.md) maps reusable capability
to the [integrated sequence](space-navigator/space-navigator-impl-plan.md).
Older roadmap and blueprint material is historical, with explicit disposition
and retained backlog in the foundation roadmap. DOC5 preserves recorded delivery
status and estimates; it does not certify current implementation conformance.

## Document Roles

### Design spec

A design spec defines authoritative intended behavior: concepts, invariants,
relationships, naming, contracts, and boundaries. It states the design without
embedding issue scope, PR sequencing, or implementation checklists.

### Master design document

A master design document establishes a subsystem's purpose, conceptual model,
major contracts, and boundaries. It delegates specialized rules to focused
specs and does not reproduce them.

`core-runtime/descriptors/descriptors-design-spec.md` is the master design
document for the runtime descriptor subsystem. Typed Rust wrappers are part of
the general core-runtime pattern and are included there only where descriptor
behavior specializes that pattern.

### Architecture document

An architecture document explains component and layer composition, data flow,
responsibility boundaries, and integration. It delegates normative domain
semantics to design specs.

### Language specification

A language specification defines source syntax and the meaning of source
constructs. It owns language-specific behavior but delegates schema and runtime
semantics to their respective design specs.

### Catalog

A catalog records identities, ownership, dependencies, versions, and source
locations. It does not redefine the cataloged entities.

### Guide

A guide explains how to perform an operation using the authoritative design.
It may contain examples and commands but does not introduce normative rules.

### Implementation plan

An implementation plan describes the delta from implementation to design,
including sequencing and delivery units. It cites design specs for authority
and must not become the only source of a design decision.

### Checklist

A checklist verifies conformance to named authoritative rules. It is derived
material and must be rebuilt when its governing rules change.

### Performance investigation

A performance investigation records measured behavior under named conditions,
experiments, rejected approaches, limitations, and recommendations. It owns
empirical evidence and measurement methodology, not normative system behavior.
Link architectural claims to their scoped authorities; keep implementation scope
and acceptance criteria in issues. Preserve superseded measurements with their
conditions rather than presenting them as current guarantees.

### Archive

Archived documents preserve rationale and superseded designs. They are never
active authority and must not appear in active navigation as current specs.

## Claim Ownership Rules

1. Put each normative claim in the most specific authoritative document named
   by this manifest.
2. Summaries in other documents must link to the authority and avoid copying
   full algorithms, inventories, or rule tables.
3. The TDL corpus owns exact schema declarations. Prose specs own the rules that
   make those declarations meaningful and valid.
4. Generated JSON and loader DTOs are projections or transport forms, not
   schema or semantic authorities.
5. Component schema concepts belong to their component even though their TDL
   files are physically centralized.
6. Cross-component rules belong in `type-system/`, `core-runtime/`, or another
   explicitly cross-cutting section, not in whichever component first needed
   them.
7. Rust API shape belongs in runtime documentation. Representation-neutral
   schema semantics must not depend on a particular Rust wrapper or trait.
8. Implementation status belongs in plans and issues, not in design specs.
9. Historical alternatives belong in the archive or a short rationale section,
   not interleaved with current normative rules.
10. When two active documents conflict, the scoped authority in this manifest
    controls. The conflict must still be removed rather than left for readers
    to resolve.

## Descriptor Boundary

The type system defines what descriptors mean. The runtime descriptor
subsystem defines how the holonic runtime prepares, invokes, and exposes those
semantics.

The descriptor kernel operates on the existing holonic representation. A
separate Semantic IR is not part of the target architecture. Creation adapters
and completion stages may use source- or loader-specific transport structures,
but they must produce an explicit holon representation before descriptor-kernel
validation.

Default materialization belongs to creation and completion. The descriptor
kernel computes and validates; it does not fill omitted values or mutate the
representation supplied to it.

## TDL Corpus and Logical Ownership

All authoritative MAP schema TDL files are physically stored by package under:

```text
map-holons/schema-src/
  core/
    root.tdl
    abstract-value-types.tdl
    concrete-value-types.tdl
    keyrules.tdl
    loader-types.tdl
    operator-types.tdl
    property-types.tdl
    relationship-types.tdl
    value-constraint-types.tdl
  dance/schema.tdl
  commands/schema.tdl
  query/schema.tdl
  query-dance/schema.tdl
  validation/schema.tdl
  test/book-person-inverse.tdl
```

Generated JSON mirrors this layout under `map-holons/generated/json-imports/`.
Physical organization makes package ownership and direct dependencies visible;
it does not transfer conceptual ownership to the type-system section. For
example, query types remain owned and explained by `map-queries/`, while their
exact declarations remain in the Query package.

Every declared relationship descriptor and its inverse belong to the same
owning schema package. A package appends an affordance occurrence through its
own inverse descriptor rather than re-declaring a Core holon. This preserves
Core-side discovery after the owning package is loaded without moving its
symbols into Core.

## Implemented Schema 2.0 Package Layout

The following package identities, direct dependencies, and source paths are
the implemented Schema 2.0 layout. Runtime dispatch is a separate concern and
does not reverse these import directions.

| Package | Identity | Direct dependencies | Source |
|---|---|---|---|
| Core | `MAP Core Schema-v0.0.7` | None | `core/` |
| Dance | `MAP Dance Schema-v0.1.0` | Core | `dance/schema.tdl` |
| Commands | `MAP Commands Schema-v0.1.0` | Core, Dance | `commands/schema.tdl` |
| Query | `MAP Query Schema-v0.0.2` | Core | `query/schema.tdl` |
| QueryDance | `MAP Query Dance Adapter Schema-v0.1.0` | Core, Dance, Query | `query-dance/schema.tdl` |
| Validation | `MAP Validation Schema-v0.1.0` | Core | `validation/schema.tdl` |
| Test | `BookAuthorInverseSchema` | Core | `test/book-person-inverse.tdl` |

Core owns the schema-backed loader representation: `HolonLoadSet`,
`HolonLoaderBundle`, `LoaderHolon`, `LoaderRelationshipReference`,
`LoaderHolonReference`, and `HolonLoadError`. It contains no Dance or Command
symbols, relationship descriptors, or affordance occurrences.

Dance owns generic Dance descriptors and metadata, the generic
`AffordsDance` / `DanceAffordedBy` pair, Dance implementation relationships,
`LoadHolons`, `HolonLoadResponse`, and `HasLoadError` / `LoadErrorOf`.
Query imports no Dance symbols and declares no Dance entry point. QueryDance
owns its concrete adapter types and declares `QueryDance.DanceAffordedBy ->
HolonSpace` through the generic Dance relationship pair. It does not define a
second relationship pair even where their base relationship names
overlap.

`type-system/schema-catalog.md` will provide the stable map between:

- logical schema identity and version;
- owning architectural component;
- TDL source files;
- declared schema dependencies; and
- generated or imported projections.

## Migration Status

This manifest establishes the target structure before content migration.
Existing documents remain at their current paths until they are reviewed,
moved, split, reconstructed, or archived in later refactor phases.

In particular:

- `docs/core/descriptors/` remains a temporary source directory;
- `docs/core/commands-and-runtime/` remains active until its documents move to
  `docs/core/commands/`;
- adaptive-system documents have moved intact to `adaptive-systems/`;
- the Extension Schema design remains an explicitly non-authoritative WIP;
- constraint, relationship-persistence, and schema-ripple documents now reside
  with their owning sections, with superseded constraint proposals archived;
- `type-system/map-type-system.md` is now a concise conceptual overview that
  delegates normative detail to the scoped authorities in this manifest;
- the obsolete pressure-test checklist and meta-value import guide are
  archived, and the schema-authoring guide now treats TDL as authoritative;
- `type-system/tdl/tdl-impl-plan-v2.md` is reconciled with the authority set and
  current `map-holons/main` implementation baseline;
- the current descriptor facade document is not promoted by this manifest;
- archived effective-descriptor designs remain historical; the active transient
  EffectiveHolonDescriptor contract is defined in the runtime descriptor master
  specification, with structural declarations delegated to the schema design;
  and
- navigation is updated incrementally as canonical documents reach their target
  paths.
