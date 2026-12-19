# The MAP Participation Pattern and Computed Relationships

Status: future domain-modeling concept. SmartLinks are the chosen core design for
ordered relationships and duplicate-allowing collections under the
[relationship constraints specification](relationship-constraints-design-spec.md#core-occurrence-representation).
This document retains the evaluated membership-holon alternative and its
ergonomics for future domain use; it does not replace that core design or block
the [RC1–RC3 implementation plan](../architecture/relationship-collections-impl-plan.md#chosen-core-design-and-future-domain-modeling).

## 1. Overview

MAP's foundational graph model distinguishes between two fundamental constructs:

- **Holons** — independently identifiable entities that can have properties, relationships, and affordances.
- **Relationships** — typed, directional connections between holons.

Associative domain properties and relationships belong on holons. MAP makes a
deliberate bounded exception for system-defined occurrence identity and ordering
on SmartLinks: OccurrenceId supports ordered or duplicate-allowing collections,
and SequencePosition supports order. This does not authorize general
application-authored properties or relationships on relationships. When richer
domain semantics are required, those semantics are expressed through holons.

This distinction preserves ontological minimalism, but it raises two important design questions:

1. Can we establish a reusable modeling pattern for relationships that require richer semantics than a simple connection?
2. Can we expose those richer structures through simplified navigation and visualization without compromising their underlying semantic integrity?

The **Participation Pattern** addresses the first question. **Computed Relationships** address the second.

These are complementary but independently useful capabilities.

They can improve the ergonomics of intersection-holon models through typed
authoring templates, transparent computed navigation, supporting context and
reusable operations. Intersection holons remain representable without this future
machinery; its value is making such models consistently discoverable and usable.

# Part I — The Participation Pattern

## 2. Motivation

Many relationships encountered in social, economic, ecological, and governance systems represent more than simple connections between entities.

Consider marriage.

A marriage may have:

- A commencement date.
- A termination date.
- A status.
- A wedding venue.
- A marriage certificate.
- A set of agreements.
- Participants who identify with particular spousal roles.

None of these characteristics belongs exclusively to either participant. They characterize the marriage itself or a particular participant's involvement in that marriage.

Representing marriage as a simple `MarriedTo` relationship between two Person holons cannot adequately capture these semantics.

Instead, Marriage becomes a holon in its own right, and the involvement of each person in that marriage is represented by another holon.

This is an example of the Participation Pattern.

## 3. The Core Abstraction

The Participation Pattern separates three distinct concepts:

| Concept | Meaning | Marriage Example |
|---|---|---|
| Participation | A shared context within which one or more holons participate | A particular marriage |
| ParticipantRole | The contextual involvement of a particular holon in a Participation | Sam's involvement in that marriage |
| Participant | The holon playing that role | Sam |

Conceptually:

    (Participation)
          |
          | HasParticipantRole
          v
    (ParticipantRole)
          |
          | PlayedBy
          v
    (Participant)

This separation establishes three distinct locations for information:

- Information about the shared context belongs to the Participation.
- Information about a participant's involvement in that context belongs to the ParticipantRole.
- Information about the participant independently of that context belongs to the participating holon.

This is an important modeling distinction.

For example, being a husband is not necessarily an intrinsic characteristic of a Person. It describes a role that a Person plays within a particular marriage.

A Person may play different roles in different Participations, and those roles may change independently of the Person's other characteristics.

## 4. A Schema Template Pattern

Participation, ParticipantRole, and Participant name conceptual roles in a reusable
schema-authoring pattern. The initial proposal does not introduce mandatory Core
Participation or ParticipantRole types. A pattern application emits concrete,
domain-owned holon and relationship descriptors with explicit endpoint types.
It does not require a new TDL template syntax or compiler feature: a documented
recipe is sufficient initially, with generation tooling an optional convenience.

### 4.1 Context and contextual involvement

A context type such as Marriage and a role type such as SpousalRole are independent
concrete definitions. They may extend appropriate existing semantic supertypes,
but applying this pattern does not itself consume their Extends relationships.
The participant, such as Person, also retains its existing hierarchy.

Properties of the shared context belong on the context holon. Properties of one
participant's involvement belong on its role holon. Neither belongs on a SmartLink.
Domain schemas declare concrete endpoint restrictions directly; for example,
SpousalRole.PlayedBy targets Person and TrackMembership.PlayedBy targets Song.
Neither declaration refines an inherited generic PlayedBy member.

### 4.2 Reusable role designations

A reusable RelationshipRole definition remains optional. A schema may use a role
designation property or reference a domain-owned role-definition holon when its
requirements justify independent identity. No common role-definition type is
required merely to instantiate the pattern.

### 4.3 Template parameters and relationship directions

A template identifies the context/source type, contextual-role/membership type,
participant type, relationship names, directional policies, properties and
applicable constraints. Each association has one declared direction and its
materialized inverse; those directions are parameters with lifecycle consequences,
not two independently writable associations.

For the ordered-membership application, the declared directions are:

| Declared relationship | Source | Target | Inverse |
|---|---|---|---|
| TrackMemberships | Playlist | TrackMembership | MembershipInPlaylist |
| PlayedBy | TrackMembership | Song | SongMemberships |

Playlist is the existing source and supplies the context. No separate
collection-context holon is required for this example. Each membership version
selects exactly one exact Song version; source versions explicitly select exact
membership versions. An unchanged membership can be selected by several versions
of the same source. One logical source/relationship scope is therefore distinct
from an exact inverse maximum of one, and requires its own consistency contract.

A separate context holon is justified only when the collection requires independent
identity, sharing, properties or lifecycle. Introducing it is not necessary to
avoid relationship metadata and does not by itself solve source versioning.

### 4.4 Why the initial pattern does not use inherited generic members

DS-CONTRACT-001 deliberately defers narrowing inherited member endpoints and
other member refinements; DS-CONTRACT-002 rejects a competing same-named member.
A generic ParticipantRole.PlayedBy targeting Holon cannot currently be narrowed
to Song by TrackMembership. The template avoids that dependency by declaring
concrete contracts instead of inheriting and redeclaring broad members.

The pattern's reuse is structural and operational, not proof of a common subtype.
Runtime machinery discovers explicit descriptor bindings rather than inferring
meaning from type names or requiring extends ParticipantRole.

## 5. Reusing Runtime Machinery Declaratively

A template application emits three connected products:

- Concrete authoritative types, relationship pairs and properties.
- A ComputedRelationshipType and an ordinary query exposing the public view.
- Ordinary Command affordance binding instances selecting shared mutation
  Commands, plus a static OrderedMembershipBinding identifying the backing structure.

For ordered membership, the binding references the logical computed relationship,
backing membership relationship, participant relationship and position property.
Endpoint types are derived from those concrete descriptors. Logical duplicate,
ordering and definitional policies are read from the logical contract; the backing
collection may independently be an unordered set of distinct membership holons.
Consistency checks must reconcile these contracts without duplicating policy data.

Computed reads need not interpret OrderedMembershipBinding. Their ordinary query
names the actual relationships and position property. The binding configures
shared mutation Commands; it does not imply an inverse query or a special
ordered-membership projection operator.

The independent [Command Affordance Bindings capability](command-affordance-bindings-concept.md)
owns configured discovery and delegation. Participation consumes it rather than
introducing a new domain Command type for every configured use. Its reusable
OrderedMembershipAffordance type adds a typed UsesMembershipBinding relationship;
Playlist supplies ordinary instances for AddTracks, InsertTrack, MoveTrack and
RemoveTrack. Each instance selects a shared Command, fixed membership configuration,
source type and contextual name. Domain-specific native code is not required.

The general capability has no Participation or Query dependency. The ordered
adapter depends on both capabilities. The existing CommandAffordedBy/AffordsCommand
pair remains the direct Command-descriptor path. Configured bindings use their
own AffordedOn/AffordsConfiguredCommand pair; ordinary binding holons are not
inserted into the existing Command-descriptor collection. Discovery, effective
inheritance and invocation changes are specified by the separate concept.

### 5.1 Domain-specific role types

Create a concrete role type when contextual involvement has its own structure,
validation or affordances. Reuse a compatible domain-owned role type where the
same concrete contract suffices. There is no requirement for a generic concrete
Core ParticipantRole or a specialized subtype for every application.

### 5.2 Role designations and types

A role designation answers what role a participant plays in this context. A role
type specifies structural and behavioral requirements. Husband and Wife can be
instance designations of SpousalRole without becoming separate HolonTypes.

### 5.3 Version-bound ordered membership

A definitional reorder creates a source successor and successors only for changed
membership holons. Unchanged membership versions are reusable. Each source version
retains exact outgoing selections; projection must not resolve a membership
independently to its latest successor and thereby change historical source order.
Non-definitional edits and numeric-only relabeling still require controlled
mutation semantics; moving a property onto a holon does not automatically establish
those lifecycle distinctions. This document does not claim they are implemented.

### 5.4 On-demand renormalization for membership holons

This policy applies to the future membership-holon application explored here. It
does not impose a new maintenance restriction on the chosen SmartLink core design.

Renormalization is prepared only as part of an accepted insertion or semantic move
whose destination cannot receive a valid position. The pending occurrence
participates in the final redistribution. Deletion does not compact survivors;
an already-satisfied move or idempotent addition does not relabel memberships.
A saved collection with small gaps remains unchanged until an edit needs space.

For a definitional collection, the requested semantic edit already requires a
source successor. That successor selects new versions of existing membership
holons only where their positions change, together with any new membership and
unchanged exact membership versions. The predecessor source retains its original
selections and order. Redistributing positions is part of this one prepared edit;
it does not create another source successor or intermediate membership versions
merely to represent successive planning steps.

For a non-definitional collection, changed memberships likewise receive successor
versions, but their exact selections are replaced through graph-only updates to
the existing source. Numeric properties on saved membership holons are not mutated
in place. Unchanged positions preserve their exact membership selections.

Standalone renormalization of a saved definitional collection is not an operation
of this design. Selecting a membership successor changes an exact relationship
target; ordinary IsDefinitional semantics would therefore require a source
successor even when the projected participants and order remain equal. The design
does not introduce an internal maintenance bypass or a representation-equivalence
exemption to that rule. Purely numeric maintenance is accommodated inside an
already-required semantic edit, not by modifying a historical source's selections.

The proposed gap-based assignment, local neighborhood search, stride and
SafeInteger capacity rules remain applicable to the position property. Only
actual final position changes create membership successors. Capacity failure
must be identified during preparation before affected writes, under the existing
Commit outcome and retry contracts. These rules do not claim that the backing
holon implementation has been delivered.

### 5.5 Evaluated costs and intended use

SmartLinks are preferred for core ordering and duplicates because membership
holons add persistence and runtime work. The alternative remains useful when the
association or a participant's involvement has genuine domain properties,
relationships, identity, lifecycle or affordances.

| Concern | Chosen SmartLink core representation | Future membership-holon application |
| --- | --- | --- |
| Occurrence identity | Scoped OccurrenceId on the link | Supporting holon identity, with scoped version continuity; no additional OccurrenceId property is inherently required |
| Ordering | Authoritative position on the link | Ordinary position property on the membership |
| Duplicate targets | Distinct scoped occurrences | Distinct membership holons selecting the same participant |
| Initial structure | One declared pair per occurrence | A membership record and two relationship pairs per occurrence, plus normal typing/ownership |
| Graph-only position change | Replace the changed forward link; retain an unchanged inverse | Publish a membership successor, replace its source-selection pair and publish its supporting target/ancestry relationships |
| Definitional edit | Publish a source successor and its outgoing links | Also publish successors of changed memberships; reuse unchanged versions |
| Cold navigation | One source bucket carries target references and position metadata | Read source memberships, obtain positions and follow each participant relationship |
| Runtime occurrence context | Conditional aligned occurrence IDs | Per-result supporting membership and source context in projected views |
| Query work | Direct collection materialization and ordering | Ordinary query stages with context propagation and intermediate results |

For n memberships, the unbatched cold membership-holon path can require one
source bucket, up to n membership-record reads and n participant relationship
buckets. Target-property caches can avoid record reads for positions, but do not
automatically supply relationship targets. These are logical read requirements,
not fixed network-call counts or measured latency multipliers. Song/domain target
records can remain unhydrated in both designs until their content is needed.

Exact membership versions can share cached content across source versions.
However, warm backing caches do not automatically eliminate query execution,
sorting or supporting-context allocation. The current Query engine materializes
expression results; it does not promise a fused streaming pipeline. A future
computed-result cache needs explicit scope, freshness and dependency contracts.
Query context must remain correlated per occurrence through cloning, sorting,
filtering and wire projection, including repeated equal targets.

These structural costs explain the core representation choice. No benchmark or
implemented performance improvement is claimed. Participation is a future
ergonomic capability for richer domain models, not the compulsory encoding of
every ordered or duplicate-allowing relationship.

## 6. Example: Marriage

Consider the following scenario:

- Sam married Mary.
- Sam and Mary subsequently divorced.
- Sam later married John.
- Both Sam and John identify as husbands within their marriage.

### 6.1 Type Definitions

The Marriage Schema introduces:

| HolonType | Pattern role | Purpose |
|---|---|---|
| `Marriage` | Context | Represents a particular marriage |
| `SpousalRole` | Contextual involvement | Represents a person's involvement in a particular marriage |
| `Person` | Participant; existing semantic hierarchy | Represents a person independently of marital involvement |

Person does not need to change its inheritance hierarchy.

Marriage introduces properties and relationships such as:

- MarriageDate
- TerminationDate
- MarriageStatus
- MarriageCertificate
- WeddingVenue

SpousalRole may introduce:

- SpousalRoleDesignation
- Participant-specific commitments
- Other characteristics of that person's involvement in the marriage

The template assigns Marriage the context role and SpousalRole the contextual
involvement role. These assignments are authoring roles, not Extends edges.

### 6.2 Instance Structure

Sam and Mary's former marriage:

    (Sam)
       |
       | PlaysRole
       v
    (SpousalRole 1)
       |
       | InParticipation
       v
    (Marriage 1: Terminated)
       |
       | HasParticipantRole
       v
    (SpousalRole 2)
       |
       | PlayedBy
       v
    (Mary)

Sam and John's current marriage:

    (Sam)
       |
       | PlaysRole
       v
    (SpousalRole 3: Husband)
       |
       | InParticipation
       v
    (Marriage 2: Active)
       |
       | HasParticipantRole
       v
    (SpousalRole 4: Husband)
       |
       | PlayedBy
       v
    (John)

The model preserves:

- The identity of each marriage.
- The history of Sam's marriages.
- The distinction between current and former marriages.
- Each person's role within each marriage.
- The ability to reference either marriage independently.
- The ability for both participants to identify with the same role designation.

It does not assume that every marriage consists of one Husband role and one Wife role.

Any restrictions on the number or eligibility of participants should be expressed through the applicable domain schema rather than embedded in the core Participation Pattern.

### 6.3 Why Marriage Is Not Simply a Relationship

Marriage illustrates the difference between:

- A relationship connecting two holons.
- A holon representing the context in which those two holons are related.

The latter can have its own identity, lifecycle, properties, relationships, and affordances.

The marriage continues to be historically identifiable even after the participants cease to be married to one another.

## 7. Example: Conversation

Conversation illustrates reuse of the template with a concrete contextual-role contract.

### 7.1 Minimal Conversation Model

A minimal Conversation Schema defines a Conversation context and uses a
compatible concrete role contract.

Instances of a concrete ConversationRole connect eligible participating holons to a Conversation. PlayedBy declares the intended participant endpoint type directly.

    (Conversation)
        |
        +-- HasParticipantRole --> (ConversationRole) --PlayedBy--> (Sam)
        |
        +-- HasParticipantRole --> (ConversationRole) --PlayedBy--> (Mary)
        |
        +-- HasParticipantRole --> (ConversationRole) --PlayedBy--> (John)

Conversation may introduce properties such as:

- Topic
- StartedAt
- EndedAt
- ConversationStatus

A schema can reuse an existing compatible concrete role type; it need not generate a new type solely for a different role designation.

### 7.2 Specialized Conversation Model

If the schema needs to capture additional information about each participant's involvement, it can introduce:

    ConversationParticipantRole: a concrete contextual-involvement type

Possible additional properties and relationships include:

- JoinedAt
- DepartedAt
- ParticipantStatus
- FacilitationResponsibilities
- ParticipationPermissions

A Conversation may also be associated with Utterance holons.

    (Conversation)
        |
        | HasUtterance
        v
    (Utterance)
        |
        | SpokenBy
        v
    (ConversationParticipantRole)

Utterance might have:

- Content
- Timestamp
- Sequence information
- Relationships to other utterances

Referencing the ConversationParticipantRole rather than simply the Person preserves the context in which the utterance was made.

### 7.3 Roles That Change Within a Participation

Conversation also illustrates why role distinctions should not automatically become HolonType distinctions.

Participants routinely alternate between speaking and listening.

Modeling SpeakerRole and ListenerRole as permanent, mutually exclusive subtypes of ConversationParticipantRole would not adequately capture this dynamic.

Speaking may be better represented by an Utterance's relationship to the participant who produced it.

By contrast, a Facilitator role might have sufficiently distinct responsibilities and affordances to justify explicit modeling.

The Participation Pattern does not prescribe that every role designation must become a separate concrete contextual-role type.

## 8. Heuristics for Identifying Participation Opportunities

The Participation Pattern is useful when the semantics of a relationship exceed what can naturally be represented by a simple graph edge.

| Heuristic | Diagnostic Question | Example |
|---|---|---|
| Independent identity | Does the shared context need to be independently identifiable? | Marriage |
| Contextual properties | Does the relationship itself have properties? | Employment commencement date |
| Participant-specific properties | Does each participant have characteristics specific to their involvement? | Compensation, voting rights |
| Multiple participants | Does the context involve a variable number of participants? | Conversation |
| Contextual roles | Do participants occupy meaningful positions within a shared context? | Buyer and seller |
| Lifecycle | Can the context be initiated, suspended, completed, or terminated? | Agreement |
| Historical occurrences | Can the same participants participate together on multiple distinct occasions? | Repeated marriages or transactions |
| Referentiality | Must other holons reference the shared context? | A dispute referencing a contract |
| Related entities | Does the context have relationships to other holons? | Marriage certificate |
| Contextual behavior | Are there affordances associated with the context or participant involvement? | Casting a vote |
| Governance | Does participation confer rights, responsibilities, or commitments? | Community membership |

These are diagnostic heuristics, not mandatory rules.

For example, the presence of two distinct semantic roles does not by itself require Participation. A simple directional relationship already distinguishes source and target roles.

Likewise, the fact that a relationship needs to become a holon does not automatically mean that separate ParticipantRole holons are necessary.

### 8.1 Three Levels of Modeling Richness

A useful decision framework distinguishes three modeling levels.

#### Level 1 — Simple Relationship

Use a simple relationship when the association requires no independently identifiable context.

    (Book)-[HasTopic]->(Topic)

#### Level 2 — Relationship Holon

Introduce a holon when the association needs its own identity, properties, relationships, or lifecycle, but the involvement of individual participants does not need to be independently represented.

    (Employment)
        |
        +-- Employee --> (Person)
        |
        +-- Employer --> (Organization)

Employment can carry dates and status without necessarily introducing separate EmployeeRole and EmployerRole holons.

#### Level 3 — Participation Pattern

Introduce ParticipantRole holons when participant involvement itself becomes semantically significant, or when a reusable, uniform participation structure offers meaningful benefits.

    (Employment)
        |
        +-- HasParticipantRole --> (EmploymentRole)
        |                              |
        |                              +-- PlayedBy --> (Person)
        |
        +-- HasParticipantRole --> (EmploymentRole)
                                       |
                                       +-- PlayedBy --> (Organization)

The distinction between Level 2 and Level 3 is important.

The Participation Pattern should not become a mandatory representation for every relationship holon.

Its value lies in providing a reusable abstraction where that abstraction is justified.

### 8.2 Generative Ontological Minimalism

The guiding principle is to introduce only the structure necessary to preserve the required semantics.

- Do not introduce a relationship holon when a simple relationship is sufficient.
- Do not introduce ParticipantRole holons when direct relationships to participants are sufficient.
- Reuse a compatible concrete role type when a new type would add no useful distinction.
- Do not introduce separate role definition holons when a simple role designation is sufficient.

At the same time, do not collapse meaningful distinctions merely to reduce the number of holons or simplify navigation.

Navigation complexity can be addressed separately.

# Part II — Generalizing the Pattern Through Computed Relationships

## 9. The Navigation and Visualization Problem

The Participation Pattern preserves rich semantics, but it introduces additional graph structure.

To discover whom Sam is married to, a caller must navigate:

    (Person)
        -[PlaysRole]->
    (SpousalRole)
        -[InParticipation]->
    (Marriage)
        -[HasParticipantRole]->
    (SpousalRole)
        -[PlayedBy]->
    (Person)

The caller must also:

- Exclude Sam from the resulting collection.
- Restrict the Participation to Marriage.
- Restrict the participant roles to SpousalRole.
- Distinguish active marriages from terminated marriages.

This is unnecessarily cumbersome for many common interactions.

A person asking:

> Who is Sam married to?

Should not need to understand the underlying Participation structure.

Similarly, a generic graph visualizer may want to display:

    (Sam)--------Married To--------(John)

Rather than exposing every intermediate holon.

The challenge is to provide this simplified experience without:

- Duplicating authoritative relationship information.
- Introducing synchronization obligations.
- Adding properties to MAP relationships.
- Losing access to the underlying Marriage and SpousalRole holons.
- Hardcoding domain-specific knowledge into visualizers.

This motivates the introduction of Computed Relationships.

## 10. Computed Relationships

A Computed Relationship is a typed, navigable relationship whose targets are determined by evaluating a descriptor-defined computation rather than by explicitly populating a relationship collection.

The computation may involve:

- Traversing existing relationships.
- Evaluating property values.
- Filtering intermediate or target holons.
- Binding contextual holons.
- Comparing values across holons.
- Evaluating other supported query expressions.

Computed Relationships are not specific to the Participation Pattern.

They provide a general mechanism for exposing richer graph structures through simpler navigational abstractions.

### 10.1 Terminology

`DerivedRelationshipType` was initially considered as the name for this abstraction.

However, MAP already uses `DerivedFrom` to express instance value inheritance.

To avoid conflating these distinct mechanisms, the proposed name is:

**ComputedRelationshipType**

This name emphasizes that relationship targets are established through computation rather than through explicit population or inheritance.

## 11. Extending the Relationship Descriptor Hierarchy

MAP currently distinguishes between declared and inverse relationship descriptors.

The proposal introduces a third category:

    RelationshipType
        |
        +-- DeclaredRelationshipType
        |
        +-- InverseRelationshipType
        |
        +-- ComputedRelationshipType

Each of these Extends RelationshipType.

| Relationship Descriptor Type | How Targets Are Established | Directly Writable |
|---|---|---|
| DeclaredRelationshipType | Explicitly populated through MAP operations | Yes |
| InverseRelationshipType | Established by MAP from corresponding declared relationships | No |
| ComputedRelationshipType | Evaluated through a descriptor-defined computation | No |

All three describe navigable relationships.

The distinction concerns how the relationship collection is established and maintained.

ComputedRelationshipType is proposed as a sibling of DeclaredRelationshipType and InverseRelationshipType because its operational semantics are distinct from both.

The metatype hierarchy mirrors those sibling branches:

    MetaRelationshipType
        +-- MetaDeclaredRelationshipType  adds HasInverse
        +-- MetaInverseRelationshipType
        +-- MetaComputedRelationshipType  adds ComputedBy

MetaComputedRelationshipType extends MetaRelationshipType, not
MetaDeclaredRelationshipType. It never acquires that sibling's HasInverse member;
no inherited member is removed, shadowed or overridden. The common inherited
contract remains additive. Whether a computation has a separately defined reverse
or symmetry contract is independent of materialized declared/inverse pairing.


It does not represent a special kind of persisted declared relationship.

## 12. ComputedRelationshipType Descriptor Structure

ComputedRelationshipType inherits the common semantic characteristics of RelationshipType.

These include:

- Relationship name.
- Source type.
- Target type.
- Display metadata.
- Applicable relationship collection semantics.

It additionally requires a specification of how its targets are computed.

### 12.1 ComputedBy

A proposed `ComputedBy` relationship connects a ComputedRelationshipType descriptor to the query definition responsible for computing its targets.

Conceptually:

    (ComputedRelationshipType)-[ComputedBy]->(QueryDefinition)

The query definition is itself a referenceable, introspectable holon.

This preserves MAP's descriptor-driven architecture and avoids embedding executable domain-specific logic in visualizers or navigation clients.

The proposed examples target Query.HolonType. The integration schema may depend on Core and Query; Core must not acquire a dependency on Query, which already depends on Core.

### 12.2 Query Binding Contract

A Computed Relationship query needs a well-defined binding contract.

| Binding | Purpose |
|---|---|
| `source` | Identifies the holon from which the relationship is being navigated |
| `target` | Identifies a holon returned as a relationship target |
| Context bindings | Optionally identify supporting holons or other query results |

The source is supplied by the caller or query engine.

The target is produced by evaluating the computation.

Context bindings preserve access to the graph structures that support the computed association.

For the Participation Pattern, these may include:

- The Participation holon.
- The source ParticipantRole.
- The target ParticipantRole.

Context bindings are optional for target-only navigation and required when a
caller needs supporting occurrence identity. They are correlated per result
occurrence, not a global variable map or independently aligned result collections.
Reusable definitions declare named context slots; bound references belong only to
invocation/execution state and must not be written onto those definitions.

### 12.3 Correlation and the computed-result boundary

The accepted [correlated query composition design](https://github.com/memetic-activation-platform/map-dev-docs/blob/7f1663c10cd8863bec2c0cf08762b0acd1993249/docs/core/map-queries/correlated-query-composition-design-spec.md)
is the starting point for retaining supporting holons. It uses fixed
BindingRecord/BindingEntry types and an execution-local binding schema.
Bind introduces the first variable; ExtendBindings explicitly adds associations.
Ordinary Expand does not acquire implicit context propagation. Bound references
retain the original holons and their resolution context rather than replacing
them with transient copies. The accepted design does not add transient inverse
population or a parallel result-context collection.

For Playlist.Tracks, a conceptual correlation chain is:

    Playlist-typed singleton source operand
      -> Bind(source)
      -> ExtendBindings(source, TrackMemberships, membership)
      -> OrderBy (membership, SequencePosition) ascending
      -> ExtendBindings(membership, PlayedBy, target)
      -> binding records containing source, membership and target

The order is retained through the final expansion because each membership selects
exactly one player. Two equal Song targets may retain different membership
bindings and distinct record identities. Ordinary Distinct compares record
identity; DistinctBindings explicitly compares complete assignments. Neither
should be silently replaced by target-only deduplication.

This supplies inspectable correlated records; it does not itself supply a
Song-typed computed relationship result with attached editing support. That
computed-result/navigation adapter, its target/support association, transport,
authorization and lifetime extensions still need a general contract. Ordinary
Project creates new output holons under its separately owned output contract;
it must not be assumed to preserve original Song identity or attach supporting
context to a Song reference. No pattern-specific projection operator or second
correlation mechanism is adopted here.

The retained exploratory TDL uses BindInputContext, BindOutputContext and
ResultContextBindings from an earlier context-overlay sketch. These names are
not accepted amendments to Query or QueryExpression and do not describe the
accepted Bind/ExtendBindings model. The fragments remain historical design
material to reconcile before any computed-navigation implementation or schema
publication; compiling them proves syntax/lowering only.

## 13. Example: MarriedTo

The Marriage Schema can explicitly define a ComputedRelationshipType named `MarriedTo`.

Its relationship signature is:

    (Person)-[MarriedTo]->(Person)

Its computation traverses the underlying Participation structure.

Illustrative OpenCypher:

    MATCH
        (source:Person)
        -[:PlaysRole]->(sourceRole:SpousalRole)
        -[:InParticipation]->(marriage:Marriage)
        -[:HasParticipantRole]->(targetRole:SpousalRole)
        -[:PlayedBy]->(target:Person)
    WHERE
        source <> target
        AND marriage.status = 'Active'
    RETURN
        target,
        marriage,
        sourceRole,
        targetRole

The source variable is pre-bound to the holon from which the relationship is being navigated.

For Sam, the computation returns John.

It does not return Mary because Sam and Mary's marriage is no longer active.

### 13.1 FormerlyMarriedTo

The same underlying structure can support another ComputedRelationshipType:

    (Person)-[FormerlyMarriedTo]->(Person)

Its computation uses a different predicate:

    MATCH
        (source:Person)
        -[:PlaysRole]->(sourceRole:SpousalRole)
        -[:InParticipation]->(marriage:Marriage)
        -[:HasParticipantRole]->(targetRole:SpousalRole)
        -[:PlayedBy]->(target:Person)
    WHERE
        source <> target
        AND marriage.status = 'Terminated'
    RETURN
        target,
        marriage,
        sourceRole,
        targetRole

For Sam, this computation returns Mary.

No authoritative MarriedTo or FormerlyMarriedTo edges need to be persisted.

The Marriage and SpousalRole holons remain the authoritative representations.

### 13.2 Explicit Semantic Definition

The relationship name is supplied explicitly by the schema designer.

MAP does not attempt to infer that:

- Marriage implies MarriedTo.
- Employment implies EmployedBy.
- Conversation implies ConversesWith.

Nor does MAP attempt to infer the applicable role bindings, predicates, directionality, or symmetry solely from the underlying graph structure.

The same Participation can support multiple Computed Relationships with different semantics.

This is why a simple Boolean such as `represents_relationship` would be insufficient.

The ComputedRelationshipType descriptor and its associated computation establish the actual semantic contract.

## 14. Connecting Participation to Computed Relationships

Although Computed Relationships are independently useful, there is value in explicitly associating them with the Participation types whose semantics they expose.

A candidate descriptor relationship is:

    (Participation.HolonType)
        -[ExpressesRelationship]->
    (ComputedRelationshipType)

For example:

    (Marriage.HolonType)
        |
        +-- ExpressesRelationship --> (Person)-[MarriedTo]->(Person)
        |
        +-- ExpressesRelationship --> (Person)-[FormerlyMarriedTo]->(Person)

This provides a discoverable association between the richer domain representation and its simplified relational expressions.

### 14.1 Separation of Responsibilities

`ExpressesRelationship` and `ComputedBy` serve different purposes.

| Descriptor Relationship | Responsibility |
|---|---|
| ExpressesRelationship | Advertises a relational expression of a Participation type |
| ComputedBy | Specifies how a Computed Relationship is evaluated |

ExpressesRelationship supports semantic discovery and introspection.

ComputedBy provides the executable navigation contract.

ExpressesRelationship should not be required for evaluating a Computed Relationship.

Many Computed Relationships do not involve Participation at all.

The precise source type of ExpressesRelationship also remains open. It may be useful to allow other HolonTypes, including ordinary relationship holon types, to advertise Computed Relationships.

## 15. Symmetric Relationships

MarriedTo and FormerlyMarriedTo illustrate symmetric relationship semantics.

If Sam is married to John, John is married to Sam.

The underlying Participation structure naturally supports navigation in either direction.

Evaluating the MarriedTo computation with Sam bound as the source returns John.

Evaluating it with John bound as the source returns Sam.

There is no need to persist two corresponding MarriedTo edges.

### 15.1 Symmetry in Declared Relationships

For ordinary declared relationships, symmetry introduces a different implementation concern.

Consider:

    (Person)-[Knows]->(Person)

One possible design retains MAP's distinction between declared and inverse relationship descriptors while identifying the relationship as symmetric.

When establishing Knows from A to B, MAP can inspect A's existing declared and inverse Knows collections.

If B already appears in either collection, the operation can be treated as a no-op.

Navigation presents the union of the declared and inverse collections.

This avoids requiring callers to reason about the arbitrary direction in which a symmetric relationship was initially established.

It does not, by itself, guarantee global uniqueness under concurrent operations in an eventually consistent distributed environment. That is a separate consistency concern.

### 15.2 Symmetry in Computed Relationships

For Computed Relationships, symmetry can emerge directly from the computation.

A symmetric computation may not require a separately evaluated inverse computation.

However, symmetry remains useful descriptor metadata because it informs:

- Graph visualization.
- Relationship discovery.
- Duplicate edge suppression.
- Query planning.
- Presentation of relationship directionality.

Whether a symmetric ComputedRelationshipType should serve as its own inverse descriptor, or retain a distinct inverse descriptor, remains an open design decision.

The implementation need not be identical to that of symmetric declared relationships.

## 16. Transparent Navigation

The principal architectural benefit of Computed Relationships is their potential integration into MAP's ordinary relationship navigation model.

A caller requesting:

    Sam.MarriedTo

Should receive a collection of holon references, just as it would when navigating a declared or inverse relationship.

The caller should not need to:

- Understand the Participation Pattern.
- Construct the underlying traversal.
- Know which intermediate holons are involved.
- Know whether the relationship collection is persisted or computed.

Similarly, a query could express:

    MATCH (p:Person)-[:MarriedTo]->(spouse:Person)
    RETURN p, spouse

The MAP Query Engine would resolve the relationship descriptor and evaluate its associated computation.

Computed Relationships would therefore become first-class navigational abstractions without becoming first-class persisted edges.

### 16.1 EffectiveHolonDescriptor Integration

Computed Relationships should be discoverable through the EffectiveHolonDescriptor of their applicable source holons.

This would allow consumers to discover:

- Which Computed Relationships are navigable.
- Their source and target types.
- Their semantic descriptions.
- Their applicable collection characteristics.
- Whether they are symmetric.
- Whether contextual information is available.

Computed Relationships would be advertised as navigable but not directly writable.

Existing authorization mechanisms must still determine which relationships and targets are accessible to a particular caller.

### 16.2 Composition

Once integrated into the relationship navigation model, Computed Relationships can potentially participate in larger queries.

For example:

    MATCH
        (p:Person)
        -[:MarriedTo]->(spouse:Person)
        -[:MemberOf]->(community:Community)
    RETURN community

The query engine would combine computed and ordinary relationship navigation.

This makes Computed Relationships more than presentation conveniences. They become reusable semantic abstractions that can simplify the expression of larger queries.

Composition of computed relationships introduces additional concerns around recursion, cyclic dependencies, and evaluation cost that must be addressed by the query engine.

## 17. Preserving Access to Supporting Holons

A simplified computed relationship should not obscure the richer semantics of the underlying graph.

Consider a visualizer displaying:

    (Sam)--------Married To--------(John)

Selecting the edge could expose:

| Context Binding | Supporting Information |
|---|---|
| `marriage` | Marriage date, status, certificate, venue |
| `sourceRole` | Sam's role and contextual characteristics |
| `targetRole` | John's role and contextual characteristics |

The visualizer can navigate these supporting holons using their existing descriptors and affordances.

Importantly, these are not properties or relationships stored on the computed edge.

They are bindings to holons that support the computed association.

This preserves the distinction between:

- The underlying semantic graph.
- The result of evaluating a Computed Relationship.
- The visual representation of that result.

### 17.1 Multiple Supporting Occurrences

Suppose Sam married Mary twice, with both marriages subsequently terminated.

The FormerlyMarriedTo computation could return two supporting Marriage holons for the same target Person.

There are two meaningful interpretations:

- Mary is one distinct relationship target.
- There are two distinct historical occurrences supporting that association.

A simplified graph may display one FormerlyMarriedTo edge between Sam and Mary.

Selecting that edge could expose both Marriage holons.

The computation should not silently discard the distinction between these supporting occurrences.

This suggests separating target identity from supporting query-result identity.

Conceptually:

    Relationship Target: Mary

    Supporting Occurrences:
        Marriage 1
            SourceRole: SpousalRole 1
            TargetRole: SpousalRole 2

        Marriage 3
            SourceRole: SpousalRole 5
            TargetRole: SpousalRole 6

The per-occurrence correlation contract is required; its concrete runtime and transport representation remains to be designed.

## 18. Generalization Beyond Participation

Computed Relationships can expose many kinds of graph structures through simpler navigational expressions.

| Computed Relationship | Underlying Computation | Requires Participation? |
|---|---|---|
| MarriedTo | Shared active Marriage | Yes, in the proposed Marriage model |
| FormerlyMarriedTo | Shared terminated Marriage | Yes, in the proposed Marriage model |
| ConversesWith | Shared Conversation satisfying applicable predicates | Potentially |
| CoAuthorOf | Shared authorship context | Not necessarily |
| ColleagueOf | Shared active employment organization | Not necessarily |
| GrandparentOf | Two successive parent relationships | No |
| AncestorOf | Transitive traversal of parent relationships | No |
| IndirectlyStewards | Traversal of a stewardship hierarchy | No |
| NeighborOf | Geographic proximity evaluation | No |
| SharesValuesWith | Comparison of declared values | No |
| EligibleFor | Evaluation of eligibility criteria | No |
| DependsIndirectlyOn | Transitive dependency traversal | No |

These examples illustrate several categories of computation.

### 18.1 Path Abstraction

A multi-step traversal can be exposed as a single navigable relationship.

For example:

    (Person)-[ParentOf]->(Person)-[ParentOf]->(Person)

Can be exposed as:

    (Person)-[GrandparentOf]->(Person)

### 18.2 Shared Context

Holons participating in a shared context can be exposed as directly related.

For example:

    (Person)-->(Conversation)<--(Person)

Can be exposed as:

    (Person)-[ConversesWith]->(Person)

The actual computation would traverse the applicable ParticipantRole holons when present.

### 18.3 Transitive Closure

A hierarchy can be exposed through relationships representing indirect connectivity.

For example:

    (Agent)-[Stewards]->(Agent)-[Stewards]->(Agent)

Can support:

    (Agent)-[IndirectlyStewards]->(Agent)

### 18.4 Predicate-Based Association

A relationship may be established by comparing properties or evaluating other predicates without requiring a pre-existing connecting path.

Examples include:

- Geographic proximity.
- Shared values.
- Compatibility.
- Eligibility.
- Resource availability.

These computations may require additional query capabilities or specialized operators.

The proposed abstraction is not limited to the query capabilities available in the initial implementation.

## 19. TDL Template Examples

The proposal uses ordinary holon, instance, property and relationship declaration
syntax. It does not require a computed relationship keyword or a TDL template
language. The new descriptor classifications, supporting-context semantics and
configured affordance dispatch are proposed runtime/schema capabilities, even though the
examples parse and lower using the current compiler.

The ordered-membership example is split into:

- [Core scalar addition fragment](examples/ordered-membership/core-additions.tdl):
  SafeInteger; no Participation or ParticipantRole base types.
- [Retained Query context alternative](examples/ordered-membership/query-context-proposal.tdl):
  an exploratory context-slot/overlay sketch, not an accepted amendment to the
  Query contract. Section 12.3 delegates correlation to the accepted binding model.
- [Reusable binding and Command proposal](examples/ordered-membership/runtime-binding-proposal.tdl):
  sibling computed metatype/family, ComputedBy, OrderedMembershipBinding and shared
  mutation Command types; general affordance discovery/delegation is owned separately.
- [Concrete Playlist template expansion](examples/ordered-membership/playlist-binding-proposal.tdl):
  Song-targeted PlayedBy and computed Tracks, with the earlier exploratory
  Expand/context-capture sketch retained as historical material. It declares no
  domain-specific Command types and must be reconciled with Section 12.3 before
  implementation.
- [General Command affordance contract](examples/command-affordance-bindings/command-affordances.tdl):
  the reusable capability owned by the [Command Affordance Bindings concept](command-affordance-bindings-concept.md).
- [Ordered-membership affordance adapter](examples/ordered-membership/configured-affordances/ordered-membership-affordances.tdl)
  and [Playlist offering instances](examples/ordered-membership/configured-affordances/playlist-affordances.tdl):
  typed configuration and four ordinary bindings to shared mutation Commands.

The exploratory Query context file contains replacement base declarations from
that earlier sketch; it is not an accepted schema amendment. Do not load it with
unchanged duplicate Query definitions or treat it as the production Query corpus.
The example schema keys identify draft fragments, not published new schema versions.
Compiler success verifies parsing/lowering only. Complete descriptor conformance,
context transport, computed discovery, Command payloads, binding consistency and
lifecycle execution are not claimed.

Tracks is not added to InstanceRelationships, whose existing endpoint is declared
relationship descriptors. Computed discovery must include the proposed sibling
family through its source contract without weakening that existing member rule.

## 20. Implications for Generic Visualizers

Computed Relationships provide a foundation for generic, descriptor-driven graph visualizers similar in experience to tools such as Kumu.

A visualizer could render a simplified relationship graph without possessing domain-specific knowledge of Marriage, Employment, Conversation, or other Participation structures.

The visualizer would rely on descriptor metadata to determine:

- Which relationships are available for visualization.
- Their display names.
- Their directionality.
- Whether they are symmetric.
- Their source and target types.
- Whether supporting context can be explored.

This enables multiple representations of the same underlying semantic graph.

### 20.1 Structural View

Displays the underlying holons and relationships.

    (Sam)
        |
    (SpousalRole)
        |
    (Marriage)
        |
    (SpousalRole)
        |
    (John)

### 20.2 Relational View

Displays the computed association.

    (Sam)--------Married To--------(John)

### 20.3 Expanded Contextual View

Displays the computed association while exposing supporting holons through an inspector, embedded visualizer, or expanded graph representation.

The user can move between these views without changing the underlying data.

### 20.4 Relationship Affinity and Embedding

MAP's relationship affinity and embedding concepts address a related but distinct problem.

Embedding brings information from related holons into the presentation or retrieval context of a source holon.

Computed Relationships establish new navigational expressions over the underlying graph.

| Mechanism | Primary Purpose |
|---|---|
| Relationship affinity | Characterizes the closeness of an association |
| Embedding | Presents or retrieves related information within a source context |
| Computed Relationship | Exposes a computed association as a navigable relationship |

These mechanisms can be combined.

For example, a Marriage visualizer might embed information from its SpousalRole holons, while a Person visualizer presents a computed MarriedTo collection.

Neither mechanism requires flattening or duplicating the authoritative graph structure.

## 21. Implications for AI and MCP-Based Exploration

Computed Relationships also simplify the semantic interface exposed to AI agents.

An AI agent exploring a Person holon could discover a navigable MarriedTo relationship through descriptor introspection.

It would not need to:

- Infer that Marriage is a Participation subtype.
- Discover the intervening ParticipantRole structure.
- Determine how marriage status affects the relationship.
- Construct the underlying traversal independently.

Instead, the schema designer's semantic intent is available through the ComputedRelationshipType descriptor.

This can improve:

- Natural-language query generation.
- Semantic discovery.
- MCP-based navigation.
- Query composition.
- Explanation of returned results.
- Consistency across different AI consumers.

Supporting context bindings can also help an AI agent explain why a particular target was returned.

The availability of Computed Relationships through introspection must remain subject to MAP's existing authorization and data-exfiltration protections.

A Computed Relationship must not become a mechanism for exposing information that the requesting agent is not authorized to access.

## 22. Runtime Semantics

### 22.1 Read-Only Navigation

Computed Relationships should initially be read-only.

Callers cannot directly add or remove targets from a Computed Relationship collection.

For example, adding John to Sam's MarriedTo collection would not automatically create a Marriage.

Creating a Marriage may require:

- Consent.
- Validation.
- Creation of multiple holons.
- Establishment of commitments.
- Execution of domain-specific Dances.

These operations cannot generally be inferred by reversing a query.

Changes must be made through the underlying authoritative holons and their afforded operations.

### 22.2 Dynamic Evaluation

The initial implementation should evaluate Computed Relationships dynamically without a persisted duplicate edge cache.

This avoids introducing:

- Synchronization obligations.
- Persisted duplicate associations.
- Invalidation of a separate persisted computed-edge cache.
- Additional consistency requirements.

A Computed Relationship reflects the graph state visible to the computation when evaluated.

In a distributed, eventually consistent environment, this does not imply that the result represents a globally complete or instantaneous view of all relevant data.

### 22.3 Materialization as an Optimization

Computed Relationship collections may eventually be cached or materialized for performance.

Such materialization must remain an optimization rather than an alternative source of semantic truth.

The authoritative result is defined by the computation and the underlying graph.

This follows the broader MAP architectural principle that storage and retrieval optimizations should not alter semantic correctness.

### 22.4 Evaluation Scope

A computation must execute within an explicitly understood graph and authorization context.

Questions include:

- Which Spaces may be traversed?
- Which relationships are navigable?
- Which holons and properties may be inspected?
- Which contextual bindings may be returned?
- What happens when required information is unavailable?

An incomplete or unauthorized traversal must not automatically be interpreted as proof that no corresponding relationship exists.

The distinction between an empty result and an incomplete evaluation may be important.

## 23. Remaining Specification Work

The template direction, sibling descriptor/metatype hierarchy and use of ordinary
query operators with per-occurrence context describe the future domain-modeling
capability. Generic Core Participation inheritance and member narrowing are not
prerequisites for that capability. SmartLinks remain the chosen core ordering and
duplicate representation; none of the future work below is an RC1–RC3 dependency.

### 23.1 Template and shared mutation contract

Specify membership-binding consistency and the shared handlers' operation payloads.
Consume configured discovery, effective inheritance and invocation from the
[Command Affordance Bindings concept](command-affordance-bindings-concept.md);
do not duplicate those general contracts in the Participation pattern. Preserve source/relationship-scoped occurrence handles, exact
membership continuity, independent clone identity and declared/inverse pairing.
Implement the definitional and graph-only execution contracts without retargeting
historical source selections. Section 5.4 settles on-demand renormalization within
accepted semantic edits and excludes standalone maintenance of saved definitional
collections. Position uniqueness, exact redistribution and capacity diagnostics,
atomic persistence, confirmed-abort retries, unknown-outcome fencing and deletion
still need corresponding backing-holon
execution and measured write costs. Concrete endpoint constraints
are authored directly rather than deferred inherited-member refinement.

### 23.2 Computed navigation and query context

Reuse the accepted variable-binding representation, original-reference behavior,
execution-local schema, lifetime and distinctness rules. Specify only the
additional computed-target/support association, nested scope, transport and
optional-support contracts that those rules do not establish. Do not introduce
another correlation carrier or extend ordinary Expand implicitly. Integrate the sibling descriptor
family into discovery and validation, keeping exact historical/prospective access
and authorization/error distinctions. Reverse computation, symmetry, recursion,
cardinality evaluation and caching need their own contracts; they must not be
inferred from stored declared/inverse pairing. ExpressesRelationship remains
optional discovery metadata, not an evaluation requirement.

## 24. Recommended Incremental Adoption

### Phase 1 — Establish concrete template applications

- Author concrete Marriage/SpousalRole and Playlist/TrackMembership examples.
- Declare endpoint types directly without inherited member narrowing.
- Establish parameterized authoring recipes and explicit runtime bindings; no
  mandatory template compiler or generic Participation type hierarchy.

### Phase 2 — General computed navigation and supporting context

- Introduce sibling computed descriptor and metatype branches and ComputedBy.
- Define the computed source/target/support adapter around accepted binding
  records before claiming occurrence-aware target navigation.
- Demonstrate the Section 12.3 binding-record chain for Tracks, a Marriage
  computation and a non-Participation example such as GrandparentOf.

### Phase 3 — Shared mutation and integration

- Supply ordinary configured affordance instances selecting shared ordered-membership Commands through the independent binding capability.
- Demonstrate historical reads and the required lifecycle/retry distinctions.
- Integrate descriptor discovery, query composition, SDK/MCP and visualizers.
- Add caching or materialization only when measured requirements justify it.

## 25. Architectural Significance

The Participation Pattern and Computed Relationships together address a fundamental tension in semantic graph design.

Rich semantic models frequently require fine-grained holons and relationships.

Human users, visualizers, and AI agents frequently benefit from simpler relational expressions.

Attempting to satisfy both requirements through a single persisted representation can lead to:

- Flattened semantics.
- Duplicated information.
- Synchronization problems.
- Artificial inheritance hierarchies.
- Domain-specific navigation logic.
- Loss of historical and contextual information.

MAP can instead separate these concerns.

The Participation Pattern provides a reusable semantic structure for representing shared contexts and contextual involvement.

Computed Relationships provide reusable navigational expressions over those structures and over other graph patterns.

Visualizers and AI agents can consume those expressions without requiring the underlying graph to be simplified or flattened.

This preserves several foundational MAP architectural principles:

- Generative Ontological Minimalism.
- Descriptor-driven extensibility.
- Semantic introspection.
- Separation of semantic identity from storage optimization.
- Separation of authoritative data from computed representations.
- Reusable, composable navigational abstractions.

## 26. Summary

The key insights are:

1. A relationship that requires independent identity, properties, relationships, or lifecycle can be represented by a holon.

2. The Participation Pattern extends this idea by distinguishing a shared participatory context from each participant's contextual involvement.

3. Participation and ParticipantRole are template roles; concrete schemas declare explicit types and endpoints without mandatory generic supertypes.

4. Structural template reuse and shared runtime bindings do not require inherited-member refinement.

5. Participation should not impose a mandatory inheritance hierarchy on participating holons.

6. Role designations should not automatically become specialized HolonTypes.

7. Not every relationship holon requires the full Participation Pattern or a separate collection-context holon.

8. Rich semantic representation and simplified navigation are separate concerns.

9. ComputedRelationshipType and its metatype are sibling branches; additive inheritance does not erase a declared sibling's members.

10. Computed Relationships are useful both within and beyond the Participation Pattern.

11. Explicit Bind/ExtendBindings retains correlated supporting holons under the accepted query design; computed target/support projection remains a separate general contract, not an implicit extension of Expand.

12. Generic visualizers and AI agents can exploit these abstractions without possessing domain-specific knowledge of the underlying graph structures.

The resulting architectural principle is:

**Preserve semantic richness in the authoritative graph while enabling simpler, descriptor-defined relational expressions over that graph.**

## 27. Design Status

This is a future domain-modeling concept, not the chosen core occurrence
representation, a normative schema specification or an implemented runtime
feature. SmartLink occurrence identity and ordering are the core choice. The
future capability is a template pattern with concrete domain
contracts, sibling computed descriptor/metatype families, accepted explicit
correlation plus a future computed-result adapter, and configured offerings of
shared Commands through the independent Command Affordance Bindings capability.

Generic Core Participation/ParticipantRole types and inherited endpoint narrowing
are not dependencies. The older generic-type and special-projection examples are
superseded by the linked template examples. Supporting context is required for
occurrence-aware editing, not postponed as merely a visualizer enhancement.

The examples compile to loader JSON using existing TDL syntax. That does not prove
complete descriptor conformance, supported computed execution, context transport
or mutation behavior. No map-holons runtime, normative ordering specification,
implementation issue, or production Core/Query schema is changed by this document.
