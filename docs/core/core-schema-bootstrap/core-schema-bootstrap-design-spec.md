# Core Schema Bootstrap Design Specification

## Purpose

This specification defines how MAP provisions the Core Schema exactly once in
the first cell of the first Space, and how that Space comes to steward the
resulting descriptor holons.

The Core Schema is a normal, self-describing holon graph. Bootstrap is the
exceptional lifecycle by which that graph and its stewarding `HolonSpace` first
become available; it does not introduce exceptional descriptor, relationship,
Reference Layer, or Commit semantics.

The durable readiness requirements below are normative design requirements;
their presence does not assert that every check is implemented. See the
[implementation alignment notes](core-schema-bootstrap-implementation-plan.md)
for the audited implementation gaps.

## Scope

This specification owns:

- the first Space's identity and its Core Schema stewardship role;
- first-space bootstrap authority and readiness;
- the host-owned provisioning lifecycle;
- recovery and retry requirements for incomplete provisioning; and
- the contract by which later Spaces obtain Core Schema references.

It does not define the Core Schema's declarations, generic loader behavior,
transaction or Commit semantics, descriptor semantics, or storage-layer
implementation.

## First Space and Core Schema stewardship

The first Space is the `HolonSpace` that stewards the initial Core Schema
graph. For the first cell that provisions MAP, it is also that cell's local
`HolonSpace`. Stewardship is a role of that ordinary Space, not a separate
holon, key or Space type.

