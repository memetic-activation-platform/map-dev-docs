# The MAP Participation Pattern and Computed Relationships

## 1. Overview

MAP's foundational graph model distinguishes between two fundamental constructs:

- **Holons** — independently identifiable entities that can have properties, relationships, and affordances.
- **Relationships** — typed, directional connections between holons.

Relationships do not themselves have properties or participate in other relationships. When richer semantics are required, those semantics are expressed through holons.

This distinction preserves ontological minimalism, but it raises two important design questions:

1. Can we establish a reusable modeling pattern for relationships that require richer semantics than a simple connection?
2. Can we expose those richer structures through simplified navigation and visualization without compromising their underlying semantic integrity?

The **Participation Pattern** addresses the first question. **Computed Relationships** address the second.

These are complementary but independently useful capabilities.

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

## 4. Proposed Core Schema Additions

The Participation Pattern can be expressed through reusable core HolonTypes rather than merely documented as a schema-authoring convention.

### 4.1 Participation

`Participation` provides the common abstraction for holons representing shared participatory contexts.

Domain-specific HolonTypes can extend Participation to inherit its common structural and behavioral contract.

Examples include:

- Marriage
- Conversation
- Employment
- Membership
- Transaction
- Authorship
- Meeting
- CollaborativeProject

Participation does not imply that the context is necessarily social, contractual, synchronous, or limited to human participants.

### 4.2 ParticipantRole

`ParticipantRole` represents the contextual involvement of a holon in a particular Participation.

It provides the structural connection between:

- The Participation in which the role is played.
- The holon playing that role.

A ParticipantRole can carry properties and relationships that characterize that particular involvement.

Examples include:

- The date on which a participant joined.
- The date on which a participant withdrew.
- A participant-specific status.
- Responsibilities.
- Voting rights.
- A contribution.
- A participant-specific role designation.
- Commitments made by that participant.

ParticipantRole is not the participant itself, nor is it necessarily the definition of a reusable role category.

### 4.3 RelationshipRole

A further distinction can be made between a particular occurrence of a role and a reusable definition of that role.

`RelationshipRole` is a candidate abstraction for defining reusable role categories.

For example:

- Husband
- Wife
- Spouse
- Facilitator
- Observer
- Buyer
- Seller

A ParticipantRole could reference a RelationshipRole through a relationship such as `DefinesRole`.

This would distinguish:

- A reusable definition of what it means to play a role.
- A particular holon's involvement in a particular Participation.

However, introducing RelationshipRole as a separate core type is not essential to the minimal Participation Pattern.

Its inclusion should be motivated by requirements for reusable, independently referenceable role definitions rather than by a desire to introduce another layer of abstraction.

### 4.4 Core Relationship Structure

The following represents the proposed logical relationship contract.

| Declared Relationship | Source | Target | Inverse |
|---|---|---|---|
| `InParticipation` | ParticipantRole | Participation | `HasParticipantRole` |
| `PlayedBy` | ParticipantRole | Participating holon | `PlaysRole` |
| `DefinesRole` (optional) | ParticipantRole | RelationshipRole | `RoleDefinedFor` |

The declared and inverse relationships represent two navigational directions of the same underlying association.

They are not independently writable relationships.

Each ParticipantRole should be associated with exactly one Participation and exactly one participating holon.

A participating holon may play multiple roles within the same Participation, as well as roles within multiple Participations.

Domain-specific constraints can further restrict these possibilities.

### 4.5 Avoiding a Mandatory Participant Inheritance Hierarchy

One possible design would introduce an abstract `RolePlayingHolonType` and require every participating HolonType to extend it.

However, MAP supports single inheritance.

Requiring a HolonType to extend RolePlayingHolonType merely to participate in a Participation would consume its one available Extends relationship.

For example, Person might already extend BioSocialAgent, and Organization might already extend CollectiveAgent.

Neither should have to abandon its natural semantic inheritance hierarchy to participate in a Conversation, Agreement, or Transaction.

