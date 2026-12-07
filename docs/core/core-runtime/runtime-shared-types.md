# MAP Runtime Shared Types

## Purpose and authority

This document defines the canonical runtime representations and shared contracts reused across
higher-level MAP surfaces. It is the runtime authority for the shared type family; exact schema
declarations remain authoritative in the Core Schema TDL corpus.

For the broader representation architecture that situates these types between Integrity
representations, shared objects, references, and typed wrappers, see the
[Holon Layered Representation Design Spec](../architecture/holon-layered-representation-design-spec.md).

For the structural type model and descriptor semantics, see
[`schema-design-spec.md`](../type-system/schema-design-spec.md) and
[`descriptor-semantics-rules.md`](../type-system/descriptor-semantics-rules.md).

These types are shared across surfaces such as:

- commands
- dances
- queries
- SDK-facing result shapes where appropriate

Runtime shared types are not:

- descriptor holons or descriptor categories;
- substitutes for schema declarations; or
- surface-owned runtime envelopes.

They also do not force every surface to use the same internal execution carrier.
For example, the current MAP query design uses `HolonCollection` as its primary internal holon result carrier while retaining scalar and row-shaped types as projection or boundary contracts.

Under Schema 2.0, a persisted runtime holon has exactly one `DescribedBy` target that is a concrete,
non-abstract subtype of `TypeDescriptor`, such as `Book.HolonType` or
`ExecutionPlan.HolonType`. Descriptor classification and runtime value carriage remain distinct
concerns.

## 1. Core Posture

MAP runtime shared types have two coordinated subfamilies:

- primary bound runtime shared types
- secondary materialized projection and result types

The key rule is:

> Runtime shared types should be holon-bound first and projection-shaped second.

This means:

- intermediate execution should preserve identity-bearing holon-backed types as long as possible
- projection should be deferred until a contract, operator boundary, or serialization need requires it
- materialized scalar and row-shaped types remain important, but they are secondary relative to the bound side of the family

### `Focal Space`

`Focal Space` is the `HolonSpace` that provides the default runtime context for an interaction when no narrower or explicit space is supplied.

It is usually the participant's current I-Space or selected We-Space.

Focal Space is shared runtime context, not a query-only concept. It may be used by:

- commands, as the default target or interpretation context
- dances, as the default affordance discovery or execution context
- queries, as the default seed scope
- SDK-facing flows, as the current interaction space

Focal Space does not override:

- an explicit command target
- an explicit dance subject
- an explicit query `ExecutionDomain`
- a holon's Home Space
- TrustChannel policy
- transaction or snapshot boundaries

Related distinctions:

- `Focal Space` is the current default interaction context.
- `ExecutionDomain` is the set of spaces allowed to participate in a query seed operation.
- `Home Space` is the authoritative owner of a holon and its adjacency.

---

## 2. Primary Holon-Backed Runtime Shared Types

Primary holon-backed runtime shared types are the main identity-preserving runtime-carried types shared across commands, dances, navigation operation dances, and SDK-facing surfaces.

They are:

- identity-bearing
- reference-layer-aligned
- projection-deferred by default

### `HolonReference`

`HolonReference` is the foundational singular bound runtime shared type.

It is the correct opaque handle for holon-bound execution because it:

- preserves transaction-relative behavior
- hides transient vs staged vs saved distinctions
- routes reads through the correct backing implementation
- avoids exposing fetch timing to call sites

Use `HolonReference` when a runtime shared type needs to refer to a singular holon-bound object without forcing property projection.

### `HolonCollection`

`HolonCollection` is the canonical plural holon-backed runtime carrier for the current MAP implementation posture.

Because `HolonCollection.HolonType` is a concrete Schema 2.0 holon type, a collection holon may
also be the target of an ordinary `HolonReference`, whether it is transient, staged, or persisted.

This creates an important read-side simplification opportunity:

- collection-bearing reads do not always need to be treated as bespoke plural payloads
- in many cases, a caller may resolve a `HolonReference` to a collection holon and then inflate an ergonomic `HolonCollection` view from its descriptor and related collection semantics
- collection identity, collection semantics, and collection membership can increasingly be modeled through ordinary persisted holons and relationships

