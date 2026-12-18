# Anchored Radial Explorer — Experience Design Specification

**Status:** Exploratory design  
**Scope:** Interactive HTML prototyping  
**Parent initiative:** DAHN — Radial Navigator Prototyping (map-dev-docs #118)

## 1. Purpose

The Anchored Radial Explorer enables a person to inhabit a sovereign Space, explore its interconnected Holons, and discover meaningful patterns of relationships through a personally meaningful frame of reference.

It combines two complementary capabilities:

- **Contextual exploration** — moving from Holon to Holon, discovering related populations and examining their constituent instances.
- **Anchored sensemaking** — examining those instances in relation to an independently configured orienting population.

Contextual exploration does not depend upon an orienting population. Anchored sensemaking enriches contextual exploration by providing a persistent perspective through which interconnectedness can be experienced.

The design draws inspiration from Nalu'ea's worldview explorer, particularly its ability to reveal relationships between two populations of Holons while preserving a stable conceptual and spatial frame of reference.

The Anchored Radial Explorer generalizes that experience through a movable focal Holon, context-sensitive population selection, and configurable Exploration Lenses.

## 2. Experience Design Objectives

The experience should enable a person to:

- Feel that they inhabit a sovereign Space.
- Experience the Space as a coherent whole.
- Discover what information is related to a Holon without needing to understand its underlying schema.
- Explore related populations of Holons.
- Inspect individual Holons without disrupting their exploration context.
- Move fluidly from one focal Holon to another.
- Discover patterns of interconnectedness between populations.
- Choose meaningful perspectives through which to examine their information.
- Retain spatial and conceptual orientation while navigating.
- Move between the sovereign Spaces in which they participate.

The experience should foreground the things that matter to the person rather than the technical structures through which those things are represented.

A small, consistent set of gestures should support these capabilities.

## 3. Spatial Grammar

The Anchored Radial Explorer employs a concentric arrangement within the membrane of the embodied Space.

Each spatial element has a distinct semantic responsibility.

| Spatial element | Population | Purpose |
|---|---|---|
| Center | Focal Holon instance | Establishes what I am exploring |
| Inner ring | Contextually available typed populations | Reveals what related things I can explore |
| Middle ring | Instances belonging to the selected typed population | Reveals the related things themselves |
| Outer ring (optional) | Independently configured population of Holon instances | Establishes an orienting frame |
| Membrane | Boundary of the embodied Space | Establishes where I am |

Conceptually:

    ┌─────────────────────────────────────────────┐
    │                                             │
    │             Space Membrane                  │
    │                                             │
    │        Outer Ring: Exploration Lens        │
    │                                             │
    │       Middle Ring: Holon Instances          │
    │                                             │
    │       Inner Ring: Typed Populations         │
    │                                             │
    │             Focal Holon                     │
    │                                             │
    └─────────────────────────────────────────────┘

The outer ring is optional.

When no Exploration Lens is active, the center, inner ring and middle ring continue to provide a complete contextual exploration experience.

### 3.1 Population determination

The populations of the three rings are determined differently.

| Ring | Population determination |
|---|---|
| Inner | Derived from navigable relationships sourced at the focal Holon |
| Middle | Derived from the selected inner-ring typed population |
| Outer | Determined by an independently configured Exploration Lens |

These distinctions are fundamental to the design.

The inner and middle rings respond to navigation.

The outer ring responds to a separate choice of perspective.

### 3.2 Spatial stability

The membrane remains stable while exploring within a Space.

When an Exploration Lens is active, its constituent Holons retain their spatial positions as the focal Holon and selected typed population change.

Movement within the diagram should communicate meaningful changes in exploration context rather than incidental rendering activity.

## 4. Space Embodiment

### 4.1 One embodied Space

At any point in the experience, the person is interacting within one embodied Space.

The membrane establishes the sovereign boundary of that Space.

All displayed domain Holons are available within that Space, including locally resident Mirror Holons representing externally stewarded information.

The visualization must not imply unrestricted visibility into other Spaces.

### 4.2 The membrane

The membrane is visually distinct from the interior rings.

Interior rings organize information.

The membrane establishes sovereignty.

The membrane should have sufficient visual prominence to communicate boundedness and protection.

Its thickness may vary for presentation purposes without implying a change in the strength of the Space's security protections.

### 4.3 I-Space membrane

In the I-Space experience, Trust Channels transect the membrane.

For the prototype, represent one Trust Channel for each We-Space in which the person participates.

Each Trust Channel is labeled with the associated We-Space name.

The Trust Channels provide visible affordances for entering those Spaces.

### 4.4 Entering a We-Space

Double-clicking a Trust Channel enters its associated We-Space.

The selected We-Space becomes the embodied Space.

Its membrane, initial focal Holon and configured Exploration Lens establish the new exploration context.

The transition should communicate a change in the Space I inhabit, not merely a change in the Holon I am inspecting.

### 4.5 We-Space membrane

For the initial prototype, the We-Space membrane is presented without Trust Channel transections.

This reinforces the experience of inhabiting a protected shared Space.

The absence of displayed Trust Channels is a presentation decision, not an assertion about the complete relationship structure of the We-Space.

### 4.6 Agent representation

Agents participating in a We-Space are represented as opaque cells.

Their representation communicates participation in the shared Space without exposing the interiors of their sovereign Spaces.

A cell may display:

- Agent name or contextual Persona name.
- Contextual Roles.
- Visible pores representing interaction affordances, where meaningful.

An Agent may play multiple Roles within a We-Space.

Double-clicking the representation of Me within a We-Space returns to my I-Space.

This is a Space transition rather than an ordinary recentering gesture.

## 5. Focal Holon

The center contains an individual focal Holon.

The focal Holon provides the starting point for contextual exploration.

Examples include:

- Me.
- An Agreement.
- A LifeCode.
- A Role.
- A Vocabulary.
- A Value.
- A Book.
- A Project.
- A Service.
- A Dancer.

The initial focal Holon is established by the exploration configuration.

Subsequent focal Holons are selected through navigation.

### 5.1 Recentring

Double-clicking an eligible Holon recenters the visualizer on that Holon.

Recentring changes:

- The focal Holon.
- The typed populations available on the inner ring.
- The instances available for subsequent disclosure on the middle ring.

Recentring preserves:

- The embodied Space.
- The active Exploration Lens.
- The orienting population and its spatial positions.

The newly centered Holon becomes the subject of the companion Node Inspector.

### 5.2 Recentring transition

Where practical, animate the selected Holon moving toward the center.

The inner ring transitions to reveal the typed populations associated with the new focal Holon.

The membrane and outer-ring population remain stationary.

The transition should convey movement of attention within a persistent Space.

## 6. Inner Ring — Typed Populations

The inner ring is a context-sensitive population selector embedded within the radial diagram.

It reveals the populations of Holons that can be explored from the focal Holon.

Each inner-ring element represents a **typed population**, rather than an individual domain Holon.

### 6.1 Derivation

Typed populations are derived from the navigable relationships sourced at the focal Holon and the target HolonTypes of those relationships.

Conceptually:

    Focal Holon
        + Navigable Relationship
        + Target HolonType
        = Contextual Typed Population

The inner ring is recalculated whenever the focal Holon changes.

It is not a general-purpose browser of all HolonTypes available within the Space.

### 6.2 Population identity

A typed population is more than a HolonType.

For example, a Roles population associated with an Agreement represents the Role instances related to that particular Agreement.

It does not represent every Role instance available within the Space.

Similarly, a Books population associated with a PersonAgent represents Books related to that particular PersonAgent through the relationship defining the population.

The underlying relationship determines population membership.

The target HolonType characterizes the population.

### 6.3 Population labels

Population labels should foreground the kinds of things the person can explore.

For example, with an Agreement centered, the inner ring might display:

- LifeCode.
- Roles.
- Services.
- Commitments.

Selecting Roles reveals individual Role Holons such as Steward, Contributor, Digital Assistant and Adopter.

The person is presented with the meaningful population rather than the technical name of the relationship through which it is reached.

### 6.4 Multiple populations of the same type

A focal Holon may participate in multiple relationships targeting the same HolonType.

For example:

| Population label | Target HolonType | Semantic basis |
|---|---|---|
| Authored Books | Book | Books authored by the focal Holon |
| Collected Books | Book | Books collected by the focal Holon |
| Recommended Books | Book | Books recommended by the focal Holon |

These populations should retain their distinct meanings.

Use a simple type-oriented label when the population is unambiguous and a qualified label when necessary to distinguish different populations of the same type.

The precise label-generation mechanism remains open.

### 6.5 Relationship discovery

The derivation of typed populations should reflect the navigable relationships available from the focal Holon, including applicable inverse relationships.

The prototype information model should explicitly represent these relationships.

The visualizer should derive its inner-ring populations from that information model rather than from Space-specific rendering logic.

### 6.6 Population selection

Single-clicking an inner-ring population selects it.

Selection:

- Visually identifies the selected population.
- Populates the middle ring with its constituent Holons.
- Updates the companion presentation.
- Reveals applicable connections between the middle-ring and outer-ring Holons.

The focal Holon and Exploration Lens remain unchanged.

Selecting a different population replaces the middle-ring population.

For initial prototyping, only one inner-ring population is selected at a time.

### 6.7 Population representation

Inner-ring elements should be visually distinguishable from individual Holon instances.

They may include:

- A human-readable population label.
- An optional instance count.
- A clear indication of selection state.

The representation should be compact enough to accommodate several available populations without competing visually with the actual Holons being explored.

The precise shape and styling should be explored through prototyping.

## 7. Middle Ring — Holon Instances

The middle ring displays the individual Holons belonging to the selected inner-ring population.

It is where the person encounters the actual things available for exploration.

### 7.1 Examples

| Focal Holon | Selected inner-ring population | Middle-ring instances |
|---|---|---|
| Agreement | Roles | Steward, Contributor, Digital Assistant, Adopter |
| LifeCode | Values | Compassion and Love, Truth-Seeking and Honesty |
| LifeCode | Goals | Regenerate Earth, Restore Ecosystem Health |
| Written Expressions | Books | Individual authored Books |
| Book | Authors | Individual PersonAgent Holons |
| Me | Dancers | Individual SoftwareAgent Holons |
| Me | Devices | Individual ComputeAgent Holons |

### 7.2 Inspection

Single-clicking a middle-ring Holon selects it for inspection.

The companion region presents the selected Holon using an appropriate Node Inspector.

If an Exploration Lens is active, the selected Holon's connections to the orienting population are highlighted.

The focal Holon and selected typed population remain unchanged.

### 7.3 Navigation

Double-clicking a middle-ring Holon recenters on that Holon.

Its navigable relationships determine the new inner-ring populations.

The Exploration Lens remains active.

### 7.4 Empty populations

A typed population may currently contain no instances.

The visualizer should communicate this state clearly.

An empty population is not equivalent to the absence of an applicable relationship.

### 7.5 Large populations

The middle ring should prioritize simultaneous recognizability of its displayed Holons.

When a population exceeds available spatial capacity:

- Display a meaningful subset.
- Indicate that additional instances exist.
- Provide access to the complete available population through the companion Collection Viewer.

The displayed subset must not be mistaken for the complete population.

The initial prototype should primarily use deliberately bounded populations.

## 8. Exploration Lens

### 8.1 Definition

An **Exploration Lens** establishes an orienting population through which a person examines interconnected information.

It provides a persistent frame of reference independent of the current focal Holon.

The outer ring is the spatial manifestation of an active Exploration Lens.

The semantic concept of an Exploration Lens is distinct from its particular radial presentation.

### 8.2 Human intention

The experience should distinguish three independent choices.

| Choice | Human intention | Spatial manifestation |
|---|---|---|
| Focal Holon | What am I exploring? | Center |
| Typed population | Which related things do I want to examine? | Inner and middle rings |
| Exploration Lens | In relation to what do I want to understand them? | Outer ring |

An Exploration Lens is therefore a choice of perspective rather than a technical visualization setting.

### 8.3 Optionality

An Exploration Lens is optional.

A person may explore a Space without an active lens.

When no lens is active:

- The outer ring is absent.
- The center, inner ring and middle ring remain available.
- Additional real estate may be allocated to the remaining rings.

Activating a lens enriches the experience with cross-population sensemaking.

Removing a lens returns the experience to contextual exploration.

Neither action changes the focal Holon.

## 9. Outer Ring — Orienting Population

The outer ring displays individual Holons belonging to the active Exploration Lens.

Its population is independently configured.

It is neither necessarily curated nor necessarily derived.

### 9.1 Population specification

An Exploration Lens specifies how its orienting population is determined.

Potential population specifications include:

| Population specification | Example |
|---|---|
| Explicitly selected Holons | Dimensions of My Life |
| Instances of a HolonType | Values stewarded within a Commons |
| Relationship-derived population | Members of Planet Project |
| Contextually derived population | Values adopted in My LifeCode |
| Classified population | Tags belonging to a particular TagSet |
| Filtered population | My currently active Goals |
| Query-derived population | Projects advancing regenerative Goals |
| Hybrid population | Selected Goals supplemented by dynamically identified Goals |

A population specification may combine multiple selection mechanisms.

The configuration may remain stable while its resulting population evolves.

For example, a Members lens may automatically include a newly admitted Member.

### 9.2 Independence

Recentring does not change the active Exploration Lens or its population specification.

Selecting a different inner-ring population does not change the Exploration Lens.

Inspecting a Holon does not change the Exploration Lens.

Changing the lens is a deliberate reframing action.

### 9.3 Spatial persistence

While a lens remains active, its constituent Holons should retain their positions.

This persistence enables the person to develop spatial familiarity with the orienting population.

When the population itself changes, the visualizer should preserve existing positions where practical.

### 9.4 Population suitability

An effective orienting population is generally:

- Meaningful as a conceptual frame of reference.
- Small enough for its members to remain simultaneously recognizable.
- Relatively stable.
- Richly connected to other information available within the Space.

The effectiveness of a lens depends on the patterns of interconnectedness it can reveal.

A small population is not necessarily a useful orienting population.

No universal numerical limit is established by this specification.

### 9.5 Holon interaction

Outer-ring Holons support the same instance-oriented gestures as middle-ring Holons.

Hovering reveals interconnectedness.

Clicking selects a Holon for inspection.

Double-clicking recenters on an eligible Holon.

Recentring on an outer-ring Holon does not remove it from the orienting population.

The active lens remains intact.

## 10. Choosing an Exploration Lens

### 10.1 Human-centered framing

The person should be invited to choose a meaningful perspective.

The experience should not require them to understand population specifications, relationship descriptors or query expressions.

A control labeled **Explore through…** provides an appropriate initial framing.

### 10.2 Illustrative I-Space lenses

| Exploration Lens | Orienting question |
|---|---|
| My Values | How does my life express what I value? |
| My Goals | How does what I do advance my aspirations? |
| My Principles | How do my choices reflect my guiding principles? |
| Dimensions of My Life | How are the different aspects of my life interconnected? |
| My Communities | How does my participation in communities relate to other aspects of my life? |
| My Vital Capitals | How do my activities sustain what I steward? |

### 10.3 Illustrative We-Space lenses

| Exploration Lens | Orienting question |
|---|---|
| Members | Who participates in the life of this Space? |
| Roles | How are responsibilities and capabilities distributed? |
| Shared Values | How does our collective activity express what we value? |
| Shared Goals | How does our collective activity advance our purpose? |
| Projects | How do different aspects of our activity contribute to our Projects? |
| Stewarded Memes | How does our work contribute to the knowledge we steward? |

Available lenses should be appropriate to the embodied Space and the information available within it.

### 10.4 Selecting an existing lens

Selecting an existing lens:

1. Activates its population specification.
2. Determines the constituent Holons.
3. Populates the outer ring.
4. Establishes their spatial positions.
5. Reveals applicable connections to the current middle-ring population.

The current focal Holon and selected typed population remain unchanged.

Selecting a different lens replaces the orienting population.

### 10.5 Removing a lens

A **Clear Lens** action removes the active orienting population.

The outer ring disappears.

The person continues exploring from their current focal Holon and selected typed population.

## 11. Discovering and Defining Exploration Lenses

### 11.1 Discovery through exploration

Ordinary contextual exploration provides a natural means of discovering potential Exploration Lenses.

A person may encounter a population that would provide a useful perspective for subsequent exploration.

For example:

1. Recenter on My LifeCode.
2. Select Values.
3. Examine the adopted Value Holons appearing on the middle ring.
4. Decide to explore other information in relation to these Values.

The person should be able to establish this population as their orienting frame directly.

### 11.2 Use as Exploration Lens

When a typed population is selected, offer an action:

**Use as Exploration Lens**

Invoking this action establishes the selected population as the active orienting population.

The transition should visually communicate the movement of the population outward into the outer ring.

The population is now independent of subsequent recentering and inner-ring selection.

The person can continue exploring while retaining this perspective.

### 11.3 Preserve the population specification

Promoting a population to an Exploration Lens should ordinarily preserve its semantic definition, not merely capture the currently visible instances.

For example, promoting the Values population associated with My LifeCode establishes a lens representing the Values adopted in My LifeCode.

If I subsequently adopt another Value, it can become part of that lens.

The population specification remains bound to its original source context even after I recenter on another Holon.

### 11.4 Defining a lens deliberately

More elaborate lens definition may eventually support:

- Selecting individual Holons.
- Selecting a collection.
- Selecting a HolonType.
- Selecting a TagSet.
- Selecting a saved query.
- Combining populations.
- Applying selection criteria.
- Refining an existing lens.

These mechanisms support intentional configuration without complicating the ordinary experience of selecting and using a lens.

A generalized lens editor is not required for the initial prototype.

### 11.5 Reusable lenses

A person may develop a repertoire of meaningful Exploration Lenses.

A lens may originate from:

- Visualizer configuration.
- Space-specific defaults.
- Collective experience.
- Personal preferences.
- A population discovered through exploration.

The possibility of persisting and reusing Exploration Lenses across sessions and Visualizers should be preserved.

The underlying persistence model is not prescribed by this specification.

## 12. Cross-Ring Sensemaking

The principal sensemaking capability of an active Exploration Lens is the visualization of relationships between the middle-ring and outer-ring populations.

These connections reveal how the things I am currently exploring relate to my chosen orienting frame.

### 12.1 Examples

| Middle-ring population | Outer-ring population | Pattern revealed |
|---|---|---|
| Roles | Members | Which Members play which Roles |
| Dancers | Dimensions of My Life | Which Dancers support which aspects of my life |
| Creative Expressions | Values | Which works express which Values |
| Projects | Goals | Which Projects advance which Goals |
| Activities | Vital Capitals | Which Activities sustain or affect which Capitals |
| Contributions | Stewarded Memes | Which Contributions relate to which Memes |
| Services | Members | Which Members offer or utilize which Services |

The relationships represented must be supported by the information model.

The visualizer must not infer semantic alignment merely from visual proximity, shared classification or common Space membership.

### 12.2 Connection presentation

Cross-ring connections should be visually subordinate to the Holons themselves until attention is directed toward them.

Subtle lines or curves provide an appropriate initial treatment.

Highlighted connections should become sufficiently prominent to reveal the pattern of interconnectedness.

The diagram should make relationships perceptible without overwhelming the person with technical detail.

### 12.3 Bidirectional attention

Hovering over a middle-ring Holon highlights:

- The hovered Holon.
- Related outer-ring Holons.
- Their connecting relationships.

Hovering over an outer-ring Holon highlights:

- The hovered Holon.
- Related middle-ring Holons.
- Their connecting relationships.

Unrelated Holons and connections become visually subdued while remaining perceptible.

This enables attention to move fluidly between the two populations.

### 12.4 Hover and persistent selection

Hovering is transient.

It reveals a relationship pattern without changing the companion inspector or navigation context.

Clicking establishes a persistent Holon selection.

The selected Holon's connections remain highlighted.

A subsequent hover may temporarily reveal a different pattern.

When the hover ends, the persistent selection's highlighting is restored.

### 12.5 Multiple relationships

Two Holons may participate in multiple relationships.

The visualization should preserve the semantic distinctions among those relationships.

For the prototype, an Exploration Lens configuration may specify which relationship types are relevant to the patterns being revealed.

A generalized mechanism for choosing or refining the relationships displayed remains open.

### 12.6 No connecting relationships

A middle-ring population may have no relationships to the active orienting population.

This is a legitimate exploration result.

The person can still inspect and recenter on its Holons.

The Exploration Lens remains active.

The lens provides a perspective through which information may be examined; it does not constrain which information can be explored.

## 13. Interaction Grammar

The interaction grammar distinguishes attention, inspection, navigation, population selection and reframing.

| Gesture | Subject | Effect |
|---|---|---|
| Hover | Middle-ring Holon | Reveal connections to orienting Holons |
| Hover | Outer-ring Holon | Reveal connections to middle-ring Holons |
| Click | Holon | Inspect and persistently highlight its connections |
| Click | Inner-ring typed population | Populate the middle ring |
| Double-click | Eligible Holon | Recenter |
| Double-click | Trust Channel | Enter the associated We-Space |
| Double-click | Me within a We-Space | Return to I-Space |
| Explore through… | Existing Exploration Lens | Activate or replace the orienting population |
| Use as Exploration Lens | Selected typed population | Establish that population as the orienting frame |
| Clear Lens | Active Exploration Lens | Remove the outer ring |
| Back / Forward | Navigation history | Revisit exploration contexts |
| Drag divider | Canvas allocation boundary | Reallocate visualizer real estate |

### 13.1 Attention

Hovering directs attention without changing what is being explored.

### 13.2 Inspection

Clicking reveals information about a selected Holon without changing the focal Holon.

### 13.3 Navigation

Double-clicking changes the focal Holon and its contextually available typed populations.

### 13.4 Population selection

Selecting an inner-ring population changes which related Holons are disclosed.

### 13.5 Reframing

Changing the Exploration Lens changes the perspective through which the disclosed Holons are examined.

### 13.6 Gesture compatibility

Single-click handling must preserve the interactive target sufficiently for double-click gestures to be recognized reliably.

A Holon's graphical representation and associated label should support consistent gestures.

Hover must not be essential to accessing information.

Persistent selection provides an equivalent means of revealing interconnectedness on devices without hover support.

Detailed touch interaction design remains open.

## 14. DAHN Experience Composition

### 14.1 Canvas Visualizer

The Anchored Radial Explorer participates in a dynamically composed DAHN experience.

The root Canvas Visualizer establishes the overall experience boundaries and allocates real estate to its contained Visualizers.

For initial prototyping, use a C-R composition:

    +--------------------------------+---------------------------+
    |                                |                           |
    |    Anchored Radial Explorer    |    Companion Visualizer   |
    |                                |                           |
    |          Circular              |        Rectangular        |
    |                                |                           |
    +--------------------------------+---------------------------+

The containing Visualizer owns spatial allocation.

The Anchored Radial Explorer adapts to the bounds allocated to it.

A contained Visualizer may request additional real estate from its containing Visualizer.

### 14.2 Elastic allocation

A draggable divider or equivalent slider enables continuous reallocation of space between the radial and companion regions.

Both Visualizers adapt their presentations to their available real estate.

Changing spatial allocation does not change the semantic exploration context.

### 14.3 Companion presentations

The companion region presents information appropriate to the current selection.

| Selection | Companion presentation |
|---|---|
| Individual Holon | Node Inspector |
| Typed population representing a single-valued relationship | Node Inspector or unpopulated relationship presentation |
| Typed population representing a multi-valued relationship | Collection Viewer |
| Trust Channel | Associated Trust Channel and Agreement information, where available |

The distinction between single-valued and multi-valued relationships is determined by declared maximum cardinality, not the current number of populated instances.

A multi-valued relationship containing one Holon remains multi-valued.

### 14.4 Side Peek

A Collection Viewer may disclose an individual collection member in a subordinate Node Inspector slot.

This permits inspection of individual members while retaining the collection and radial exploration context.

A Side Peek may persist as the selected collection member changes.

The containing Visualizer determines the real estate allocated to this subordinate slot.

Full Side Peek composition may be deferred until the primary radial experience has been validated.

### 14.5 Visualizer selection

The eventual DAHN implementation dynamically selects appropriate Visualizers to fulfill the relevant Visualizer Slots.

The HTML prototype may directly implement representative Node Inspector and Collection Viewer presentations.

The prototype should preserve the semantic separation among the radial explorer, companion presentations and containing Canvas Visualizer.

## 15. Complementary Discovery

The Anchored Radial Explorer reveals information reachable from its focal Holon.

Additional discovery mechanisms may be needed to locate information not readily reachable through the current exploration context.

Examples include:

- Search.
- Browsing populated HolonTypes.
- Browsing named collections.
- Accessing saved queries.
- Revisiting recently encountered Holons.

These capabilities may supply a new focal Holon or Exploration Lens.

They need not occupy positions within the radial diagram.

For initial prototyping, a lightweight discovery affordance outside the diagram is sufficient.

## 16. Default Exploration Configurations

A Space's initial exploration experience is established through configuration.

The configuration identifies:

- Initial focal Holon.
- Initial typed population selection, if any.
- Default Exploration Lens, if any.
- Additional available Exploration Lenses.
- Space-specific presentation characteristics.

The same Anchored Radial Explorer implementation should support different Space configurations.

## 17. Illustrative Prototype Information Model

### 17.1 Purpose

The prototype should employ a small but semantically rich information model that demonstrates the MAP's distinctive architectural and experiential qualities.

The information model should emphasize:

- Personal sovereignty.
- LifeCodes.
- Memetic alignment.
- Knowledge stewardship.
- Participation in shared Spaces.
- Creative expression.
- Dancers serving personally meaningful activities.

The model need not comprehensively represent any of these domains.

A few well-connected populations are more valuable than a large number of sparsely connected types.

### 17.2 Prototype Spaces

Concentrate the prototype on three interconnected Spaces.

| Space | Primary purpose |
|---|---|
| My I-Space | Personal sovereignty and agency |
| Planet Project | Collective participation and action |
| Planetary Values Commons | Knowledge stewardship and adoption |

Additional We-Spaces may appear as Trust Channels without requiring fully developed interiors.

The three fleshed-out Spaces should form a meaningful ecosystem.

### 17.3 Personal organizational Holons

The I-Space includes genuine organizational Holons representing different dimensions of my life.

| Organizational Holon | Organizing concern |
|---|---|
| My LifeCode | Values, Principles, Goals and Governance Model |
| My Relationships | Collaborators, communities and contexts of belonging |
| My Knowledge | Memes, research, learning and personal library |
| My Creative Expressions | Written, visual, musical and other expressions |
| My Vital Capitals | Durable forms of Meaningful Value I steward |
| My Services | Services I offer, acquire and utilize |
| My Activities | Projects, commitments and endeavors |
| My Dancers | Software Agents serving me |
| My Devices | Compute Agents comprising my personal cloud |

These Holons organize my information independently of the software capabilities I employ.

The I-Space is where my Dancers run and manage information on my behalf.

A Dancer may support multiple dimensions of my life.

A dimension of my life may be supported by multiple Dancers.

These cross-cutting relationships provide meaningful opportunities for anchored sensemaking.

The exact relationships connecting Me, the organizational Holons and their constituent information should be explicitly established in the prototype information model.

### 17.4 LifeCode

A LifeCode has four elements.

| Element | Purpose |
|---|---|
| Values | Enduring qualities and conditions we seek to embody and protect |
| Principles | Guiding heuristics that translate values into action |
| Goals | Concrete or emergent outcomes we seek to bring into being |
| Governance Model | Structures and processes through which commitments, decisions and relationships are held and evolved |

Each element draws upon a vocabulary.

Each vocabulary is stewarded within a Knowledge Commons.

A LifeCode expresses a particular adoption of meaning from these vocabularies.

The vocabulary and its adoption within a LifeCode have distinct stewardship contexts.

### 17.5 Illustrative LifeCode populations

| Element | Supporting vocabulary | Illustrative adopted Memes |
|---|---|---|
| Values | Planetary Values | Truth-Seeking and Honesty, Interconnectedness and Stewardship |
| Principles | Permaculture Design Principles | Integrate Rather Than Segregate |
| Goals | Regenerative Goals | Regenerate Earth |
| Governance Model | Governance Models | Sociocracy |

The vocabulary names and selections are illustrative prototype content.

### 17.6 Knowledge Commons

A Knowledge Commons is a We-Space established to steward a body of knowledge.

Its participants may play Roles including:

- Steward.
- Contributor.
- Digital Assistant.
- Adopter.

Its Agreement establishes the terms of participation and associated affordances.

The prototype should flesh out a Planetary Values Commons as a representative Stewarding Space.

### 17.7 Planetary Values vocabulary

The Planetary Values Commons stewards a Vocabulary containing Value Holons.

Use the following illustrative population:

- Truth-Seeking and Honesty.
- Compassion and Love.
- Interconnectedness and Stewardship.
- Sacred Regard for All Life.
- Equality and Human Dignity.
- Empowerment.
- Environmental and Cultural Sustainability.
- Cultural Transformation.

The prototype should include enough relationships among these Values, Members, Roles, Contributions and Creative Expressions to support meaningful exploration.

### 17.8 Knowledge stewardship and adoption

The Commons stewards the Vocabulary and its constituent Memes.

An adopting Agent stewards their own relationship to those Memes.

The Commons does not determine which Values an Agent adopts.

Adoption does not confer unilateral authority over the stewarded meaning of a Meme.

The information model should preserve this distinction.

### 17.9 Mirror Holons

Every Holon has exactly one Home Space.

Externally stewarded information may be represented within another Space through locally resident Mirror Holons.

For example, a Value stewarded in the Planetary Values Commons may be represented by a Mirror Holon in my I-Space and another Mirror Holon in Planet Project.

Each Space retains its own relationships to its local representation.

The prototype should distinguish:

- The stewarded source Holon.
- Its local Mirror Holon.
- Local relationships expressing adoption, alignment or use.

Inspecting a Mirror Holon may reveal its provenance and stewarding context.

Entering its stewarding Space is a separate Space transition through an available Trust Channel.

### 17.10 Creative expressions

My Creative Expressions may include organizational Holons for:

- Written Expressions.
- Visual Expressions.
- Musical Expressions.

Written Expressions may include Books, Essays, Poems and Blog Posts.

Retain a small population of Books as an intuitive exploration domain.

Me should be an author or co-author of at least one Book.

Books may express Memes adopted in my LifeCode.

The same Book may be reachable through My Creative Expressions, My Knowledge and its relationships to Authors and Memes.

These are multiple meaningful paths to the same Holon.

### 17.11 Collective participation

Planet Project provides an illustrative collective-action We-Space.

Its information should include:

- Agreement.
- Shared LifeCode.
- Roles.
- Members.
- Projects.
- Services.
- Commitments.

Its LifeCode may adopt some of the same externally stewarded Memes as my personal LifeCode.

Its Projects may advance Goals or express Values.

Its Members may play multiple Roles and participate in multiple Projects.

These relationships provide meaningful patterns for exploration through different lenses.

### 17.12 Semantic continuity across Spaces

The prototype should demonstrate semantic continuity without compromising the distinction among sovereign Spaces.

For example:

- The Planetary Values Commons stewards Interconnectedness and Stewardship.
- My LifeCode adopts that Value through a local Mirror Holon.
- A Book I author expresses that Value.
- Planet Project adopts the same Value through its own local Mirror Holon.
- A Planet Project initiative embodies that Value.

These connections provide personally and collectively meaningful exploration opportunities.

They do not imply that the private interiors of the participating Spaces are mutually visible.

## 18. Illustrative Space Configurations

### 18.1 My I-Space

| Spatial element | Proposed initial configuration |
|---|---|
| Center | Me |
| Inner ring | Typed populations derived from Me's navigable relationships |
| Middle ring | Instances of the selected typed population |
| Outer ring | Optional Exploration Lens |
| Membrane | Trust Channels to my We-Spaces |

Candidate initial lenses include:

- Dimensions of My Life.
- My Values.
- My Goals.

The choice of initial lens should be informed by the experience we want the opening presentation to convey.

For example, Dimensions of My Life provides a useful frame for examining how my Dancers support my life.

My Values provides a useful frame for examining how my activities and expressions reflect my LifeCode.

The final default lens and initial typed population remain open design decisions.

### 18.2 Planet Project

| Spatial element | Proposed initial configuration |
|---|---|
| Center | Agreement |
| Inner ring | Typed populations derived from the Agreement |
| Middle ring | Instances of the selected typed population |
| Outer ring | Members |
| Membrane | Planet Project boundary |

Alternative lenses may include:

- Shared Values.
- Shared Goals.
- Projects.

Members provides a particularly meaningful initial orienting population because a We-Space is a context within which Agents interact.

### 18.3 Planetary Values Commons

| Spatial element | Proposed initial configuration |
|---|---|
| Center | Agreement |
| Inner ring | Typed populations derived from the Agreement |
| Middle ring | Instances of the selected typed population |
| Outer ring | Members |
| Membrane | Commons boundary |

Alternative lenses may include:

- Stewarded Values.
- Roles.
- Shared Goals.

Members provides a participation-oriented perspective.

Stewarded Values provides a knowledge-oriented perspective.

The person can move between these perspectives without changing the embodied Space.

## 19. Representative Experience Journeys

### 19.1 Explore how my Dancers serve my life

**Starting configuration**

- Me is centered.
- Dimensions of My Life is the active Exploration Lens.
- The inner ring displays the typed populations reachable from Me.

**Journey**

1. Select Dancers.
2. Individual Dancer Holons appear on the middle ring.
3. Hover over a Dancer.
4. Highlight the dimensions of my life supported by that Dancer.
5. Hover over My Knowledge on the outer ring.
6. Highlight the Dancers supporting My Knowledge.
7. Click a Dancer to inspect it.
8. Double-click the Dancer to explore its related populations.

The orienting dimensions of my life remain stationary throughout.

**Experiential insight**

My Dancers serve my life. They do not partition my life into application-specific silos.

### 19.2 Discover an Exploration Lens through my LifeCode

**Starting configuration**

- My I-Space is embodied.
- No Exploration Lens is required.

**Journey**

1. Navigate to My LifeCode.
2. Recenter on it.
3. Select Values.
4. Individual adopted Values appear on the middle ring.
5. Inspect the population.
6. Invoke Use as Exploration Lens.
7. The Values become the orienting population.
8. Navigate to another aspect of my life.

The adopted Values remain visible as the perspective through which subsequent information is examined.

**Experiential insight**

I can discover and establish a meaningful perspective through ordinary exploration.

### 19.3 Explore memetic alignment

**Starting configuration**

- My Values is the active Exploration Lens.

**Journey**

1. Navigate to My Creative Expressions.
2. Navigate to Written Expressions.
3. Select Books.
4. Individual Books appear on the middle ring.
5. Hover over a Book.
6. Highlight the Values expressed by that Book.
7. Hover over a Value.
8. Highlight the displayed Books expressing that Value.
9. Inspect a Book or recenter on it.

**Experiential insight**

I can examine the relationship between what I create and what I value.

### 19.4 Explore participation in a Knowledge Commons

**Starting configuration**

- My I-Space is embodied.

**Journey**

1. Double-click the Planetary Values Commons Trust Channel.
2. Enter the Commons.
3. Agreement becomes the focal Holon.
4. Members populate the outer ring.
5. Select Roles.
6. Steward, Contributor, Digital Assistant and Adopter appear on the middle ring.
7. Hover over Contributor.
8. Highlight the Members playing that Role.
9. Hover over a Member.
10. Highlight the Roles played by that Member.
11. Click Contributor to inspect its purpose.
12. Double-click Contributor to explore its related populations.

Members retain their positions throughout.

**Experiential insight**

I can understand the distribution of participation and responsibility within a shared Space.

### 19.5 Reframe around stewarded knowledge

**Starting configuration**

- Planetary Values Commons is embodied.
- Members is the active Exploration Lens.

**Journey**

1. Choose Stewarded Values from Explore through…
2. The outer ring is repopulated with the Values stewarded by the Commons.
3. Navigate to a Holon exposing Contributions or Creative Expressions.
4. Select the relevant typed population.
5. Hover over an individual Contribution.
6. Highlight the Values to which it relates.
7. Hover over a Value.
8. Highlight the displayed Contributions relating to that Value.

**Experiential insight**

The same Space can be understood through different orienting perspectives.

### 19.6 Explore collective action

**Starting configuration**

- Planet Project is embodied.
- Agreement is centered.
- Members is the active Exploration Lens.

**Journey**

1. Select Projects.
2. Individual Projects appear on the middle ring.
3. Hover over a Project.
4. Highlight its participating Members.
5. Double-click the Project.
6. Explore its related populations.
7. Change the Exploration Lens to Shared Goals.
8. Examine Activities or Commitments in relation to those Goals.

**Experiential insight**

I can move between understanding who participates and understanding what our collective activity seeks to accomplish.

### 19.7 Explore without an orienting frame

**Journey**

1. Clear the active Exploration Lens.
2. Continue exploring the current focal Holon.
3. Select another typed population.
4. Inspect its instances.
5. Recenter on an interesting Holon.
6. Continue contextual exploration.
7. Establish another Exploration Lens when a useful population is discovered.

**Experiential insight**

An orienting frame is available when useful, rather than imposed on every exploration activity.

### 19.8 Return to my I-Space

**Journey**

1. Locate Me within the embodied We-Space.
2. Double-click Me.
3. Return to my I-Space.
4. Restore its membrane and Trust Channels.
5. Resume the personal exploration experience.

The exact restoration of prior exploration state remains a design decision.

## 20. Visual Design Principles

### 20.1 Convey wholeness

The circular geometry communicates that information participates in a coherent whole.

The membrane communicates sovereignty.

The Exploration Lens, when active, communicates conceptual orientation.

### 20.2 Distinguish populations from instances

Inner-ring typed populations must be visually distinguishable from individual Holons.

Middle-ring and outer-ring Holons should share a consistent instance-oriented visual vocabulary.

The distinction should be apparent without requiring the person to understand the MAP type system.

### 20.3 Emphasize meaningful connections

The presentation should make cross-ring interconnectedness easy to perceive.

Connections should become prominent in response to attention.

The complete diagram should remain recognizable when attention is directed toward a subset of its Holons.

### 20.4 Preserve spatial familiarity

Changes in hover, selection and companion inspection should not rearrange the diagram.

Recentring should preserve the membrane and orienting population.

Changing the Exploration Lens should produce a deliberate and recognizable spatial transition.

### 20.5 Adaptive geometry

Ring radii, node sizes, spacing and typography should respond to available real estate and population size.

The absence of an Exploration Lens provides an opportunity to allocate more real estate to contextual exploration.

The visualizer should not shrink Holons and labels indefinitely to accommodate large populations.

### 20.6 Visual restraint

Avoid unnecessary controls and visual clutter.

Prioritize:

- Recognizable Holon labels.
- Clear distinction among spatial roles.
- Legible typed population selectors.
- Prominent membrane geometry.
- Meaningful patterns of interconnectedness.
- Predictable spatial behavior.

## 21. Prototype State

The prototype should maintain explicit state for the independent concerns governing the experience.

| State | Responsibility |
|---|---|
| Embodied Space | Current sovereign context |
| Focal Holon | Starting point for contextual exploration |
| Available typed populations | Populations derived from the focal Holon |
| Selected typed population | Determines the middle-ring population |
| Middle-ring population | Currently disclosed Holon instances |
| Active Exploration Lens | Optional orienting perspective |
| Orienting population specification | Determines outer-ring membership |
| Orienting population | Current outer-ring Holon instances |
| Orienting population positions | Preserves spatial familiarity |
| Selected Holon | Persistent inspection and highlighting |
| Hovered Holon | Transient attention |
| Companion presentation | Current inspection context |
| Canvas allocation | Available spatial bounds |
| Navigation history | Previously encountered exploration contexts |

### 21.1 State independence

The following invariants should be preserved:

- Hover does not change navigation state.
- Inspection does not implicitly recenter.
- Population selection does not change the focal Holon.
- Recentring does not change the active Exploration Lens.
- Lens selection does not change the focal Holon.
- Lens removal does not terminate contextual exploration.
- Spatial allocation does not change semantic exploration state.
- Space transitions establish a new embodied context.

### 21.2 Population derivation

The visualizer derives its populations from the information model and exploration state.

Conceptually:

    Inner ring =
        typed populations derived from
        navigable relationships of focal Holon

    Middle ring =
        Holon instances belonging to
        selected typed population

    Outer ring =
        Holon instances satisfying
        active Exploration Lens specification

    Cross-ring connections =
        applicable relationships between
        middle-ring and outer-ring Holons

If no Exploration Lens is active, the outer-ring population and cross-ring connections are absent.

## 22. HTML Prototyping Guidance

### 22.1 Explicit information model

Represent the illustrative information model independently of the visual presentation.

At minimum, distinguish:

- Holon identity.
- HolonType.
- Home Space.
- Holon properties.
- Relationship descriptors.
- Relationship instances.
- Declared relationship cardinality.
- Mirror Holon provenance.
- Space participation.

The visualizer should derive its behavior from this information.

### 22.2 Explicit population specifications

Represent typed populations and Exploration Lens specifications independently of their graphical representations.

A contextual typed population should retain enough information to determine its membership from its source context.

An Exploration Lens should retain enough information to determine its orienting population independently of the current focal Holon.

This separation supports the promotion of a contextual population into an Exploration Lens.

### 22.3 Stable Holon identities

A Holon may be represented in multiple spatial positions or companion presentations.

All representations should retain a common underlying identity.

For example, recentering on a Holon belonging to the active Exploration Lens does not remove that Holon from the orienting population.

### 22.4 Shared visualizer implementation

Use one radial rendering and interaction implementation across the prototype Spaces.

Represent differences through information and exploration configuration.

The prototype should demonstrate that the interaction grammar generalizes across personal organization, collective participation and knowledge stewardship.

### 22.5 Prototype scope

The HTML prototype should be sufficiently interactive to evaluate:

- Space embodiment.
- Context-sensitive typed population selection.
- Holon inspection.
- Recentring.
- Optional orienting populations.
- Exploration Lens selection.
- Promotion of a contextual population to an Exploration Lens.
- Bidirectional cross-ring highlighting.
- Elastic spatial allocation.

The purpose is to validate the experience before establishing production implementation contracts.

## 23. Acceptance Criteria

### 23.1 Spatial semantics

- [ ] The center contains an individual focal Holon.
- [ ] The inner ring contains contextually derived typed populations.
- [ ] Inner-ring population labels foreground target HolonTypes and meaningful population distinctions.
- [ ] Selecting an inner-ring population reveals its constituent Holons on the middle ring.
- [ ] The outer ring, when present, contains individual orienting Holons.
- [ ] The membrane establishes the embodied Space.

### 23.2 Contextual exploration

- [ ] Selecting a typed population does not change the focal Holon.
- [ ] Selecting another typed population replaces the middle-ring population.
- [ ] Clicking a Holon inspects it without recentering.
- [ ] Double-clicking an eligible Holon recenters on it.
- [ ] Recentring derives a new set of contextually available typed populations.
- [ ] Single-click and double-click gestures operate reliably.

### 23.3 Exploration Lenses

- [ ] Contextual exploration works without an active Exploration Lens.
- [ ] The person can select an existing Exploration Lens.
- [ ] Activating a lens establishes its orienting population.
- [ ] Recentring preserves the active lens and its population positions.
- [ ] Changing the lens preserves the focal Holon and selected typed population.
- [ ] A selected contextual population can be promoted to an Exploration Lens.
- [ ] The promoted lens retains its source population specification.
- [ ] Clearing the lens removes the outer ring without disrupting contextual exploration.

### 23.4 Relational sensemaking

- [ ] Hovering over a middle-ring Holon highlights related orienting Holons.
- [ ] Hovering over an orienting Holon highlights related middle-ring Holons.
- [ ] Connections reflect relationships represented in the information model.
- [ ] Hover does not change the companion inspector.
- [ ] Persistent selection survives transient hover.
- [ ] Navigation remains possible when no cross-ring relationships exist.

### 23.5 Space embodiment

- [ ] I-Space Trust Channels are visible as membrane transections.
- [ ] Double-clicking a Trust Channel enters the associated We-Space.
- [ ] Each embodied Space establishes its own exploration configuration.
- [ ] We-Space Members are represented as opaque cells.
- [ ] Double-clicking Me within a We-Space returns to I-Space.
- [ ] Mirror Holons preserve the distinction between local representation and external stewardship.

### 23.6 Composition

- [ ] Individual Holon selection invokes an appropriate Node Inspector presentation.
- [ ] Typed population selection invokes an appropriate companion presentation.
- [ ] The Canvas Visualizer supports elastic spatial allocation.
- [ ] Spatial allocation changes preserve semantic exploration state.

### 23.7 Information model

- [ ] The I-Space contains meaningful personal organizational Holons.
- [ ] LifeCodes expose Values, Principles, Goals and Governance Model.
- [ ] LifeCode elements draw upon stewarded vocabularies.
- [ ] The Planetary Values Commons supports meaningful stewardship and participation journeys.
- [ ] Planet Project supports meaningful collective-action journeys.
- [ ] Creative Expressions connect personally authored works to Memes.
- [ ] Dancers support multiple dimensions of personal life.
- [ ] The prototype demonstrates semantic continuity across sovereign Spaces.
- [ ] All fleshed-out Spaces use the same radial exploration implementation.

## 24. Open Design Decisions

The following decisions should be resolved through experience design and prototyping rather than silently determined by implementation convenience.

### 24.1 Initial I-Space configuration

Determine:

- Which typed populations should be reachable directly from Me.
- How the personal organizational Holons are typed and related.
- Whether an Exploration Lens should be active initially.
- Which lens provides the most meaningful opening perspective.
- Whether an initial typed population should already be selected.

### 24.2 Population selection following recentering

Determine whether recentering should:

- Leave the middle ring empty until a population is selected.
- Automatically select a configured default population.
- Preserve a semantically equivalent selection where available.

### 24.3 Population labels

Determine how human-friendly labels are established for typed populations, particularly when:

- Multiple relationships target the same HolonType.
- A relationship targets a supertype with heterogeneous subtype instances.
- A population contains at most one instance.
- The same target type has different contextual meanings.

### 24.4 Exploration Lens promotion

Determine whether promoting a middle-ring population should:

- Retain that population on the middle ring as well.
- Clear the middle ring.
- Establish a different initial middle-ring selection.

The promotion must preserve the semantic population definition regardless of its immediate visual treatment.

### 24.5 Lens persistence

Determine how Exploration Lenses are:

- Named.
- Saved.
- Shared.
- Refined.
- Restored.
- Associated with particular Spaces or Visualizers.

The possibility of a reusable semantic Exploration Lens concept is preserved without prescribing a corresponding HolonType.

### 24.6 Dynamic population refresh

Determine when dynamically derived orienting populations should be refreshed.

Consider how additions and removals can be communicated while preserving spatial familiarity.

### 24.7 Cross-ring relationship selection

Determine whether an Exploration Lens should specify:

- Only its orienting population.
- Both its orienting population and relevant relationship types.
- Additional rules governing which connections are meaningful for the intended perspective.

### 24.8 Population capacity

Determine empirically which population sizes, label lengths and ring geometries remain effective across available display dimensions.

The management of large orienting populations requires particular care because their value depends on simultaneous recognizability and spatial persistence.

### 24.9 Navigation history

Determine which changes constitute navigation history events.

Determine whether returning to a previously embodied Space restores its prior focal Holon, selected population and active Exploration Lens.

### 24.10 Visual representation

Determine the most effective visual treatments for:

- Typed population selectors.
- Individual Holons.
- Opaque Agent cells.
- Cross-ring connections.
- Active selection.
- Population promotion.
- Recentring transitions.
- Optional-ring geometry.

## 25. Deferred Architectural Decisions

This specification characterizes the interaction experience and provides guidance for HTML prototyping.

It does not establish production contracts for:

- Visualizer Kinds and Slots.
- Exploration Lens persistence.
- Authoritative MAP type descriptors.
- Dynamic Visualizer selection.
- Collective and personal preference resolution.
- Generalized population specification editing.
- Large-population management.
- Production security enforcement.
- Full Rust implementation.

The illustrative information model has not been reconciled against authoritative MAP type descriptors.

The proposed population-label qualification mechanism, persistent selection behavior, live population refresh, and default Space configurations remain working design assumptions.

These should be validated through the experience before being formalized architecturally.

## 26. Design Summary

The Anchored Radial Explorer combines contextual navigation with optional, independently configured perspectives for relational sensemaking.

Its spatial grammar expresses six complementary responsibilities:

**The membrane establishes where I am.**

**The focal Holon establishes what I am exploring.**

**The inner ring reveals which related populations I can explore.**

**The middle ring reveals the individual Holons belonging to the selected population.**

**The optional outer ring establishes the perspective through which I am examining them.**

**The connections reveal their interconnectedness.**

Through these elements, the person can move fluidly among the Holons of a sovereign Space, discover meaningful relationships, and examine their information through perspectives they can choose, discover and evolve.