Participation is a capability that cuts across type hierarchies rather than a natural classification hierarchy of its own.

The preferred direction is therefore:

- Do not require participants to extend a dedicated RolePlayingHolonType.
- Allow the core `PlayedBy` relationship to target the most general applicable holon category.
- Apply domain-specific constraints to determine which HolonTypes are eligible to play particular roles.

The exact mechanism for expressing and enforcing these target constraints remains a schema design decision.

## 5. Extending the Participation Pattern

Domain-specific schemas can specialize Participation and ParticipantRole through MAP's existing Extends mechanism.

Conceptually:

    Participation
        |
        +-- Marriage
        +-- Conversation
        +-- Employment
        +-- Membership
        +-- Transaction

    ParticipantRole
        |
        +-- SpousalRole
        +-- ConversationParticipantRole
        +-- EmploymentRole
        +-- MembershipRole
        +-- TransactionParticipantRole

These are two independent inheritance hierarchies.

Extending Participation does not automatically require extending ParticipantRole.

### 5.1 When ParticipantRole Should Be Extended

A domain-specific ParticipantRole subtype is useful when the participant's involvement introduces:

- Additional properties.
- Additional relationships.
- Specialized validation rules.
- Restrictions on eligible participant types.
- Specialized affordances.
- Distinct semantic behavior.
- A reusable classification that other schemas may reference.

For example, an EmploymentRole might introduce compensation, working hours, responsibilities, and employment status.

### 5.2 When ParticipantRole Need Not Be Extended

A generic ParticipantRole may be sufficient when:

- The participant's involvement has no additional structural requirements.
- Role distinctions can be expressed through properties or references to reusable role definitions.
- The participation context itself carries all required information.
- Introducing a subtype would add terminology without adding meaningful semantics.

For example, a simple Conversation might require only a set of participants, with no additional information about their involvement.

Supporting this option requires ParticipantRole itself to be concrete and instantiable.

If ParticipantRole is instead defined as abstract, every Participation must use some concrete subtype of ParticipantRole.

The recommendation is to keep ParticipantRole concrete unless a compelling semantic reason emerges for making it abstract.

Participation itself could reasonably be abstract, since actual participatory contexts generally have more specific domain semantics.

### 5.3 Role Designations vs. Role Types

Not every named role warrants its own HolonType.

For example, Husband and Wife might be represented as role designations associated with instances of SpousalRole rather than as separate HolonTypes extending SpousalRole.

A role designation answers:

> What role does this participant play in this particular context?

A specialized ParticipantRole HolonType answers:

> What structural and behavioral contract applies to this kind of participation?

These are different questions.

Creating a separate HolonType for every role designation risks unnecessary proliferation of types.

A useful heuristic is:

**Introduce a new type when there is a meaningful type-level semantic distinction, not merely a different instance-level designation.**

## 6. Example: Marriage

Consider the following scenario:

- Sam married Mary.
- Sam and Mary subsequently divorced.
- Sam later married John.
- Both Sam and John identify as husbands within their marriage.

### 6.1 Type Definitions

The Marriage Schema introduces:

| HolonType | Extends | Purpose |
|---|---|---|
| `Marriage` | `Participation` | Represents a particular marriage |
| `SpousalRole` | `ParticipantRole` | Represents a person's involvement in a particular marriage |
| `Person` | Its existing semantic supertype | Represents a person independently of marital involvement |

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

Conceptually:

    Marriage --Extends--> Participation

    SpousalRole --Extends--> ParticipantRole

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

Conversation illustrates both the generality of the Participation Pattern and the optional nature of ParticipantRole specialization.

### 7.1 Minimal Conversation Model

A minimal Conversation Schema might introduce only:

    Conversation --Extends--> Participation

Instances of the generic ParticipantRole connect participating holons to a Conversation.

    (Conversation)
        |
        +-- HasParticipantRole --> (ParticipantRole) --PlayedBy--> (Sam)
        |
        +-- HasParticipantRole --> (ParticipantRole) --PlayedBy--> (Mary)
        |
        +-- HasParticipantRole --> (ParticipantRole) --PlayedBy--> (John)