This document therefore distinguishes:

- collection holons, which are first-class schema-recognized holons with their own identity and
  collection-level semantics
- `HolonCollection` as the runtime shared type used to carry or expose plural holon-backed state ergonomically in memory

MAP already defines:

```rust
pub struct HolonCollection {
    state: CollectionState,
    members: Vec<HolonReference>,
    keyed_index: BTreeMap<MapString, usize>,
}
```

This gives MAP the shape needed for holon-oriented navigation:

- collection lifecycle state
- ordered holon references
- keyed lookup
- continued navigation through `HolonReference`

Use `HolonCollection` when a runtime shared type needs to carry a plural holon-backed result without collapsing it into projected rows.

Variables, output binding names, and derivation structure should not be embedded in `HolonCollection`.
Those belong to operation intent, `ExecutionPlan` holons, `InteractiveNavigationSession`, or result holons.

### Staged retraction state

The [transaction lifecycle](../transactions/transactions-design-spec.md#staged-version-retraction)
represents exact-version retraction as a disposition on the existing staged candidate. Nursery
transport preserves exact source identity, pending versus persisted retraction outcome and
retained retry evidence. A completed retraction is distinguishable from an ordinary committed
candidate whose relationship writes remain replayable. Commit responses expose its effects for
targeted invalidation; no separate deletion queue or bound-reference wire representation is added.

### Binding-aware relationship reads

Persisted relationships carry explicit Version/Lineage target binding and declared/inverse direction.
The [Holon Evolution specification](../architecture/holon-evolution-design-spec.md) owns explicit
selection and effective inverse projection; the heading remains a stable documentation anchor.

A standalone LineageReference is derived from an exact reference using native root metadata and
retains Space/access context. It is not a HolonReference variant, supports neither ReadableHolon
nor WritableHolon, and exposes affiliation, explicit resolve(context) and root-addressed
inverse_related_holons(name, context). The latter uses the retained root as the retrieval anchor,
not its selected version. It validates retrieved inverse direction and paired-forward Lineage
metadata without first resolving a descriptor. Incompatible metadata is an error; successful
empty evidence is not validation of the relationship declaration. Version-bound inverse candidates
still undergo complete declared-source selection and exact participation filtering. Returned
membership is an exact HolonCollection. Ordinary saved related-holon navigation requests the exact
and root buckets together, retaining exact-anchor declared / paired-forward Version inverse
evidence and root-anchor paired-forward Lineage inverse evidence. Coincident anchors are read
once; own target binding controls resolution after scope selection. This requires no descriptor
lookup and does not change exact property access or raw/history operations. Internal identity
newtypes and registry keys are not the caller-facing API. Known unaffiliated lineages use
LatestSettled; affiliated ones use the adopted EU configuration. Affiliation is fixed on the
root at first Commit, including absence, and successors derive it without copying the fact.

Version-bound forward traversal returns exact stored targets. Ordinary saved Lineage-bound
forward traversal automatically resolves targets through the shared service, returning pinned exact
references, omitting successful None and propagating errors. It does not rewrite stored binding,
require explicit per-call resolve(), or retarget prior references. Effective Version-bound inverses
group exact candidates by validated root metadata, resolve whole lineages and intersect selected
exact participation. Owns, IsInteriorOf and HasSpaceProfile are Lineage-bound fixed-association
inverses: deduplicate logical root memberships and resolve directly, with required invariant
association enforced through descriptor-level validation. VariantOf remains Version-bound.
Both paths return ordinary exact HolonCollections before cardinality; None omits and errors
propagate. Genuine duplicates/order remain separate from historical versions or index rows.

Compact SmartLink metadata supplies saved direction/binding/root without mandatory descriptor
acquisition during traversal. Descriptor-level validation checks link agreement; PVL checks
intrinsic encoding/root facts. No descriptor-aware peer validation is introduced. Authored
transient/staged reads continue returning local collections; mutation and Commit reuse existing
descriptor acquisition. The approved hybrid requires no new in-memory relationship representation.

Historical topology, exact Schema membership and prospective validation keep their own evidence.
Existing contexts bind selected exact references; returned references never retarget. Root hints
are not selected content. Historical sovereignty remains independent of effective absence.
Owns initial keyed membership can supply discovery; additional key rows never add logical members.



### Lineage Resolution Registry and cache authority

The Space owns this registry separately from the Session registry of prepared descriptor
products. Its transient registry holon lives in a dedicated long-lived transaction retained by
the Space. References preserve that owning context. Existing multi-owner transport carries
registry-owner pools alongside domain/read pools, and returns them to the same host owner;
registry holons do not move into the executing transaction's pools. Domain transaction completion
and descriptor Session retirement do not dispose it. Existing Commit responses drive targeted
lineage invalidation, including Incomplete; unaffected entries survive. No registry Commit,
whole-registry reset, new invalidation manifest or separate snapshot protocol is introduced.
Local persistence remains deferred.

The shared derived registry retains Some(exact identity) and None for successful independent
determinations. It never stores failure as absence, a graph or a mutable target handle.
Space/access context isolates entries; EU-configured results cannot share independent entries.
Explicit ActiveHeads, StructuralHeads, Root and History exploration remain separate plural/exact
operations.

The Holon Evolution contract owns registry invalidation on publication/retraction, failed
refresh and in-flight publication safety. Existing relationship-cache policy owns retained exact
collection reuse: a permitted collection hit can remain valid after registry invalidation.
Retrieval or explicit re-resolution obtains a compatible determination. RequireFresh bypasses
both retained collection and retained determination and refreshes needed evidence. Returned
references stay pinned; a new transaction does not by itself force refresh. Space Session
retirement of descriptor products remains distinct.

These contracts supersede earlier active-head-count ordinary selection, the
LineageReference-as-HolonReference-variant proposal and the prohibition on a shared resolution
registry. Saved-key matching follows selected-version resolution under Holon Evolution; exact
physical endpoints, prospective validation and explicit historical access remain unchanged.

### Read-Side Semantic Accessors

Some read-side callers have schema-backed expectations about collection shape and should be able to express those expectations directly rather than manually inspecting `members`.

Highly likely accessors include:

```rust
impl HolonCollection {
    pub fn expect_required_single(
        &self,
        context: CollectionContext,
    ) -> Result<&HolonReference, CollectionShapeError>;

    pub fn expect_optional_single(
        &self,
        context: CollectionContext,
    ) -> Result<Option<&HolonReference>, CollectionShapeError>;
}
```

Semantics:

- `expect_required_single(...)` succeeds only when the collection contains exactly one member and returns that member
- `expect_optional_single(...)` succeeds when the collection contains zero or one member and returns `None` or that sole member
- both accessors fail when the actual member count violates the expected shape
- errors should include enough context to identify the relationship, property, or access path that expected the shape

These accessors are appropriate where:

- the caller already has a schema-backed cardinality expectation
- the caller would otherwise index into `members` or manually inspect length
- a domain-specific invariant error is more appropriate than an incidental empty or out-of-bounds error

Examples of likely early consumers include relationships whose schema semantics already imply a single target, such as `DescribedBy`.

This document specifies these accessors as likely runtime shared API surface, but their implementation should remain on demand:

- the signatures and semantics may be specified in advance
- a concrete enhancement may pull one or more accessors into scope when it has an immediate need
- accessors should be introduced when they simplify a real call site with a real schema-backed expectation, not as speculative upfront API inventory

These accessors do not require `HolonCollection` to become an enum or trait family. They can be introduced against the existing struct representation and preserved if the internal representation evolves later.

### Deferred Write-Side Use

Typed write-side `HolonCollection` input remains a valid future direction, but it is not part of
the current runtime contract.

This deferment is intentional:

- the blast radius of end-to-end write-side command, wire, runtime, and SDK changes is large
- the immediate payoff from `HolonCollection.HolonType` is read-side simplification through
  first-class collection identity and ordinary reference resolution
- future write-side work should be reconsidered after that read-side simplification has been better explored

### `HolonCollectionReference`

`HolonCollectionReference` is the validated, identity-preserving wrapper around a
`HolonReference` that is known to target a `HolonCollection` holon. It is the named
cross-surface type when a contract refers to one collection as a holon rather than carrying an
inline member list.

Query input, query results, expression execution results, and Dance adapter input use a
`HolonCollectionReference` at their boundaries. An operator inflates a separate runtime
`HolonCollection` view only when it must inspect or iterate the collection's members. That view
does not replace the collection holon's identity.

A direct-call ergonomic helper may accept one `HolonReference` and materialize a transient
singleton collection holon before dispatch. This is a convenience outside the query expression
contract: query inputs are never a singular-or-collection union, and no implicit `From`
conversion is introduced.

### `SmartReference`

`SmartReference` remains a runtime shared type where smart-link-aware behavior is contract-significant.

Use `SmartReference` directly only when the contract surface genuinely benefits from exposing:

- smart-link identity
- smart-link-cached property access
- smart-link-specific lifecycle or navigation semantics

Otherwise, prefer the broader `HolonReference`.

### Saved-holon lookup and errors

`get_saved_holon_by_key(key)` returns the sole matching selected holon as a pinned exact
SmartReference. Internally it discovers historical key-to-root candidates, deduplicates lineages,
resolves each via standalone LineageReference and matches the selected version's actual stored
key. None and actual-key mismatches omit candidates; errors propagate. Selected versions may be
settled ancestors rather than heads. No root or occurrence-key cache hint replaces the exact
record key. Keyless selection is a nonmatch, not an invented key.

Historical key reservations are independent of read-time selection. Exact references never
rediscover their keys, and lookup never invokes key composition. The same utilization context
and freshness requirements govern lookup, effective navigation and lineage resolution.

The side-neutral `HolonServiceApi` exposes generic SmartLink expansion
capabilities. Client-side implementations reach their guest counterparts
through dances, because dances are the host-to-guest ingress mechanism. This
transport boundary does not turn generic expansion or the internal helpers
into transaction-level operations.

`HolonError` is the single error hierarchy for this operation. The following
outcomes remain distinct across service, dance, host/IPC, and loader
serialization boundaries:

- no matching selected version: `HolonError::HolonNotFound(key)`;
- multiple matching selected holons from distinct lineages: typed key-lookup ambiguity carrying
  the requested key, matching lineage identities and exact selected-version identities;
- branching within one lineage: resolve first; it is not by itself an ambiguity result;
- malformed or cyclic visible successor topology:
  `LineageIntegrityError { key, lineage_root, reason }`, where `reason` is
  `CycleDetected`, `InvalidSuccessorTarget { target }`, or
  `MalformedSuccessorLink { detail }`;
The error hierarchy and its transport kinds must distinguish lookup ambiguity from lineage
integrity failure without assuming selected versions are structural heads. SmartLink, conductor, WASM, service, and wire failures propagate as
their existing `HolonError`; they must not be reclassified as lineage errors.
The lineage and lookup semantics are defined by the
[Knowledge Evolution Architecture](../architecture/knowledge-evolution-architecture.md).

---

## 3. Secondary Materialized Projection and Result Types

These remain runtime shared types, but they are secondary relative to the primary bound types.

They are used when a contract, operator, ABI, or serialization boundary requires materialized projection forms.

### `BaseValue`

`BaseValue` is the canonical scalar runtime shared type.

Use `BaseValue` for:

- scalar payloads
- parameter atoms
- single field results
- explicitly materialized scalar outputs

`BaseValue` is already the MAP runtime scalar substrate, so no additional `Value` layer is introduced here.

`BaseValue` is a runtime representation, not a value type descriptor. A
property descriptor uses a `ValueType` relationship to name the semantic value
type, and the corresponding property value is carried at runtime as a
`BaseValue` variant.

### `Row`

`Row` is a single materialized row-shaped projection keyed by projection labels serialized as strings.

Keys are not descriptor-backed property identifiers in this slice.

Use `Row` when a result or parameter shape needs multiple named scalar fields in one projection object.

A `Row` is a shared materialized projection type, not necessarily the engine's primary binding representation.

### `RowSet`

`RowSet` is an ordered collection of rows.

Use `RowSet` when a contract needs a collection of row-shaped projections.

`RowSet` preserves row order but does not imply uniqueness, schema, cursoring, streaming, or planner semantics.

A `RowSet` is a materialized projection and result type, not the same thing as a plural holon-native carrier such as `HolonCollection`.

---

## 4. Restricted Runtime Shared Type

### `Holon`

`Holon` is not a general-purpose runtime shared type for new business-level cross-surface contracts.

It remains legitimate only for narrow infrastructure-level full-state transfer, especially:

- cache hydration
- internal full-state retrieval paths whose purpose is to populate in-memory cache on a cache miss

This means:

- `Holon` remains allowed where the goal is explicit infrastructure hydration
- `Holon` should not be used as the default request or result shape for general commands, dances, or queries

When a general cross-surface contract needs to expose data, the preferred choices are:

- `HolonReference`
- `HolonCollection`
- `BaseValue`
- `Row`
- `RowSet`

---

## 5. Deferred Projection Rule

The runtime shared type family preserves deferred projection explicitly.

This means:

- intermediate execution may retain `HolonReference`-backed or `HolonCollection`-backed state
- properties and relationships should be resolved through the Reference Layer and descriptor-backed structure as needed
- `BaseValue`, `Row`, and `RowSet` should be materialized only when projection, filtering, ordering, aggregation, ABI exchange, or serialization requires those forms

So:

- `Row` is a valid runtime shared type
- `RowSet` is a valid runtime shared type
- neither implies that all intermediate execution state should be eagerly row-native

---

## 6. Specialized Type Exception Rule

Higher-level surfaces should prefer the canonical runtime shared types where appropriate, but they may retain narrower specialized types where those types encode real legality or lifecycle constraints more precisely than the broader shared family.

Examples include:

- `TransientReference`
  - appropriate when an action is valid only for transient sources
- `SmartReference`
  - appropriate when an action is valid only for smart-reference-backed version lineage or smart-link semantics
- `LocalId`
  - appropriate when a local deletion or mutation action should not force the caller to first materialize a broader holon reference

This rule preserves contract precision while still minimizing the overall runtime shared type set.

---

## 7. Relationship to Runtime Envelopes

Runtime shared types are not runtime envelopes.

Runtime envelopes remain surface-owned containers such as:

- command request and response wrappers
- dance invocation and outcome wrappers
- navigation operation, execution plan, or declarative-query wrappers where those surfaces exist
- trust-channel capsules
- guest-to-hub outbound dispatch wrappers

Those envelope types should remain documented in their corresponding surface directories.

Commands, Dances, and navigation/query-related capabilities may wrap or invoke one another, but their envelopes should not be flattened into a single generic wrapper.
For example, `MapIpcRequest` is a Commands ingress wrapper, not a Dance or Query envelope.

---

## 8. Appendix: Type Disposition Table

This appendix is intentionally limited to runtime shared types and closely
related legacy or helper types that affect the shared runtime type posture.

Surface-owned envelopes and their legacy predecessors should be classified only
in their corresponding surface documents.

| Type | Classification | Permitted use | Notes |
| --- | --- | --- | --- |
| `HolonReference` | Canonical runtime shared type | General-purpose singular bound type across surfaces | Primary singular bound type |
| `HolonCollection` | Canonical runtime shared type | General-purpose plural holon-backed result carrier | Primary plural holon-backed type |
| `BoundHolonCollection` | Deferred candidate | None until a concrete lifecycle or contract need cannot be represented by `HolonCollection` plus surrounding plan, session, or result structure | Introduce only from a concrete cross-surface requirement |
| `SmartReference` | Canonical specialized runtime type | Contracts where smart-link-aware behavior is significant | Prefer `HolonReference` otherwise |
| `BaseValue` | Canonical runtime shared type | General-purpose scalar or projection atom | Runtime scalar substrate |
| `Row` | Canonical runtime shared type | Materialized named projection result | Secondary projection type |
| `RowSet` | Canonical runtime shared type | Materialized ordered collection of rows | Secondary projection type |
| `Record` | Deferred candidate | None currently | Possible richer result family |
| `RecordStream` | Deferred candidate | None currently | Possible streaming result family |
| `Holon` | Restricted runtime shared type | Internal full-state transfer and cache hydration | Not a general cross-surface business type |
| `Vec<HolonReference>` | Implementation helper | Low-level internal collection handling | Not a canonical cross-surface contract type |
