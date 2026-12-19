# Command Affordance Bindings

Status: concept proposal. The declarations and runtime contracts below are not
implemented features or amendments to the normative Commands schema.

This is an independently reusable future capability. The chosen core
[SmartLink occurrence design](relationship-constraints-design-spec.md#core-occurrence-representation)
does not depend on configured affordance discovery or invocation. The
[Participation Pattern](participation-pattern-concept.md) may consume this
capability for future domain-modeling ergonomics; it is not a prerequisite for
the RC1–RC3 collection implementation.

## 1. Purpose

A Command type defines an operation and its payload contract. A Command affordance
binding describes how a particular source type offers that operation, including
its contextual name, presentation and fixed configuration.

This separates reusable behavior from a configured use of that behavior. A schema
can offer several uses of the same Command without defining a Command type for
each use or linking application-specific native code.

The binding is an ordinary holon. Its properties and relationships belong to that
holon, not to an AffordsCommand relationship occurrence. Delegation is explicit;
it does not depend on implementation inheritance between domain Command types.

## 2. Concepts and responsibilities

| Construct | Responsibility |
| --- | --- |
| Command type | Operation identity, payload contract and registered shared implementation |
| CommandAffordanceBinding | Configured offering: source type, selected Command, contextual name and presentation |
| Specialized binding type | A typed configuration contract for an operation family |
| Configuration holon | Reusable fixed parameters interpreted by the selected shared handler |
| Invocation | Concrete source, exact selected binding and caller-supplied operation arguments |

A binding's identity is distinct from its selected Command's identity. Two
bindings can invoke the same Command with different fixed configuration or names.
Display labels are presentation, not lookup identities or native dispatch keys.

Binding specialization uses ordinary additive inheritance. For example,
OrderedMembershipAffordance adds UsesMembershipBinding to the general binding's
contract. It does not narrow, redeclare or erase an inherited member. One such
type is reusable across domains; its instances configure particular collections.

## 3. Proposed authoritative graph

```text
CommandAffordanceBinding
  ├─ AffordedOn ─────▶ source HolonType descriptor
  ├─ InvokesCommand ─▶ existing CommandType descriptor
  ├─ AffordanceName
  └─ DisplayName

Specialized binding
  └─ typed configuration relationship ─▶ configuration holon
```

The proposed general base type is abstract. It declares AffordanceName and
DisplayName properties and the following relationships:

| Declared relationship | Source | Target | Cardinality | Inverse |
| --- | --- | --- | --- | --- |
| InvokesCommand | CommandAffordanceBinding | CommandType descriptor | ExactlyOne | InvokedByAffordance |
| AffordedOn | CommandAffordanceBinding | HolonType descriptor | ExactlyOne | AffordsConfiguredCommand |

Inverse cardinalities are ZeroOrMore. Associations are exact Version-bound pairs.
The draft TDL uses Block as a provisional deletion policy; a general deletion
contract is not established here.

The base does not introduce a universal untyped parameter bag. A reusable binding
specialization declares the configuration it needs. The selected Command's
handler contract and binding-consistency validation must agree on the permitted
configuration shape; pointing an arbitrary Command at arbitrary configuration
does not make a valid invocation.

## 4. Discovery and inheritance

Existing direct affordances remain:

```text
Command descriptor ──CommandAffordedBy──▶ source-type descriptor
source-type descriptor ──AffordsCommand──▶ Command descriptor
```

Configured affordances use a separate typed channel:

```text
binding ──AffordedOn──▶ source-type descriptor
source-type descriptor ──AffordsConfiguredCommand──▶ binding
```

AffordsCommand continues to target Command descriptors. It must not be widened
implicitly or populated with ordinary binding holons. Its existing consumers
must not wrap a binding as a CommandDescriptor.

Configured-affordance discovery requires an explicit additive effective-contract
rule across the source type's Extends lineage, retaining declaring provenance.
It must not silently shadow an inherited offering. The proposed configured
namespace requires unambiguous AffordanceName values within the effective source
contract. Duplicate declarations and name collisions require explicit diagnostics.

Existing direct Command lookup can retain its contract. A new configured lookup
returns binding holons, and a unified runtime view may expose both kinds while
preserving their identities. If a unified name lookup is provided, collisions
between direct and configured offerings must not be silently resolved by order.
The binding reference, rather than a display label, selects an exact offering.

## 5. Invocation and delegation

A conceptual request is:

```text
InvokeConfiguredCommand
  source: exact source reference
  affordance: exact binding reference
  arguments: values governed by the selected shared Command's payload contract
```

Concrete Rust, SDK and transport signatures remain to be specified. Bound runtime
objects are projected and rebound through the established wire boundaries rather
than serialized directly.

The shared invocation path resolves the binding, verifies its applicability to the
source's effective contract, resolves the selected Command and fixed configuration,
validates invocation arguments, and delegates to that Command's registered handler.
Dispatch uses supported Command identity, not an arbitrary code name or display
label from schema data. No per-domain native handler is required.

Caller arguments supply changing operation inputs. They cannot replace fixed
configuration through an unrestricted merge or select another binding implicitly.
Any explicitly permitted override needs its own contract. The affordance grants
no independent write authority and does not bypass the source's lifecycle,
descriptor policy, transaction or authorization checks.

Binding and configuration selections must remain consistent for an invocation.
Exact references remain pinned; a newly published binding successor does not
silently change an invocation already in progress. Retained partial work must
preserve enough resolved context and accepted intent for existing retry semantics;
a binding identity alone is not proof that an operation has already executed.

## 6. Typed payloads and presentation

Reusing a Command also reuses its payload contract. Contextual labels do not
create a different wire payload or operation semantic. Discovery can combine the
shared Command's argument description with the binding's fixed configuration and
presentation to construct an invocation UI.

For example, MoveOrderedMember expects an occurrence and placement under its
future shared payload contract. The Playlist offering fixes the membership
configuration and labels the action Move track. A genuinely different payload
or operation may still justify a distinct Command type.

## 7. Example: ordered membership

The future [Participation Pattern](participation-pattern-concept.md) can consume
this capability. Its illustrative OrderedMembershipAffordance binding type adds exactly
one UsesMembershipBinding relationship to OrderedMembershipBinding. That
configuration identifies a logical collection and its concrete backing channels.

| Binding instance | Selected shared Command | Fixed configuration |
| --- | --- | --- |
| PlaylistTracks.AddTracksAffordance | AddOrderedMembers | PlaylistTracks membership binding |
| PlaylistTracks.InsertTrackAffordance | InsertOrderedMember | PlaylistTracks membership binding |
| PlaylistTracks.MoveTrackAffordance | MoveOrderedMember | PlaylistTracks membership binding |
| PlaylistTracks.RemoveTrackAffordance | RemoveOrderedMember | PlaylistTracks membership binding |

There are four shared operation types and four ordinary offering instances. A
second collection can add four more instances without adding Command types.
The membership configuration and occurrence-support query contract are owned by
the Participation proposal; general affordance discovery and delegation are
owned here. Computed read queries need not depend on the mutation binding.

Other possible applications include offering one export Command with different
format configurations or one validation Command with different rule sets. These
illustrate reuse; their configuration schemas are not specified by this document.

## 8. Layering and TDL examples

The general capability depends on Core and Commands. It does not depend on
Participation, OrderedMembershipBinding, Computed Relationships or Query.
Pattern-specific adapters depend on both the general capability and their own
configuration vocabulary. Domain schemas supply instances of those adapters.

- [General configured-affordance TDL](examples/command-affordance-bindings/command-affordances.tdl)
- [Ordered-membership adapter TDL](examples/ordered-membership/configured-affordances/ordered-membership-affordances.tdl)
- [Playlist offering instances](examples/ordered-membership/configured-affordances/playlist-affordances.tdl)

The examples use current TDL syntax to describe proposed schema contracts.
They are future-capability examples, not replacements for core SmartLink-based
ordering, duplicates or the existing Command mutation surface.
Compiler success establishes parsing and lowering only; it does not demonstrate
effective discovery, valid complete schema closure, payload validation or runtime
dispatch. Draft schema keys are not a claim of published schema revisions.

## 9. Remaining specification work

Define the effective configured-affordance product and name diagnostics, typed
discovery/runtime views, applicability and configuration validation, invocation
payload projection, supported-handler dispatch, and snapshot/cache behavior.
Retain the existing direct affordance path without silently changing its endpoint
type or lookup meaning. Schema publication, historical binding access and deletion
also require explicit contracts.

No native code, normative Commands schema, existing implementation issues or
production runtime behavior is changed by this concept proposal.