Conversation may introduce properties such as:

- Topic
- StartedAt
- EndedAt
- ConversationStatus

There is no inherent requirement to introduce ConversationParticipantRole.

### 7.2 Specialized Conversation Model

If the schema needs to capture additional information about each participant's involvement, it can introduce:

    ConversationParticipantRole --Extends--> ParticipantRole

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

The Participation Pattern does not prescribe that every domain role must become a specialized ParticipantRole HolonType.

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
- Do not introduce specialized ParticipantRole types when generic ParticipantRole instances are sufficient.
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

The exact target type of ComputedBy should be aligned with the MAP Query Schema.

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

Context bindings are optional extensions to the basic target collection contract.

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

The exact runtime representation of this distinction remains to be designed.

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

## 19. Proposed TDL Extension

The following illustrates a possible future TDL syntax for ComputedRelationshipType definitions.

This is conceptual syntax, not a claim of compliance with the currently implemented TDL grammar.

    computed relationship MarriedTo
        source Person
        target Person
        symmetric
        computed_by CurrentSpouses.Query
        {
            display_name: "Married To"
            description: "Identifies the current spouses of a person."
        }

    computed relationship FormerlyMarriedTo
        source Person
        target Person
        symmetric
        computed_by FormerSpouses.Query
        {
            display_name: "Formerly Married To"
            description: "Identifies the former spouses of a person."
        }

The TDL compiler would establish the applicable relationship descriptor classification, endpoint types, metadata, and ComputedBy relationship.

The query definitions would be authored through the appropriate MAP query-definition mechanism.

This preserves the separation between:

- Defining a relationship's semantic identity.
- Defining how that relationship is computed.

The exact grammar should be developed in conjunction with the current MAP Core Schema, Query Schema, and TDL compiler.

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

The initial implementation should evaluate Computed Relationships dynamically.

This avoids introducing:

- Synchronization obligations.
- Persisted duplicate associations.
- Cache invalidation complexity.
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

## 23. Open Design Decisions

The following decisions require further specification before incorporating the Participation Pattern and Computed Relationships into the MAP Core Schema.

### 23.1 Participation Pattern

| Decision | Considerations |
|---|---|
| Core placement | Whether Participation belongs in the Core Schema or initially in a reusable extension schema |
| Abstractness | Whether Participation should be abstract and ParticipantRole concrete |
| Role definitions | Whether RelationshipRole warrants inclusion in the initial design |
| Participant eligibility | How to constrain eligible participant HolonTypes without consuming their Extends relationships |
| Role specialization | How Participation subtypes constrain the applicable ParticipantRole types |
| Relationship specialization | How inherited relationships and domain-specific endpoint restrictions interact |
| Cardinality | How domain-specific participation and role cardinalities are expressed |
| Key rules | How Participation and ParticipantRole identities are established |
| Lifecycle | Which deletion, termination, and contextual dependency semantics belong in the core pattern |

### 23.2 Computed Relationships

| Decision | Considerations |
|---|---|
| Descriptor hierarchy | Confirm ComputedRelationshipType as a direct subtype of RelationshipType |
| Query definition type | Identify the appropriate target of ComputedBy in the MAP Query Schema |
| Binding contract | Formalize source, target, and optional context bindings |
| Inverse semantics | Determine whether inverse computations are explicit or automatically generated |
| Symmetry | Determine whether symmetric computed relationships require separate inverse descriptors |
| Multiplicity | Distinguish unique targets from multiple supporting occurrences |
| Ordering | Determine how computed relationship collections establish ordering |
| Cardinality | Distinguish enforceable constraints from descriptive expectations |
| Context representation | Determine how supporting bindings are exposed through navigation APIs |
| Composition | Define how computed relationships participate in larger queries |
| Recursion | Prevent or explicitly govern cyclic computation dependencies |
| Authorization | Preserve authorization and data-exfiltration protections throughout evaluation |
| Incomplete evaluation | Distinguish empty results from unavailable or incomplete information |
| Performance | Establish evaluation limits and query optimization strategies |
| Materialization | Determine whether and how computed collections may be cached |
| TDL | Define syntax and compilation semantics for computed relationship descriptors |
| Discovery | Determine the precise semantics and source type of ExpressesRelationship |

