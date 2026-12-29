# DAHN Design Specification v2.24

## Status

Draft replacement for `dahn-phase-0-design-spec.md` v1.4.

This version re-baselines the DAHN design around the architecture that has emerged through the Space Navigator, Dancer, Visualizer Selection Service, self-describing Active Holon, and dynamic Visualizer work.

It supersedes the Phase-0-specific visualizer selection, canvas, affordance hierarchy, and dynamic-loading models in v1.4 while preserving still-valid MAP/DAHN boundary decisions.

## Change Log

### v2.24

- introduces Section 4 with a concept map connecting presentation vocabulary,
  recursive composition, Human Agent agency and governed adaptive feedback;
- aligns the overview's kind, Operator, binding, occurrence, preference and Usage
  vocabulary with the detailed contracts;
- adds cross-references and clarifies that feedback informs default preparation
  and requested reconsideration without silently replacing established presentations.

### v2.23

- adopts shared core contextual ValueType resolution for typed Value selection;
- retains holder/property context without selecting from actual value contents;
- distinguishes contextual typing from effective inheritance and preserves type-dependent reuse scopes.

### v2.22

- establishes on-demand evaluation with registry-retained bindings and exact selected versions;
- makes reconsideration of established choices agent-directed;
- distinguishes Space Session retirement and reconstruction from selection;
- defers notifications, change monitoring, and automatic staleness detection.

### v2.21

- defines one general VisualizerPreference for Slot-specific and cross-cutting personal choices;
- permits a remembered Visualizer without a Usage, with optional validated configuration;
- resolves Date matching, per-scope replacement, and preference-dependent invalidation;
- specifies explicit Slot-preserving conversion from the previous Slot-preference representation.

### v2.20

- defines usable consolidated child-binding metadata with effective configuration and optional Usage;
- makes confirmed personal absence an invalidatable resolution dependency;
- distinguishes the unresolved cross-cutting preference representation from resolved PersonAgent access.

### v2.19

- separates schema-backed CompositionActivation and CompositionSubject enums;
- defines five bounded subject-binding operations and their guest inputs;
- requires an explicit collection source for initial collection presentation;
- distinguishes activation, semantic selection, actual-data realization, and invocation.

### v2.18

- defines Slot-owned developer default declarations, optional TypeDescriptor conditions, and deterministic default-tier resolution;
- separates a matching unusable recommendation from a declaration miss, with explicit failure rather than implicit substitution;
- preserves personal precedence, semantic eligibility, and preparation without activation or personal Usage creation.

### v2.17

- specifies the minimal PersonAgent associations for existing personal VisualizerUsages and Slot preferences;
- separates personal association, HolonSpace containment, applicability, and preference scope;
- retains cross-cutting preferences and Experience Upgrade Sessions as broader design, without generalizing the Slot-preference type or adding a subordinate-Usage hierarchy.

### v2.16

- assigns current child demand and Rust-layer orchestration to each selected owner;
- separates semantic child defaults, prepared bindings, and live activation;
- supersedes automatic default Usage creation with sparse durable personal intent;
- reconciles direct personal access, preference precedence, and host/guest locality.

### v2.15

- specifies Theme-afforded, guest-side LoadTheme and consolidated semantic bindings before local CSS projection;
- keeps semantic Theme validation separate from presentation loading;
- consumes guest-prepared singular/plural navigation partitions while preserving duplicate occurrences and omitting explicit maximum-zero relationships;
- delegates both home-Dancer Visualizer bindings to the shared Slot-Usage-first selector, including owner, Theme, and implementation eligibility.

### v2.14

- distinguishes persisted applicability-scoped default Usage from default Visualizer selection;
- resolves existing eligible Slot Usages before broad candidate discovery;
- prevents implicit per-presented-type Usage proliferation while retaining asynchronous persistence;
- keeps pre-session preparation and experience-design acceptance as separate work.

### v2.13

- separates established binding resolution from discovery, configuration, materialization, and occurrence creation;
- establishes descriptor-directed composition demand and shared preparation before a first visit;
- makes personal Usages sparse and directly accessible through an agent/context index;
- distinguishes composition-specific configuration, cross-cutting preferences, and explicit exploration;
- retains runtime findings as implementation evidence, not target-state restrictions.

### v2.12

- defines prepared recursive composition, reusable binding context, bulk runtime metadata, and validity boundaries;
- makes established binding reuse the ordinary rendering path and exploration an explicit refresh;
- distinguishes inherited ValueType choice preference from exact Usage configuration matching;
- establishes transient Usage readiness with independent asynchronous persistence and serialized version updates;
- defines startup/gesture batching, nonblocking queue handoff, failure-aware retry and service suspension, and session-bounded durability.

### v2.11

- establishes a selected Title Bar slot pilot and rendered containment obligations, coordinated with component composition;

- defines local Visualizer Operators, required/offered contracts, and runtime bindings;
- separates generic operation invocation from Path-specific presentation requirements;
- makes coherent downward assignments the allocation boundary, with policy-defined track extents;
- clarifies immediate-parent requests, expansion precedence, and attention restoration;
- separates generic invocation and distributed stewardship from concrete signatures,
  sizing algorithms, and expansion policies.

### v2.10

- defines discovery evidence as the semantic subject of an Inspector-owned Structure explorer;
- places technical rationale under Technical Details and preserves the captured evidence across presentation switching;
- defines top-level inspection-session ownership, nested disposal, and authoritative discovery-boundary explanations.

### v2.9

- defines replacement readiness, owner-controlled publication, and contracted state survival;
- makes successful-use capture best-effort, with bounded retries and non-blocking actionable warnings;
- requires report deduplication and preference ordering across occurrences sharing a slot and subject descriptor.

### v2.8

- defines VisualizerUsage from the space agent's perspective, with implicit agent identity and initial applicability by space, Visualizer, and subject descriptor identity;
- separates reuse across subjects of the same described type from future configuration inheritance across related types;
- defines slot-choice associations, descriptor-specific remembered preference, deterministic usage reuse, neutral overrides, and independent atomic persistence;
- distinguishes successful presentation from preparation and limits low-randomness exploration to Visualizer choice.

### v2.7

- specifies the implemented descriptor discovery and explicit-choice command contracts, including owner/Theme binding, provenance, assessments, evaluation errors, and materialization limits;
- distinguishes the supported transitional subject interpretations from the broader target subject model.

### v2.6

- restores adaptation to changing semantics, Visualizers, circumstances, and preferences as foundational design intent;
- distinguishes salience, semantic affinity, learned affinity, explicit choices, and inferred preference evidence;
- defines contextual adaptive-policy inheritance, agent-controlled stability/exploration, and sovereignty constraints;
- separates interaction reporting, successful realization, preference persistence, and collective contribution;
- retains current selection, Theme/MDS, composition, and execution authority.

### v2.5

- permits slot-compatible Visualizer fallback past an empty TypeKind definer to HolonType;
- declares generic Holon Visualizers applicable only at HolonType;
- preserves nearest eligible selection and explicit ambiguity outcomes.

### v2.4

- aligns owner-defined slots and agent-relative usage with the Design Concept;
- removes the intervening Property VisualizerKind and selection layer;
- delegates kind semantics to the family specifications;
- consolidates shared allocation, surface/view, state-survival, and selection contracts;
- distinguishes Visualizer Holon identity from executable artifact identity;
- scopes navigation-axis invariants to Path Inspector.

### v2.3

- makes child selection slot-directed, using the specific slot's `AcceptsVisualizerType` targets;
- bounds nearest-applicable selection at the subject's nearest local TypeKind definer;
- distinguishes PropertyMapSlot/PropertyMapVisualizer from single-property PropertySlot/PropertyVisualizer;
- names the default property-map renderer DefaultPropertyMapVisualizer;
- makes AcceptsVisualizerType definitional.

### v2.2

- defines `VisualizerKind` by the invariant semantic shape of its subject,
  rather than by geometry, placement, or a current realization strategy;
- introduces `Structure` as the kind for multiple semantic subjects unified by
  an organizing topology, distinct from a homogeneous Collection;
- treats Rooted Navigation as a generic Structure Visualizer rooted at any
  Holon, with the current 2D grammar as one realization strategy;
- distinguishes Dancer experience composition from recursive Visualizer
  composition; and
- clarifies that Slots declare semantic roles and remain orthogonal to spatial
  realization and recursive allocation.

### v2.1

- replaces the singular DAHN Selector Function with the DAHN Visualizer
  Selection Service: a Rust-owned family of typed selectors sharing candidate,
  compatibility, preference, and explicit-error policy;
- establishes Human Agent Theme selection before Canvas selection;
- establishes Canvas selection as a launch outcome: a Theme-compatible Canvas
  Holon is selected from bootstrap-loaded candidates and exposed through a
  runtime `CanvasVisualizer` wrapper; and
- prohibits hard-coded Visualizer fallbacks. A selector returns an explicit
  no-applicable-candidate error when it cannot make a selection.

### v2.0

Major architectural re-baseline of the DAHN design specification.

This version supersedes the Phase-0-specific visualizer, selector, canvas, affordance, and dynamic-loading model in v1.4 while preserving the still-valid MAP/DAHN boundary decisions.

Key changes:

- moves final Visualizer selection authority fully into Rust;
- removes the prior split between Rust-side semantic recommendation and TypeScript-side final resolution;
- replaces selector output as a Canvas mount plan with recursive per-request Visualizer selection;
- introduces `VisualizerKind` as the DAHN-wide categorization used for discovery, selection, compatibility, stewardship, and eventual Commons organization;
- introduces `VisualizerSlot` as a Visualizer-local composition contract;
- distinguishes Visualizer kinds from local visualizer Slots;
- establishes recursive-but-centralized selection: Visualizers may create child visualization requests, but concrete child implementations are always selected by the DAHN Visualizer Selection Service;
- generalizes selector input beyond `Holon` subjects so Node, Collection, Property, Value, Action, Canvas, and future Visualizer kinds can participate in the same selection architecture;
- establishes self-describing Active Holons as the semantic input to Visualizers through effective Properties, Relationships, and Dances;
- removes the preconstructed DAHN-global `AffordanceNode[]` presentation model as the primary Active Holon abstraction;
- makes descriptor-to-presentation projection the responsibility of the selected Visualizer;
- renames the current Node presentation strategy from `HolonNodeVisualizer` to `HolonInspectorVisualizer`;
- defines the six current `HolonInspectorVisualizer` Slots:
    - `NodeTitleBarSlot`
    - `ActionBarSlot`
    - `VerticalRailSlot`
    - `PropertyMapSlot`
    - `CollectionTabsSlot`
    - `CollectionViewerSlot`
- defines the `HolonInspectorVisualizer` projection grammar:
    - scalar Properties -> Properties Viewer
    - `ValueArray` Properties -> Collection Tabs
    - singular Relationships -> Vertical Rail
    - plural Relationships -> Collection Tabs
    - singular navigational Dances -> Vertical Rail
    - plural navigational Dances -> Collection Tabs
    - other applicable Dances -> Action Bar
- establishes structural cardinality, rather than runtime result count, as the basis for singular versus plural navigation semantics;
- aligns singular and plural navigation with the Space Navigator Interaction Grammar:
    - singular navigation -> horizontal lineage
    - plural Holon navigation -> collection-mediated vertical lineage
- introduces Property visualization as a first-class selection boundary;
- establishes `PropertyMapVisualizer` selection separately from `ValueVisualizer` selection;
- introduces `ValueViewerSlot` as a typical child Slot of a Property Visualizer;
- makes `ValueType` a selector input rather than a direct renderer mapping;
- makes ActionBar presentation a selection boundary, with optional standalone Action visualization;
- selects ActionBars that present owner-supplied Action components;
- formalizes Collection visualization as a first-class Visualizer kind and selector boundary;
- replaces the prior minimal one-region scrolling Canvas model with a Dancer-hosting workspace model and a generic rooted-navigation projection model;
- clarifies the division between:
    - Canvas-owned cross-Dancer hosting and external allocation;
    - Dancer-owned experience-role composition;
    - Visualizer-owned internal semantic topology, composition, and layout;
- establishes that compression, overflow, scanning, maximization, and restore ordinarily preserve selected Visualizer identity rather than trigger reselection;
- preserves parent-owned external allocation and child-owned internal composition;
- incorporates the dynamic Visualizer artifact architecture:
    - content-addressed executable identity;
    - separation of artifact stewardship from artifact transport;
    - Rust-side implementation resolution;
    - Rust-side digest/signature verification;
    - immutable local caching;
    - DAHN-controlled module materialization;
    - TypeScript-side instantiation only after authorization;
- removes browser URL/origin as the conceptual identity of a Visualizer implementation;
- aligns Visualizer executable artifacts with the broader MAP executable-artifact model also used for dynamic Dance WASM;
- distinguishes executable provenance from runtime safety;
- introduces the Visualizer Runtime Protocol as both an interoperability contract and a future capability/security boundary;
- preserves Web Components and dynamic import as possible implementation mechanisms without making them the architectural source of Visualizer identity or authority;
- preserves the public MAP SDK as the sole TypeScript-facing MAP boundary;
- preserves Rust as the authoritative holder of Holon/model semantic state;
- preserves reference-centered TypeScript access and avoids establishing a second authoritative TypeScript Holon model;
- preserves Rust-side effective descriptor flattening rather than TypeScript-side inheritance reconstruction;
- adds explicit architectural invariants covering Selector authority, Slots, recursive composition, navigation shape, artifact identity, verification, and bootstrap-selection behavior;
- treats deterministic bootstrap selection as ordinary policy rather than permanent one-Visualizer-per-kind mappings;
- adds explicit near-term design priorities for Selector requests, Slots, Dance semantics, Property/Value/Action visualization, dynamic artifact loading, and the Visualizer Runtime Protocol.

### v1.4

- aligned Phase 0 with the TypeScript MAP SDK implementation spec v1.3;
- recorded `BoundHolonCollection` as an abandoned design branch and removed it from the DAHN-facing target posture;
- treated public plural holon-backed traversal and relationship results as `HolonCollection`;
- treated query/navigation-like DAHN behavior as descriptor-afforded Dances invoked through the public SDK rather than through a command-owned query envelope;
- treated new-world Dance results as response-holon handles rather than standalone `DanceOutcome` objects;
- clarified that DAHN or other above-SDK caller layers own `RequestOptions` decisions such as `snapshot_after`, `gesture_id`, and `gesture_label`.

### v1.3

- captured an intermediate bound-first Dance/query contract posture;
- superseded by v1.4 for current `HolonCollection`, Dance-response, and query/navigation guidance.

---

# 1. Purpose

DAHN is the experiential layer through which people inspect, navigate, act upon, and eventually edit the self-describing active holons of the MAP.

This specification defines the DAHN runtime architecture required to support:

- self-describing Active Holons;
- Visualizers as open-ended, dynamically selectable presentation implementations;
- recursive Visualizer composition through Slots;
- Dancer composition of experience roles;
- centralized visualizer selection through the DAHN Visualizer Selection Service;
- descriptor-driven projection of Properties, Relationships, and Dances;
- reusable composition and allocation mechanisms;
- dynamic loading of Visualizer implementation artifacts;
- the public MAP SDK as the sole TypeScript-facing MAP boundary;
- Rust as the authoritative holder of MAP semantic state and DAHN selection state.

Space Navigator applies these mechanisms; its topology and interaction policies
belong to its own specifications and those of its selected Visualizers.

The specification intentionally separates:

- semantic description from presentation;
- Visualizer composition from Visualizer selection;
- Visualizer selection from implementation loading;
- navigation topology from Visualizer layout;
- Dancer experience composition from visualizer composition;
- executable artifact identity from artifact transport;
- artifact provenance from runtime authority.

---

# 2. Relationship to Adjacent Specifications

[DAHN Architecture](dahn-arch.md) assigns subsystem responsibility and the
MAP/Rust versus TypeScript state boundary. This specification defines reusable
composition and runtime mechanisms through which those responsibilities are
realized. [Kind specifications](visualizers/index.md) define semantic subject
families; owner-defined slot contracts supply local participation requirements.

The [Space Navigator grammar](../space-navigator/space-navigator-interaction-grammar.md)
defines Dancer-level composition and interactions. The
[Path Inspector grammar](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md) owns that
Visualizer's topology, lineage, grid, focus, and compression productions.
Concrete Node and Collection behavior belongs to its selected Visualizer.

Examples of a recursive hierarchy are illustrative, not a required composition.
Implementation plans sequence the design and do not create another authority.

## Requirement ownership

| Authority | Responsibility |
| --- | --- |
| This DAHN specification | Generic composition, selection, Operator declaration/invocation, allocation authority, runtime binding, and failure reporting. |
| [Visualizer family/kind specifications](visualizers/index.md) | Shared semantic subjects and justified family participation contracts. |
| [Rooted Navigation](visualizers/structure/rooted-navigation/kind-spec.md) | Common rooted-navigation promises, independent of HolonSpace and concrete geometry. |
| [Path Inspector](visualizers/structure/rooted-navigation/path-inspector/design-spec.md) | Two-axis topology, shared tracks, concrete Node-slot contract, explicit presentation assignment, viewport and recovery policy. |
| [Holon Inspector](visualizers/node/holon-inspector/design-spec.md) | Internal regions, responsive rail/collection geometry, and local expansion policy. |

Define a requirement at its owning authority and reference it elsewhere. A
concrete slot contract is promoted to a family only when broader applicability
is established. Family membership alone does not inherit a concrete implementation's
private layout or interaction policy.

---

# 3. Core Architectural Principles

DAHN is Dynamic, Adaptive, and Holon-aware. Dynamic composition defers
presentation decisions to runtime; adaptation lets those decisions respond to
changing circumstances and accumulated experience. Neither requires a closed
set of Holon types or Visualizers, or a centralized redesign of the human
interface whenever the MAP evolves. Adaptation serves the Human Agent's aims
and preserves their ability to shape, stabilize, and explore the experience.

## 3.1 MAP semantics remain authoritative

DAHN does not create a second semantic model of MAP data.

Authoritative Holon state, descriptors, relationships, Dances, transaction state, and other MAP semantics remain in Rust/MAP runtime layers.

TypeScript operates primarily through reference-backed public SDK objects and small derived presentation state.

---

## 3.2 Holons describe affordances, not UI

An Active Holon exposes what it is and what it affords through effective descriptors.

At minimum, DAHN must be able to discover:

    PropertyMap
    Relationships
    Dances

Those semantic affordances do not prescribe how they are rendered.

The selected Visualizer determines how those affordances are projected into presentation.

---

## 3.3 Visualizers define presentation grammar

A Visualizer defines:

- its internal layout;
- its Slots;
- how semantic affordances populate those Slots;
- what child visualization requests it creates;
- how it realizes itself within the allocation assigned by its parent.

Different Visualizers may project the same Active Holon differently.

---

## 3.4 Visualizer selection is centralized

Concrete Visualizer implementations are selected exclusively through the
DAHN Visualizer Selection Service.

A Visualizer may request another Visualizer for one of its Slots and declare a preferred concrete default. Rust resolves and validates that declaration; the parent must not directly bind an implementation or bypass selection authority.

“Centralized” describes authoritative Rust selection policy and enforcement,
not a generic external algorithm owning composition demand. The selected
Visualizer decides which child bindings it needs, when, and with which subjects
and context. Shared Rust machinery resolves those requests; each selected child
then directs its own composition. Owners reuse common discovery, preference
arbitration, eligibility, and binding services rather than reimplementing policy.

> Composition demand is owner-directed; semantic resolution is authoritative in Rust.

---

## 3.5 Visualizer composition and selection are separate

A composition owner determines:

> This currently needed role binds this subject, requires this contract, and needs a binding now or at a later activation.

The Visualizer Selection Service determines:

> Which available, applicable Visualizer fulfills this slot contract?

A Slot expresses the first question.

The Visualizer Selection Service answers the second.

---

## 3.6 Navigation topology and Visualizer composition are separate

Canvas owns external allocation to a hosted Dancer experience. The Dancer
composes its experience roles, and its selected Rooted Navigation Visualizer
owns the interaction-derived navigation occurrence topology and its internal
realization within that allocation.

Compression, overflow, scanning, maximization, and other projection changes do not ordinarily cause Visualizer reselection.

---

# 4. Design Concept

![DAHN concepts: shared presentation vocabulary, Visualizer kinds, recursive composition, Human Agent agency, Rust selection, and salience/affinity feedback.](evidence/2026-q4/dahn-terms-and-concepts-v3.png)

[Open the full-size concept map](evidence/2026-q4/dahn-terms-and-concepts-v3.png).
The figure summarizes the intended design; the linked contracts below define its
precise semantics.

DAHN realizes experiences through recursive, contract-based composition rather
than through a centrally prescribed presentation hierarchy.

> **DAHN specifies the grammar of composition. Visualizers specify the grammar
> of experience.**

### Vocabulary at a glance