The Space follows the
[stable Space contract](../architecture/holon-evolution-impl-plan.md#stable-space-and-spaceprofile-delivery-ownership):
it is keyless (`Canonical.NoneRule`), non-versionable and free of domain
properties. Its identity is its saved holon ID, discovered through the
`LocalHolonSpace` infrastructure anchor. Optional descriptive state belongs to
a `SpaceProfile`; bootstrap neither requires nor creates one.

Provisioning stages the Space and designates it for the load. The bootstrap
load set does not contain a Space holon and never refers to the Space by key.
Every holon the load stages is owned by the designated Space through ordinary
Home Space ownership, and the Space owns itself.

## Provisioning Lifecycle

### Host ownership

Bootstrap is a host provisioning responsibility. The Holochain guest cannot
read the local JSON import files and must not acquire OS or local-filesystem
access for this purpose. The host performs file access and parsing, then sends
the existing loader-reference representation to the guest through the ordinary
loader ingress.

Conductora owns startup sequencing. Its `AppBuilder` must invoke a dedicated
`ensure_core_schema_space(&AppHandle)` service after
`runtime::init_from_state` has created and published the `RuntimeSession`, and
before `SetupManager::create_window` or the `startup:ready` event. The service
belongs in `host/conductora/src/setup/core_schema_bootstrap.rs`.

The service must:

1. read the initialized `RuntimeState` and use its `RuntimeSession` to discover
   the persisted local Space designation;
2. when a designation exists, adopt that Space and verify the supported Core
   Schema identity without replaying the load;
3. only when bootstrap state is confirmed absent, read the dedicated bootstrap
   JSON inputs, construct the existing `ContentSet`, open a
   `BootstrapProvisioning` transaction, stage and designate one keyless Space,
   and execute the existing `TransactionAction::LoadHolons` path;
4. require a `Complete` load and verify that the published Space was adopted;
   and
5. close or archive each transaction before returning.

Any error must fail startup. Conductora must not create the UI window or emit
`startup:ready` until the service returns successfully.

`HolochainSetup::handle_new_app_installation` is not the bootstrap owner. It
executes before the receptor and commands runtime required by the established
loader route exist, and a hApp installation result does not prove bootstrap is
complete. Bootstrap is likewise not a Tauri command or a UI IPC round trip.

### First-space bootstrap

For this bootstrap lifecycle, first-space provisioning is a single-origin
event. The Conductora installation that creates or opens the initial cell is
the only permitted bootstrap actor, and it must serialize concurrent local
calls to `ensure_core_schema_space`. No additional cell or host may begin
normal MAP use until a ready first Space exists.

This is a deployment and startup-orchestration invariant, not a distributed
claim encoded in the DHT. After a successful bootstrap, the fixed
`LocalHolonSpace` infrastructure anchor is the durable discovery fact for the
ready first Space; it is not an exclusive lock or leader-election
mechanism. A process that observes an absent anchor may make a fresh bootstrap
attempt only under the single-origin provisioning contract. It must fail closed
rather than select an arbitrary candidate or replay the full load set if it
detects incomplete or competing bootstrap state.

Supporting simultaneous cold starts by independent Conductora hosts is outside
this specification. It requires a separately designed DHT-level claim,
election, and conflict-recovery protocol.

Only when bootstrap state is confirmed absent may the host begin a fresh load.
Incomplete or ambiguous state must fail closed without replaying the load set.
For a confirmed-absent state, the host must:

1. construct the dedicated Core Schema bootstrap load set;
2. stage one keyless Space and designate it for the bootstrap transaction;
3. submit the load set through the ordinary loader and transaction path, which
   resolves Core Schema references by key and Space references through the
   designation (the
   [loading_space contextual target](../holon-data-loader-design-spec.md#contextual-target-loading_space)),
   never by key; and
4. regard bootstrap as complete only after the load commits and the host has
   adopted the published Space.

The loader stages the complete graph using ungoverned assembly so descriptors
and their instances can be constructed together. Before any node is saved,
ordinary Commit assessment requires descriptors and rejects nonempty authored
relationship collections absent from the source’s effective declared contract
with `RuleViolation { code: "UndeclaredRelationship" }`. A semantic rejection
retains staged findings and performs no persistence writes.

After assessment succeeds, two-pass Commit persists nodes before materializing
declared relationships and their inverses. Bootstrap must not add special
`OwnedBy` / `Owns` handling, author inverse collections, or bypass the
pre-persistence descriptor and relationship checks.

### Bootstrap load-set source

The bootstrap load set is a generated, versioned Core Schema release bundle.
`schema-src/**/*.tdl` remains the only editable schema source. In particular,
`schema-src/core/core-schema-bootstrap.tdl` owns the versioned Core Schema
holon; it is compiled with the Core corpus rather than hand-authored as loader
JSON. It contains no Space holon and no ownership overlay.

`map-schema` must generate a bootstrap bundle containing:

- the selected Core JSON loader imports;
- the generated bootstrap source; and
- a manifest recording the Core Schema release identity and key, the selected
  packages, the selected imports and their digests, and the required holons
  with their stable keys and describing types.

The generated bundle lives under `generated/core-schema-bootstrap/`. The
Conductora build copies it to
`host/conductora/resources/core-schema-bootstrap/` and includes that directory
as a Tauri resource. That copy is a distribution artifact, not an independently
maintained schema representation. Conductora reads the packaged files into the
existing in-memory `ContentSet`.

Conductora must select imports only through the generated manifest. It must not
glob `generated/json-imports/core/` at runtime, because that would make the
bootstrap release implicit and could include unrelated generated files.

### Bootstrap graph contents

One bootstrap transaction loads every import selected by the Core release
manifest. The graph contains the Core Schema holon, its descriptors,
value/property/relationship types, rules, constraints, and every other holon
emitted by that manifest.

The Space itself is staged by provisioning before the load, as an empty
keyless candidate. Once the load has staged `HolonSpace.HolonType`, the loader
attaches it as the Space's `DescribedBy` and authors the Space's
`AvailableSchemas` from the `Schema` holons of this manifest-selected load,
before the built-in Commit. The Space has no key and no domain properties.
`HolonSpace.HolonType` selects `Canonical.NoneRule` and sets
`InstanceVersioningAllowed false`: a Space never gains a successor version.

Every persisted `HolonSpace` is a DHT anchor and is non-deletable. This is a
general descriptor-driven policy, not a bootstrap exception:
`InstanceDeletionAllowed.PropertyType` is a required Boolean property with
`DefaultValue true` in `MetaHolonType.MetaTypeDescriptor`'s
`InstanceProperties`, and `HolonSpace.HolonType` explicitly sets it to
`false`. Deletion resolves the target's describing `HolonType` and its
effective deletion policy before it reaches guest persistence. `false`, an
absent required policy, a malformed value, or an unresolvable descriptor
rejects deletion. A false policy produces `HolonError::DeletionNotAllowed`;
malformed or unresolvable policy state propagates an evaluation error.

The policy is restrictive through the describing-type `Extends` lineage: its
effective value is the logical AND of completed local values in that lineage.
Construction attempts may supply the default `true`; a value still missing
at deletion time is an error, not an implicit permission. A subtype of
`HolonSpace.HolonType` therefore cannot make its instances deletable.

Every holon emitted by the Core release manifest, including the versioned Core
Schema holon, is owned by the designated Space: staging establishes its
`OwnedBy` relationship through ordinary Home Space ownership, not through
authored loader facts. Ordinary Commit materializes the corresponding `Owns`
inverses. The Space is likewise `OwnedBy` itself. Its self `Owns` occurrence is
the canonical root marker for the first Space; it preserves the inherited
exactly-one ownership contract without requiring a schema exception.

`OwnedBy` expresses stewardship and membership, not an ancestry tree.
Implementations must not recursively follow it as a containment hierarchy.
`GetAllHolons` resolves the current space, traverses `Owns`, and excludes that
root reference itself from the returned collection.

### Discovery for later cells

The fixed `LocalHolonSpace` infrastructure path and link are the sole locator
for a cell's local `HolonSpace`, including the first Space. No
Core-Schema-specific anchor is introduced.

Lookup must read all `LocalHolonSpace` links at the fixed path, retain only
targets that resolve to lineage-root `HolonNode` records, and require exactly
one valid candidate. Zero candidates means absent; more than one is ambiguous
and fails closed. Timestamp ordering or “newest link wins” is not a selection
policy.

Core bootstrap readiness applies the stewardship and release manifest checks
to that candidate. Ordinary later Spaces use the same locator without
requiring their local Space to steward the Core Schema. Additional cells
discover the anchor only; they do not invoke guest-side create-or-ensure
behavior.

### Current-space injection

The initial bootstrap transaction is the sole exception to the requirement
that a transaction begin with a persisted local-space ID: the first Space does
not exist before this transaction stages it. Conductora creates this as an
explicit `BootstrapProvisioning` transaction mode.

The transaction records its staged Space as a designation by temporary ID,
resolved through that transaction's Nursery. The runtime space manager and the
session's local-space field remain saved-only; the staged designation travels
to the guest in a separate session field, accepted only for
`BootstrapProvisioning`. Guest ingress restores the Nursery and verifies that
the designated candidate exists and is a first-publication `HolonSpace`
candidate. One transaction-level resolver serves Home Space ownership, the
Space's self-ownership, `loading_space` and the `Owns` key index. While the
designated Space has no saved identity, saved-key lookups return no lineage
roots before any storage read.

Only `BootstrapProvisioning` may perform mutation across the host-to-guest
boundary without a local-space ID. Guest ingress binds only the staged
designation for that mode and never creates or ensures a Space on its own; the
mode is restricted to the bootstrap loader, Commit, and fixed
infrastructure-anchor flow.

Before selecting Provision versus Open, a dedicated empty local-space discovery
request may cross the same Dance ingress without an adopted Space ID. It runs
as a restricted read, grants no bootstrap authority and never creates or ensures
a Space. It reads the fixed local designation and rejects ambiguous, broken or
unreadable state. An absent designation accompanied by authored application
state is incomplete/legacy provisioning, not permission to create a replacement.
This is an infrastructure discovery exception, not another mutation ingress.

The guest writes the fixed `LocalHolonSpace` anchor after the inner Commit
succeeds, within the same outer load call, so a failure aborts both. The host
adopts the saved Space ID into the shared `RuntimeSession` space manager only
after accepting a valid `Complete` response that identifies the published
version of its designated candidate. Every later transaction inherits that ID. The
existing session envelope carries it as a persisted smart reference and guest
context initialization binds it before any staging begins.

An ordinary operation with no current-space ID fails immediately, apart from
the restricted discovery read above. Lazy
guest-side creation is not a fallback behavior.

### Ingress gate

Conductora owns an explicit in-process bootstrap gate with the phases
`Bootstrapping`, `Ready`, and `Failed`. It transitions to `Ready` only after
the bootstrap transaction has committed, the manifest-based readiness predicate
has succeeded, and the verified first Space has been adopted into the shared
runtime session.

`SetupManager::create_window` and the `startup:ready` event remain downstream
of that transition. In addition, each normal Conductora command ingress must
reject work while the gate is not `Ready`: the MAP Commands
`dispatch_map_command` route must do so before it binds or executes a command,
and the legacy `map_request` route must apply the same guard. `is_service_ready`
is true only when receptors, the MAP Commands runtime, and this bootstrap gate
are ready.

`BootstrapProvisioning` is the sole internal exception. It is invoked directly
by the Conductora bootstrap service and is not exposed through Tauri IPC. A
failed bootstrap leaves the gate `Failed` and terminates startup; the process
must not later accept ordinary work without a new startup and explicit recovery
where required.

### Bootstrap authorization boundary

Only `core_schema_bootstrap::ensure_core_schema_space` may create a
`BootstrapProvisioning` transaction. The mode is not representable by
`MapCommandWire`, Tauri IPC, or a user-provided `ContentSet`; Conductora alone
constructs its host-to-guest envelope.

The mode authorizes only the exceptional work needed for first-space
provisioning: beginning without a current-space ID, staging and designating
one keyless Space, loading the packaged manifest-verified bootstrap bundle, and
writing the fixed `LocalHolonSpace` anchor after the bootstrap graph commits.
It does not grant a general-purpose
bootstrap API to a caller.

Ordinary `TransactionAction::LoadHolons` remains the generic import operation.
It always has a bound current space and follows normal command authorization.
It cannot select `BootstrapProvisioning`, supply an arbitrary bootstrap bundle,
or create the initial infrastructure anchor.

### Ready and incomplete states

The bootstrap design requires a durable readiness predicate that distinguishes:

- absent: no bootstrap anchor exists and no evidence of a prior partial
  bootstrap is found;
- incomplete: a candidate anchor or partial bootstrap graph exists but does
  not satisfy the bootstrap graph requirements, including a partial graph
  whose anchor was never written; and
- ready: the stewarding first Space, Core Schema graph, and required
  relationships are present and usable.

An absent anchor alone does not establish an absent bootstrap state. If the
implementation cannot distinguish a fresh space from a prior partial attempt,
it must fail closed and require explicit recovery rather than replay the load
set. Multiple candidate anchors are ambiguous and likewise fail closed.

Readiness is manifest-based. It is satisfied only when:

1. the fixed `LocalHolonSpace` anchor resolves unambiguously to one
   lineage-root `HolonSpace`;
2. that Space is keyless, has `DescribedBy -> HolonSpace.HolonType`, and owns
   itself;
3. every required holon in the versioned Core bootstrap manifest is persisted
   and resolvable by its stable key;
4. every required holon has its expected `DescribedBy` relationship and is
   `OwnedBy` that Space;
5. the corresponding `Owns` inverses of that Space are materialized; and
6. the manifest's Core Schema identity and version match the bootstrap release
   expected by the runtime.

The manifest is a complete minimum set, not an exact equality requirement on
the `Owns` collection. A later, separately governed schema evolution may add
owned holons without making an otherwise valid first Space incomplete.

A failed or interrupted attempt must be safe to detect, and must not silently
select an arbitrary candidate when multiple bootstrap anchors exist.

### Failure and retry

Bootstrap uses a fail-closed, classification-based recovery policy:

- a bootstrap JSON parse or structural-validation failure is a packaged-input
  error: Conductora fails startup and does not retry it;
- a ready manifest predicate allows startup to continue, including after a
  previous process interruption;
- an absent state permits one fresh ordinary bootstrap transaction during that
  startup;
- a loader or transport error, or a load whose Commit status is not
  `Complete`, fails startup;
- a confirmed abort writes nothing durable, including the anchor; the same
  prepared input and designated candidate may be resubmitted explicitly, and
  a later startup observes an absent state;
- an unknown outcome fences the bootstrap transaction and fails startup closed;
  and
- incomplete or ambiguous durable state on a later startup fails startup and
  requires an explicit recovery action.

The service must inspect the loader and Commit response; absence of a Rust
error alone does not prove bootstrap success. It must archive the bootstrap
transaction and retain diagnostic context for every failed attempt.
[Atomic Commit](../transactions/transactions-design-spec.md#commit-outcomes-and-resubmission)
publishes the Space, graph and anchor in one outer call or none of them, so a
single attempt cannot leave a partial graph. Durable state that is nonetheless
partial, such as state written by an earlier build or an unknown outcome, is
never repaired by replaying the load set.

### Schema evolution

This lifecycle provisions one initial, immutable Core Schema release; it does
not upgrade that release. `ensure_core_schema_space` may continue only when
the ready candidate has the bootstrap bundle's expected manifest identity. It
may load the packaged bundle once only for a truly absent first-space state.
A ready candidate for a different release, an incomplete state, or ambiguity
is a typed compatibility or recovery failure, not permission to rerun
bootstrap, append a release, or replace the anchored Space.

Core Schema evolution requires a distinct, explicitly authorized migration
lifecycle with declared source and target versions, compatibility checks, a
migration transaction, verification, and recovery or rollback semantics. It
is outside this bootstrap lifecycle.

## Subsequent Cells and Spaces

This section describes intended future provisioning. Current runtime and wire
contracts support a single space; they do not provide cross-space resolution
or transport. Under the speculative mirror design, an externally owned holon
would be represented by a local mirror in the receiving space. Mirror
resolution and cloning remain unspecified. A foreign local ID must not be
interpreted as a receiving-space identity.

Additional cells in the first Space discover and reuse that ready Space; they
do not reload the Core Schema.

New Spaces are created from existing Spaces that already know their applicable
schemas. The eventual spawning contract is a `SchemaStewardSet`: it identifies the steward and requires a designed, space-qualified resolution
mechanism for a reference to the ready Space stewarding a compatible versioned
Core Schema identity and, for every selected non-Core schema, a persisted
reference to that schema's stewarding `HolonSpace`, versioned `Schema` holon,
and resolution access route or trust channel. The selected schemas include
their direct `DependsOn` dependency closure.

For eventual later-space provisioning, the reference to the Core Schema
steward is the minimum required schema source. A new Space is intended to reuse that established Core steward and must not load a second
local Core Schema merely because it creates a local `HolonSpace`. The spawn
command, transport representation, trust provisioning, and selection policy
for optional schemas are downstream work; this specification does not impose a
parent/child ownership model between Spaces.

## Delegated Contracts

| Concern | Authoritative document |
| --- | --- |
| Core Schema declarations and descriptor semantics | Type System specifications and `map-holons/schema-src/**/*.tdl` |
| Loader keys, staged-first resolution, and JSON representation | Holon Data Loader Design Specification |
| Staging, Commit, inverse materialization, and recovery | Transaction specifications |
| `LocalHolonSpace` infrastructure-link write and lookup mechanics | Storage Layer and SmartLink Design Specification |
| Host startup integration | Implementation plan derived from this specification |

## Deferred Design Work

The following require separate designs and are outside the initial bootstrap
lifecycle:

1. DHT-level claim/election and conflict recovery for simultaneous independent
   Conductora cold starts;
2. administrative repair or rebuild of damaged durable bootstrap state;
3. later-space spawn commands, wire representation, trust provisioning, and
   optional-schema selection; and
4. Core Schema migration, release evolution, replacement, and steward
   succession.