## 24. Recommended Incremental Adoption

The Participation Pattern and Computed Relationships need not be implemented simultaneously.

### Phase 1 — Establish the Participation Pattern

- Define the minimal Participation and ParticipantRole abstractions.
- Establish their common relationship contract.
- Avoid mandatory participant inheritance requirements.
- Demonstrate domain specialization using Marriage and Conversation.
- Validate the distinction between simple relationships, relationship holons, and Participation.

### Phase 2 — Introduce ComputedRelationshipType

- Extend the relationship descriptor hierarchy.
- Establish ComputedBy.
- Define the source and target binding contract.
- Support dynamically evaluated, read-only relationship collections.
- Demonstrate MarriedTo and FormerlyMarriedTo.
- Demonstrate at least one Computed Relationship that does not involve Participation, such as GrandparentOf.

### Phase 3 — Integrate Descriptor-Driven Navigation

- Advertise Computed Relationships through EffectiveHolonDescriptor introspection.
- Integrate computed navigation into the MAP Query Engine.
- Make Computed Relationships available to generic visualizers.
- Expose them through applicable MCP navigation capabilities.
- Support composition with ordinary relationship navigation.

### Phase 4 — Expose Supporting Context

- Formalize optional contextual bindings.
- Preserve multiple supporting occurrences.
- Enable visualizers to inspect supporting holons.
- Explore integration with embedding and relationship affinity.
- Introduce caching or materialization only where justified by measured performance requirements.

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

3. Participation and ParticipantRole can provide reusable core abstractions that domain schemas specialize through Extends.

4. Extending Participation does not inherently require extending ParticipantRole.

5. Participation should not impose a mandatory inheritance hierarchy on participating holons.

6. Role designations should not automatically become specialized HolonTypes.

7. Not every relationship holon requires the full Participation Pattern.

8. Rich semantic representation and simplified navigation are separate concerns.

9. ComputedRelationshipType provides a general descriptor-driven mechanism for exposing computed associations as navigable relationships.

10. Computed Relationships are useful both within and beyond the Participation Pattern.

11. A Computed Relationship can preserve access to the supporting holons without storing properties or relationships on an edge.

12. Generic visualizers and AI agents can exploit these abstractions without possessing domain-specific knowledge of the underlying graph structures.

The resulting architectural principle is:

**Preserve semantic richness in the authoritative graph while enabling simpler, descriptor-defined relational expressions over that graph.**

## 27. Design Status

This document consolidates the architectural insights developed through the design discussion. It is not yet a normative schema specification.

Several recommendations refine earlier exploratory proposals:

- RolePlayingHolonType is not recommended as a mandatory participant supertype because of MAP's single-inheritance constraint.
- ParticipantRole specialization is optional, provided the core type is concrete.
- RelationshipRole is retained as a candidate abstraction rather than a mandatory component.
- Speaker and Listener are not assumed to require distinct HolonTypes.
- The distinction between ordinary relationship holons and the full Participation Pattern is made explicit.
- ComputedRelationshipType replaces the initially proposed DerivedRelationshipType terminology to avoid confusion with DerivedFrom.
- ExpressesRelationship is treated as a candidate discovery mechanism rather than an execution requirement.

The descriptor relationship names, abstractness decisions, query bindings, key rules, and proposed TDL extensions require reconciliation with the current MAP Core Schema and Query Schema before implementation.

The OpenCypher examples illustrate the intended semantics. They are not assertions that all required query capabilities are currently implemented.

No changes to the existing Core Schema, TDL files, or runtime implementation are implied by this document.