| Concept | Meaning and detailed authority |
| --- | --- |
| **DesignToken, MetaDesignSystem (MDS), Theme** | A token is a named, typed presentation role. An MDS defines a guaranteed token vocabulary; a Theme supplies exactly one typed value for every token in its one MDS, and no others. A Visualizer consumes tokens rather than depending on an MDS identity; its required set must be a subset of the effective MDS vocabulary. See [§45](#45-design-tokens-meta-design-systems-and-theme-ownership). |
| **Visualizer and implementation** | A Visualizer is a semantic MAP Holon describing a presentation capability; its executable implementation is a separate realization. See [§9](#9-visualizer-model) and [selection versus realization](#selection-and-executable-realization). |
| **VisualizerKind** | Canvas, Node, Collection, Structure, PropertyMap, Value and Action classify invariant semantic subject shapes, independently of layout. The Slot's required kind and the Visualizer's governing kind must agree; accepted types, applicability and other contracts still apply. This vocabulary is distinct from the descriptor kernel's TypeKind. See [§10](#10-visualizerkind). |
| **VisualizerSlot and subject** | An owner-defined substitution boundary specifies a role, required kind, accepted Visualizer types, required participation, subject binding and context. The subject is the semantic input presented at that boundary. See [§11](#11-visualizerslot) and [§4.4](#44-subjects-and-map-data). |
| **Visualizer Operator** | A schema-described callable contract: a Slot requires Operators, a candidate offers them, and its materialized implementation exposes the corresponding callable bindings. See [Operators and Operations](#visualizer-operators-and-operations). |
| **Binding and occurrence** | A binding associates the actual Slot/subject/context with the selected Visualizer and effective configuration. An occurrence is a live presentation with independent interaction state. Compatible binding reuse does not merge occurrences or require fresh discovery. See [§14.5](#145-recursive-selection) and [state ownership](#1453-matching-context-and-state-ownership). |
| **VisualizerPreference and VisualizerUsage** | A preference remembers a Visualizer choice; an optional Usage retains personal configuration. Neither is a live occurrence, and the selected Visualizer fulfills the Slot. Automatic defaults require no durable Usage. See [§11.1](#111-visualizerusage) and [general preferences](#general-visualizerpreference). |
| **Human Agent and DAHN Selector** | The Agent controls choices, configuration and adaptive settings. The Rust-owned Selection Service resolves compatible choices or reuses established answers under those settings and the applicable contracts. See [§4.5](#45-selector-functions), [§4.6](#46-agent-agency-and-personalization) and [§14](#14-dahn-visualizer-selection-service). |
| **Salience and affinity** | Salience expresses contextual importance; affinity expresses meaningful association or preference. Permitted interaction evidence can inform defaults and agent-requested reconsideration. Collective signals remain advisory and governed by contribution settings; feedback does not silently replace an established presentation. See [§4.8](#48-adaptive-human-experience) and [interaction reporting](#148-adaptive-interaction-reporting). |

## 4.1 Experience Composition and Data Coupling

Dancers compose experiences. They determine which roles an experience requires
and couple those roles to the MAP subjects on which the experience operates.

For example, the Space Navigator Dancer establishes a rooted-navigation role
whose subject is the local `HolonSpace`. The selected Visualizer need not know
that it is participating in Space Navigator. It receives the subject and
context required by the slot it fulfills.

This distinction permits the same Visualizer to participate in many experiences
over different subjects. A Path Inspector, for example, may realize rooted
navigation over any compatible Holon; Space Navigator is responsible for
binding its rooted-navigation role specifically to the local `HolonSpace`.

![DAHN composition, data coupling, and agent-driven selection](../media/dahn-composition-authority.svg)

This focused diagram illustrates experience/data coupling and distributed design
authority. Every demanded Slot resolves under the shared Selection Service,
including through established binding reuse. Subject applicability, accepted
types, context and policy jointly constrain that resolution. A personal Usage
retains configuration; it neither fulfills the Slot nor represents an occurrence.
The [Slot](#11-visualizerslot) and [Operator](#visualizer-operators-and-operations)
contracts define participation in detail.

## 4.2 VisualizerSlots as Composition Boundaries

A `VisualizerSlot` is a point of substitutability in the compositional
hierarchy.

A slot:

- identifies the visual role to be fulfilled;
- specifies the contract a Visualizer must fulfill;
- binds the subject or subjects to be visualized;
- carries applicable context, constraints, and configuration inputs; and
- establishes an interaction point with a DAHN Selector Function.

The Slot declares a required [VisualizerKind](#10-visualizerkind); accepted
Visualizer types refine participation within that kind. Required/offered
[Operators](#visualizer-operators-and-operations) state callable participation
obligations. Kind agreement or a matching type name alone does not establish
fulfillment of the complete contract.

The owner of a slot is authoritative over the requirements at that boundary,
but not over the internal experiential grammar of the Visualizer selected to
fulfill it.

Dancers may define VisualizerSlots for visual roles within an experience.
Visualizers may recursively define child VisualizerSlots required to realize
their own experiential grammar.

Consequently, composition is recursive:

    Dancer
        -> VisualizerSlot
            -> selected Visualizer
                -> VisualizerSlot
                    -> selected Visualizer
                        -> ...

Every slot is independently substitutable.


### Deriving a custom Visualizer by composition

When deriving a custom Visualizer from an existing Visualizer, consider each of
its child slots in turn. Ask whether the custom presentation requires different
behavior at that slot, or whether the existing behavior already satisfies its
purpose. Where existing behavior is sufficient, reuse the same implementation
through composition; do not duplicate it in the specialized parent. Customize
only the slots whose behavior must differ.

This review preserves owner-local slot contracts and normal selection authority.
Reusing an implementation does not share occurrence identity, allocation state,
or subject bindings between parents, and it does not bypass slot compatibility
or selection. Each parent retains its own composed child occurrence.

### Experiential components and declared slots

An experiential component is a meaningful presented role that can be independently
substituted while preserving the containing experience. Meaningful substitution,
rather than visual separateness, DOM boundaries or implementation structure,
determines the component boundary. An alternative changes the agent's experience
of that role while fulfilling its necessary contract; a renamed clone is not
sufficient evidence. Naming a role internal or aggregating separable roles does
not remove this obligation. Layout calculations, DOM wrappers, spacing and binding
adapters remain private machinery unless they themselves present such a role.

Every experiential component MUST occupy a declared VisualizerSlot fulfilled by
a Visualizer independently substitutable at that boundary. A compatible established
binding can serve repeated occurrences without fresh discovery. This is the target composition architecture,
not a requirement to migrate every existing implementation in one increment.
Unmigrated experiential components require explicit temporary exceptions in the
implementation plan; private implementation machinery is outside this requirement.
Calling a component internal does not establish an exception.

ActionBar is an explicit composition-granularity boundary. Its individual Actions
are supplied components of the selected bar, not mandatory independently selected
Action Visualizers. Independently defined icons do not require per-icon Slots.
This does not exempt other meaningful substitutable roles from their contracts.

The shared inspector Title Bar is a declared child slot, not merely a shared code
module. Each containing Node owns its Title Bar slot and allocates its band; Rust
selects a compatible Title Bar Visualizer under the ordinary selection contract.
The [Title Bar contract](#title-bar-participation)
defines subject, presentation, interaction and lifecycle obligations. Code reuse
may support that boundary, but cannot substitute for semantic selection.

A slot's constraints must express necessary semantic, allocation, interaction,
accessibility and execution obligations. They MUST NOT require the incumbent's
provider identity, private DOM, CSS structure, or incidental implementation names.
A meaningful independently authored alternative must be able to fulfill the role.
Capability declarations and behavioral admission both matter; matching a name or
cloning a renderer does not demonstrate substitutability.

The realized presentation tree identifies the actual slot occurrence and selected
child at every migrated component boundary. Repeated slot definitions retain
separate occurrence identities; inactive optional slots are absent. Inspection
uses the selected child's contract and identity, never a copy of its parent's
selection labeled as a child. Diagnostic exposure of private machinery must be
clearly distinguished from independently selectable composition.

Collection Tabs and the singular-navigation Rail are experiential components
subject to this rule. Their detailed contracts and migration follow the Title Bar
pilot. Existing Table-owned rows require explicit review against the component
criterion; current exclusions do not establish a permanent exemption. This does
not itself introduce a RowVisualizer kind. Existing unmigrated regions remain
honestly identified as containing presentation, not fabricated child selections.
The [component composition proposal](https://github.com/evomimic/map-holons/issues/807)
provides the broader motivation; staged delivery does not defer the target rule.


## 4.3 Contracts and Visualizer Fulfillment

Conceptually:

    Composition owner (Dancer or Visualizer)
        -> VisualizerSlot: subject + required contract
            -> selected Visualizer: fulfills the contract
                -> optional child VisualizerSlots

A Visualizer fulfills a VisualizerSlot contract. A `VisualizerPreference`
remembers a choice of Visualizer and may refer to a `VisualizerUsage` for retained
personal configuration. The Usage does not fulfill the Slot or represent a live
occurrence. Automatic default rendering requires no durable personal Usage.
See [§11.1](#111-visualizerusage).

The selected semantic Visualizer, its executable implementation, the binding and
the resulting live occurrence have distinct identities and responsibilities.
Sharing a compatible binding or configuration does not share an occurrence's
navigation, focus, editing or expansion state. See [matching context and state
ownership](#1453-matching-context-and-state-ownership).

A Visualizer can therefore simultaneously:

1. fulfill the contract of the parent slot into which it was selected; and
2. define child slots through which it recursively composes its own experience.

This recursive contract boundary distributes design authority throughout the
composition rather than concentrating it in DAHN or in a top-level Dancer.

## 4.4 Subjects and MAP Data

Visualizer selection is not independent of data.

A slot binds a semantic subject drawn from MAP. The subject's identity, type,
descriptor-derived affordances, and relevant topology form part of the
selection context. The selected Visualizer is subsequently bound to the actual
subject data it realizes.

The distinction between **subject type** and **subject data** is important:

- subject type and topology help determine which Visualizers are applicable;
- the subject itself supplies the MAP data the selected Visualizer realizes.

For Space Navigator, the top-level subject is the local `HolonSpace`. A
RootedNavigation Visualizer such as Path Inspector may be capable of operating
over many Holon types; Space Navigator supplies the particular root subject
that makes this instance a Space-navigation experience.

## 4.5 Selector Functions

Every VisualizerSlot establishes a selection boundary. That boundary may be
satisfied by reuse of a valid prepared binding; it does not require fresh
candidate discovery for each occurrence.

Ordinary presentation reuses an established answer covering its request under
[§14.5](#145-recursive-selection). New demand outside that scope or agent-requested
reconsideration resolves personal choice, compatible defaults and, where needed,
localized discovery under the [selection policy](#1452-reuse-and-personal-preference).
The shared Rust authority owns this resolution throughout recursive composition.

Eligibility validation, personal configuration resolution, implementation
materialization and live occurrence creation/mounting remain distinct operations.
Reducing SDK calls or batching personal saves does not by itself eliminate
candidate search or ranking. Established-decision reuse does.

A DAHN Selector Function resolves that boundary by authorizing an available
Visualizer that fulfills the slot contract and is applicable to the bound
subject and current context.

Selection may consider, among other inputs:

- the required VisualizerSlot contract;
- subject identity, type, and topology;
- available Visualizers and their declared applicability;
- agent preferences;
- effective configuration, including an optional VisualizerUsage;
- environment and form factor;
- [Theme/MDS token compatibility](#452-meta-design-system-contract);
- security and execution constraints.

The Selector determines **which** Visualizer fulfills the role. The selected
Visualizer determines **how** the experience is realized behind that boundary.

## 4.6 Agent Agency and Personalization

Agents are active participants in DAHN composition rather than passive
recipients of Selector decisions.

An agent may:

- establish preferences that influence selection;
- configure a selected Visualizer through its `VisualizerUsage`;
- explicitly choose another conforming Visualizer through the Selection Service;
- save configurations or presets; and
- provide usage history from which subsequent preferences may be derived.

A [VisualizerPreference](#general-visualizerpreference) records remembered
choice; an optional [VisualizerUsage](#111-visualizerusage) retains personal
configuration. Live presentation state belongs to the occurrence. Temporary
choices, durable preferences, pins and inferred interaction evidence retain
their distinct scope, lifecycle and authority.

Permitted interaction evidence may inform later personal selection and, under
applicable contribution settings and Agent Space governance, aggregate signals
across agents. Configuration storage alone does not establish consent to
collective contribution. The [adaptive policy](#48-adaptive-human-experience)
and [interaction reporting](#148-adaptive-interaction-reporting) contracts govern
how evidence is interpreted and used.

## 4.7 Recursive Composition and Distributed Design Authority

The selected Visualizer owns the experiential grammar behind the slot contract.

If that Visualizer requires additional visual roles, it defines child
VisualizerSlots. Each child slot becomes another point of substitutability and
another interaction point with DAHN selection.

For example:

    Space Navigator Dancer
        -> RootedNavigation VisualizerSlot
            subject = local HolonSpace
            -> Path Inspector
                -> Node VisualizerSlot
                    subject = selected Holon
                    -> Holon Node Visualizer
                        -> Collection VisualizerSlot
                            subject = related Holons
                            -> Collection Visualizer

The example is illustrative, not prescriptive. Space Navigator does not own
Path Inspector's internal composition, Path Inspector does not own the selected
Node Visualizer's internal composition, and DAHN does not prescribe any of
their experiential grammars.

This yields the central authority rule:

> **A composition owner specifies the contract, subject, and constraints at its
> slot boundary. The selected Visualizer owns the experiential realization
> behind that boundary.**

---

## 4.8 Adaptive Human Experience

The opening concept map's feedback path connects meaningful interaction evidence
to the Rust-owned policy that informs default preparation and agent-requested
reconsideration. It does not authorize automatic replacement of an established
presentation, waive eligibility or a protected choice, or turn learned association
evidence into an authored semantic relationship. The distinctions below govern
that path; [interaction reporting](#148-adaptive-interaction-reporting) defines
the shared evidence boundary.

### Dimensions and evolving context

DAHN supports adaptation to device form factor, language and cultural
conventions, Themes and presentation conventions, evolving Holon types,
evolving Visualizers, individual preferences, and collective experience.
These dimensions interact: subject semantics, slot obligations, runtime and
security constraints, and the selected Theme's effective MDS establish
eligibility before preferences arbitrate among eligible alternatives.

Responsive layout remains the selected Visualizer's responsibility within
parent-owned allocation. Available space may affect prominence and disclosure;
it does not ordinarily trigger semantic Visualizer reselection. Locale and
timezone may be inherited presentation context with explicit local overrides.
Theme selection remains Human Agent and HolonSpace driven; adaptive affinity
must not silently select a different Theme or let Canvas choose the effective
MDS independently of that selection.

### Salience and affinity

**Salience** expresses contextual relative importance. It may inform property,
relationship, action, and column prominence, ordering, disclosure, and
information density. A constrained region may show fewer low-salience elements
while retaining access to them. Presentation salience neither authorizes an
Action nor establishes the existence or availability of semantic information.

**Affinity** expresses association or preference. Semantic affinity identifies
meaningful associations, such as address fields or related actions belonging
together; learned preference affinity reflects an agent's or community's
experience of alternatives. Affinity groups and comparative affinity signals
are distinct concepts. Observed co-navigation or embedding may be evidence of
association, but does not author a semantic relationship or modify descriptor
structure. No numeric score representation or learning algorithm is prescribed.

Concrete Visualizers define the relevant grouping and personalization
interactions. Examples include Node property visibility/order, Action prominence
and grouping, Value representation, Collection layout/column preferences, and
Structure node placement or relationship disclosure. These examples do not
restore a Property or Graph kind, prescribe a universal drag handle, or override
kind-specific contracts. Filtering changes what information is requested or
included; sorting, arranging, and choosing a representation change its
presentation. Their execution and mutation authorities remain distinct.

### Personal and collective feedback

Personal adaptation reuses appropriately scoped configuration and preference
evidence across encounters with similar subjects. Preferences are contextual,
not a globally fixed descriptor-to-Visualizer mapping. Agent, space, subject
semantics, slot contract, task, interaction mode, and environment may matter;
which factors define reusable preference identity remains an explicit design
question.

Explicit durable preferences, pinned choices, temporary occurrence choices,
inferred behavioral patterns, and incidental interactions MUST remain
distinguishable. Remembering a prior selection provides personal affinity
evidence or retains a scoped personal choice according to declared intent; it
does not automatically pin every future selection. Initial reuse follows §14.5.2.
Adaptive policy can weigh evidence during reconsideration and default preparation,
without broad ranking on every initial child rendering. A pin protects an eligible choice within its declared scope;
it cannot waive compatibility or execution policy. A newly available alternative
or a changing learned score MUST NOT silently displace an explicit protected
choice. If that choice becomes ineligible, report the reason and follow the
applicable explicit reselection contract rather than forcing it to execute.

Collective adaptation is an intended feedback loop: ordinary personalization
and navigation interactions produce applicable evidence that is automatically
accumulated and aggregated under the agent's established contribution settings
and Agent Space governance. It should not require a separate survey or manual
submission of every gesture. Collective signals improve defaults, particularly
where personal experience is absent, while remaining advisory and subject to
individual control.

Aggregation supports both community-specific populations and broader,
potentially MAP-wide populations across participating Agent Spaces. Global
reach does not require one centralized store of raw behavioral data. Different
communities can maintain distinct defaults while contributing to or consulting
broader aggregates under their chosen governance.

The agent controls personal preference information. Personalization MUST NOT
require collective contribution; consent and disclosure may be established at
the relevant participation/settings scope rather than requested for every
gesture. Automatic capture, permitted contribution, and aggregation then follow
that policy. Population boundaries, storage, retention, withdrawal, and the
federated aggregation protocol remain to be designed.

### Stability and discovery

The Human Agent can favor predictable reuse or discovery of eligible
alternatives. Explore/exploit is a continuum, not a compulsory pair of modes.
Adaptive controls affect choice after viability has been established; they do
not lower subject, slot, Theme/MDS, runtime, authorization, or execution
requirements. Release maturity is a preference unless an independently stated
execution/governance requirement makes it a hard constraint.
Agent-facing adaptive controls are part of the intended experience. The
historical four-slider model makes four complementary dimensions tangible:

- **Personal versus collective weighting:** controls the relative influence of
  personal and aggregate salience/affinity evidence. At the pinned personal
  extreme, applicable personal preferences take precedence while viable. Moving
  toward collective weighting allows later policy decisions to depart from a
  previous personal selection during reconsideration or default preparation;
  changing that policy does not silently replace valid active occurrences.
- **Trending:** applies to aggregate evidence, shifting emphasis from all-time
  popularity toward shorter-term emerging preferences. It gives new Visualizers
  opportunities without erasing personal preference history.
- **Maturity:** expresses preference for established releases versus newer
  releases such as beta or alpha, within the viable candidate population.
- **Randomness:** varies policy-governed choice among viable alternatives and may
  select a less preferred maturity or affinity option. It cannot bypass the
  viability floor or an applicable pin.

Sliders are an illustrative interface for these continua, not a commitment to
fixed numeric ranges or exactly four widgets. The ability for agents to control
these dimensions is enduring design intent; precise controls, time windows,
maturity representation, and scoring/exploration algorithms remain open.
Maturity preference is distinct from hard runtime/trust eligibility.
Exploration cannot relax eligibility or an explicit protected choice.
Deterministic bootstrap selection does not require these controls to be
implemented immediately.

Accepting a default does not by itself establish a durable explicit preference.
Whether passive acceptance contributes weaker learning evidence remains open;
its treatment must address exposure bias and feedback loops that suppress new
alternatives. Discovery of alternatives and adoption of a new presentation are
separate acts. An applicable pin stabilizes automatic choice; it does not remove
new viable alternatives from discovery or prevent the person from inspecting
collective trends and deliberately changing their choice. Permission to apply
adaptive policy at a later selection point does not itself authorize replacing
an already mounted occurrence; replacement retains its lifecycle contract.

### Default Randomness Policy

Routine rendering, reopening, and navigation reuse a valid established personal
binding under §14.5. They do not rerun randomized ranking. A prepared default
can establish a live binding without becoming an explicit choice or pin.

An explicit “Refresh visualizer choices” operation may re-evaluate unpinned
bindings under the agent's applicable adaptive settings. Pins survive refresh;
if a pinned choice becomes ineligible, report that incompatibility rather than
silently substituting another Visualizer. Refresh is distinct from discovering
alternatives or deliberately selecting one. Adoption in mounted occurrences
still follows the replacement lifecycle.

When adaptive re-evaluation is requested without an explicit randomness setting,
the policy defaults to low, nonzero randomness among eligible Visualizers, favoring
applicable personal preference. The rate and scoring remain open. Randomness
applies to Visualizer choice only, never to selection among Usage configurations.
A newly available candidate or updated prepared default does not itself authorize
replacement of a valid personal binding or active presentation.

An exploratory Visualizer choice leaves the space agent's remembered preference
unchanged. The alternative may reuse personal configuration or initialize
transient defaults without a durable Usage; the system's random choice is not
evidence of the agent's preference. An explicit
agent choice of that alternative can establish remembered preference; exploration
alone must not overwrite it.

### Inherited adaptive policy

An agent may establish an experience-wide adaptive policy in the Canvas context
and override its applicable dimensions within a Dancer experience or a selected
Visualizer's descendant composition. Contextual inheritance follows explicit
composition/request boundaries, not DOM ancestry or a persistent usage tree.
Canvas hosts that context; Rust resolves its adaptive meaning through the
Visualizer Selection Service. Descendants do not gain independent selectors.

Mandatory eligibility and execution constraints always apply. Within the scope
of an eligible explicit choice or pin, inherited or learned policy cannot
silently override it. Applicable local policy overrides inherited policy;
the resulting policy controls the influence of personal and collective signals
and defaults. A direct choice governs the requested selection, not all later
encounters. Persistent protection comes from applicable pinned policy; ordinary
remembered or learned preference can give collective or exploratory signals
more influence when the agent requests it. There is no
universal fixed ordering of learned personal and collective scores.

The exact override granularity, policy representation, persistence scope, and
conflict handling remain open. Inheritance does not mutate shared Visualizer
definitions, overwrite an existing VisualizerUsage configuration, or turn an
occurrence-local choice into a session-wide or durable preference.

### Authority and related work

The Rust-owned selection authority evaluates eligibility and adaptive selection
policy. Dynamic Experience Composition binds subjects, supplies inherited
context, negotiates allocation, and owns presentation lifecycle. Selected
Visualizers render, expose useful personalization gestures, and report their
semantic interaction meaning. Rust services interpret preference evidence and
manage persistence and governed aggregation through the public SDK boundary.

[Interaction reporting](#148-adaptive-interaction-reporting) defines the shared
boundary. [VisualizerUsage](#111-visualizerusage) defines agent-relative
configuration, separate from running occurrences. The
[adaptive usage capture exploration](../adaptive-systems/adaptive-usage-capture.md)
collects possible metrics and record shapes; it does not establish another
selection authority or a finalized persistence schema.

These principles preserve the intent of the 2022
[DAHN design](https://evomimic.gitbook.io/map-book/dahn-human-experience-of-the-map)
and [Visualizer examples](https://evomimic.gitbook.io/map-book/dahn-human-experience-of-the-map/dahn-visualizers).
Current typed selectors, owner-defined slots, Theme-first selection, and
semantic/artifact/usage/occurrence identity boundaries supersede historical
mechanisms. The examples are design history, not mandated current UI structures.

---

# 5. Public MAP SDK Boundary

DAHN consumes MAP exclusively through the public TypeScript MAP SDK.

DAHN must not depend on:

- command-wire types;
- IPC envelopes;
- internal request metadata;
- private SDK command builders;
- transport implementation details;
- transitional bridge payloads;
- legacy query envelopes.

DAHN may consume public:

- `MapClient`;
- `MapTransaction`;
- `HolonReference`;
- `HolonCollection`;
- descriptor handles;
- Dance invocation handles;
- Dance response handles;
- public request-option surfaces.

The public SDK remains the semantic boundary between DAHN TypeScript and MAP runtime functionality.

---

# 6. State Ownership

## 6.1 Rust-owned state

The [architecture state boundary](dahn-arch.md#7-map-state-versus-experience-state)
owns the semantic/experiential distinction. Rust is authoritative for MAP state,
selection, implementation resolution, and artifact verification. TypeScript
consumes reference-backed semantics through the public SDK.

## 6.2 TypeScript-owned state

[Experience state](dahn-arch.md#72-experience-state) includes occurrence identity,
selected tabs/rows, expansion, layout, focus/hover, viewport, temporary render
projections, DOM, and animation state. It is not an independent MAP object graph.
The shared [state-survival contract](#311-independent-state-and-experiential-authority)
separates visual operations from semantic disposal.

---

# 7. Active Holon Model

For DAHN purposes, an Active Holon is a Holon together with its effective semantic affordances.

Conceptually:

    ActiveHolon
        identity
        effective descriptor
            PropertyMap
            Relationships
            Dances

The effective descriptor is the runtime
[EffectiveHolonDescriptor](../core-runtime/descriptors/descriptors-design-spec.md#141-effectiveholondescriptor-canonical-definition),
acquired by one Holon-scoped SDK operation backed by Rust
`ReadableHolon::effective_descriptor()`. Rust owns describing-type lookup,
session reuse, and guest construction; TypeScript owns none of that coordination.
`HolonType` is the authoritative type definition; `HolonDescriptor` wraps that
definition; `EffectiveHolonDescriptor` wraps its transient resolved schema result.
DAHN reads effective properties and Dance/command affordances from that result.

Its `EffectiveInstanceRelationships` collection is the declared contract;
the composed `navigable_relationships()` surface reads the type-level outbound
vocabulary from `SingularNavigableRelationships` and `PluralNavigableRelationships`,
including materialized inverse RelationshipTypes. Construction partitions by
resolved maximum cardinality and omits maximum-zero relationships; composition
preserves duplicate occurrences. Presentation consumes the prepared partitions
rather than issuing a cardinality-resolution operation for each member. Neither
the declared contract nor the navigation surface reports realized occurrences
on the bound instance. Instance-specific availability and occurrence retrieval
remain Rust reference-layer operations. All relationships are outbound. The UI
receives relationship identities and capabilities, not declared/inverse direction
flags, and must not derive navigation or updateability from that classification. Their results and
permissions determine concrete actions and populated destinations; membership
in the schema vocabulary alone grants no mutation permission.

TypeScript must not reconstruct descriptor inheritance independently.

Effective descriptors retain target references. The reusable Rust
[saved-Holon cache capability](../core-runtime/saved-holon-cache-design-spec.md#caller-policy-boundary)
can populate explicitly supplied saved identities. Its contract does not select
an effective-descriptor warming policy or insertion point; those belong to a
separate usage design.

---

# 8. Descriptor Requirements for DAHN

DAHN depends upon sufficiently expressive effective descriptors.

## 8.1 Property Descriptor

A Property Descriptor must provide enough information to determine at minimum:

- Property identity;
- Property label/description where available;
- associated ValueType;
- structural value semantics;
- constraints required for presentation;
- whether its value is scalar or collection-shaped.

---

## 8.2 Relationship Descriptor

A Relationship Descriptor must provide enough information to determine:

- relationship identity;
- target Holon Type;
- minimum cardinality;
- maximum cardinality;
- declared versus inverse relationship semantics;
- other presentation-relevant relationship metadata.

Structural cardinality is semantic input; it does not prescribe a navigation axis.

Runtime result count must not change whether the affordance is treated as singular or plural.

---

## 8.3 Dance Descriptor

A Dance Descriptor must expose sufficient declarative semantics for a Visualizer to classify the Dance without:

- inspecting its implementation;
- relying on naming conventions;
- hard-coding knowledge of individual Dances.

At minimum, DAHN requires information sufficient to distinguish:

- navigational behavior;
- non-navigational actions such as commands and mutators.

It must also expose the structural shape of the Dance response.

Relevant dimensions may eventually include concepts such as:

    interaction intent
        navigation
        command
        edit
        create
        delete
        invoke
        ...

    effect semantics
        read-only
        mutating
        ...

    response shape
        none
        scalar
        0..1 Holon
        1 Holon
        0..* Holon
        1..* Holon
        structured result
        ...

These dimensions should remain declarative and should not dictate presentation.

---

# 9. Visualizer Model

## 9.1 AbstractVisualizer

`AbstractVisualizer` is the common semantic base for DAHN Visualizers.

A Visualizer is a first-class MAP Holon representing a semantic visualization
capability. Its executable implementation is a separate realization. See
[semantic identity](dahn-arch.md#92-semantic-identity-and-executable-realization).

An Abstract Visualizer may define zero or more Slots.

Conceptually:

    AbstractVisualizer
        Slots -> VisualizerSlot [0..*]

Visualizers are ultimately intended to be MAP-stewarded holons rather than permanently hard-coded application metadata.

---

# 10. VisualizerKind

`VisualizerKind` is a DAHN-wide classification.

`VisualizerKind` is a MAP-recognized grounding vocabulary for Visualizers,
analogous in purpose to the descriptor kernel's TypeKind grounding vocabulary.
Every Visualizer has exactly one governing VisualizerKind; every Slot declares
exactly one required VisualizerKind. Both use the same term and the same
schema-backed enum vocabulary, with a corresponding shared Rust representation.
The Slot's required kind and the selected Visualizer's governing kind must agree.
Kind agreement is the foundational linkage condition; accepted Visualizer types,
required/offered Operators, subject applicability, Theme, personal policy, and
runtime constraints still apply.

A kind characterizes a Visualizer to MAP independently of any particular
selection request. The Rust request enum represents that shared vocabulary;
it does not establish a separate request-only or composition-only taxonomy.
A Visualizer's governing kind is established on its describing type or an
ancestor type. Resolve the Visualizer's unique DescribedBy once, then examine
that type and follow its Extends lineage until the nearest local VisualizerKind
annotation is found. A type being checked directly, such as an accepted Slot
type, starts at itself. The Visualizer instance does not independently assign
its own kind. Prepare and reuse the resolved kind with dependency evidence for
the exact type, its ancestry, and the defining annotation; logical inheritance
does not require a fresh backend ancestry walk for every selection request.

This analogy does not change the descriptor kernel's graph-derived TypeKind
semantics or replace its anchor identities with an enum.


It identifies the invariant semantic shape of the subject a Visualizer knows
how to realize. It is not defined by a visual arrangement, placement, current
geometry, or layout strategy.

The defining test is:

> What can a Visualizer of this kind assume about its subject without knowing
> the application-specific domain?

Initial kinds include:

    Canvas
    Node
    Collection
    Structure
    PropertyMap
    Value
    Action

Additional kinds may emerge as DAHN evolves.

The current kinds carry these core assumptions:

| Kind | Subject invariant |
| --- | --- |
| Canvas | A visual workspace/composition that owns top-level spatial resources. |
| Node | Exactly one Holon. |
| Collection | Multiple Holons or values sharing an effective element shape. |
| Structure | Multiple semantic subjects unified by an organizing semantic topology. |
| PropertyMap | The property facet exposed by one Holon's effective descriptor. |
| Value | Exactly one value governed by one value-type contract. |
| Action | One executable affordance together with required input and context. |

`Structure` is not an arbitrary heterogeneous bag of Holons. Its topology is
the semantic invariant that makes the multiple subjects one visual subject.
Graph, Rooted Navigation, and Geospatial visualizers are candidate Structure
specializations because each understands a different organizing topology.

`VisualizerKind` is expected eventually to participate in:

- Visualizer discovery;
- Visualizer Commons;
- stewardship;
- candidate filtering;
- compatibility constraints;
- Visualizer Selection Service policy.

`VisualizerKind` must not be confused with the internal Slots of a particular Visualizer.

For example:

    PropertyMapSlot

is not automatically a DAHN-wide VisualizerKind.

---

## 10.1 Kind authority and slot authority

The [family index](visualizers/index.md) links the authoritative kind contracts.
[Structure](visualizers/structure/kind-spec.md),
[RootedNavigation](visualizers/structure/rooted-navigation/kind-spec.md),
[Node](visualizers/node/kind-spec.md),
[Collection](visualizers/collection/kind-spec.md),
[PropertyMap](visualizers/property-map/kind-spec.md), and
[Value](visualizers/value/kind-spec.md) define subject semantics independently
of particular layouts. [String](visualizers/value/string/kind-spec.md)
specializes Value. Graph and Geospatial are Structure specializations alongside
RootedNavigation, not its parents.

A slot can constrain accepted Visualizer types and additional participation
requirements. Kind membership alone does not establish conformance to that
slot. PropertyDescriptor metadata remains meaningful, but Property is not a
separate VisualizerKind. New kind directories are created on demand only.

---

# 11. VisualizerSlot

A `VisualizerSlot` is a local composition and substitutability boundary defined
by a Dancer or Visualizer. It declares a semantic role, required contract,
subject binding, applicable context, and participation constraints. It is not
merely a region, layout coordinate, or a kind name.

The slot owner supplies the requirements at that boundary. The selected
Visualizer fulfills them and owns its internal realization, including any child
slots. The owner must not reach through the boundary to prescribe those internals.

![Composition and applicability relationships: a Node slot accepts NodeVisualizer, while a candidate Book Inspector declares applicability to the Book subject type.](../media/visualizer-slot-relationships.svg)

The diagram uses an exact type match for clarity; selection also considers
accepted subtypes under the slot-directed policy. The two green arrows show
the same applicability relationship in opposite directions.

These relationships answer different questions:

- **`Visualizer type —HasSlot→ VisualizerSlot`: “What child slots does this
  Visualizer type define?”** The TDL type declares its child Slot grammar.
  Inherited roles can be overridden by a nearer type. Declaring a Slot does not
  activate it. Its steward may separately declare a concrete recommended default;
  shared Rust still resolves the actual binding under personal precedence and eligibility.
- **`VisualizerSlot —AcceptsVisualizerType→ Visualizer type descriptor`:
  “What types of Visualizer may fill this slot?”** The target describes the
  child Visualizer, not the data being visualized. For example, a Node slot
  may accept Visualizers described by `NodeVisualizer` or an accepted subtype.
  This relationship is **definitional**: the accepted types are part of what
  the slot requires, rather than a preference for a particular implementation. It
  narrows the candidates the DAHN Selector may choose from; it does not name
  the winner or select a concrete Visualizer. Multiple Visualizers can have
  accepted types and remain eligible for the same slot.
- **`Visualizer —ApplicableToType→ TypeDescriptor`: “What types of subject
  can this Visualizer present?”** The target describes the data subject. For
  example, a specialized Book Inspector might declare applicability to the
  `Book` type. This says nothing about which parent defines a slot or where
  that Visualizer will appear.
- **`TypeDescriptor —HasApplicableVisualizer→ Visualizer`: “Which
  Visualizers declare applicability to this subject type?”** This is the
  inverse view of `ApplicableToType`, not a separate compatibility rule. From
  the `Book` descriptor, it lets selection discover applicable candidates
  such as the Book Inspector.

The DAHN Selector brings these requirements together. `AcceptsVisualizerType`
filters candidates by their Visualizer type; subject applicability further
limits which candidates can present the bound subject. Neither relationship
chooses the winner. The Selector resolves the remaining candidates under its
selection policy, including applicable preferences and explicit agent choice.
If none qualifies, selection returns an explicit error; if several qualify and
no ranking or choice policy resolves them, it reports ambiguity rather than
choosing arbitrarily.

A candidate must therefore have a Visualizer type accepted by the slot **and**
be applicable to the bound subject under the selection policy. A Book Inspector could be applicable to a Book but
still be unsuitable for a slot that requires a Collection Visualizer. Conversely,
a Visualizer could have an accepted Node type but be applicable only to a
subject type other than Book. Other slot, theme, runtime, and policy requirements
still apply; these relationships alone do not guarantee selection.

Dancer-owned slots have the same conceptual authority; their exact schema
representation must preserve that ownership rather than inventing an implicit
parent Visualizer.

Every actual slot identifies its owner, accepted role/contract, bound subject,
and context. A selector request carries that specific slot; the selector does
not infer it by searching a parent's roles after choosing an implementation.
Shared participation and allocation mechanisms are defined in
[Parent-Owned Allocation](#30-parent-owned-allocation).

### Declarative composition demand

A selected owner's effective descriptors express its child Slot contracts,
subject bindings, and activation rules. Generic shared Rust interprets those
semantics. Selection must not require Visualizer-specific Rust code or callbacks
to be installed alongside a contributed Visualizer. The owner declares demand;
the Visualizer Selection Service resolves concrete Visualizers under common
eligibility, personal policy, and prepared-binding rules. A Slot or owner
may declare a concrete preferred default through the Slot, but does not force
that recommendation or replace shared Rust selection authority.

Activation determines when a Slot participates. Subject binding determines the
semantic input it presents. These are independent schema-backed enums:

| Slot property | Enum identity | Members |
| --- | --- | --- |
| `CompositionActivation` | `CompositionActivation.MapEnumValueType` | `Presentation`, `Demand` |
| `CompositionSubject` | `CompositionSubject.MapEnumValueType` | `OwnerSubject`, `ScalarPropertyLabel`, `ScalarPropertyValue`, `AffordedAction`, `SelectedCollection` |

Use the corresponding shared Rust enums in the guest interpreter, not free-form
string dispatch. `VisualizerKind` remains the separate shared classification for
Visualizer and Slot participation; `CompositionKind` is not another taxonomy.
`CompositionRole` remains open for owner-defined role names. Activation does not
establish that an executable is materialized, validated, loaded, or mounted.

Each Slot declares exactly one enum-backed `VisualizerKind`, using the DAHN-wide
classification defined in §10. Every accepted Visualizer type must belong to
that kind's permitted Visualizer type lineage;
accepted types refine participation within the declared kind rather than changing
the selection request's semantics. A Value Slot may accept several Value
Visualizer subtypes, but cannot accept a Node Visualizer type. Conflicting kind
and accepted-type declarations are schema errors; selection must not silently
reinterpret either declaration.

#### Subject-binding inputs

Shared Rust interprets the selected owner's effective Slot declarations using
these bounded operations. The owner here is the selected composition owner, not
the PersonAgent owning personal records.

| CompositionSubject | Guest interpreter input and semantic binding |
| --- | --- |
| `OwnerSubject` | The selected owner's bound subject. |
| `ScalarPropertyLabel` | The owner subject and each applicable scalar property descriptor. Bind the descriptor's display label, using its established property-name fallback. The label is a String presentation; choosing it does not determine Value selection or retrieve the property's stored value. |
| `ScalarPropertyValue` | The owner subject and each applicable scalar property descriptor. Retain the holding holon and resolve its contextual ValueType through shared core; bind the actual value during realization. |
| `AffordedAction` | The owner subject and each applicable Dance affordance identity. Selecting the action presentation does not invoke it; runtime invocation still targets the bound subject through the existing action contract. |
| `SelectedCollection` | The identity of a collection source within the owner's declared composition, supplied by an initial declaration or a later activation request. No collection population read is required merely to select its Visualizer. |

The property descriptors and affordance identities come from the effective
semantic surfaces, not a hard-coded Inspector recipe. A collection source identity
must distinguish the owner's applicable collection declaration and its bound
source; a bare caption, arbitrary relationship-name string, or submitted target
population is not a substitute for validating it against the owner. Applicable
collection metadata may be resolved without reading its member population.
Visualizer descriptors compose these operations without contributed Rust callbacks,
arbitrary navigation expressions, or an embedded query program.

#### Presentation and demand activation

`Presentation` participates in the owner's current initial presentation;
`Demand` remains deferred until an applicable explicit activation request.
An owner that initially presents a `SelectedCollection` Slot must also declare
which collection source to activate. `Presentation` alone cannot identify that
source. The current Holon Inspector declares no initial collection source; a later
request identifies the collection and Rust validates it against the owner. An
alternative Inspector may declare one initial collection source and leave the
others inactive. Both paths use the same guest interpreter and binding/eligibility
rules. An absent initial source for an initially presented collection is an
explicit declaration error, not permission to pick the first collection or load
all populations.

Neither viewport visibility nor a saved child Visualizer choice/configuration
activates a Slot. Personal activation-policy overrides require a separate contract;
personal Visualizer choice continues to apply after a Slot is activated.

Value binding selection uses the contextual ValueType returned by shared core and
applicable non-value semantic context, including the Slot contract, role,
interaction mode, personal policy, and relevant property descriptors. Stored value contents,
including whether an optional value is populated, do not determine the selected Visualizer
or partition reusable binding keys. Selection does not fetch property values
merely to choose their Visualizers; realization binds the actual values. An unset
optional date and a populated date therefore use the same selection context when
their other semantic inputs agree.

#### Contextual ValueType and bound value context

The [core contextual ValueType definition](../type-system/descriptor-semantics-rules.md#contextual-valuetype-resolution)
governs typed Value requests. Declared ValueType is the property's local schema
selection; contextual ValueType resolves that contract for its holding holon.
"Effective" continues to refer to inheritance-derived products, such as the
contextual type's effective constraints.

Composition retains both the holder and PropertyDescriptor through nested Slots,
discovery, preference resolution, usage binding, and realization. A bare
PropertyDescriptor cannot distinguish the DefaultValue field of a Boolean
property from that of a string property. Shared core resolves this context;
DAHN and JavaScript do not recognize DefaultValue or infer semantic types from
native value representations. A request transports bound input identities, not
an authoritative client-supplied replacement ValueType.

For InstanceDeletionAllowed.DefaultValue, the declared type is BaseValueValueType
and the contextual type is MapBooleanValueType. Typed Value selection starts at
the contextual descriptor and uses the ordinary eligibility, preference, default,
and discovery policies. It does not require an intermediate BaseValue Visualizer
merely because the declared representation is broad. A deliberately selected
broad-value presentation may delegate children using the same core-resolved
context; it must not implement a separate type-selection algorithm.

Missing, ambiguous, or unusable contextual dependencies are explicit errors.
Absence of an optional stored value is a realization condition, not a type error
or permission to choose another renderer. A contextual array remains an array;
dependent typing does not turn it into a scalar. Delegation must terminate when
the contextual type remains broad, rather than recursively selecting itself.

Reusable bindings retain the contextual descriptor and the exact holder/schema
dependencies governing its resolution. Equal property identities alone are not
equal contextual scopes; changed type context must not reuse an incompatible
winner. Value contents and populated/unset state remain outside selection keys.

Presentation activation covers every logical constituent produced by the
Slot's declared subject binding in the owner's current presentation, regardless
of viewport clipping or scroll position. A PropertyMap presenting 18 properties
resolves the required bindings for all 18 even when only four rows fit onscreen.
Compatible constituents share prepared resolutions; activation does not imply
independent discovery for every occurrence. Viewport virtualization is a
realization concern and does not initiate semantic selection. Demand-activated
Slots remain deferred until their applicable activation request.

Personal Visualizer choice and activation policy are distinct. A remembered
child selection or saved child configuration does not by itself activate a
Slot. Activation follows the owner's declared semantics and applicable explicit
interaction; any future personal activation override requires its own defined
contract rather than being inferred from Usage associations.

## 11.1 VisualizerUsage

`VisualizerUsage` is a durable personal configuration anchor in the space agent's applicable context. `VisualizerPreference` remembers a Visualizer choice,
optionally referring to a Usage for configuration. The selected Visualizer fulfills the Slot
contract; its Usage does not fulfill that contract or represent a live occurrence.

> Rendering through an automatic or inherited default does not by itself create a durable personal usage.

Create a personal Usage when retained configuration or a configured preset needs
it. Remembering a Visualizer, including an explicit choice or remembered default,
can create a preference without a Usage. A configured choice may retain both.
Pins retain their separate authority and are not implied by remembering a choice. A temporary choice in an Experience Upgrade
Session remains temporary until that session's acceptance boundary.

An uncustomized default is renderable without a personal Usage. Any transient
initialization required to realize it is distinct from durable personalization.
Remember automatic selection results in the prepared-binding layer, not by
creating durable Usages to avoid repeated selection. Personal Usages, live
occurrences, derived binding caches, automatic results, and interaction/learning
evidence have separate lifecycles and authority.

Usage belongs in the applicable I-Space or We-Space. In the personal-space model,
the persisted personal record explicitly identifies its PersonAgent; runtime Agent
identity is implicit in the authorized context, not a caller-supplied matching
parameter. This does not modify the shared Visualizer or settle collective-space
personalization.
One Usage may serve many occurrences with independent navigation, focus, edits,
and expansion state. Required personal configuration is usable before its
independent background persistence commits.

### PersonAgent Associations for Personal State

PersonAgent realizes DAHN's existing agent-relative personalization abstraction.
Personal access uses `VisualizerUsage` and the general `VisualizerPreference`
type through two declared relationship pairs:

| Declared relationship | Cardinality per source record | Derived inverse on PersonAgent | Inverse cardinality per Agent |
| --- | --- | --- | --- |
| `VisualizerUsage —UsageForAgent→ PersonAgent` | Exactly one | `HasPersonalVisualizerUsage` | Zero or more |
| `VisualizerPreference —PreferenceForAgent→ PersonAgent` | Exactly one | `HasPersonalVisualizerPreference` | Zero or more |

The declared occurrence is authored on the personal record. Commit materializes
the inverse for access from PersonAgent; the inverse collection is not separately
authored. Both relationship descriptors in each pair belong to DAHN. DAHN declares
a direct dependency on the Agent Spaces schema. The endpoint is PersonAgent;
this model introduces no new Agent abstraction, personal container, or
subordinate-Usage hierarchy. VisualizerPreference is the canonical general
preference type, not a Value-specific preference or a subtype of the old
Slot-preference definition.

The personal Agent pairs use Lineage binding in the declared direction and Version
binding in the inverse. Personal records identify the continuing PersonAgent; inverse
occurrences retain exact personal-record versions at the Agent root anchor. Ordinary saved
navigation from an authorized Agent version includes that root evidence; explicit discovery
through its LineageReference remains available. Resolve each complete record lineage,
and intersect selected exact participation before cardinality. Agent succession does
not require rewriting personal records. Compare Agent identity by lineage, not exact
version equality; authorization remains independent. This establishes no sovereign-style
historical immutability rule for personal associations.

These associations identify whose personal state is accessed. `OwnedBy` continues
to identify the persistent HolonSpace, not PersonAgent. `UsesVisualizer` and
`ForSubjectType` retain their configuration semantics; `SelectedForSlot` retains
its Slot association. `PreferenceForSlot` and `PreferenceForSubjectType` express the general
preference's Slot/subject scope. `PreferredVisualizer` remembers the choice;
optional `PreferredUsage` supplies configuration. A Usage's existence alone does
not make it preferred.

A preference and any populated `PreferredUsage` identify the same PersonAgent.
Rust resolves that Agent from the authorized runtime context and bulk-loads its
relevant derived personal collections. Indexes, in-flight lookups, personal
binding overlays, and confirmed absence remain scoped to the Agent and relevant
authorized context/dependencies. Caller-supplied identifiers confer no access;
the subject's Home Space does not redirect personal access. Personal identity
uses persisted references under the shared identity contracts, not display names
or name-derived keys.

Accepted personal records and their Agent associations use ordinary transaction
and persistence semantics. Automatic defaults create no personal records or
associations. An automatic rendering result is not accepted personal intent;
attaching a record to an Agent cannot by itself establish that intent.

PersonAgent associations alone establish access, not cross-cutting scope.
The general preference contract below supplies that scope explicitly. Experience
Upgrade Session interaction and new subordinate-configuration relationships remain
separate design concerns.

### DAHN target-binding contract

| Declared source / relationship | Declared binding | Derived inverse | Inverse binding |
| --- | --- | --- | --- |
| VisualizerPreference / PreferenceForAgent | Lineage | HasPersonalVisualizerPreference | Version |
| VisualizerUsage / UsageForAgent | Lineage | HasPersonalVisualizerUsage | Version |
| VisualizerPreference / PreferenceForSlot | Lineage | HasScopedVisualizerPreference | Version |
| VisualizerPreference / PreferenceForSubjectType | Version | HasSubjectVisualizerPreference | Version |
| VisualizerPreference / PreferredVisualizer | Version | ChosenByVisualizerPreference | Version |
| VisualizerPreference / PreferredUsage | Lineage | PreferredByVisualizerPreference | Version |
| VisualizerSlotDefault / DefaultForSlot | Lineage | HasDefaultDeclaration | Version |
| VisualizerSlotDefault / RecommendsVisualizer | Version | RecommendedBySlotDefault | Version |
| VisualizerSlotDefault / DefaultForSubjectType | Version | HasConditionalSlotDefault | Version |

Lineage-bound declared targets identify continuing Agents, Slots or shared Usage configuration.
Ordinary saved forward navigation resolves them automatically under the utilization context and
returns pinned exact references: LatestSettled for confirmed unaffiliated lineages, adopted EU
configuration for affiliated ones. Version-bound Visualizer and subject targets retain adopted
exact definitions. Extends applicability is not evolutionary succession; a preference for subject
T1 does not silently extend to successor T2. Replacement Slot lineages do not inherit the old scope.

Ordinary saved inverse navigation includes applicable root-addressed evidence through combined
exact-version/root retrieval; explicit LineageReference discovery remains available. Commit anchors each inverse
at the normalized persisted forward target: root for Lineage, exact version for Version. Inverses
in this table retain exact source-record versions, not shared root participation; select the complete
record lineage before intersecting actual evidence. A selected record that no longer participates
contributes nothing. Root identity alone does not prove participation or authorization.

Agent/Slot scope comparisons use lineage identity, while UsesVisualizer and subject-definition
comparisons preserve exact adoption. A Slot's applicable current contract still governs owner
membership, eligibility, Theme/runtime and authority. The selected Usage must identify the authorized
Agent lineage, configure the chosen exact Visualizer and cover the preference's subject scope.
None/default behavior and explicit open-view application follow their existing contracts below.
Transient reads and staged stored reads preserve authored references. Ordinary staged reads
resolve saved Lineage-bound targets while retaining unsaved targets as authored; matching uses
lineage identity under Lineage binding and exact identity under Version binding. Stored anchors
and occurrence identity survive selection, None and read errors; publication retains declared
binding, not accidental exact adoption of a selected target version. Staging does not populate
inverses or add prospective selection to ordinary navigation.

### General VisualizerPreference

`VisualizerPreference.HolonType` is one DAHN personal-choice record for both
Slot-specific and cross-cutting preferences. It extends the ordinary HolonType
root; there is no `ValueVisualizerPreference` type. Date is the first supported
cross-cutting Value case, not a separate preference ontology.

All following declared occurrences originate on VisualizerPreference. DAHN owns
the paired descriptors and Commit maintains their inverse collections. Every
inverse permits zero or more effective preferences and stores exact preference-version evidence.

| Declared relationship | Cardinality for an active personal preference | Derived inverse | Declared / inverse binding |
| --- | --- | --- | --- |
| `PreferenceForAgent` → PersonAgent | Exactly one | `HasPersonalVisualizerPreference` | Lineage / Version |
| `PreferenceForSubjectType` → TypeDescriptor | Exactly one | `HasSubjectVisualizerPreference` | Version / Version |
| `PreferenceForSlot` → VisualizerSlot | Zero or one | `HasScopedVisualizerPreference` | Lineage / Version |
| `PreferredVisualizer` → Visualizer | Exactly one | `ChosenByVisualizerPreference` | Version / Version |
| `PreferredUsage` → VisualizerUsage | Zero or one | `PreferredByVisualizerPreference` | Lineage / Version |

Version-bound subject and Visualizer targets identify the schema/Visualizer
definitions the choice governs; changed versions are not silently substituted.
Agent/Slot/Usage continuity uses lineage identity. Ordinary saved Lineage-bound traversal
selects applicable content through the shared resolver; exact references already returned remain
pinned. Explicit LineageReference operations remain available, not a prerequisite at every call site. Inverse preferences select whole source lineages before filtering exact
participation. Authorization and applicability retain their independent contracts.

A new-contract record with a deliberately absent Slot is cross-cutting across
compatible Slots. A populated Slot makes the choice Slot-specific. Complete
loading and successful validation of the new type distinguish intentional absence
from incomplete data; a failed/incomplete lookup never broadens scope. Runtime
identity comes from the authorized PersonAgent/context, not a supplied Agent ID.

`PreferredVisualizer` permits a remembered choice with no Usage creation. For ordinary rendering,
an absent PreferredUsage association and a populated association whose Usage lineage successfully
resolves to None have the same result: no applicable personal Usage is available. Use the selected
Visualizer's effective default configuration without creating a Usage. This fallback requires no
unavailable-configuration diagnostic or separate approval, and never clears or rewrites the stored
association. Existing not-retrieved versus retrieved-empty relationship-cache behavior is unchanged;
no additional relationship-cache state or authored-association probe is required for this decision.

When resolution returns a Usage, validate and use it: it must belong to the same Agent identity,
configure the chosen exact Visualizer through UsesVisualizer, and cover the preference's subject
scope through ForSubjectType. Configuration may have broader applicability, including an ancestor
descriptor, without broadening the preference. A resolved Usage with wrong ownership, wrong
Visualizer, insufficient scope or invalid configuration retains its validation diagnostic. Retrieval
or resolution failures remain errors, never absence or permission to use defaults. Shared descriptor/
Commit assessment retains the record invariants; selection must not introduce an Agent-specific
validator. Successful None is not such a failure or incompatibility.

#### Matching, replacement, and validity

Apply existing personal precedence: explicit current or applicable local choice,
then cross-cutting personal preference, then compatible developer default, then
localized discovery when the default contract permits it. Applicable pins retain
their governing authority.

For a typed Value request, use the core-resolved contextual ValueType. Within the
cross-cutting tier, examine the exact descriptor and then successive supertypes
along the supported singular Extends lineage, choosing the most specific valid
preference whose Visualizer is eligible for the actual Slot and context. Do not
read actual values or branch on populated/unset state. A valid Date interactor
preference that cannot fulfill a date-range editing contract yields for that Slot;
continue the supported preference/default/discovery resolution without changing
the saved preference. This eligibility miss differs from malformed/conflicting
records, lookup errors, or a matching unusable developer prescription, which retain
their explicit diagnostics. Do not use storage order to resolve conflicts.

Within the supported personal context, allow one effective remembered preference
per PersonAgent lineage, subject-descriptor identity, and Slot scope. Cross-cutting
scope is a distinct no-Slot scope, not a wildcard equal to every concrete Slot.
Saving a replacement updates the choice at that scope through ordinary versioned
mutation; it does not accumulate competing preference records. Multiple conflicting
records at one scope are an explicit diagnostic, not permission to create another.

Bulk-load through the authorized PersonAgent inverse and index by that scope.
Saving a choice updates personal state for new or explicitly reconsidered scopes.
The agent may explicitly apply it to an established scope; merely saving the
record does not retire other established bindings or their captured absence
observations. The evaluation-round contract in §14.5.4 owns that distinction.
No saved preference activates an inactive Slot or silently replaces a mounted view.
Consolidated results include effective configuration/defaults and an optional
Usage reference; preference-only selection must not manufacture a Usage.

#### Previous Slot-preference conversion

VisualizerPreference supersedes the old VisualizerSlotPreference representation
for new authoring. Do not derive the general type from the old type or weaken
its inherited ExactlyOne Slot/Usage constraints. Keep old versioned descriptors
truthful for identifying their records; use a new canonical type and qualified
relationship descriptors for the general contract. The original Slot-preference
model does not acquire cross-cutting semantics by omission.

Explicit conversion of a valid previous Slot preference must:

- Validate its original descriptor, exactly one Slot, subject type, and PreferredUsage,
  and establish its authorized personal context. A supplied identity is not authority.
- Preserve that exact Slot and subject scope. Derive PreferredVisualizer through
  PreferredUsage → UsesVisualizer and validate the Usage/Agent/Visualizer/scope
  consistency required by the new contract. Establish an Agent association only
  through the authorized conversion, not by adopting every Usage in the Space.
- Create a new-contract record with that populated Slot and retained optional Usage.
  The converted preference is always Slot-specific; no migration infers a cross-cutting
  choice from a missing Slot, an automatic Usage, or SelectedForSlot history.
- Detect scope conflicts, preserve the original source until conversion completes,
  and publish only verified converted personal state. Repeating conversion reuses
  an equivalent already-converted scope or diagnoses a conflict; it does not append
  duplicates. Invalid or incompletely loaded source records require diagnostics/remediation.

Use the existing explicit schema/data transition and transaction/Commit mechanisms.
Rejected conversion work retains staged findings for correction. A verified MAP abort retains
host pre-call work for retry without a published prefix. Unknown publication enters OutcomeUnknown
and cannot be resubmitted; available inspection and explicit disposal remain supported. Transport
success alone is not conversion completion. General unknown-outcome recovery remains open and
deferred, including response loss and Tauri/host crash.
Do not mix old and new records into a permissive optional-Slot reader or present
unconverted state as confirmed absence. After the explicit transition, ordinary
Open consumes the canonical records without repeating migration or graph verification.
No general legacy-deployment framework, new journal, or automatic store reset is
introduced. Fresh resources use the new contract; supported conversion is bounded
to retained old Slot-preference records.

#### Date acceptance case

One cross-cutting Date preference can name a Visualizer with no Usage. Two
compatible compositions honor it using their actual Slot eligibility. Adding an
optional personal configuration Usage makes both use those settings. A Slot-specific
override affects only its composition's Slot scope; the other retains the Date
preference. An incompatible date-range Slot resolves normally without changing the
saved Date choice. Converting an old valid Slot preference preserves its Slot scope.
The example requires no new calendar widget or experience-edit session UI.

### Initial Usage Applicability

The applicable Agent Space defaults to the interaction's
[Focal Space](../core-runtime/runtime-shared-types.md#focal-space), resolved by
Rust. The subject's Home Space does not redirect Usage access. Supplying another
space identity does not establish authorization.

The intended access path is:

    Authorized runtime / Focal Space -> PersonAgent -> personal Usages and VisualizerPreferences -> applicable binding/configuration

Rust bulk-loads relevant personal records through authorized agent/context access
and indexes them. Ownership/access and applicability are separate: the subject's
singular `Extends` lineage can inform applicability, but is evaluated against
available metadata and indexed records. Do not discover Usages anew by probing
relationships at every subject ancestor for every rendered slot.

A Usage identifies its Visualizer and configuration's subject-descriptor scope;
`SelectedForSlot` / `HasSelectedUsage` express established Slot-use associations.
They do not by themselves define personal access or all preference scopes. The
PersonAgent association pairs above establish personal access for the existing
Usage and general-preference types. The general preference contract above
resolves Slot-specific versus cross-cutting choice scope; broader configuration
hierarchies and internal index layout remain separate concerns.

Match configuration against the actual subject's lineage, bounded by the selected
Visualizer's relevant direct applicability declaration. More specific existing
configuration can apply before ancestor configuration. Unresolved nearer
configuration ambiguity is an error, not permission to skip it. A valid explicit
configuration choice may select an applicable ancestor without changing its scope.
For example, HolonInspector configuration deliberately scoped to
`HolonType.TypeDescriptor` may serve SpaceNavigator, Book, and Person. Rendering
those subjects does not create that record. The relevant direct `ApplicableToType`
descriptor is distinct from the Visualizer's own `DescribedBy` type.

On a successful personal lookup miss, use applicable defaults without creating or
persisting a Usage. If later personal intent requires retention, assign its
explicit scope rather than implicitly specializing at the presented subtype.
Explicit specialization copies effective configuration at that moment, not a live
overlay. Sharing configuration does not broaden a subtype-specific choice preference.

A successful “no personal override” answer is reusable within its validity
context. A failed or incomplete lookup is not confirmed absence. Isolation and
multiple-match behavior remain explicit; this contract does not imply a
cross-context registry of pending creations or automatic duplicate repair.

### Slot Choice and Usage Selection

Ordinary rendering resolves explicit personal intent through the general
VisualizerPreference contract and §14.5.2 precedence before discovering the broader
candidate population. `SelectedForSlot` / `HasSelectedUsage` retain established
Usage associations, but history alone neither creates a remembered preference nor
outranks one. A governing preference's optional PreferredUsage identifies its
configuration. With no applicable Usage, including successful lineage resolution to None, realize
the selected Visualizer's effective default configuration; do not invent a Usage or adopt an unrelated historical
configuration merely because it was used in the Slot. Rust validates the actual owner/Slot membership and agent context,
subject applicability, accepted Visualizer types, required/offered Operators,
Theme, declared runtime compatibility, and authorization for reuse. An association never
waives current eligibility.

| Governing preference/configuration state | Ordinary resolution |
| --- | --- |
| No governing local preference | Apply the most specific eligible cross-cutting preference, then the developer default/discovery contract as appropriate. |
| Valid preference, absent PreferredUsage or successful Usage-lineage resolution to None | Reuse PreferredVisualizer with effective default configuration; create no Usage and leave any stored association unchanged. |
| Valid preference with a resolved compatible Usage | Reuse the validated Visualizer/configuration without reconstructing the candidate population. |
| PreferredUsage retrieval or resolution fails | Report the error; do not treat it as absence or default fallback. |
| Conflicting remembered choices at the same scope or inconsistent configuration | Diagnose explicitly; no storage-order choice, invented record, or broad discovery to conceal the conflict. |

A set of raw associations whose members are all inapplicable or ineligible is a
miss after validation; lookup or evaluation failures are errors, not misses.
Multiple Usages do not by themselves authorize another creation. General
preference scope uniqueness governs remembered choice, separately from any
configuration ambiguity among retained Usages. No arbitrary ordering, random
configuration choice, or new ranking algorithm is introduced. Explicit exploration can broaden discovery under
the experience-design contract rather than during routine reuse.

The agent/context index bulk-loads relevant Usages and supports cross-cutting
preferences and subordinate composition configuration. Associated Usage reuse
alone does not fulfill this direct-access requirement.
A composition Usage may own subordinate configuration for constituent slots;
those settings are reached through that Usage without independent global child
searches. Cross-cutting preferences belong at agent/context level and need not
be duplicated beneath each inspector. For example, a person can record a
preferred date interactor once, including localization and calendar behavior
where supported, and reuse it across compatible compositions. A local date
override affects only its declared composition or occurrence scope and leaves
the broader preference intact. Read-only dates, editable dates, and date ranges
may require distinct contracts; no preference makes an incompatible interactor
eligible. Composition-level choices must not erase fine-grained personalization.

Rust retains semantic authority; TypeScript does not choose or rank candidates.
An occurrence retains its resolved Visualizer and optional Usage through ordinary
rerenders rather than reopening resolution for every render.

Choosing and successfully presenting an alternative during an Experience Upgrade
Session does not by itself accept it as a durable personal preference. Working
changes remain temporary until the agent commits that session; pinning and
collective-contribution consent remain separate. This future session workflow
does not require a durable Usage for automatic defaults.

### Successful Use and Preference Recording

Selection authorization and transient initialization are not evidence of
successful use. Successful-use reporting follows publication, independently of
whether a personal Usage exists. Failed materialization, mounting, or admission
must not record successful use or alter a remembered preference.

Successful presentation may provide successful-use evidence, but does not accept
an exploratory change as a durable personal preference. During an Experience
Upgrade Session, proposed choices and configuration changes remain temporary
until agent-initiated commit. Reports from previews, including successfully
mounted alternatives, must not alter committed personal configuration or its
remembered preferences. Presentation owners report outcomes to Rust, which owns
evidence and preference updates. Successful-use evidence may exist without a
personal Usage; it must not manufacture personal intent or a durable default Usage.

### Experience Upgrade Sessions

Ordinary rendering consumes valid established bindings and effective defaults.
An explicit request to consider alternatives starts an exploratory Experience
Upgrade Session. The agent may evaluate, preview, and revise alternatives as a
coherent working experience rather than accepting each personalization gesture
independently. Successful mounting establishes that a preview works; it does not
commit its personal configuration.

The agent explicitly commits when satisfied with the resulting experience.
Only the accepted personal changes establish retained configuration and remembered
choices; intermediate alternatives do not become durable preferences merely
because they were tried. Backing out without that commit leaves the prior
committed personal configuration unchanged. Existing readiness, eligibility,
authorization, and subject-edit isolation requirements continue to apply.
The session's commit is acceptance of personal experience changes; it does not
authorize committing unrelated subject edits.

Agent acceptance and durable save completion are distinct boundaries. Whether
this explicit session commit waits for durability or acknowledges an accepted
background save remains an open interaction contract; the background persistence
rules below do not settle that choice.

### Shared Configuration and Separate Usage

Configuration editing and requesting a separate usage are distinct explicit
operations. Editing a usage changes the personalized configuration used by every
slot sharing that usage. It does not implicitly create a new usage.

An explicit "Use a separate configuration here" action creates a VisualizerUsage
with a copy of the effective personalized configuration (or defaults when no
Usage exists) and rebinds only the requesting slot for the applicable subject descriptor and
Visualizer. Other slots retain their original usage associations and
configuration. Subsequent edits to the copy do not mutate the original usage.
The copy is an independent configuration, not a live inherited view of the
original. Selection of another Visualizer is a separate operation.

The interaction must distinguish editing a shared configuration from creating a
separate configuration; ordinary editing gestures must not be interpreted as
implicit requests for a separate usage. The quoted action name expresses its
intent without prescribing final UI wording.

<a id="guest-usage-resolution-dance"></a>

### Guest Usage resolution and specialization

Usage resolution and explicit specialization remain Rust-owned operations under
the applicability, successful-use, and persistence contracts above. A read-only
resolution miss does not create or stage personal state. Specialization preserves
the source configuration and does not copy successful-use associations or
remembered preferences. Existing configuration at the requested scope is reused
rather than overwritten.

The [implementation roadmap](dahn-implementation-plan.md#recorded-guest-usage-resolution-and-specialization)
records the guest lookup, service transport, and transitional runtime behavior.
Those mechanisms do not replace the intended agent/context access path or
establish delivery of sparse personal state.

### Initial Salience

When no applicable preference evidence exists, new usage configuration contains
empty property-salience, relationship-salience, and action-salience override sets.
An absent override means equal, neutral salience and use of the selected
Visualizer's default presentation. Initialization must not invent a relative
preference or create a score record for every descriptor member. Members added
to a descriptor later use the same default without rewriting existing usages.
Explicit personalization may subsequently add overrides; its score representation
is defined with that capability rather than required for neutral initialization.

New usage configuration also contains an empty set of personalized action-group
overrides. In the absence of those overrides, the selected Visualizer's default
action grouping applies. Initialization neither invents groups nor copies the
Visualizer's presentation structure into usage state. Subsequent explicit
personalization may add action-group overrides.

### Usage Persistence

The following rules govern asynchronous saving of personal Usage state that
requires retention, including an explicitly remembered default. They do not require every gesture to express durable intent,
nor decide whether an explicit Experience Upgrade Session commit must wait for
durability. The latter remains part of that session's acceptance contract.

These persistence rules cover personal Usages requiring creation or update.
Automatic first use and default initialization alone do not require a durable
record. Reusing unchanged personal configuration does not require another
configuration write, although an association update on an existing personal
Usage can require retention. Mere presentation of a different subtype does not
create a new Usage. If no personal creation or update is required, the round
has no Usage persistence commit.

A completely initialized live transient Usage is usable before durable creation
commits. Selection and presentation MUST NOT await that commit. Initialization
failure remains a selection error; persistence failure leaves the valid live
Usage and current presentation available, retains pending changes, and reports
unsaved state. Successful presentation and explicit preference recording remain
subject to the successful-use contract above; preparation alone records neither.
A complete Usage saved before a later presentation failure may remain persisted,
without a successful-use association or remembered preference from that failure.

Rust persists Usage state requiring retention through an independent transaction in the
existing local space. Read-only exploration may never commit its foreground
transaction. Background work therefore neither waits for that transaction nor
commits, abandons, or mutates its staged subject edits.

The selected live Usage is captured as a TransientReference in the agent's HX
context. Its background persistence transaction has an independent lifetime:
closing a tab neither cancels that transaction nor rolls back the Usage snapshot
it has accepted. Once the snapshot has been accepted for persistence, completing
that save must not depend on continued access to the closed presentation context.
This independence does not by itself make an uncommitted Usage discoverable by
another HX context; visibility and reuse of pending creation are separate from
the lifetime of the background save.

Usage creations and updates are collected into explicit persistence batches;
independent persistence does not mean one transaction per Usage. During startup,
required Usage changes from the initial composition, if any, form one batch. New
Usages can be snapshotted and staged as they become ready, but the batch is not submitted for
commit until that initial selection round has finished. Completion of the round
is an explicit orchestration boundary, not a requirement to enumerate all future
navigation contexts. Completing startup's initial round submits its Usage batch
without waiting for a subsequent user gesture.

A single user gesture produces at most one additional Usage-persistence
transaction, collecting the Usage creations and updates caused by that gesture's
selection/update round. This transaction is separate from any transaction that
executes the gesture's MAP domain action or holds staged subject edits. Do not
combine the two transactions or commit domain edits to persist Usage. Retries
resume or reconcile the same logical persistence operation rather than treating
each attempt as a new gesture-generated transaction.

An interaction's Usage batch closes when its immediately requested recursive
composition has either presented successfully or reached a terminal presentation
failure, and the corresponding successful-use updates have been captured.
Startup applies the same boundary to its initial composition. Optional content
that has not been requested does not keep the batch open indefinitely; failed
presentation does not create successful-use evidence.

The interaction owner must submit the closed batch's background commit request
before returning control to the agent. Do not leave it staged awaiting another
gesture, or defer responsibility for submission to a future interaction. No
further agent action is required for the submitted batch to proceed, subject to
the defined queue, failure, and retry policies. This handoff does not require
waiting for commit completion. Acceptance of the commit request by the background
queue constitutes initiation: the queue owns responsibility for execution before
control returns, even if a worker is busy and the transaction has not yet begun
committing. The foreground must not wait for a worker, and submission itself must
not be left as deferred work that depends on another interaction. HX rendering,
publication of an explicit Visualizer choice, and navigation MUST NOT wait for
that queue to drain, for a worker to become available, or for a commit to finish.
Queue admission must not turn background congestion or a failed earlier save
into a foreground wait. This does not waive initialization, selection eligibility,
or presentation readiness requirements.

A subsequent change queues a save when that Usage has no queued or active save.
Changes arriving while its save is queued or active are marked pending and
coalesced. Capture a consistent current snapshot when preparing the next save;
changes after that snapshot remain pending. After successful completion, queue
one further save if newer changes remain. This policy serializes saves per Usage
without a debounce timer; it does not require committing every intermediate
foreground revision. Scheduling transactions across different Usages is a
background concern and does not create a rendering dependency. Queued saves
for different Usages in the same batch share its persistence transaction while
retaining per-Usage snapshot revisions, saved identities, and update ordering.

The persistence lifecycle is:

1. Capture a consistent snapshot of the initialized transient Usage, clone or
   snapshot it into the independent persistence transaction, and commit initial
   creation. The foreground transient remains live while this work proceeds.
2. Retain the saved SmartReference resulting from successful creation as the
   durable identity of that Usage.
3. For subsequent saves, use that saved reference to StageNewVersion in an
   independent persistence transaction, apply a consistent snapshot of current
   Usage updates, and commit. Updates do not create unrelated durable Usages.
4. Track the revision included in each snapshot. Changes arriving during a save
   remain pending and queue another save. Completion acknowledges only the saved
   revision; it never replaces newer foreground state with an older snapshot.
5. Serialize saves per Usage. On failure retain pending changes and enough
   transaction/result identity to reconcile or retry incomplete creation without
   duplicating the durable Usage. Do not acknowledge unsaved revisions.

Background-save retry decisions depend on the reported failure and the known
transaction outcome. Bounded automatic retries apply only when the failure is
classified as transient and retrying is safe. The initial limit is three total
attempts for such a save, including the first attempt, with increasing bounded
delays rather than immediate repeated attempts. Service unavailability or an
operation that is still running must not be treated as a reason to issue repeated
overlapping saves. Validation or authorization failures require correction;
unknown failures are retained and reported rather than presumed retryable.

Retry work remains in the background and retains the same save identity and
snapshot/revision accounting. Resume or reconcile an incomplete or uncertain
creation before attempting another creation; a timeout does not prove that the
original commit failed. Retries must not create another durable Usage for that
same save operation. Classification must use reliable error/lifecycle evidence,
not assume that every transport error represents a transient service outage.

After the retry limit is exhausted, retain the unsaved changes, expose the failed
persistence status with a retry action, and pause automatic retries for that save.
Do not discard or acknowledge those changes, replace the live Usage with an older
saved snapshot, or block rendering while awaiting retry. Queueing additional
foreground changes must not silently reset the exhausted retry limit into an
unbounded retry loop.

A failure local to a persistence transaction, including one that exhausts its
retries, pauses that transaction's affected Usages. Usages staged together share
the transaction's reported outcome; successful completion must not be assumed
for one member of a failed or incomplete batch. Unrelated persistence batches
continue without waiting for that failure to be resolved. Later snapshots of an
affected Usage remain pending until its failed save is reconciled or explicitly
retried; they must not overtake it. This isolation does not waive ordering of
remembered preference updates that target the same Slot and subject descriptor.

A known service outage pauses queued persistence work targeting that service,
rather than letting every Usage or batch independently retry it. Resume on an
explicit retry or a reliable recovery signal. Work targeting unaffected services
may continue. Preserve queued changes while paused, without delaying HX rendering
or issuing repeated availability probes.

An HX context is not required to discover another context's uncommitted Usage.
Opening a new tab while personal creation is pending may therefore miss that
configuration. That miss does not require fresh candidate discovery when a valid
established binding or applicable Slot Usage remains available. On a miss, normal
resolution can initialize transient default configuration without a durable Usage;
it must not infer personal intent or subtype-specific configuration from the miss. Cross-context visibility of pending creation
and convergence of independent creation requests are not guaranteed. Usage
persistence does not require a separate registry of in-flight creations outside
the normal transaction machinery. This does not relax save serialization or
retry identity for updates to the same live Usage.

Explicit requests for separate configuration retain their independent identities.
Successful-use associations and remembered preferences may queue while creation
is pending; they must reference the eventual durable identity and preserve report
deduplication and preference ordering. Multiple committed applicable Usages
remain subject to the Usage matching and explicit ambiguity rules above. The
initial asynchronous persistence policy adds no automatic merge, deletion, or
new Usage-disambiguation operation for independently created records. A miss
may be handled by another explicit Visualizer selection; this does not guarantee
resolution of an existing multiple-Usage ambiguity.

Background persistence MUST NOT monopolize locks or execution resources required
by foreground interaction. Synchronization protects snapshots and save ordering;
slow commit work must leave selection, alternate choice, navigation, and live
Usage updates responsive. Persistence status is distinct from presentation
readiness and successful-use status.

Persisted usages and their personalized configuration survive application
restarts. Unsaved changes and queued persistence work are not durable. The
initial persistence policy permits application exit to discard changes that
have not committed; it requires neither an exit-time queue drain nor durable
queue replay or crash recovery. Queue acceptance establishes responsibility
within the running application session, not a guarantee of durability across
exit. Closing an individual tab does not end that responsibility or cancel its
accepted saves. Reopening loads applicable saved Usages and reuses valid bindings
under §14.5. Occurrence-to-Usage binding remains runtime state; background
completion must not remount an occurrence or undo a newer explicit selection.

Usage operations remain subject to the existing local-space transaction and
access policies. Multi-space access and sharing require separate contracts.

## 11.2 Dancer Roles and Visualizer Slots

A Dancer composes experience roles and binds their semantic subjects. It need
not itself be a Visualizer, and nonvisual roles need not be modeled as visual
slots. A Dancer may directly define VisualizerSlots for its visual roles.
Selected Visualizers recursively define their own child slots; these descendants
are not thereby direct Dancer roles.

Space Navigator's RootedNavigation role binds the local HolonSpace as its initial
subject. That binding is Dancer authority; the selected Visualizer's internal
navigation grammar is not.

---

# 12. Visualization Requests

The Visualizer Selection Service operates on typed visualization requests rather
than a simple category lookup.

Conceptually:

    VisualizerSelectionRequest
        subject
        requested_visualizer_kind
        slot / semantic role
        visualization context
        agent and preference / usage context
        selected Theme and its effective MetaDesignSystem
        applicable runtime constraints
        explicit conforming choice, when supplied

The exact implementation types may evolve.

The contract must support richer selection than:

    select_visualizer(category)

---

# 13. Visualization Subject

The subject of a visualization request varies by VisualizerKind.

Examples:

    Node
        -> Active Holon

    Collection
        -> Collection or plural affordance result

    PropertyMap
        -> set of Property Descriptors in the context of a bound Holon

    Value
        -> actual value + core-resolved contextual ValueType + bound holder/property context

    Action
        -> Dance Descriptor / active action affordance

    Canvas
        -> navigation or experiential context

    Structure
        -> multiple semantic subjects plus their organizing topology

The selector must therefore not assume that every visualization subject is simply a Holon.
Subject identity, type, descriptor-derived affordances, and relevant topology
inform applicability; the actual bound subject supplies the data realized after
selection. A descriptor used for candidate discovery is not a replacement for
that data binding.

---

# 14. DAHN Visualizer Selection Service

## 14.1 Responsibility

The DAHN Visualizer Selection Service is a Rust-owned family of selector
functions. Each function has a typed subject and result, but all share
candidate discovery, Theme/MDS compatibility, human and collective preference
policy, implementation eligibility, and explicit no-selection errors.

The Service does not construct executable UI. It selects a semantic Visualizer
Holon. Rust implementation resolution/materialization supplies its authorized
runtime realization; TypeScript caches, loads, and instantiates that result.

It may eventually consider:

- subject semantics;
- VisualizerKind;
- Slot role;
- Holon Type;
- Property semantics;
- ValueType;
- Dance semantics;
- current visualization context;
- the MetaDesignSystem established by the selected Theme;
- human-agent preferences;
- collective preferences;
- prior interaction usefulness;
- trusted stewardship;
- available Visualizers;
- runtime compatibility;
- device/context constraints.

## 14.2 Selector signatures

The following conceptual signatures define the initial Service surface. Exact
Rust and SDK types may evolve, but the ownership, input, and result boundaries
must be preserved. The conceptual signatures inherit the common agent, usage,
preference, and explicit-choice context of §12; omitted fields do not remove
those inputs from the contract.

    ThemeSelector.select(
        ThemeSelectionRequest {
            human_agent,
            active_holon_space,
            preference_context,
            runtime_context,
        },
    ) -> Result<SelectedTheme, ThemeSelectionError>

`SelectedTheme` is the Human Agent's selected compatible Theme. The Service
may present, rank, or validate candidates, but it does not silently substitute
a different Theme for an explicit Human Agent choice. The one-Theme bootstrap
case is deterministic only because the candidate set has one member.

    CanvasSelector.select(
        CanvasSelectionRequest {
            selected_theme,
            launch_context,
            active_holon_space,
            runtime_context,
        },
    ) -> Result<RuntimeCanvasVisualizer, CanvasSelectionError>

The initial Canvas Holon is loaded with bootstrap schema resources. The result
is a runtime `CanvasVisualizer` holonic wrapper bound to the selected Canvas
Holon. Canvas candidates must be compatible with the effective MDS established
by the selected Theme, including their declared token dependencies. The result
is not a Space Navigator Dancer.

    NodeVisualizerSelector.select(
        NodeVisualizerSelectionRequest {
            slot,
            subject_holon,
            dancer_context,
            parent_allocation,
            selected_theme,
            runtime_context,
        },
    ) -> Result<SelectedVisualizer, VisualizerSelectionError>

    CollectionVisualizerSelector.select(
        CollectionVisualizerSelectionRequest {
            slot,
            collection_subject,
            collection_context,
            parent_allocation,
            selected_theme,
            runtime_context,
        },
    ) -> Result<SelectedVisualizer, VisualizerSelectionError>

    PropertyMapVisualizerSelector.select(
        PropertyMapVisualizerSelectionRequest {
            slot,
            subject_holon,
            property_descriptors,
            parent_allocation,
            selected_theme,
            runtime_context,
        },
    ) -> Result<SelectedVisualizer, VisualizerSelectionError>

    ValueVisualizerSelector.select(
        ValueVisualizerSelectionRequest {
            slot,
            value,
            value_type,
            role_context,
            property_context, // optional for values not belonging to a property
            parent_allocation,
            selected_theme,
            runtime_context,
        },
    ) -> Result<SelectedVisualizer, VisualizerSelectionError>

    ActionBarVisualizerSelector.select(
        ActionBarVisualizerSelectionRequest {
            slot,
            subject_holon,
            parent_allocation,
            selected_theme,
            runtime_context,
        },
    ) -> Result<SelectedVisualizer, VisualizerSelectionError>

This is an illustrative binding request for the ActionBar, not a selector per
supplied Action. A justified standalone Action slot remains possible. Existing
prepared-binding, eligibility and personal-configuration rules apply unchanged.

`SelectedVisualizer` identifies the selected Visualizer Holon; implementation
resolution/materialization identifies its authorized executable realization.
A result may also expose the selected type, applicable capability context,
alternative availability, and diagnostics without exposing the internal ranking
state. A registry key, filesystem path, or executable payload must not substitute
for the selected semantic identity. Every
selector returns an explicit error when no applicable candidate exists; no
selector, Dancer, application, or TypeScript runtime may apply a hard-coded
fallback.

---

### 14.2.1 Slot-directed descriptor selection

For unresolved initial requests without a usable established choice (§14.5.2),
the Selector starts with two things: **the particular slot to fill** and
**the subject to present**. It looks first for a suitable Visualizer associated
with the subject's most specific type. Only if none qualifies does it look at
more general types, including the generic HolonType default when no nearer
candidate qualifies.

![Decision flow for slot-directed selection: discover local candidates, filter eligibility, apply selection policy to choose one, and move to the parent only when no eligible candidates exist and the HolonType boundary has not been reached.](../media/slot-directed-descriptor-selection.svg)

The loop follows the **subject type's ancestry**. Checking a candidate's
Visualizer type against the slot is a separate filter inside that loop.

**Identify the slot before looking for candidates.**

The request names the actual `VisualizerSlot`, not just a role such as “Node.”
Its `AcceptsVisualizerType` relationships say which Visualizer types are allowed.
They narrow the candidate set; they do not choose a concrete Visualizer.
A separate role-name lookup must not supply a competing list of accepted types.

The Selector also checks that the slot belongs to the stated composition owner.
For a Visualizer, its TDL type definition declares child Slots through `HasSlot`;
type ancestry supplies inherited roles, and a nearer declaration overrides the same
role. Traversal includes `Visualizer.HolonType` and stops at that family root;
generic HolonType/TypeDescriptor ancestors do not own Visualizer composition Slots
and must not be queried for `HasSlot`. Duplicate roles at one type are an error. The actual selected Visualizer
remains the composition owner whose membership is checked. For a Dancer, its
explicit role ownership supplies that check. The Selector must not choose a Visualizer
first and then search the parent's slots for somewhere to put it.

**Search from the subject's most specific type toward more general types.**

At each level:

1. **Discover candidates.** Read the Visualizers declared applicable **at that
   descriptor**, through its local `HasApplicableVisualizer` relationships.
   Do not combine all ancestors' candidates into one list; where a candidate
   is declared matters.
2. **Determine eligibility.** Filter against `AcceptsVisualizerType`: a
   candidate's `DescribedBy` type must equal or extend an accepted type. Apply
   the remaining subject, slot, theme, runtime, and security requirements.
   Required/offered [Visualizer Operator compatibility](#visualizer-operators-and-operations)
   is also part of eligibility. Runtime callable validation follows selection
   during materialization. This establishes who may be selected, not who wins.

3. **If no candidates are eligible, consider the parent descriptor.** Continue
   to the immediate `Extends` parent, including past a TypeKind definer with
   no eligible candidates, until HolonType has been checked. This stopping rule
   governs narrow initial discovery; explicit exploration can expose compatible
   ancestors even when nearer candidates exist.
4. **Apply selection policy to the eligible candidates.** Resolve a choice
   using the defined policy, which may consider explicit agent choice,
   preferences, prior usage, and ranking. These inputs distinguish otherwise
   eligible candidates; they do not waive eligibility requirements.
5. **Return the policy outcome.** Select the one candidate the policy resolves.
   If it cannot resolve a choice, report an explicit unresolved-selection
   outcome. Do not choose by storage order or search an ancestor merely to
   escape an unresolved choice at this level.

**The bootstrap discovery policy is deliberately limited:** it selects a sole eligible
candidate and reports an ambiguity error if several remain. Multiple eligible
candidates are not inherently an error in DAHN; a richer, defined selection
policy can resolve them. No ranking algorithm is implied by this specification.

For example, suppose a Node slot is presenting a Book. Two Book Inspectors may
both pass the slot and compatibility filters. A policy supporting an explicit
conforming agent choice can select one; the bootstrap policy instead reports
ambiguity. If neither Inspector is eligible, the Selector can try Book's
immediate parent type, subject to the boundary below.

**Continue past an empty TypeKind definer to HolonType.**

A descriptor's local `DefinesInstanceTypeKind = true` designation establishes a
TypeKind definer (TKD); it does not block Visualizer fallback. The Selector checks
candidates at that descriptor just as at every other level. If an eligible
candidate is selected there, selection stops. If none qualifies, selection follows
the immediate `Extends` parent, continuing through any further TypeKind definers
to `HolonType.TypeDescriptor`.

HolonType is the final permitted level for holon subject lineages. Its candidates
are checked before reporting no applicable Visualizer; selection must not continue
to its `TypeDescriptor` parent. Descriptor lineages that do not include HolonType
end at lineage exhaustion. A missing starting descriptor or invalid inheritance
chain remains an error. An unresolved eligible set at a nearer level does not
permit searching a more general level.

Generic Holon Visualizers declare `ApplicableToType` only at HolonType. They do
not repeat applicability at DanceType, DanceResponseType, CommandType, OperatorType,
or Visualizer family anchors. Specialized Visualizers remain ordinary candidates
on the appropriate more specific descriptor. Every candidate must satisfy the
slot and compatibility requirements; no hard-coded implementation is substituted
when selection fails.

**Use the descriptor appropriate to the subject.**

The starting descriptor depends on what is being presented:

| Request | Where descriptor selection starts |
| --- | --- |
| Node, PropertyMap, or ActionBar | The bound owner Holon's HolonType. |
| Action | The afforded Dance descriptor itself; activation retains its actual affording subject separately. |
| Value | The bound property's contextual ValueType, resolved by shared core using its holder. |

The request may carry a subject-category tag so the receiving code can obtain
the correct starting descriptor. That tag identifies the kind of input; it
does not replace the slot's accepted-type requirements.

A PropertyMap can therefore request a String Visualizer for a PropertyName label
and a separately typed Visualizer for the property's value. The
PropertyDescriptor supplies metadata, without introducing a Property selector.
Determining an array member's TypeKind is a separate lookup; it does not decide
where a concrete Visualizer places array properties.

This descriptor walk governs descriptor-based child selection. Canvas launch
and collection-subject selection retain their dedicated contracts.

### Selection and executable realization

The Selection Service resolves semantic Visualizer choices independently of
artifact loadability or validation/loading status. Host artifact-catalog presence
and already-loaded or validated state are not candidate eligibility criteria.
Host/client runtime services attempt verification, materialization, loading, and
admission after selection. A realization failure is reported as an error. A
possible reselection cycle is a separate extension, not an automatic consequence
of reporting the failure. Any subsequent selection remains within the same
authoritative service.

If a reselection extension is implemented, failed Visualizers are excluded only for
the current presentation attempt and its retry chain. Exclusions constrain both
prepared-binding reuse and discovery so the service cannot immediately return
the same failed choice. Apply ordinary eligibility and personal policy to the
remaining candidates. If no eligible alternative remains, return an explicit
failure. Exclusions do not create a persistent blacklist, rewrite personal
preferences, or alter shared defaults; a later independent presentation attempt
may try the Visualizer again. Such an extension must preserve explicit protected
choices and pins; retry initiation policy requires a separate contract.

### 14.2.2 Current descriptor candidate command contract

The bounded descriptor implementation described here records the transitional
baseline. Its local artifact-availability gate is superseded by the selection/
realization separation above; the implementation plan tracks that migration.
It exposes `SelectVisualizer`,
`DiscoverVisualizers`, and `ChooseVisualizer` through the existing transaction
command boundary. Their shared `VisualizerSelectionRequest` requires bound
`subject`, `requested_kind`, `owner`, `slot`, and `theme` references. `owner` is
explicitly tagged `Visualizer` or `Dancer`; the corresponding association is
`HasSlot` on the Visualizer type lineage or `HasExperienceVisualizerSlot` on the
Dancer. JavaScript implementation metadata is not the authority for Slot lookup.
The Theme must have exactly one
`ForMetaDesignSystem`. The host derives available tokens from that MDS's
`DefinesDesignToken` and obtains local artifact availability from its existing
materializer catalog. Neither fact is a caller-provided boolean.

The current supported interpretations deliberately preserve the transitional
implementation while the broader subject model remains the direction of §14.2.1:

| Requested kind | Starting descriptor |
| --- | --- |
| Node, PropertyMap, ActionBar, RootedNavigation | Subject's single `DescribedBy` HolonType |
| Property | Supplied PropertyDescriptor |
| Value | Supplied PropertyDescriptor's single `ValueType` |
| Action | Supplied Dance descriptor |

These interpretations do not establish a new permanent Property presentation
layer or migrate Action to the target affording-holon model. Canvas and Collection
retain dedicated contracts and are not certified by these generic candidate
operations. Home-Dancer orchestration retains its dedicated Dancer-discovery
contract, but delegates both initial Visualizer selections to the shared selector:
the RootedNavigation request names the Dancer as owner, and the root Node request
names the selected RootedNavigation Visualizer as owner. Both present the active
HolonSpace under the selected Theme and use the ordinary Slot-Usage-first policy,
owner/Slot validation, Theme compatibility, and implementation eligibility checks.
Home-Dancer orchestration must not maintain an independent Visualizer candidate
traversal or winner policy.

Discovery returns `candidates`, `current_selection`, and the evaluated
`ancestry`. Each candidate carries its semantic `visualizer` reference, every
permitted `declared_on` descriptor contributing that identity, and one assessment:
`viable`, `incompatible_slot`, `incompatible_theme`, or
`implementation_unavailable`. Discovery traverses permitted ancestry even after
finding viable nearer candidates. Stable first encounter order conveys ancestry
provenance; it is not an affinity ranking or a future scoring contract.

An optional caller-captured current selection is returned separately. If its
identity remains applicable, its assessment reflects the same current evaluation.
Otherwise its assessment is `no_longer_applicable` with no contributing
declarations; it is not inserted into the candidate list. This is not mounted
state verification, a list token, or authority to choose it later.

Assessment first tests slot type compatibility, then exact consumed-token
coverage, then implementation availability. The first failing gate yields the
assessment; it does not exhaustively diagnose every later gate. An absent
`ImplementedBy` is implementation-unavailable. Multiple implementations, malformed
required metadata, missing required subject/Theme relationships, lookup failures,
cycles, and multiple `Extends` parents are evaluation errors for the operation,
not rejection scores. Required runtime, format, stable implementation key, entrypoint, and digest metadata
must be present and nonempty. Runtime metadata is an EnumValue; the other
implementation metadata fields are StringValues. Supported runtime and format
are TypeScript and ESModule.
Artifact presence is a read-only catalog/file check. It neither verifies digest
nor executes code, issues a handle, reserves an artifact, or certifies callable
behavior. Those checks remain at materialization/realization.

Automatic selection assesses one level at a time and selects its sole viable
candidate, reports ambiguity for multiple viable candidates, or continues when
none is viable. It does not inspect ancestors after success or ambiguity.
`ChooseVisualizer` independently resolves the new request, walks permitted
applicability, and assesses the requested identity using current facts. It may
choose a viable general ancestor despite nearer success or ambiguity. It fails
explicitly if the identity is no longer applicable or viable and never substitutes
another candidate. A successfully chosen candidate remains subject to subsequent
materialization and owner admission.

All three commands are read-only and follow existing bound-reference/lifecycle
rules, including saved-reference reads in retained committed contexts. They do
not stage, commit, write preferences, emit an adoption event, or replace a mounted
occurrence. The compatibility result's `alternatives_available` field is false
for automatic and explicit selection: these operations do not perform full
interactive discovery. Call discovery to obtain alternatives.

The Theme's presentation projection retains its exact semantic `reference`.
Callers provide the active reference at command time, including after an explicit
Theme switch; CSS values and key strings are not eligibility evidence. This does
not revalidate already mounted occurrences when a Theme changes.

## 14.3 Rust ownership

Visualizer selection belongs in Rust.

TypeScript must not independently resolve:

    HolonType -> NodeVisualizer

or:

    Properties -> PropertyMapVisualizer

or:

    ValueType -> ValueVisualizer

or:

    Affording Holon -> selected ActionBar -> supplied Dance Action components

Before applying ordinary candidate policy, the Selector MUST exclude every
Visualizer whose declared DesignToken dependencies are not all defined by the
MetaDesignSystem established by the selected Theme. Selection consequently
creates the runtime binding between a visualization request and a compatible
Visualizer; neither a Dancer nor an application owns that binding.

TypeScript submits or triggers visualization requests and instantiates the implementation selected by Rust.

There must not be separate Rust and TypeScript selection authorities.

---

## 14.4 Initial deterministic bootstrap policy

Early implementation may deterministically select the sole compatible
currently bundled applicable Visualizer. Multiple candidates are an explicit
ambiguity until a ranking policy is defined, as specified in §14.2.1. It is ordinary candidate selection,
not a fallback or a separate exceptional mechanism.

For example:

    Node
        -> HolonInspectorVisualizer

    Collection
        -> TableVisualizer

If no applicable Visualizer exists, selection fails explicitly because the
visualization environment is incomplete.

The bootstrap policy must not be encoded as a permanent one-Visualizer-per-kind
ontology.

---

## 14.5 Recursive selection

An illustrative composition is:

    Active Holon -> Node slot -> selected Holon Inspector
        -> PropertyMap slot -> selected PropertyMap Visualizer
            -> label slot -> selected String Visualizer (PropertyName)
            -> value slot -> selected Value Visualizer (typed property value)

Each actual slot retains its contract and meaningful substitution opportunity.
A slot declaration, a live occurrence, and a selection decision are distinct:
repeated compatible occurrences may consume one authorized selection. This
example does not prescribe the child hierarchy of every Node or PropertyMap
Visualizer. Preparation and reuse preserve centralized Rust selection authority.

### 14.5.1 Prepared bindings and initial composition

A **prepared binding** is an established Visualizer selection reusable in an
applicable context. It is distinct from the Slot Contract (what a participant
must support), applicability (which subject Types a Visualizer can present),
VisualizerUsage (agent-relative use and configuration), and any future candidate
profile (evidence for adaptive ranking). None substitutes for the others.

A pre-selected Visualizer is an established choice reusable in an applicable
context; **prepared binding** is the term for that established resolution here.
Preparation occurs on demand within an agent-initiated evaluation round or for
a newly demanded scope not covered by established results. Capture the result
for subsequent ordinary presentation rather than repeating selection on each
request. Publishing a Visualizer, successor definition, or changed recommendation
does not initiate evaluation or change an established choice. A first-time agent
can resolve defaults without personal Usages or previous rendering. No speculative
preparation for unrequested destinations is required. Rust applies the admitted
personal context when resolving a previously unresolved scope.

Preparation of bindings is distinct from speculative navigation. It need not
load relationship targets, inactive collections, or every possible destination.
Dynamic subjects and genuinely unresolved contexts can require demand-time
resolution; complete precomputation of every composition is not promised.

The selected Visualizer owns current composition demand through its effective
Slot descriptors. Shared Rust interprets declared activation rules and subject
bindings, then resolves the required child selections. Each selected child is
interpreted in turn. An inactive Slot does not trigger child selection or subject
population retrieval merely because its declaration exists. A parent-dependent
request retains that dependency. The interpreter follows the selected owner's
declared semantics rather than a built-in recipe for that Visualizer.

The Selection Service implementation belongs in shared `holons_core`, callable
from host and guest. Application selection and its internal child resolution
execute in the guest through ordinary shared Rust calls; internal delegation
does not require a Command or Dance dispatch per child. TypeScript submits a
top-level presentation request and subsequent semantic interaction/activation
requests. It does not derive constituent selection subjects, choose child Slots,
or orchestrate the child-selection sequence.

Materialization, artifact verification, loading, and callable admission remain
host/client runtime responsibilities. Artifact loadability, local artifact
presence, validation status, and already-loaded status are not selection criteria.
Selection does not call back to the host or require host readiness evidence for
these states. A selected Visualizer can fail subsequent host validation or loading;
that failure may lead to another request to the Selection Service for a different
Visualizer. TypeScript does not substitute a local fallback. Selection authorization
and successful executable realization remain separate outcomes; kind, Slot
contract, applicability, and other semantic eligibility checks still apply.

The current Holon Inspector initially presents properties and opens no collection
tab. It requests its initial visible constituents, including PropertyMap; selected
children request their own needed constituents. It requests no Collection Viewer
binding until a collection is activated. Another inspector may deliberately open
one collection initially: it requests that collection's binding during initial
composition and leaves the others unresolved. The difference belongs to each
inspector's composition design. Prepared Collection Viewer default metadata may
exist in either case without activation, population reads, or a mounted child.

Rust owns semantic binding preparation and personal configuration resolution.
Host/runtime services materialize and verify authorized implementations;
TypeScript creates and mounts their live occurrences. Shared preparation is neither executable UI construction nor a
global Canvas mount plan. Runtime verification and callable admission still
occur at their required boundaries. Optional transient initialization does not
require a personal Usage or a durable save.

Prepared defaults meet current eligibility requirements: slot and subject
contracts, required/offered Operators, Theme/MDS, runtime, authorization, and
execution constraints. A valid prepared binding can be reused
directly without enumerating alternatives. When discovery is necessary,
sole-candidate selection and explicit ambiguity under §14.4 remain valid;
storage order and hard-coded concrete fallbacks are not policy.

### Developer-Prescribed Slot Defaults

The steward of a VisualizerSlot may recommend concrete child Visualizers through
`VisualizerSlotDefault` declaration records. A declaration recommends a candidate;
shared Rust resolves the actual binding. It neither activates the Slot nor narrows
its contract to that candidate, and independently contributed eligible alternatives
remain available through the ordinary choice/discovery contract.

#### Declaration model

`VisualizerSlotDefault.HolonType` is a DAHN declaration-record type. DAHN owns
both sides of each following relationship pair. Declared occurrences are authored
on the default record; Commit materializes the inverse occurrences. The Slot's
`HasDefaultDeclaration` collection is therefore its steward-authored default
vocabulary, not a separately authored inverse map.

| Declared relationship | Cardinality per declaration | Derived inverse | Inverse cardinality per target | Declared / inverse binding |
| --- | --- | --- | --- | --- |
| `VisualizerSlotDefault —DefaultForSlot→ VisualizerSlot` | Exactly one | `HasDefaultDeclaration` | Zero or more | Lineage / Version |
| `VisualizerSlotDefault —RecommendsVisualizer→ Visualizer` | Exactly one | `RecommendedBySlotDefault` | Zero or more | Version / Version |
| `VisualizerSlotDefault —DefaultForSubjectType→ TypeDescriptor` | Zero or one | `HasConditionalSlotDefault` | Zero or more | Version / Version |

Inverse targets identify exact declaration versions; resolve and intersect participation. Binding the owning Slot by lineage
keeps a declaration attached to that Slot across ordinary version evolution; a
replacement Slot lineage is a different owner. The recommended Visualizer and
optional condition identify explicit versioned definitions. A new definition
version is not silently substituted for either target. Updated declarations are
inputs to new or agent-requested evaluation, not triggers for changing an
established answer. Capture the recommendation used by the evaluation round.
Binding requires the shared source-version/inverse behavior; these declarations
do not introduce a separate version-adoption mechanism.

For each Slot's effective current declaration collection, permit at most one
declaration for each subject-type condition and at most one unconditional general
default. Absence of `DefaultForSubjectType` denotes that general default. Compare
conditions using the existing descriptor definition identity for the bound schema,
not display names or storage order. Multiple versions of one declaration are not
independent defaults; shared selection precedes condition uniqueness. Branching uses the shared
LatestSettled/configuration contract rather than a DAHN-specific winner or ambiguity policy.
Required resolution failures and duplicate conditions across selected records retain diagnostics. Cardinality alone does not enforce uniqueness across records.
No `MatchDescriptor`, condition-expression language, or general decision-rule engine
is introduced.

#### Subject matching and precedence

The Slot's subject-binding operation supplies the descriptor used for matching.
A typed Value Slot uses the property's contextual ValueType resolved by shared
core, including when its value is unset. Ordinary properties retain their declared
ValueType. Default resolution does not retrieve actual values or use value
contents/populated state as conditions.

Personal precedence applies first: explicit current or applicable local choice,
then an applicable cross-cutting personal preference under its own contract,
with existing pin and eligibility rules. The default tier is reached only when
no governing personal choice resolves the request. Declaring defaults does not
require implementation of a broader personal preference representation.

At the default tier, consider declarations in this order:

1. The exact supplied subject descriptor.
2. Its nearest matching ancestor, walking the supported singular `Extends` lineage
   to its root. This is the subject/ValueType lineage, not the owning Visualizer's
   type lineage or the lineage of its Slot contract. Do not truncate it at a
   recommendation's `ApplicableToType` boundary: recommendation matching precedes
   that candidate's eligibility assessment.
3. The Slot's general default, only if no conditional declaration matched.

Only declarations belonging to the actual effective Slot participate; this
contract adds no independent inheritance of defaults through parent compositions.
Cycles, unsupported multiple-parent ancestry, and duplicate/conflicting declarations
at the selected specificity are errors, not arbitrary tie-break opportunities.

A condition answers when to consider a recommendation. Its target is an existing
TypeDescriptor; it does not establish Visualizer applicability. Validate the
recommended Visualizer against the actual request's subject applicability,
`AcceptsVisualizerType`, required/offered Operators, Theme/MDS, declared runtime
compatibility, and authorization. A general default is unconditional only as a
recommendation and still requires all eligibility checks. A valid recommendation
resolves directly without enumerating other candidates, even if broad discovery
would find several alternatives. Local artifact presence, validation/loaded status,
and loadability do not participate in semantic selection.

#### Miss, unusable recommendation, and realization

No matching conditional declaration and no general default is a declaration miss;
continue to ordinary localized discovery/selection. A matching declaration whose
recommended Visualizer fails eligibility is an unusable-default diagnostic,
identifying the Slot, declaration, recommendation, matched condition/general tier,
and failed eligibility requirement. Lookup/evaluation failures remain errors,
not declaration misses.

An unusable recommendation stops the current binding-resolution attempt. Do not
try a farther ancestor, the general default, or broad discovery as silent recovery.
There is no automatic recovery or candidate-exclusion/retry protocol in this
bounded contract. Corrected declarations or changed authoritative inputs may be
resolved by a later request; broader recovery interaction is a separate contract.
Host materialization/loading failures remain subsequent realization failures and
do not relabel an eligible recommendation as absent.

#### Preparation and example

Prepare declaration indexes, compatibility metadata, and bindings on demand for
the requested evaluation scope. Retain established results through the session
registry under §14.5.4 so compatible later occurrences do not repeat selection.
A default record requires no personal Usage or preference. Preparation neither
activates an unrequested child, loads its population/data, materializes its
executable, nor creates a durable Usage. Publication of additional defaults does
not require refreshing established choices. Activation remains separate.

For example, a PropertyMap Value Slot can declare Calendar Interactor for the
`Date` ValueType and Generic Value Visualizer as its general default:

- An eligible Date recommendation resolves directly without broad discovery.
- An unset Date uses the same conditional recommendation as a populated Date when
  the other selection inputs agree.
- A governing eligible personal Date choice takes precedence.
- A non-Date subject with no conditional match may use the eligible general default.
- An ineligible Calendar Interactor produces an unusable Date recommendation;
  it does not fall through to Generic Value Visualizer or discovery.
- Neither default creates durable personal state merely by rendering.

### 14.5.2 Reuse and personal preference

An established answer covering the request is reused under §14.5.4, without
rerunning preference/default precedence to reconfirm its winner. The following
precedence applies when evaluating a newly demanded scope or when the agent
requests reconsideration. After validating eligibility for that evaluation, use:

1. An explicit current choice or applicable occurrence/composition-specific personal choice.
2. An applicable cross-cutting personal preference.
3. A compatible service-prepared default binding.
4. Localized discovery and selection when no usable established choice exists
   and the default tier has no matching declaration. A matching unusable
   recommendation fails as specified in [developer defaults](#developer-prescribed-slot-defaults).

Within the applicable precedence tier, use §11.1's associated Usage population
rule: a usable personal choice avoids broad discovery; multiple usable associated
Usages restrict that tier's population to their Visualizers. A historical
successful-use association is not automatically a higher-priority explicit choice
or pin. An owner supplies demand and context but cannot suppress applicable
personal policy. A composition-only choice boundary would recreate application
silos and must not replace compatible cross-cutting preferences.

An explicit current choice governs its request and an applicable pin remains
protected. Invalid bindings do not confer eligibility. An applicable preference
must be honored through authoritative selection even when no default was prepared.
Ambiguous Usage configurations retain §11.1's explicit error semantics.
Automatically inherited or default bindings are not explicit choices or pins.
Applicable pins retain their declared authority. Ordinary remembered-choice reuse
stabilizes initial rendering without turning every choice into a permanent pin.
Resolving a binding and validating its eligibility must not reconstruct the
candidate set merely to reconfirm its winner.

For ValueType choice preferences, use the most specialized applicable explicit
personal preference along the actual Type's supertype chain within the applicable
precedence tier, subject to current
slot and candidate eligibility. Visualizer choice and configuration resolution
remain distinct: §11.1 resolves configuration actual-type first and shares an
ancestor-bound Usage until a more specific configuration or explicit selection
applies. Sharing configuration must not widen a subtype-specific preference.
The general preference contract in §11.1 supplies the supported representation;
adaptive scoring remains separate. Prepared default reuse does not depend on
candidate profiles, collective voting, or a complete adaptive-control system. Different agent policies need not select
a universal collective winner.

### 14.5.3 Matching context and state ownership

For the personal experience, the admitted PersonAgent and their I-Space are fixed
by the registry owner rather than varying dimensions on every lookup. Other
principals or runtime space proxies must not reuse that owner's results.
An evaluation captures the actual owner/Slot contract, subject descriptor or
declared and contextual ValueTypes, holder/schema dependencies, Theme/MDS context,
selected definitions and implementation,
required/offered Operators, personal configuration, and explicit constraints.
These establish the scope of reuse; routine reuse does not compare the answer
with newly available candidates, defaults, or policy scores. Current execution
authorization and runtime admission remain required at their designated
boundaries; they do not initiate replacement selection.
Subject instance details are additional dimensions only when they affect those
semantics. Equivalent contracts may share work across distinct slots only when
their effective requirements, subject bindings, and applicable personal choices
agree. Actual owner/slot membership must still be authorized.

Runtime occurrence identity and the complete parent path are not default matching
keys. A semantic dependency on ancestry must be explicit before it partitions
resolution. Conversely, sharing a selected Visualizer does not imply sharing
occurrence-local navigation, focus, edits, expansion, or other live presentation state.
Usage configuration sharing and explicit separate configuration continue to
follow §11.1; a binding index must preserve those distinctions.

### 14.5.4 Runtime index and preparation validity

Rust bulk-loads applicable saved Usages and preference records through the
authorized agent/context access path (§11.1) when an evaluation needs that personal
population, and retains indexed observations for that evaluation. Repeated
presentation of an established scope does not reload and re-evaluate that
population merely to reconfirm the choice. Prepared composition metadata includes selected identities,
optional personal configuration, Visualizer descriptors, declared Slots and their
contracts, and authorized implementation references. It is retrieved in bulk or
materialized into a runtime index so rendering does not repeat a backend probe
for each occurrence's Usage, descriptor, Slot, and implementation reference.
This is a derived execution index, not a second source of semantic truth or a
serialization of bound runtime handles across the SDK boundary.

#### Evaluation rounds and established decisions

An evaluation round is an agent-initiated selection activity for a requested
scope. It is distinct from a presentation request, an IPC/guest call, a public
transaction, and the runtime Space Session. Initial opening may initiate the
first evaluation of its requested presentation. Later demand outside retained
scope may resolve that new context without reconsidering existing answers.
All logical constituents declared for the presentation participate, including
offscreen scalar fields; inactive destinations remain unresolved.

After resolving a scope, ordinary rendering, reopening, and compatible navigation
reuse its established decision. The objective is continued suitability under the
captured contract, not repeated proof that the choice is the best now available.
Only an agent request reconsiders an established choice. The agent can request
re-evaluation spontaneously; no evidence of staleness is required. Explicit
replacement, version adoption, configuration adoption, and scoped refresh are
agent-directed operations. Existing pin authority and replacement/readiness
contracts still apply. Evaluation alone does not replace mounted occurrences.

Retain the following conceptual record through the existing session-registry
owner and capture mechanisms. No new persisted schema type is required.

| Captured information | Purpose |
| --- | --- |
| Evaluation-round identity and scope | Distinguish established answers, new demand, and explicitly reconsidered scopes. |
| Registry owner | Inherit the fixed PersonAgent/I-Space and isolate other runtime proxies. |
| Actual owner/Slot and subject-binding/descriptor scope | Match covered requests without unnecessary occurrence/path/value keys. |
| Exact selected Visualizer and implementation versions, plus participation contracts | Reconstruct the same answer without following successors or rebuilding candidates. |
| Optional Usage/configuration version and effective settings | Preserve adopted configuration and resolved defaults without manufacturing a Usage. |
| Theme/MDS and explicit constraints | Identify the established compatibility context. |
| Choice reason and governing declaration/preference, when present | Explain the answer without retaining every candidate or inventing personal intent. |

Selected definitions are immutable. Publishing successors does not change their
settings or automatically adopt new defaults. Capture contributing relationship
results, participation requirements, and effective configuration needed to
reproduce the answer: exact node identities alone do not freeze relationship
membership. Reconstruction must not reread a changed inverse population and
reinterpret it as the original evaluation.

#### Hybrid binding and captured selection

Evaluation uses the [shared hybrid navigation contract](../architecture/holon-evolution-design-spec.md):
Version-bound occurrences retain exact targets; Lineage-bound occurrences use
normalized roots and the applicable resolution context. Mutable/structural
inverse membership retains exact participation evidence; only eligible fixed
associations use shared root support. The [DAHN binding table](#dahn-target-binding-contract)
governs the individual pairs. A captured exact selected version is a derived
evaluation result, not a rewrite of an authored relationship's TargetBinding.

Capture the exact selected definitions and contributing relationship facts from
that evaluation. Lineage Resolution Registry invalidation or a later effective
read may establish a different current answer without changing the retained
Visualizer decision. Reconstruction uses the captured answer; new demand and
agent-requested reconsideration use their admitted resolution context. Neither
path changes physical membership, adopts successors for an established choice,
or bypasses current execution authorization. Contextual ValueType and holder/schema
dependencies remain part of the scope where they affect selection.

#### Registry ownership and reconstruction

The runtime uses typed Session registry participants.
The derived-descriptor registry and Visualizer-evaluation registry each own a
separate restricted retained transaction, transient pool, typed indexes, and
admitted projections. Both belong to the same runtime space proxy. Public
transactions consume their admitted products without adopting their TemporaryIds.
This is runtime ownership, not a new public mutation surface or independent
persistent database.

Shared retention requires reconstructible saved semantic dependencies and the
captured facts needed to reproduce their evaluated meaning. Evaluations that
depend on uncommitted semantic inputs, such as staged descriptors, preferences
or configuration, remain request-local. Do not promote caller-owned TemporaryIds
or mutable public-transaction state into shared recipes, retain the caller's pool,
or persist those inputs merely to make the evaluation retainable.

An ordinary subject may still be rebound to the current caller when the captured
scope and contract permit it and its identity or uncommitted content did not
supply a semantic dependency of the decision. This is not permission to rebind
an uncommitted descriptor, preference or configuration as if it were an immutable
saved definition. A request-local evaluation retains its normal transaction and
foreground-state lifetime; lack of shared retention does not authorize changing
another established scope or manufacturing durable personal state.

Reuse common lifecycle, admission, retirement, and host/guest capture infrastructure;
keep domain payloads and reconstruction policy with each participant. Do not create
a competing TypeScript winner store, retain unrelated public pools, or require a
general-purpose registry plugin framework. The
[Space Session contract](../core-runtime/space-session-design-spec.md) owns handle
admission, Commit/load reset, and late-publication boundaries. Separate owner
transactions do not alone change the retirement rules.

The compact established decision and its session-bound read projections have
different lifetimes. A Space Session reset retires old projections and handles.
The registry owner can retain the decision's reconstruction recipe and admit a
new projection in the successor Session using the same captured versions,
settings, and scope, without executing selection. Never revive a retired
TemporaryId or attach it to a caller's public transaction. An unreconstructible
answer is an explicit failure, not permission to select a replacement.

Not every metadata projection or executable must remain in memory. Evict
reconstructible payloads while retaining enough of the decision to reload the
same answer. Metadata/executable reload is not a new evaluation round. If the
decision itself is deliberately released, its scope is no longer retained;
fresh selection must not be represented as a metadata-cache hit. The retained
recipe belongs to the Visualizer-evaluation registry owner, not a parallel winner
map. Internal layout and bounded residency policy are implementation choices.

Registry ownership ends with its runtime owner. This contract adds no durable
selection cache or automatic round-recovery guarantee across process restart.
Existing explicit personal-state retention may recover choices; uncovered
contexts need on-demand evaluation. Reconstruction after ordinary Session reset
must still preserve the retained choice.

Concurrent requests for the same unresolved scope share in-flight evaluation.
Publication must match the active registry Session and evaluation-round identity.
Agent-requested reconsideration prevents older in-flight work from publishing
over its replacement; unrelated established scopes remain reusable. Reuse existing
publication/admission mechanisms without dependency watchers or periodic ranking.

Prepared requests and rendering requests must agree on actual subject, owner,
Slot, kind, and Theme. In particular, an occurrence-control ActionBar currently
retains the inspected Holon as its selection subject; the centrally declared
control membership does not change that subject to the owning Visualizer.

Concurrent requests for the same resolution context share in-flight work.
Independent unresolved contexts resolve concurrently where runtime and transaction
rules permit it. A child whose contract or subject binding depends on an unresolved
parent still has that dependency. Subject data not already available, genuinely
unresolved metadata, changed compatibility context, and executable bytes absent
from the materialization cache may require reads. Artifact verification and
execution authorization remain mandatory even with prepared metadata.

Composition orchestration and semantic resolution remain Rust responsibilities;
TypeScript executes authorized selections and projects live presentation. An
owner-issued binding request is not necessarily fresh selection, a storage read,
or a host/guest call. Related requests may share a resolution context, bulk
metadata, batching, and in-flight deduplication within Rust.

Place storage-dependent resolution close to data where appropriate, including in
the guest. Host-only orchestration is not foundational. Host responsibilities for
artifact verification, materialization, and runtime admission remain. A consolidated
resolution boundary must supply sufficient authorized binding/configuration
metadata for useful consumption through the existing reference/SDK architecture,
or explicitly identify remaining reads. Returning references alone and repeating
all metadata reads on the host does not demonstrate improvement.

#### Consolidated child-binding result

For each child requested by the selected owner, return a usable semantic binding:

| Result content | Required meaning |
| --- | --- |
| Owner and Slot identities | The actual authorized composition owner and requested Slot, preserving request correlation. |
| Actual subject binding | The resolved operation and its semantic input/source: bound subject, relevant property descriptor, affordance/target, or collection source as applicable. An identity for subject content does not require fetching that content during selection. |
| Selected Visualizer version | The specific selected semantic definition, not a key/name for the host to rediscover. |
| Effective contract and implementation metadata | The selected binding's effective participation and declared runtime/implementation information needed for host realization, without repeating the selection-time semantic read cascade or consulting host readiness during selection. |
| Effective configuration and optional Usage | The authorized effective configuration needed by realization, whether from a personal Usage or defaults. The Usage reference is optional; its absence does not mean missing configuration and does not require creating a transient or durable Usage as a substitute. |
| Choice reason | A small explanation such as personal preference, prescribed default, or discovery; identify the governing record/declaration when applicable without returning a complete search trace. |

Share repeated descriptor, contract, implementation, and configuration metadata
across the result rather than duplicating it per occurrence. Preserve independent
occurrence state. The encoding uses the existing Commands/SDK projection boundary;
bound runtime handles are not serialized. Exact batching/table layout is an
implementation choice, not a new semantic model or global Canvas mount plan.
No child binding is returned merely because an inactive Slot exists.

The host still reads uncached subject content and executable bytes as needed,
verifies the artifact, and admits the callable implementation. These are realization
responsibilities, not reasons to repeat selection or semantic metadata discovery.
A verification, materialization/loading, or callable-admission failure is reported
and stops that realization attempt. This bounded contract introduces no local
fallback selector, candidate-exclusion mechanism, or automatic retry cycle.

#### Dependency validity and confirmed absence

Validity means that the requested use is covered by the captured binding scope
and admitted execution context. It does not mean that no new candidate,
successor, recommendation, or preference record has appeared. Successful empty
lookups are observations of that evaluation; errors and incomplete lookups never
establish absence. Keep only observations needed to explain or reconstruct the
answer. Later preferences and conditional defaults inform new or agent-requested
evaluation without retroactively invalidating an established absence-based answer.

Subject values, collection populations, layout, focus, and expansion can change
without selecting another Visualizer. Reload or reproject the affected data.
Explicit Theme/MDS or contract adoption establishes a changed request context:
reuse an answer covering it, check the adopted contract as required, or resolve
the newly requested scope. No context change authorizes silently substituting
a different candidate for an established occurrence.

Authorization revocation, unavailable runtime support, artifact verification or
loading failure, and missing callable operations block the affected use or
realization attempt. Report the condition; it does not initiate a fallback
selector. Session retirement follows the reconstruction rules above. Current
admission does not re-enumerate candidates or rerank an established selection.

Notifications, asynchronous candidate/default-change monitoring, automatic
staleness detection, TTL-driven choice refresh, and continuous re-ranking are
deferred. No notification or stale marker is needed for an agent to request
re-evaluation; reconsideration remains agent-directed regardless of its reason.

## 14.6 Agent choice and selection policy

Eligibility constrains every established choice and every discovered candidate.
Initial rendering quickly realizes an established compatible experience;
reconsideration broadens discovery under the person's current policy. Where
discovery leaves several candidates, a selector function
encapsulates the selection algorithm, including any individual and collective
preferences it uses. That algorithm can become more sophisticated without
changing the slot-to-selection contract or the subsequent usage-selection flow
in §11.1. The bootstrap algorithm still reports unresolved ambiguity as defined
in §14.2.1; this contract does not imply that preference ranking is implemented.

Agents may establish preferences, configure VisualizerUsage, choose another
conforming candidate, save presets, and contribute usage history. A Human Agent
may always override the selected candidate with another viable candidate.
Preference scores do not veto that direct choice. Remembering a choice can
retain a scoped personal choice or affinity evidence according to declared intent; explicit
choice precedence follows §14.5.2. Reuse is not a pin, and inferred evidence does
not silently become an explicit preference. An explicit choice is submitted to the Rust-owned selection authority and validated against
the same slot, subject, theme, runtime, and security requirements. It does not
authorize a parent or TypeScript client to bypass conformance or execution policy.

Personal ordering and Visualizer preferences, prior usage, governed aggregate
salience/preferences, trend, maturity, release stability, novelty, and an
explore/exploit policy may inform selection. Exploration or controlled randomness
belongs to an explicitly defined future policy; unresolved adaptive weighting
and exploration details remain open. Personal/collective weighting can inform
reconsideration or default preparation without broad ranking on every initial
child rendering. New candidates, popularity changes, or refreshed defaults do
not silently replace a valid active experience. Discovery without a resolving
policy retains the explicit ambiguity error. Geometry capability may inform
participation but does not make
transient pixel allocation a renderer lookup table.

Persistent adaptive interpretation belongs to Rust as described in
[architecture adaptation](dahn-arch.md#19-personal-and-collective-adaptation).
Immediate presentation adjustments remain local to the authorized owner.

#### Usage succession and established experiences

Successful lineage resolution may supply a newer applicable Usage to a subsequent resolution,
but it does not change an already retained exact Usage reference or replace foreground state.
Ordinary rerenders reuse established occurrence bindings. Usage publication, Lineage Registry
invalidation and prepared-result invalidation do not authorize a remount or overwrite newer
foreground edits with a completed background snapshot. Application follows the explicit
open-view contract below; lineage resolution introduces no additional adoption policy.

### Session choice and application to open views

A session presentation choice governs subsequent matching selection requests.
Updating it does not implicitly remount existing occurrences or mutate their local
state. Applying a choice to matching open views is a separate explicit human action,
with a preview identifying the affected occurrence regions. A request to remember
a durable preference is distinct from both operations. Existing explicit
occurrence-local replacement remains a separate supported scope.

An inspector must distinguish locating one occurrence from previewing the scope
of a shared choice. Locating identifies that occurrence's allocation; a preview
identifies all matching open occurrence allocations that would be changed by the
proposed application. These targets derive from authoritative selection scope,
not a scan for equal display names, implementation modules or DOM structure.
Equivalent slot contracts and subject bindings may span different concrete slots
or parents; transient allocation geometry does not partition session choices.
Application to matching open views is atomic with respect to published
presentation. Prepare and validate every targeted replacement before publishing
any of them. If a target cannot be safely replaced, initialization fails, or
required contracted state cannot be preserved, the operation leaves all targeted
mounted presentations unchanged and identifies the blocker. Prepared but unpublished
replacements are disposed without releasing resources owned by the live views.
Publication must preserve this all-or-nothing outcome; per-occurrence success is
not sufficient evidence of a successful multi-view application.

A failed application does not undo the separately updated session choice. It
changes neither semantic subjects nor transaction edits and does not invoke MAP
Commit or require a new semantic transaction protocol. Existing readiness,
replacement admission, destruction guards and reference-lifecycle obligations
continue to apply to every target.

## 14.7 Multi-level Visualizer information and choice

### 14.7.1 Stable action and presentation target

DAHN provides a semantic action for identifying the Visualizer presenting a
particular subject in a particular occurrence, and, where supported, choosing
another eligible Visualizer. Its initial visual symbol is a small **lowercase v inside a
circle**, comparable in scale to a conventional information icon. Each presented
slot selection has its own inspection action bound to that selected Visualizer;
a permanently visible per-selection control is not required. Themes control its visual expression without changing the action's
meaning. The selected Visualizer's display name is shown in a tooltip above the circled v
on pointer hover and keyboard focus. The display name remains bound to the
control's occurrence; touch activation opens information without requiring a
tooltip. Visualizer definitions expose their display name and an optional
`VisualizerDescription` through their holonic property contract. This description
explains how that Visualizer fulfills a slot's purpose: its presentation approach
and distinguishing behavior, rather than restating the general task of the slot.
A slot exposes an optional `VisualizerSlotDescription` explaining the task and
purpose at that composition boundary, independently of the selected Visualizer.

The action has a meaningful accessible name, such as “Visualizer
information”; final user-facing wording is a presentation convention, not a
semantic identifier.

Each invocation identifies the presentation occurrence, its containing context,
actual slot and owner, bound subject, and currently selected Visualizer. Shared
subject or slot-definition identity alone is insufficient to identify an
occurrence. The target must remain clear while the information is open, through
labeling and, where useful, a temporary visual indication of the target region.


Every v control is explicitly and unambiguously bound to one inspectable
Visualizer occurrence. Its placement does not determine or retarget that binding:
an Action component in a selected ActionBar may present inspection on behalf of
its containing Node, while the bar remains independently inspectable. Shared
controls and inherited action declarations must supply the actual occurrence
binding at realization. Never resolve the target from the nearest DOM ancestor,
equal subject identity or whichever Visualizer rendered the icon. Inspection
labeling and any region-location feedback use that same bound target.

The immediate composition owner or runtime wrapper supplies the target-bound
action. A selected Visualizer may expose that action through its own controls;
independently authored Visualizers need not reconstruct selection or discovery
semantics to participate.

### 14.7.2 Read-only information and optional choice

The information experience is useful independently of alternate selection. It
identifies the current Visualizer by name, presents both the slot's purpose and
the Visualizer's approach where their descriptions are available, identifies the
subject being presented, and offers inspection of
the Visualizer holon's additional properties. Shared Visualizer information
must remain distinct from the selected usage's configuration and history.
Presentation structure uses nested disclosures to show child presentation
information in place. Expanding a child retains the containing Visualizer's
information and supports further child disclosures without replacing the root
information target. Several entries may remain open; collapsing one returns to
its summary. Child definition exploration remains an explicit navigation action.

A read-only information box is a conforming realization of this capability;
alternative discovery, preference scores, and replacement are not prerequisites.

When choice is supported and multiple eligible candidates exist, the experience
can offer alternatives supplied by the authoritative selector. Inspecting a
candidate and choosing it are distinct interactions. Optional preference scores
or explanations come from the selector, with their meaning and individual or
collective basis made clear; the presentation must not invent its own ranking.

An explicit choice passes through Rust-owned Visualizer selection and then
VisualizerUsage selection (§11.1). Existing usage configuration is preserved;
default configuration can be initialized without a durable Usage. Retain a
personal Usage only for accepted intent requiring persistence; ordinary selection
does not implicitly specialize configuration to the presented subtype. Choosing
for one occurrence does not by itself establish a preference for every subject,
type, space, or occurrence, or authorize changing a shared usage's configuration.

A composition-scoped “consider alternate visualizations” interaction can broaden
discovery beyond initial nearest-applicable search. Resolve parent alternatives
before dependent descendants: replacing a parent changes the actual child slots,
so obsolete child alternatives need not be explored. Newly contributed compatible
Visualizers can appear here without disrupting the active experience. Keep
fine-grained replacement and explicit scope, such as “use here” and “prefer
wherever compatible”; these phrases express intent, not finalized UI labels.
Applying choices to open views remains explicit and subject to readiness and
state-preservation obligations.

### 14.7.3 Access at composition levels

Inspectability and direct control visibility are distinct. Every independently
selected occurrence remains inspectable even when it displays no direct v control.
A component may be reachable only through its containing VisualizerInspector;
that path must preserve the actual child slot, selection and occurrence identity.
The composition must retain a discoverable, keyboard-accessible inspection entry
point from which nested selections can be reached. Suppressing a direct control
must not remove the child from realized composition inspection or disable an
otherwise permitted choice. Direct display policy is separate from action
membership and semantic subject binding.


The selected child owns the responsive presentation of its own direct inspection
control, including whether to show it under its current allocation, density and
interaction context. DAHN does not impose one universal pixel threshold. The
immediate composition owner guarantees recursive access to its actual selected
children through VisualizerInspector; it does not prescribe their private control
placement. The enclosing experience preserves a discoverable, keyboard-accessible
inspection entry point. A suppressed direct v changes neither required action
membership nor inspection/choice eligibility.


Universal access does not require a permanent icon on every rendered value.
Each independently selected presentation can be identified through the action,
with the selected child determining its direct access through a header, contextual
controls or an overflow menu, and its composition owner guaranteeing recursive
access through inspection of the containing composition.
Access must support keyboard operation and must not depend exclusively on
hover or a pointer context menu. Nested access must preserve the distinction
between the selected child and its containing presentation.

For example, a Holon Inspector selected for a NodeInspector slot has its own V
entry point. Its ActionBar, Properties Pane, Collection Tabs bar, and Vertical
Rail presentations can each expose the same action for their selected
Visualizers. ActionGroup and Action children, and property-name and value
children, remain identifiable without requiring a permanent icon beside every
child. These are composition examples, not a mandatory internal hierarchy for
all Node Visualizers.

A Collection View has an entry point for its selected Collection Visualizer,
such as Table, Grid, or Gallery. Table owns the row presentation; rows do not
have independent Row Visualizers or row-specific V controls. In a homogeneous
holon collection whose property occurrences share one contextual type scope,
each property column has one selected Value Visualizer. Every cell in that
column uses the same selected definition, with separate cell instances receiving
their own values. A shared declared BaseValue type does not establish a shared
contextual scope: DefaultValue cells on different PropertyTypes can have different
governing types. A column-wide broad-value presentation may retain one selected
outer definition and delegate typed children using each cell's core-resolved
context. Such children do not silently replace the column's selected Visualizer;
their bindings retain their own contextual dependencies.

A compact V in the column heading identifies that selected Value Visualizer.
Its tooltip gives the Visualizer display name, and inspection captures the
column occurrence and identifies its scope as all rows in that column. No V is
required in individual value cells. Sorting and row selection do not change the
column's selected Visualizer or retarget an open inspection.

Column selection uses the authoritative PropertyDescriptor and declared
ValueType through the Table's owned Value slot. Descriptor bindings remain
separate from projected presentation values. Synthetic identity columns use the
canonical identity-property descriptor. A projected column without an
authoritative descriptor binding remains explicitly Table-owned; it must not
claim a selected Value Visualizer based on runtime value tags.

Inspection does not itself authorize replacement. Future column-wide choices
must use an explicit owner-defined contract and identify their scope; shared
membership does not authorize replacement outside that column.

### 14.7.4 Composition, recursive access, and replacement boundaries

A Visualizer Inspector may compose a selected Structure explorer under its own
owner-declared slot. The explorer explains the authoritative discovery evidence
for the captured selection context; it does not introduce another discovery path
or analyze historical selections or usage. Its organizing topology is the
descriptor chain actually traversed by Rust and the candidate declarations on
those levels, independent of a particular tree or level-list realization.
“Explorer” does not itself introduce a new VisualizerKind.

#### Discovery evidence and explanation

The explorer's semantic subject is a Rust-created transient holonic projection
of the existing discovery result. It retains the captured subject, actual slot,
composition owner, Theme, currently presented Visualizer, visited descriptor
levels in traversal order, candidate declaration provenance and eligibility,
and the discovery endpoint and stopping reason. Where the current discovery
result lacks explanatory evidence, capture that evidence in the same Rust
operation; do not perform a second traversal to construct an explanation.
Transport projection and binding follow the existing runtime boundaries.

Discovery and eligibility remain authoritative Rust responsibilities. TypeScript
may resolve display labels and arrange supplied evidence, but MUST NOT reconstruct
inheritance, compatibility, stopping policy, or selection rationale. Explanations
use deterministic plain language grounded in that evidence; they do not require
generated narrative. Explain why a candidate was identified separately from why
a Visualizer was selected. A selection rationale may be shown only when actual
selection evidence supports it; candidate availability alone is insufficient.
Absent selection evidence is identified explicitly rather than inferred.

Automatic nearest-level selection continues to follow §14.2.1. Interactive
discovery evaluates the permitted subject ancestry through HolonType inclusively
for holon lineages, or through lineage exhaustion for other descriptor families;
it does not stop at a nearer TypeKind definer. The supplied endpoint/reason
distinguishes discovery termination from automatic selection stopping at the
nearest eligible level. A Human Agent may explicitly choose any viable candidate
in that population, including a general ancestor-declared candidate while a more
specific candidate is viable. Automatic nearest-level precedence and ambiguity
do not veto that choice. Applicability, the actual slot's requirements, Theme/MDS
compatibility, runtime support, and execution authority still apply. Displayed
eligibility is captured evidence; explicit choice revalidates current eligibility.

The candidate population contains only Visualizer types accepted by the actual
slot. Other-kind applicability declarations encountered on the same visited
lineage do not appear as unavailable choices. Matching-type candidates that fail
Theme or implementation checks remain visible with their captured assessment.
This filtering belongs to Rust discovery, not a second explorer-side traversal.

#### Explorer slot and state contract

The Visualizer Inspector owns the explorer's Structure slot and binds the
discovery-evidence subject and current Theme through ordinary DAHN selection.
Each realization identifies the current Visualizer and declaration provenance,
explains specialized/general alternatives and the permitted boundary, and
distinguishes viable candidates from unavailable ones. It exposes separate
candidate Inspect and Choose actions through owner-supplied capabilities bound
to the original captured occurrence. It supports explicit initialization,
acceptance of the parent's bounded allocation, safe dismissal, and its own v
information action. Node-specific compression or collection obligations do not
become explorer requirements merely because an existing Node hosting path
implements replacement.

The slot accepts DiscoveryExplorerVisualizer.HolonType, a Structure subtype
encoding this participation contract. Broad Structure ancestry alone is not
sufficient: a RootedNavigation Visualizer such as Path Inspector requires its
own navigation owner and does not fulfill this explorer contract. Rust applies
the actual slot's accepted type when identifying candidates.

When recursive discovery captures a transaction-local subject, project its
evidence in that subject's source transaction. The nested Inspector borrows
this semantic context; it must not dispose its parent's transaction. The
top-level Inspector retains ownership of the complete chain and releases the
source context when the chain is closed. Presentation transactions remain
independently disposable. Saved-only evidence may use a private projection
transaction. Replacement failures remain visible beside the attempted choice.

Opening, reopening, or refreshing the discovery explanation is a read-only
information interaction. It may resolve existing VisualizerUsage configuration,
but must not create a new usage, resume pending writes, or commit merely to show
the explanation. If no completed usage exists, render with presentation defaults.
An explicit explorer choice follows sparse personal-state retention and
successful-use reporting (§11.1); transient default initialization alone does
not create a durable Usage. Background persistence remains independent.

Changing a Visualizer changes presentation while preserving its semantic subject,
supplied information, and externally owned contracted interaction state.
Switching explorer realizations MUST retain the same captured discovery evidence,
original request context, selected candidate or declaration, candidate-preview
target, and containing inspection-session chain. The composition owner retains
this state by semantic reference and supplies it to the replacement. The
replacement makes the retained selection visible or readily accessible.
Implementation-private tree expansion, scroll position, and layout may reset.

Switching presentation does not refresh discovery. Explicit refresh and a
successful choice may update the evidence for the same captured context. If
updated evidence no longer contains a selected candidate or declaration, identify
that change and clear the invalid selection explicitly. Reading or previewing
evidence does not itself choose a Visualizer or update usage preferences.

#### Recursive inspection and resource ownership

The explorer exposes its own v information action. Each invocation captures a
distinct target: choosing another explorer realization MUST NOT change the
original subject's Visualizer. Further information sessions open only through
explicit interaction.

One top-level Visualizer Inspector session owns all descendant explorer resources,
nested inspection sessions and their retained state, pending work, and transient
presentation resources. Nested inspection uses a retained session stack within
the existing information region. Only the current information session is
mounted; suspended sessions retain semantic targets and contracted state and
release presentation resources, which are realized again on return. Disposal
releases owned resources, not externally owned subject transactions or shared
usage. Back or nested dismissal disposes that nested session and restores its
parent. It restores focus to a live invoking v, its replacement counterpart, or
an appropriate containing control.

An explicit v invocation from the main viewing area disposes the entire prior
top-level Inspector session before establishing a new target. Closing the
information experience, invalidating its top-level target, or disposing its host
also clears the complete owned chain. Invalidating a nested target disposes that
session and its dependents and returns to the nearest surviving parent.
Replacement invalidates inspection targets bound to the retired realization;
the returning parent retains its semantic context and replacement explorer.

All exit paths use the same idempotent ownership/disposal operation. It cancels
pending work, clears owned stacks, releases realizations/listeners/observers and
transient resources, and rejects late publication. Work that completes after
cancellation releases its prepared resources rather than adopting another
session's target. Nested depth is explicitly bounded by the host; reaching the
bound leaves the current session usable and creates no additional resources.

Replacement preserves the target's subject and occurrence identity, containing
context, and parent allocation authority. Externally owned staged or transaction
state must not be discarded by replacement. Navigation or selection state is
transferred only where a shared contract supports it; arbitrary implementation-
private state transfer is not promised. A failed selection or realization must
leave the existing presentation usable, subject to applicable authorization,
and report the failure. A result for a closed or superseded target must not be
applied to another occurrence.

A replacement is ready only after its explicit initialization completes
successfully, required participation is validated, and it accepts the current
parent allocation. The owner keeps the prior presentation usable during
preparation. Immediately before publication it rechecks target liveness, request
generation, and active-interaction dismissal guards. Publication transfers
presentation ownership; the prior realization is then disposed. Failed or
superseded preparations release their resources. Readiness does not require a
browser-paint guarantee. An interaction that cannot safely dismiss prevents
replacement while leaving the current presentation usable.

Occurrence identity, topology, focus, allocation/compression, and externally owned
staged edits remain with their existing owners. Selected collection/rail targets
and collection sort/filter/selection survive only through shared state contracts.
Implementation-private presentation state may reset; it must not carry the only
copy of externally owned edits or contracted navigation state.

---

### Viability assessment and runtime admission

Viability includes the participation contract required by the actual slot, not
only subject applicability and an accepted Visualizer type. Candidate assessment
uses authoritative declarations and known runtime capabilities; it is distinct
from validating the selected materialized realization before admission. A
compatible declaration is not proof that executable behavior fulfills its
promises. Missing bindings, unsupported required inputs, and violated behavioral
contracts require explicit failures; preference scores cannot compensate for them.

The [Visualizer Operator contract](#visualizer-operators-and-operations)
formalizes this distinction through slot-required and candidate-offered Operators,
identity-based callable bindings, and operation-specific behavioral contracts.
Required-contract compatibility belongs to viability rather than weighted affinity;
ad hoc method names do not establish semantic compatibility.
Exact allocation and operation admission remain the owning composition/runtime
responsibility; structural declarations alone do not prove accessibility, state
survival, or arbitrary implementation conformance.

## 14.8 Adaptive Interaction Reporting

Ordinary personalization and navigation interactions can provide evidence
without requiring preference surveys. A Visualizer SHOULD report the semantic
meaning of supported adaptive interactions rather than raw pointer movement or
an undifferentiated usage counter. Reporting carries the relevant agent/space
context, subject or descriptor, actual Visualizer and occurrence, action or
choice, scope, and outcome as applicable. Exact event schemas remain open.

Candidate enumeration, inspecting an alternative, submitting a choice,
authorizing that choice, and successfully realizing it are distinct events.
Successful choice/adoption evidence MUST NOT be inferred from discovery or
validation alone. Failed or cancelled realization must not be counted as
successful use. Repeated transport delivery must not create repeated preference
evidence; event correlation and deduplication belong to the reporting contract.

TypeScript applies immediate presentation consequences locally where the
interaction contract permits, respecting asynchronous realization/admission
and state-survival guards. Rust interprets adaptive meaning. Local responsiveness
SHOULD NOT wait for preference persistence or collective aggregation, but local
feedback does not authorize semantic selection, mutation, or execution.

Successful-use reporting and preference persistence are best-effort consequences
of presentation. Their failure MUST NOT block the agent's primary task, undo a
successfully published replacement, remove its usable configuration, or require
corrective action before interaction continues. The consequence may be missing
usage evidence or future defaults. This does not relax preparation of the effective configuration
required to realize a participant; automatic defaults require no personal Usage.

Retry safely in the background within bounded limits. A warning is appropriate
only when it provides a meaningful corrective action, such as retrying preference
capture. It must be mild, dismissible, and non-modal, without stealing focus or
making the primary task depend on dismissal or retry. Failures without a useful
corrective action remain in diagnostics.

Each published choice carries its occurrence identity and an ordered choice token
for reporting. Rust deduplicates repeat delivery and prevents an older choice or
retry from overwriting a newer remembered preference. Ordering covers all
occurrences sharing the local-space slot and exact subject descriptor; a
per-occurrence counter alone is insufficient. Retries retain their original
identity/order and do not become new choices. Unpublished or cancelled choices
provide no successful-use evidence. Reporting eligibility and configuration
validation remain under existing Rust authority.

A successful exploratory replacement changes the session's working experience;
it does not automatically remember the choice. An explicit Experience Upgrade
Session commit accepts the resulting personal experience changes. Intermediate,
failed, cancelled, or superseded previews do not replace committed preferences.
Session acceptance does not itself pin a choice or grant consent to collective
contribution; those remain separate intentions. Preference matching and
invalidation must retain the applicable slot, subject, and context constraints;
choice history does not widen permitted subject ancestry or silently change
nearest-level automatic selection. Interactive ancestor alternatives follow
§14.7.4; remembering the direct choice does not itself pin future selections.

For example, moving a property may suggest salience; choosing another Visualizer
may suggest preference affinity; deliberately grouping actions or arranging
Structure nodes may suggest association. Inference is contextual evidence,
not certainty about durable intent. Aggregation observes the agent-control and
sharing constraints in [adaptive human experience](#48-adaptive-human-experience).

---

# 15. Visualizer Composition

A selected Visualizer determines its internal composition.

Its responsibilities include:

- defining Slots;
- assigning internal geometry;
- determining which semantic affordances populate each Slot;
- creating child visualization requests;
- responding to parent allocation changes.

The parent Visualizer determines its visual composition and allocates its
received spatial budget among the roles it realizes.

The Visualizer Selection Service selects the child semantic Visualizer;
Rust implementation resolution supplies its authorized executable realization.

A visualizer is therefore both a part, receiving an external allocation from
its enclosing visual context, and a whole, allocating that budget among its own
fulfilled visual roles. Persisted layout is separate future semantic data when a
person's arrangement itself becomes meaningful.

---

# 16. HolonInspectorVisualizer

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#1-slot-contracts-fulfilled)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 17. HolonInspectorVisualizer Slots

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#declared-slot-contract-map)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 18. HolonInspectorVisualizer Descriptor Projection

<a id="181-scalar-properties"></a>
<a id="182-valuearray-properties"></a>
<a id="183-singular-relationships"></a>
<a id="184-plural-relationships"></a>
<a id="185-singular-navigational-dances"></a>
<a id="186-plural-navigational-dances"></a>
<a id="187-other-dances"></a>

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#45-descriptor-to-affordance-projection)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 19. Structural Cardinality Invariant

These axis-specific rules belong to [Path Inspector](visualizers/structure/rooted-navigation/path-inspector/design-spec.md#structural-cardinality-and-traversal).
DAHN supplies semantic cardinality and composition mechanisms without imposing
a universal navigation axis. The Holon Inspector realization owns its affordance
placement; the selected RootedNavigation Visualizer owns the navigation effect.

---

# 20. PropertyMapSlot

A Holon Inspector PropertyMapSlot binds its owner Holon's property facet. Its
selector uses that Holon's type and effective descriptors; the child realizes
the actual bound data. The [PropertyMap kind](visualizers/property-map/kind-spec.md)
defines the set-level semantic boundary. Concrete child layout belongs to the
selected PropertyMap Visualizer.

---

# 21. PropertyMapVisualizer

[PropertyMap](visualizers/property-map/kind-spec.md) owns set-level presentation.
`DefaultPropertyMapVisualizer.PropertyMapVisualizer` names the current default
candidate; default applicability is ordinary selection policy, not a fixed
layout, column count, or hard-coded fallback.

---

<a id="22-propertyslot-and-valueviewerslot"></a>

# 22. Property Label and Value Slots

A PropertyMap Visualizer may compose a String label for PropertyName alongside
a ValueType-specific value Visualizer. These are separate bindings and selection
boundaries, described by the [PropertyMap kind](visualizers/property-map/kind-spec.md).
The PropertyMap owns pairing, layout, label placement, and applicable typography
constraints. The children own their rendering and permitted interaction.

PropertyDescriptor metadata remains selection/binding context. There is no
intervening Property VisualizerKind or Property selector. A property row may
remain an internal layout construct; its name/value pairing alone does not
require a separately selected renderer.

---

# 23. ValueVisualizer

The [Value kind](visualizers/value/kind-spec.md) defines value visualization;
[String](visualizers/value/string/kind-spec.md) is a specialization. ValueType,
actual value, role, optional PropertyDescriptor and Holon context, view/edit
mode, and agent preferences inform selection. They do not dictate one renderer.

For example, a publicationDate value can be bound to an appropriate temporal
Value Visualizer through its PropertyMap owner's value slot. Its PropertyName
label is a different String subject and does not become editable merely because
its renderer also supports editing string values.

---

# 24. Action Bar and ActionVisualizer

### Title Bar participation

A selected TitleBar presents the bound Holon's identifying context in the containing
owner's allocated title band. Its `ApplyTitlePresentation.VisualizerOperator`
accepts a bounded title assignment while preserving semantic subject and identity/
Restore access. It does not discover actions, invoke them, or reselect its owner.
A containing Node may co-locate a sibling controls ActionBar in the same band;
physical placement does not make that bar a child of the selected TitleBar.

### Action selection and activation boundary

A selected ActionBar fulfills its containing Slot through the source-independent
`PresentActions.VisualizerOperator`. The owner supplies Action components with
identities, labels/icons, availability and reasons, grouping, and authorized
activation bindings. Subject Dances and occurrence controls use the same contract.
The bar arranges accessible controls within its grant and forwards activation; it
does not discover membership, invent execution authority, or determine an Action's
target from DOM placement. Presentation updates do not execute actions.

The owner captures actual subject, Dance or Visualizer Operator, occurrence, and
execution context. Shared composition integrates centrally declared standard
occurrence controls and permitted additive extensions. Individual Actions and
icons are components of the selected bar; they do not require per-Action selection.
An explicitly justified standalone Action slot may still select a Visualizer,
without making that boundary mandatory inside every bar.

Holon Inspector declares two slots using this common contract: a title-band
VisualizerControlsSlot and a Properties-only ActionsSlot for subject actions.
The parent supplies membership and visibility. Standard control membership comes
from `NodeActions.Contract`; activation remains explicitly occurrence-bound.
Other Node implementations may arrange their own conforming controls.

Workflow lifetime and result-slot ownership remain outside generic ActionBar.
The load workflow can own execution and contexts while a result Node owns its
PropertyMap and Collection slots. The [Holon Inspector contract](visualizers/node/holon-inspector/design-spec.md#declared-slot-contract-map)
and [Data Loader experience](../dancers/data-loader/data-loader-design-spec.md)
define their concrete composition and lifetime obligations.

---

# 25. Collection Tabs

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#42-local-properties-and-collection-switching)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 26. Collection Viewer

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#42-local-properties-and-collection-switching)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 27. Collection and Structure Visualizers

The [Collection kind](visualizers/collection/kind-spec.md) owns homogeneous
Holon or value collections. The [Structure kind](visualizers/structure/kind-spec.md)
owns subjects unified by semantic topology. Rendering something as a graph,
table, or map does not alone establish its semantic kind.

## 27.1 Rooted Navigation Visualizer

[RootedNavigation](visualizers/structure/rooted-navigation/kind-spec.md) is a
Structure specialization alongside Graph and Geospatial. The kind contract is
independent of HolonSpace; [Path Inspector](visualizers/structure/rooted-navigation/path-inspector/design-spec.md)
is one concrete realization with its own grammar.

---

# 28. Node Navigation Semantics

These axis-specific rules belong to [Path Inspector](visualizers/structure/rooted-navigation/path-inspector/design-spec.md#4-internal-design-and-interaction).
DAHN supplies semantic cardinality and composition mechanisms without imposing
a universal navigation axis. The Holon Inspector realization owns its affordance
placement; the selected RootedNavigation Visualizer owns the navigation effect.

---

# 29. Canvas, Dancer, and Rooted-Navigation Responsibilities

## 29.1 DAHN Composition Authorities

The conceptual experience stack is:

    DAHN Experience
        -> Window Manager
        -> Window / Viewport (top-level experiential context)
        -> Canvas
        -> Composition / Navigation Surface
        -> Visualizer Occurrences
        -> Visualizer Slots
        -> Child Visualizers

These are authority and contract boundaries, not a requirement for one UI component per level. A Dancer composes experience roles hosted within this stack; selected visualizers may recursively own composition surfaces.

The **Window Manager** owns top-level experiential-context creation/destruction, finite display allocation, context placement and switching, and maximize/restore/minimize where supported. A conventional window is only one realization: tabs, tiles, single-context switching, multiple displays, spatial volumes, rooms, or immersive contexts MAY implement the same authority. It grants each Canvas a bounded viewport/allocation.

A **Canvas** owns composition inside its granted context: hosted-role placement, child allocations, composition-surface extent, view transformation, focus projection, and recovery of off-viewport content. It MUST NOT assume ownership of the whole DAHN display. Expansion beyond its grant is a request to the Window Manager. A selected RootedNavigation visualizer may own a nested navigation surface and its layout/view operations; Canvas authority does not permit reaching through that boundary to manipulate its geometry.

A Dancer may own multiple exploration tabs inside its existing hosted experience.
Such tabs are Dancer-owned composition, not additional Window Manager contexts.
The Dancer owns each tab's role slot and inherited experience context; the selected
Visualizer owns its internal topology and geometry. Space Navigator's
[exploration contract](../space-navigator/space-navigator-interaction-grammar.md#23-new-exploration-context-requests)
defines its tab lifecycle and shared read-transaction ownership.

## 29.2 Surface, Layout, and View

The spatial model is:

    Navigation Topology
        -> Navigation Layout
        -> Navigation Surface
        <-> View Transform
        -> Viewport
        -> Human-visible projection

A **Composition Surface** contains a spatial realization; a **Navigation Surface** is its rooted-navigation specialization. A **Viewport** is the finite view onto that potentially larger surface. Layout determines placement and allocation. The **View Transform** determines view position and scale. Panning/scrolling and zooming MUST NOT inherently recompute layout or change allocation, compression, or topology.

**A Visualizer at 50% zoom is not a compressed Visualizer.** Compression changes
the presentation allocation or obligations; zoom preserves layout and allocation.
A composition surface may exceed its viewport. The owning composition defines
its sizing, overflow, and recovery policy. For a concrete example, see
[Path Inspector's useful extents and surface growth](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md#46-minimum-useful-extent-and-surface-growth).
That policy is not a universal measurement or track-sizing algorithm.

Canvas-level `zoom-to-fit` changes only view scale and, as needed, position to fit the relevant surface extent. It MUST preserve topology, occurrence budgets, compression, and layout geometry. `focus/actual-size` returns to the normal useful scale and centers the active/open occurrence; other occurrences may then be off-viewport and reachable by pan or Zoom to Fit. For nested surfaces these requests are handled by the composition owner of that surface.

---

# 30. Parent-Owned Allocation

Every composition host owns external allocation and placement of its immediate
children and grants a budget/context through a slot. Children own internal
realization and MUST respect that grant. Internal measurement, wrapping, and
responsive rendering are permitted. The applicable slot contract determines
how allocation and presentation obligations are communicated coherently; the
owning composition determines its sizing algorithm. A child's desired-extent
request is not an allocation grant.

At every composition boundary, the immediate slot owner declares its required
capabilities and supported allocation ranges as explicit participation-policy data.
An eligible candidate promises complete compliance before selection. The owner
then allocates within that contract; each selected child applies the same rule
to its own child slots. Ancestors must not bypass an owner to size grandchildren
or prescribe their private composition. A parent offering its own participation
promise is responsible for composing its selected children within that promised
range. Concrete profiles and tested numerical bounds belong to the owning slot,
not a universal DAHN minimum or a child's late content-extent report.


Containment applies to the rendered result as well as the allocation call. Each
owner MUST keep ordinary child content, hit targets and focusable controls within
its assigned region or its explicitly owned scroll surface. Sibling regions must
not paint or intercept input over one another. Browser intrinsic minima, wrapping,
flex/grid tracks and positioned descendants do not create a new allocation grant.
An overlay may escape a region only through an explicit host-owned overlay contract
with bounded placement, focus and dismissal behavior. A popup is not additional
layout space. Each owner handles insufficient space locally through its declared
responsive and overflow behavior; clipping alone must not strand required controls.


Three operations have distinct authority:

| Operation | Authority and effect |
| --- | --- |
| `maximize-region(occurrence, region)` / local restore | The Visualizer redistributes only its existing allocation among internal regions; restore returns its prior local composition. |
| Canvas focus / occurrence maximize | The composition host gives an occurrence dominant attention in its viewport, preserving surrounding topology; any allocation change is explicit and distinct from a view-only focus/actual-size operation. |
| Window/context maximize / restore | The Window Manager changes the context's share of the DAHN display where supported. |

A participant MAY redistribute resources it owns; expansion beyond that boundary MUST be requested from its parent authority. Requests may propagate through hosts without bypassing them. Local maximization MUST NOT silently become global maximization or topology removal.

## Independent restoration and request outcomes

Each authority MUST retain its own restore information: the Visualizer owns
local region composition; Canvas and hosted composition owners own their
attention projection and view; the Context Host / Window Manager owns the prior
host grant. Sequential operations at different levels MUST retain independent
restore state rather than one global restore snapshot.

Local maximize/restore MUST preserve occurrence identity and mounted child
state. Restore recovers the prior internal arrangement within the **current**
parent grant; it MUST NOT reinstate a stale larger allocation. Local maximize
invokes neither Canvas attention nor context maximize. Parent allocation and
required participation capabilities take precedence over optional local emphasis.
Content, semantic state, and meaningful local state survive presentation changes.
The owning contract decides whether incompatible emphasis is cleared or suspended
for later resumption; neither policy is universal. For a concrete policy, see
[Holon Inspector remembered view and Restore](visualizers/node/holon-inspector/design-spec.md#43-remembered-view-and-restore).

Canvas attention MUST preserve retained branches, occurrence identities, and
semantic state, and remain within its finite grant even when that grant covers
only part of the display. Prior active-occurrence, view-transform, and any
Canvas-owned temporary projection state MUST remain recoverable. Allocation
changes, if any, MUST be explicit. Requests affecting a nested surface pass
through its owning composition contract; Canvas does not edit that owner's
private geometry. Attention does not implicitly maximize the context.

Context maximize/restore uses an explicit parent request. A granted request
revises the finite allocation delivered to Canvas; the host does not directly
edit descendant composition, topology, or semantic state. Unsupported or refused
requests preserve the last valid grant, usable presentation, and local restore
information. They MUST NOT trigger speculative layout or silently substitute a
different operation. Requests crossing authority boundaries return explicit
results and never bypass an intermediate owner.

View-only focus/actual-size is separate from allocation-changing restoration:
it centers the active/open occurrence through position and scale, with actual
size using scale `1.0`. It MUST NOT inherently recompute navigation layout or
compression, change occurrence allocation/topology, or invoke context maximize.
All these presentation operations preserve semantic and staged state; none
implies mutation, commit, abandon, or revert.

### Destruction guards and dependent work

DAHN consumes generic command admission, lifecycle and disposal capabilities.
Commands does not know which Visualizers, DOM elements, tabs or inspectors depend
on a context. The presentation owner tracks those dependencies and coordinates
teardown. Removing a DOM element does not discharge pending command work; an
admitted operation still follows the lower runtime's lifecycle.

Read-only selection over an actual retained subject follows its command's lifecycle
policy. Executable materialization that creates invocation state needs an open
eligible context. DAHN supplies that context and may bind persisted selector/artifact
resources there under the reference contract; it must not rebind another context's
transient/staged subject evidence. These are DAHN's uses of lower capabilities,
not presentation-specific obligations imposed on the Commands runtime.

An owning presentation must honor active-work dismissal guards through every
operation that would destroy dependent consumers, including closing an ancestor
or replacing a hosted view. Focus movement, compression, tab switching, and
off-viewport retention are not destruction. The owning workflow defines which
operations block dismissal; a UI abort signal does not cancel an admitted semantic
operation. Actual command admission/disposal follows the
[Commands lifecycle contract](../commands-and-runtime/commands.md#command-admission-and-disposal).

Teardown revokes activation and new-work admission, settles/drains already admitted
work under its existing lifecycle, releases dependent presentations, then releases
their owned contexts. Borrowed contexts are not disposed by consumers. Late
completion must not remount a dismissed presentation. Cleanup failures remain
explicit and must not be mislabeled as successful disposal. These rules reuse
existing owner-bound callbacks, pending-work tracking, and context disposal; they
do not define new cancellation or persistence semantics.

## 30.1 Layout Budgets and Participation

A Visualizer Slot is an experiential participation contract, not merely a structural placeholder or a HolonType match. Its requirements can combine semantic role, required capabilities, supplied experiential context, allocation, and interaction obligations. Independently authored Visualizers from federated Commons must satisfy the slot/context in which they participate.

A slot's required Visualizer Operators express its callable participation
contract. Subject applicability and accepted Visualizer types remain separate
eligibility requirements. A specific slot may require capabilities that are not
universal to its Visualizer family. Transient pixel dimensions do not cause
ordinary reselection.

### Visualizer Operators and Operations

| Term | Meaning |
| --- | --- |
| Action | A human-invokable affordance. |
| Visualizer Operator | A schema-described callable contract in a Visualizer's local runtime interface. |
| Visualizer Operation | An invocation of a Visualizer Operator. |
| Dance | Behavior invoked through MAP's Dance protocol. |

An allocation or local presentation call is a Visualizer Operation, implemented
by a materialized realization. It is not a Dance. The invocation mechanism is
shared across composition levels; each Operator defines its own receiver,
inputs, results, authority, and behavioral promises. Concrete signatures belong
to the requiring slot or justified family contract, not this mechanism. For an
example, see [Path Inspector's Node-slot Operator](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md#441-node-inspector-slot-compression-contract).
A request from child to parent invokes an Operator offered by the immediate
owning composition through a participant-bound capability.

Three declarations remain distinct:

1. A slot declares required Operators.
2. A candidate Visualizer declares offered Operators.
3. Its materialized implementation exposes callable bindings by Operator identity.

`HasSlot`, `AcceptsVisualizerType`, `ApplicableToType`, and `ImplementedBy` retain
their existing responsibilities. Required/offered compatibility is an additional
Rust-owned eligibility check at each candidate level of the existing selection
algorithm. Rust evaluates semantic contract declarations and permitted runtime
capabilities; it does not inspect DOM, calculate child layout or import executable
presentation implementations to determine eligibility. Callable-binding admission
belongs to the materialized implementation's runtime, while behavioral conformance
is established separately. A candidate must promise all obligations of the required contract,
including its supported directive/input range, before it can be considered for
selection. Missing or partial offers make it ineligible; they do not authorize a
TypeScript fallback. Selection is not provisional on later child content reports.
A selected participant's inability to honor a valid contract-bound directive is
a contract violation, not a trigger for ordinary reselection, upward extent
negotiation or silent substitution. Materialized binding checks and behavioral
conformance testing support this promise without creating another selector. Ambiguity handling and the shared HolonType applicability boundary remain unchanged.

### Schema representation and callable binding

The representation uses ordinary holon/type descriptors, typed properties,
relationship descriptors with inverses and explicit constraints, and instances
expressible in [TDL](../type-system/tdl/tdl-spec.md). It requires no new TDL syntax.
The following names describe the intended DAHN-defined schema mechanism, not
existing executable declarations or centralized ownership of concrete contracts:

| Owner / declaration | Target or information |
| --- | --- |
| `VisualizerOperator.HolonType` | Callable-contract records described through DAHN; distinct from the Core value/query Operator family. |
| `VisualizerSlot.RequiresOperator` | Zero or more Operator records required by the slot. |
| `Visualizer.OffersOperator` | Zero or more Operator records offered by a candidate. |
| `VisualizerOperator.InputType` | Exactly one descriptor of its local input shape. |
| `VisualizerOperator.ResultType` | Exactly one descriptor of its explicit local result shape. |
| Operator record | Stable identity and description of receiver role, authority, required behavior, and side effects. |

DAHN defines the schema and runtime mechanism for describing and invoking
Visualizer Operators. Concrete Operator contracts may be independently contributed
and stewarded using that mechanism. Slot owners choose the contracts they require;
Visualizer contributors promise to fulfill the contracts they offer. Shared
vocabularies are sites of ontological commoning: agreement and reuse do not require
centralized DAHN approval of every Operator contract. This freedom does not bypass
selection, authorization, artifact verification, or runtime admission.

Input and result descriptors use ordinary instance-property/relationship contracts.
Their fields, identity requirements, completion semantics, and extension rules
belong to the individual Operator contract. A contract may be synchronous or
asynchronous; the generic invocation mechanism does not prescribe one completion
model. This distinction does not itself require new asynchronous infrastructure.

Each declaration has an explicit describing type. Declared and inverse
relationship descriptors belong to the same owning schema, direct schema
dependencies are explicit, and occurrence direction follows the declared source.
The Core `ValueType.AffordsOperator` relationship and query operator semantics
are not repurposed. Operator identity names a fixed contract; incompatible
contract revisions use distinct identities rather than silent signature changes.

A materialized realization exports an operation-binding map keyed by the
resolved Operator identity. The runtime validates required bindings and input
support before admitting the selected participant. Invocation is through the
bound receiver, not arbitrary method-name lookup, descendant DOM inspection,
or a global implementation registry. Identity/key resolution remains under the
existing semantic and materialization authorities. This binding mechanism is
local; it does not create another IPC command or Dance dispatch path.

Structural compatibility means required offers, supported input contracts, and
callable bindings exist. A lying offer or missing callable is a materialization
failure reported at the affected slot, not grounds for silently trying another
renderer. Inputs are validated against the invoked Operator's declared input
contract; invalid inputs produce explicit failures. Failure to honor a valid
required directive is reported locally as a contract violation. Preserve the last
usable presentation where safe and keep an owner-provided recovery path available;
a collapsed or failed child must not remove its final restoration/inspection exit.
Retry or choosing another eligible Visualizer is an explicit agent action, not
automatic reselection or silent substitution. This recovery does not enlarge the
child grant or renegotiate rendered extents. Extension handling is defined
by that contract. Unknown requirements must not be silently claimed as fulfilled.
DAHN defines no universal navigation capability vocabulary or compression matrix.
Behavioral promises, including applicable bounds, accessibility, state survival,
and side-effect restrictions, require conformance tests. Structural checks do not
prove arbitrary executable behavior.

### Coherent assignments and parent requests

Allocation delivery preserves a coherent relationship between the current grant
and the participation requirements defined by the applicable slot contract.
Applying allocation does not itself require semantic discovery, Dance invocation,
parent enlargement, or ordinary Visualizer reselection. Geometry calculation is
separate from content acquisition. Subsequent interaction and normal data-binding
lifecycle may load content through existing semantic and runtime authorities;
this separation is not a prohibition on content loading.

Each Operator defines its input, result, completion, and failure semantics.
Existing presentation-request conventions distinguish `applied`,
`already-satisfied`, `refused` with reason, and `unsupported` for an optional
capability. These are reusable conventions, not a mandatory result algebra for
every Operator. A promised required contract cannot silently be treated as an
unsupported optional request. Exact assignment semantics are defined by the
[requiring slot](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md#441-node-inspector-slot-compression-contract)
when specific to that slot.

Requests to an immediate owning composition are separate from its allocation
delivery. Bind them to the requesting participant, so a child cannot claim
another occurrence or edit another participant's geometry. The receiving owner
decides what it can grant within its own authority. It may explicitly issue a
further request to its parent; the original request does not implicitly propagate
or bypass intermediate owners. An Action may invoke an offered request.

A preferred-extent request expresses a desired allocation, not a grant. Each
composition owner may account for its framing and request supported expansion
from its own parent. Actual grants return through normal downward allocation.
Refusal or unsupported participation preserves the current usable grant. For
example, a hosted Canvas may ask its Window Manager for viewport expansion;
that example neither requires automatic native-window growth nor prescribes a
universal host topology.

---

# 31. Compression and Visualizer Identity

The selected Visualizer identity survives:

- partial compression;
- full compression;
- scanning;
- overflow;
- maximization;
- restore.

The Visualizer Selection Service should not ordinarily select separate Visualizers such as:

    FullNodeVisualizer
    RailOnlyNodeVisualizer
    CollectionsOnlyNodeVisualizer
    CompressedNodeVisualizer

for projection-state changes.

Instead:

    HolonInspectorVisualizer
        +
    current allocation
        ->
    appropriate internal realization

Another Node Visualizer may realize the same allocation states differently.

## 31.1 Independent State and Experiential Authority

Topology, layout/allocation, and view are independent state dimensions. Inspect/traverse/branch/close affect topology; placement, compression, minimum and surface extents affect layout; pan, zoom, viewport and attention affect view. A semantic interaction may explicitly coordinate dimensions, but they MUST NOT be collapsed into one enumerated state machine.

Compression, focus, local maximization, off-viewport placement, or zoom MUST NOT implicitly discard occurrence/navigation state or semantic/staged state. Closing an occurrence follows its owner's interaction grammar; it does not dispose of externally owned Nursery/transaction state. Context destruction likewise is not implicit transaction abandonment; any semantic disposal follows its owner's explicit contract.

These boundaries preserve experiential sovereignty: no Visualizer seizes global space, no Canvas commandeers its Window Manager, and inherited experiential policies remain under person/context control. **Standardize the seams, not the implementations.** This is not a universal visual design system. Infinite 2D, grid, tiling, radial, focus+context, timeline, 3D, and immersive Canvases and alternative Window Managers remain valid if they preserve these obligations.

---

# 32. HolonInspectorVisualizer Extent Realization

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#44-responsive-internal-allocation)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 33. Visualizer Runtime Contract

A dynamically instantiated Visualizer requires a stable DAHN runtime contract.

The exact TypeScript API may evolve, but it should provide only the capabilities required by the Visualizer.

Possible capabilities include:

    read descriptor
    read value
    traverse relationship
    invoke Dance
    request navigation
    stage edit
    request child visualization
    report interaction
    request local layout change

The runtime protocol should avoid exposing unrestricted host capabilities.
Client execution responsibilities include cache lookup, module loading,
protocol compatibility checks, and execution isolation. Failure to load an
authorized realization is reported explicitly; the runtime does not substitute
another Visualizer or implementation.

---

# 34. Visualizer Runtime Security Boundary

Artifact provenance establishes what code is executing.

It does not establish that the code is safe.

Therefore contributed Visualizers should eventually execute through constrained DAHN capabilities rather than automatically receiving unrestricted access to:

- filesystem;
- shell;
- arbitrary networking;
- arbitrary Tauri commands;
- conductor internals;
- unrestricted MAP APIs.

Trust and compatibility concerns include provenance, signing/code integrity,
version compatibility, sandboxing and runtime permissions, dependency isolation,
and controlled acquisition. Semantic applicability alone does not establish
runtime executability. Bootstrap limitations do not waive the verification or
execution-authorization boundary.

The Visualizer Runtime Protocol is therefore both:

- an interoperability contract;
- an execution-authority boundary.

---

# 35. Visualizer Definition and Stewardship

Visualizer definitions should be treated as semantic MAP resources rather than permanently as compile-time TypeScript objects.

A Visualizer definition may eventually include:

    identity
    version
    VisualizerKind
    Slots
    applicability
    Visualizer protocol version
    implementation artifact
    steward
    signatures
    compatibility metadata

Early implementations may bootstrap these definitions locally.

That bootstrap representation must not become the permanent architecture.

---

# 36. Visualizer Commons

Visualizers are expected eventually to be stewarded in federated Commons.

Commons can provide:

- independently contributed MetaDesignSystems and Themes;
- Theme availability for Human Agent selection in applicable HolonSpaces;
- Visualizer discovery;
- descriptions;
- versions;
- VisualizerKind;
- applicability;
- stewardship;
- provenance;
- endorsements;
- implementation metadata;
- artifact locations.

The Visualizer Selection Service may use such information when choosing among candidate
Visualizers. A Commons-provided Theme establishes the effective MDS whose
guaranteed DesignToken set constrains that selection; neither contribution is
owned by an application or Dancer.

---

# 37. Visualizer Implementation Artifacts

A Visualizer implementation should be treated as an immutable executable artifact.

Its executable artifact identity should be content-based, not URL-based.
The Visualizer Holon retains its distinct MAP identity across implementations
and artifact revisions; digest identity is not semantic Visualizer identity.

Conceptually:

    Visualizer
        implementation
            artifact digest
            artifact format
            entry point
            protocol version
            signer
            signature
            artifact locations

A URL answers:

> Where might these bytes currently be obtained?

It does not answer:

> What executable artifact is this?

---

# 38. Content-Addressed Identity

Visualizer implementation artifacts should be identified by digest.

For example:

    SHA-256 = abc123...

Any source returning bytes matching that digest has supplied the same immutable artifact.

Changing the executable produces a new artifact identity.

This allows:

- deterministic caching;
- mirroring;
- distributed acquisition;
- offline reuse;
- transport independence.

---

# 39. Distribution Does Not Imply Authority

Artifact stewardship and artifact transport are separate concerns.

A Visualizer artifact may be available from:

- local cache;
- MAP artifact provider;
- steward-hosted service;
- mirror;
- HTTPS;
- content-addressed storage;
- other future transports.

An untrusted mirror can safely distribute an artifact if the runtime verifies that the bytes match the selected digest.

Authority comes from MAP identity, stewardship, signatures, and policy.

Transport supplies bytes.

---

# 40. Visualizer Artifact Loading

The intended loading flow is:

    visualization request
        |
        v
    Rust Visualizer Selection Service
        |
        v
    selected Visualizer
        |
        v
    implementation resolution
        |
        v
    artifact acquisition
        |
        v
    digest/signature verification
        |
        v
    immutable local cache
        |
        v
    DAHN-controlled runtime module handle
        |
        v
    TypeScript dynamic import / activation
        |
        v
    Visualizer Protocol validation
        |
        v
    Visualizer instantiation

TypeScript does not independently discover or authorize implementation artifacts.

---

## 40.1 Materialization and Client Caching

Materialization is distinct from selection. A Visualizer-afforded
`Materialize` Dance asks Rust/MAP to retrieve the executable realization for
one already-selected Visualizer Holon and the current supported runtime.

The materialization result is a typed realization payload. It MAY contain
JavaScript code, module format, and entry-point information in the initial
local-artifact implementation. It SHOULD remain extensible for immutable
artifact identity, provenance, trust, and storage-location information.

Rust owns retrieval and materialization policy. TypeScript MAY cache a
successfully materialized module by the selected Visualizer's semantic identity
and may use a valid authorized cache entry before requesting Materialize again. The cache is not a
semantic registry: it MUST NOT choose a different Visualizer, implementation,
or fallback, and client cache bookkeeping does not confer semantic selection authority.

The first materializer MAY read local filesystem artifacts. That is an
implementation backend, not the long-term semantic or storage model. MAP-space
stewardship, IPFS or other artifact stores, provenance verification, and
sandboxing remain independently evolvable behind this Dance boundary.

A semantic-identity lookup must resolve to the authorized implementation/version
and verified artifact, not treat a mutable Holon identity as an immutable code
identity. Digest/signature and protocol checks precede execution as specified
here. A local artifact backend does not waive these trust boundaries.


---

# 41. DAHN-Controlled Module Materialization

A verified Visualizer artifact may be exposed to the WebView through a DAHN-controlled local or custom protocol.

Conceptually:

    map-visualizer://sha256/abc123/index.js

Such a URL is a runtime handle, not the Visualizer's semantic identity.

Its meaning is approximately:

> DAHN has resolved and verified the artifact having this content identity and made it available for frontend execution.

---

# 42. Visualizer Protocol Compatibility

A dynamically loaded Visualizer must declare the Visualizer Protocol version it implements.

The DAHN runtime must reject incompatible implementations.

A standard module entry point should be defined.

Conceptually:

    createVisualizer(context)

The exact contract belongs to implementation-level refinement.

---

# 43. Relationship to Dynamic Dance Implementations

Dynamic Dance implementations and Visualizer implementations share a common higher-level executable-artifact model.

    MAP executable artifact semantics
                |
        +-------+-------+
        |               |
      Dance          Visualizer
      WASM               JS
        |               |
    sandbox         UI runtime
        |               |
    Dance Protocol  Visualizer Protocol

Common principles include:

- immutable artifact identity;
- content addressing;
- agent stewardship;
- digital signatures;
- provenance;
- runtime policy;
- constrained execution protocols.

The runtime technologies differ, but the MAP trust and artifact model can remain coherent.

---

# 44. Initial Bootstrap Visualizers

The initial DAHN implementation should provide deterministic bootstrap
Visualizers sufficient to prove the architecture. The current Node strategy is
`HolonInspectorVisualizer`; the current Collection strategy is
`TableVisualizer`. Future candidates participate in the same selection space,
with increasingly general applicability considered only as selection policy.

Exact implementation sequencing belongs in implementation plans. If no
applicable and runnable Visualizer remains after policy evaluates the available
candidates, selection fails explicitly.

---

# 45. Design Tokens, Meta Design Systems, and Theme Ownership

DAHN presentation is grounded in a three-part model:

    DesignToken
        -> reusable named semantic presentation decision
    MetaDesignSystem
        -> versioned contract defining a complete token vocabulary
    Theme
        -> user-selectable complete typed value assignment for one MDS

DAHN stewards the DesignToken language and the schema contracts for all three
concepts. It does not own every MDS or Theme instance: those are independently
contributed presentation artifacts, including artifacts published through
Visualizer Commons.

## 45.1 Design Tokens

A DesignToken names what presentation decision is requested, not how a
component implements it. Examples include `Surface`, `Text`, `Focus`, and
`Space`; its identity is neither a CSS property nor a Theme value.

Every DesignToken has exactly one `DesignTokenType`. The initial types are
`Color`, `Dimension`, `FontFamily`, `FontWeight`, and `StrokeStyle`. They are
narrowly aligned with the equivalent DTCG token-type concepts. `DesignTokenType`
is MAP's first-class value classification, not a claim of complete DTCG
vocabulary or DTCG serialization conformance.

Design Tokens belong to a reusable vocabulary package with no dependency on
Themes or Meta Design Systems. A token may consequently be defined by many
MDSs; MDS membership does not establish token ownership.

## 45.2 Meta Design System Contract

A MetaDesignSystem (MDS) is a versioned semantic presentation contract. Its
`DefinesDesignToken` relationships identify the full set of token roles
available to its Canvases, Themes, and supporting Visualizers. A change in the
meaning of an existing role requires a new MDS version rather than a silent
reinterpretation.

MDS is MAP-native composition vocabulary. DTCG standardizes design-token
concepts and interchange formats, but does not standardize a MetaDesignSystem
entity.

The effective MDS for a Canvas is established at runtime by its selected Theme's
`ForMetaDesignSystem` relationship. `UsesMetaDesignSystem`, where materialized
on a Canvas, records that effective runtime contract rather than a static
application configuration. A Visualizer declares dependencies on the specific
DesignTokens it consumes; it does not depend on an MDS identity. A Visualizer
is compatible with an effective MDS exactly when every declared token
dependency is among that MDS's `DefinesDesignToken` targets. The MDS therefore
states the complete token subset guaranteed to have values in a compatible
Theme, while `ConsumesDesignToken` makes each Visualizer dependency explicit.

Normatively:

    selected Theme --ForMetaDesignSystem--> one effective MDS
    effective MDS --DefinesDesignToken--> its guaranteed DesignToken set
    Visualizer --ConsumesDesignToken--> its required DesignToken set

The Selector may select a Visualizer only when the Visualizer's complete
required DesignToken set is a subset of the effective MDS's guaranteed set.

## 45.3 Themes and Complete Assignment

A Theme realizes exactly one MDS through `ForMetaDesignSystem`. Its
`HasThemeTokenAssignment` occurrences are definitional and Version-bound.
Each selects an exact `ThemeTokenAssignment` version. The derived
`AssignedForTheme` inverse is Version-bound with ExactlyOne assessed after applicable lineage
selection and exact participation filtering. Raw evidence still identifies every exact owner version.
`ForDesignToken` is Version-bound. The assignment's logical pair consists of
the Theme and DesignToken lineages, and each pair admits at most one assignment
lineage.

`ThemeTokenAssignmentPairRule` configures `RelationshipPairRule` with
`FirstKeyRelationship` selecting `AssignedForTheme` and
`SecondKeyRelationship` selecting `ForDesignToken`, by exact descriptor
identity. It renders `{0}.{1}.ThemeTokenAssignment` from the exact participant
versions' stored keys. Every new assignment version requires a Theme candidate
in the same Commit whose authored `HasThemeTokenAssignment` selects the exact
assignment candidate. The Theme input follows the
[declaring-owner evidence contract](../type-system/schema-design-spec.md#declaring-owner-evidence).

A Theme successor can reuse a saved assignment version after a Theme rekey,
preserving the assignment's key and token reference. Changing an assigned value
or explicitly adopting a token successor requires an assignment successor and
a Theme successor that selects it. Recompose the new assignment version's key.
Changing either participant lineage requires a new assignment lineage.

Editing a token property, including its description, creates a token version.
Existing Theme versions keep their exact token selection through their assignments.
Displaying the edited description through the Theme's selected token requires
adopting the new token version through the successor chain.

A Theme is valid for its MDS when, and only when, it has exactly one assignment
for every DesignToken defined by that MDS, and no assignments for other tokens.
Each assigned value must conform to the DesignTokenType of the selected token version. These are
schema validation rules, not optional runtime fallbacks.

This direct Theme-to-MDS dependency is intentional: it states the compatibility
contract explicitly and permits independent evolution of token vocabulary,
MDSs, and Themes without binding a Theme to a Dancer.

MDS and Theme instances are contributed presentation content. Their identities,
values, and availability are not application-owned and are not Core bootstrap
instances merely because DAHN supplies their schema contracts.

## 45.4 Theme Selection and Runtime Projection

Theme selection is person- and space-driven, orthogonal to Dancer choice. A
HolonSpace may `OffersTheme` to make Themes available; Themes are not supplied
by Dancers and do not have their own synthetic HolonSpace. The Human Agent
selects one offered Theme. That Theme's `ForMetaDesignSystem` target establishes
the effective MDS passed to the DAHN Selector with every visualization request.

The initial POC uses the sole Theme offered by the active HolonSpace. A future
space with several offered Themes presents a choice to the person;
personal-preference persistence is deliberately outside this initial model.
Locally bundled presentation contributions may supply the initial MDS and Theme
before Commons discovery exists, but their loading and `OfferedByHolonSpace`
lifecycle are presentation concerns, not Dancer or application policy. The
offer edge is staged in its normal transaction and persists through that
transaction's normal commit.

On Canvas initialization, the runtime resolves the applicable Theme and loads
its bindings through the Theme-afforded `LoadTheme` Dance. The Theme instance is
the affording holon; execution is Space-authoritative. Graph resolution occurs
in the guest through bound references. Its transient, browser-independent result
contains exact Theme, MDS, and token-version identities, semantic keys and token
names, and presentation values together. The public SDK exposes one loading
operation on the bound Theme reference; decoding the result does not issue
individual token or source-graph reads.

DAHN maps the returned semantic token names to its fixed CSS custom-property
representation and retains its local CSS safety checks. It does not repeat
coverage, uniqueness, vocabulary-membership or DesignTokenType validation during
presentation loading; those rules belong to §45.3. Required data, reference and
result-shape failures remain explicit and do not select a fallback Theme.

The Theme graph is resolved once during Canvas initialization, not on every
Visualizer render. It refreshes only after an explicit Theme change or version
refresh. Loading constructs transient results without staging, persisting,
committing or disposing the caller's transaction. Visualizers consume the
semantic token values and may derive their internal presentation from them,
preserving compatibility with independently developed Visualizers.

---

## 45.5 Theme and Composition Boundaries

Each Dancer declares the DesignTokens on which its experience depends so Canvas
can evaluate hosting compatibility. Visualizers declare the tokens required by
their own realizations; the compatibility rule above applies to all such
requirements. Theme values may influence typography, spacing, density, icons,
control sizes, colors, borders, elevation, and interaction-state presentation.
Visualizers consume semantic tokens rather than hard-coded stylistic constants.

Theme changes do not redefine semantic roles or cardinality. Layout and
experiential grammar remain with the relevant composition owner; the theme
provides compatible presentation values.

---

# 46. DAHN Runtime Orchestration

Runtime collaboration separates these responsibilities:

1. A Dancer composes its experience roles; each selected Visualizer determines
   current child demand, subjects, and context through its effective Slot
   descriptors interpreted by shared Rust.
2. Shared Rust resolution applies established choices, personal configuration,
   prepared defaults, and eligibility; discovery occurs only when needed.
3. Host/runtime services verify and materialize authorized executable artifacts
   and enforce runtime admission.
4. TypeScript creates and mounts live occurrences, binds their subjects/context,
   and realizes external allocation with independent occurrence-local state.
5. Each selected child directs its own composition in turn.

Owners do not reimplement shared resolution policy. Resolution does not construct
executable UI or return a global Canvas mount plan. The bounded activation and subject-binding
contract is specified in §11's declarative composition demand; richer expressions
and personal activation policy remain separate work.

---

# 47. Holon Access

DAHN should remain reference-centered.

The default posture is:

- authoritative Holon state in Rust;
- transaction-bound public `HolonReference` objects in TypeScript;
- plural results represented through `HolonCollection`;
- functional reads when required;
- small derived TypeScript presentation state;
- no eager full-Holon snapshot as the primary DAHN model.

Descriptor access should likewise remain reference-backed or use deliberately bounded presentational projections.

Saved-Holon cache inspection and population belong in Rust and reuse the existing
space-scoped cache across requests; see the [runtime cache authority](../core-runtime/saved-holon-cache-design-spec.md).
TypeScript retains references and presentation state. This cache is separate from
Visualizer implementation artifact caching and must preserve staged state and
normal reference access semantics.

---

# 48. Lazy Semantic Expansion

Rendering an Active Holon's descriptor must not require eagerly traversing all semantic affordances.

For example:

- discovering a plural Relationship may create a Collection Tab without loading its members;
- discovering a plural navigational Dance may create a Collection Tab without invoking the Dance;
- Collection contents are resolved when the user activates the affordance.

This preserves scalability and aligns with the Space Navigator's inspect-then-navigate interaction model.

---

# 49. Commands and Dances

DAHN should treat active behavior primarily through descriptor-afforded Dances.

Legacy or separate command abstractions should not force the presentation layer into a permanent split if command behavior is represented through the Dance model.

Where Commands remain exposed as distinct MAP concepts, DAHN should normalize presentation through declarative affordance semantics rather than maintain independent hard-coded UI paths.

The design goal is that the Holon Inspector Visualizer can classify behavior from descriptors without understanding implementation dispatch.

---

# 50. Editing and Staged State

Editing is not fully specified here, but the architecture must preserve the established ownership model:

- authoritative staged mutation state belongs in Rust;
- Visualizers expose edit affordances through MAP operations;
- multiple Holons may participate in a transaction;
- undo/redo and snapshot semantics are host/runtime concerns;
- TypeScript Visualizers do not become authoritative mutable Holon stores.

Property and Value Visualizer separation should support future view/edit-specific Visualizer selection.

---

# 51. Interaction Reporting and Future Selection-Service Learning

The Visualizer Selection Service is expected eventually to evolve beyond deterministic bootstrap selection.

DAHN should therefore preserve a path for reporting interaction outcomes such as:

- Visualizer selected;
- context;
- user choice;
- dwell/use;
- explicit preference;
- repeated substitutions;
- task success;
- decision usefulness.

Such signals may later contribute to:

- individual preferences;
- collective preferences;
- affinity models;
- adaptive Visualizer Selection Service behavior.

This learning architecture is outside the initial implementation scope but should not require changing the fundamental visualization-request model.

---

# 52. Architectural Invariants

The following are normative design constraints.

## INV-1 — Public SDK boundary

DAHN TypeScript depends only on the public MAP SDK.

## INV-2 — Rust model authority

Authoritative Holon and MAP semantic state remains in Rust.

## INV-3 — Active Holons describe semantics, not UI

Properties, Relationships, Dances, cardinalities, ValueTypes, and response shapes form semantic affordances.

## INV-4 — Visualizers own presentation grammar

The selected Visualizer determines how semantic affordances map into its Slots.

## INV-5 — VisualizerKind is DAHN-wide

Kinds classify Visualizers for discovery, selection, and eventual Commons
stewardship by the invariant semantic shape of their subjects, not by geometry
or realization strategy.

<a id="inv-6-slots-are-visualizer-local"></a>

## INV-6 — Slots are owner-local

A Slot is local to its defining Dancer or Visualizer. It specifies a role,
contract, subject binding, and constraints, not the selected child's internal layout.

## INV-7 — Slots do not choose implementations

Child binding resolution always goes through Rust selection authority, including
reuse of prepared bindings. Owners declare contracts, subject bindings, and
activation rules; concrete child choice remains Selection Service policy.

## INV-8 — Selection is recursive and centralized

Centralization means authoritative Rust policy and enforcement. Selected owners
direct current child demand and orchestrate requests in Rust; shared resolution
authorizes concrete Visualizers. No external graph walker owns activation policy.

> Every slot is a contract and substitution boundary. It does not require an independent discovery-and-ranking operation for every occurrence.

Declaring a slot, deciding whether its binding is currently needed, candidate
discovery and selection, reusing an established binding, validating eligibility,
resolving personal configuration, materializing executable code, and creating and
mounting a live occurrence are distinct operations. A binding request need not be
a fresh selection, a storage read, or a host/guest call.
Initial rendering reduces both the cost and the number of selection operations.
Fewer SDK calls or batched persistence alone do not eliminate selection work.

## INV-9 — Selector authority resides in Rust

TypeScript does not independently perform final Visualizer selection.

## INV-10 — Selection is richer than category lookup

Selection operates on semantic subject, requested kind, role/context, agent, and other relevant inputs.

## INV-11 — Properties and Value visualization are distinct

PropertyMap and Value are independent kind/selection boundaries. PropertyMap
may compose String labels and typed values directly; Property is not an
intervening VisualizerKind.

## INV-12 — Action presentation does not require per-Action selection

ActionBars render owner-supplied Action components through PresentActions.
Independent icon definitions do not create required Action Slots. A justified
standalone Action Visualizer remains possible.

<a id="inv-13-structural-cardinality-determines-navigation-shape"></a>

## INV-13 — Structural cardinality is semantic input

Structural cardinality and runtime population remain distinct semantic inputs.
Neither prescribes a DAHN-wide spatial axis; each selected Visualizer interprets
them under its contract.

<a id="inv-14-singular-navigation-is-horizontal"></a>

## INV-14 — Singular navigation is horizontal (Path Inspector scope)

This is a [Path Inspector grammar rule](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md#10-grammar-invariants),
not a DAHN-wide invariant. The identifier is retained for reference continuity;
alternative conforming Visualizers may realize navigation differently.

<a id="inv-15-plural-holon-navigation-is-collection-mediated-vertical"></a>

## INV-15 — Plural Holon navigation is collection-mediated vertical (Path Inspector scope)

This is a [Path Inspector grammar rule](visualizers/structure/rooted-navigation/path-inspector/interaction-grammar.md#10-grammar-invariants),
not a DAHN-wide invariant. The identifier is retained for reference continuity;
alternative conforming Visualizers may realize navigation differently.

## INV-16 — Allocation does not ordinarily cause reselection

Compression, overflow, and local layout changes alter Visualizer realization rather than Visualizer identity.

## INV-17 — Parents own external allocation

Children compose only within the space assigned by their parent.

## INV-18 — Visualizer identity is independent of artifact location

A Visualizer has durable MAP Holon identity. Its executable implementation
artifact has content-based identity independent of transport location. Neither
a URL nor a digest replaces the selected Visualizer's semantic identity.

## INV-19 — Verification precedes execution

External implementation artifacts must be verified before frontend execution.

## INV-20 — Distribution does not imply authority

Artifact transport and artifact stewardship are independent.

## INV-21 — Provenance does not imply safety

Signed code still requires constrained runtime authority.

## INV-22 — Visualizer loading is origin-agnostic

The architecture must not depend on browser URL/DNS semantics as the permanent delivery model.

## INV-23 — Bootstrap selection is policy, not ontology

Initial deterministic bootstrap selection must not encode permanent
one-Visualizer-per-kind assumptions.

---

# 53. Initial Holon Inspector Rendering Example

The [Holon Inspector specification](visualizers/node/holon-inspector/design-spec.md#prepared-child-demand-and-binding-reuse)
owns the concrete action-region layout, grouping, and interaction behavior. Those
choices do not constrain other Node Visualizers or establish a universal DAHN
presentation grammar.

---

# 54. Implementation Posture

The implementation should evolve toward this architecture incrementally.

Adaptive principles describe the intended architecture, not completed delivery.
Deterministic sole-candidate selection and explicit ambiguity remain valid
bootstrap policies. Preference scoring, behavioral learning, collective
aggregation, trending, adaptive controls, and randomized exploration can be
introduced progressively without replacing typed request and eligibility
contracts. Implementation plans record delivered capabilities and deferred
steps; they must not present future learning or persistence as existing behavior.

The minimum personal access pairs in §11.1 are settled. Open representation
questions include precise internal applicability/index scope keys and encoding of
the settled semantic products. The developer-default contract, bounded activation/
subject-binding enums and inputs, initial-collection semantics, and consolidated
binding contents/validity are settled above. Their descriptor and transport encoding
must preserve those contracts without adding a general query or activation-policy
engine. The general VisualizerPreference contract now resolves cross-cutting
choice representation and bounded previous-record conversion. PersonAgent access
alone does not supply those semantics; the explicit preference scope does. Broader cross-cutting
preferences, composition-subordinate configuration relationships, and the full
Experience Upgrade Session interaction remain separate design concerns. Required
behavior is specified above; approved relationship design is not runtime delivery.

Open adaptive design questions include richer context matching beyond §11.1, explicit-choice
and pin scope, inherited-policy conflict handling, passive-default evidence,
exposure bias, event correlation, and governed persistence/aggregation. Resolve
them in the relevant contracts before relying on their behavior.

Early PRs may use:

- deterministic bootstrap Visualizer selection;
- local Visualizer descriptors;
- bundled implementations;
- local fixture artifacts;
- deterministic selector rules.

Those simplifications are acceptable only when clearly treated as bootstrap policy.

They must not establish incompatible architectural assumptions such as:

- TypeScript final selection;
- one Visualizer per VisualizerKind;
- direct child Visualizer selection by parent Visualizers;
- ValueType-to-renderer mappings outside the Selector;
- URL-as-Visualizer-identity;
- eager relationship traversal;
- monolithic Holon Inspector rendering of all child semantics.

---

# 55. Near-Term Design Priorities

The next design and implementation work should converge on:

1. formal `VisualizerKind` representation;
2. owner-defined slots, Visualizer contract fulfillment, and agent-relative VisualizerUsage;
3. visualization-request / Visualizer Selection Service contract;
4. Rust-owned Visualizer Selection Service API;
5. HolonInspectorVisualizer Slot model;
6. effective Active Holon descriptor surface required by Node projection;
7. Dance Descriptor interaction semantics;
8. PropertyMapVisualizer contract;
9. direct PropertyMap label/value slots and ValueVisualizer contract;
10. ActionBar input and activation contract, with optional standalone Action visualization;
11. Collection Visualizer selection;
12. Structure Visualizer schema and specialization criteria;
13. Dancer-role composition and its relationship to Visualizer Slots;
14. verified dynamic Visualizer implementation loading;
15. constrained Visualizer Runtime Protocol.

---

# 56. Superseded v1.4 Concepts

The following v1.4 concepts are explicitly superseded.

## TS-owned final Visualizer resolution

Superseded by:

> Rust owns final Visualizer selection.

---

## SelectorOutput as a Canvas mount plan

Superseded by:

> The Visualizer Selection Service resolves individual visualization requests recursively; Canvas orchestration and Visualizer composition are separate concerns.

---

## One default Node Visualizer plus one default Action Menu as the selector model

Superseded by:

> Node, Collection, PropertyMap, Value, Action, Canvas, and future Visualizer kinds all participate in the same recursive Visualizer Selection Service architecture.

---

## Property visualization directly driven by ValueType

Superseded by:

    Holon property facet
        ->
    PropertyMapVisualizer selection
        ->
    value slot
        ->
    ValueVisualizer selection

ValueType remains a selector input. PropertyMap owns set-level composition and
directly selects label/value children; no intermediate Property renderer is required.

---

## Generic preconstructed `AffordanceNode[]` as the Active Holon presentation model

Superseded by:

> The Active Holon exposes effective Properties, Relationships, and Dances; the selected Visualizer applies its own descriptor-to-presentation projection grammar.

Presentation grouping should not be prematurely imposed upstream of the selected Visualizer.

---

## Minimal one-region scrolling Canvas as the DAHN Canvas model

Superseded by the [composition-host contract](#29-canvas-dancer-and-rooted-navigation-responsibilities):
a Window Manager grants a context, Canvas hosts Dancer experiences, and selected
Visualizers own nested realization. Path Inspector's topology and projection
are one example, not a DAHN-wide Canvas requirement.

---

# 57. Result

This design establishes DAHN as a recursively compositional, self-describing visualization environment for the MAP.

The central runtime pattern is:

    semantic subject
        |
        v
    visualization request
        |
        v
    DAHN Visualizer Selection Service
        |
        v
    selected Visualizer
        |
        +-- owns layout
        +-- owns Slots
        +-- interprets semantic affordances
        |
        +-- creates child visualization requests
                |
                v
            DAHN Visualizer Selection Service
                |
                v
            selected child Visualizers

For Holons specifically:

    Active Holon
        |
        | effective descriptors
        v
    selected Node Visualizer
        |
        | Visualizer-specific projection grammar
        v
    Properties / Relationships / Dances
        |
        +-- PropertyMap Visualizers
        |       |
        |       +-- String labels and typed Value Visualizers
        |
        +-- Collection Visualizers
        |
        +-- supplied Action components
        |
        +-- navigational continuation

The MAP provides semantic self-description.

Visualizers provide open-ended presentation strategies.

The Visualizer Selection Service mediates between them.

The selected RootedNavigation Visualizer supplies its experiential topology.
Space Navigator supplies its local HolonSpace binding and Dancer coordination.

Together, these mechanisms allow DAHN to remain generic enough to visualize Holon Types and behaviors that did not exist when DAHN itself was compiled, while preserving centralized selection, MAP stewardship, recursive composition, and runtime trust boundaries.
