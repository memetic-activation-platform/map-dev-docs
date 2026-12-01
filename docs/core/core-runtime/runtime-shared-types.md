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

### Binding-aware relationship reads

> **Design exploration — candidate, not adopted.** LineageReference and deferred
> per-reference ambiguity below describe an alternative under evaluation. The
> previous Issue 885 design remains the comparison baseline; documenting the
> candidate does not authorize replacing it.

The comparison baseline keeps existing HolonReference variants and selects versions
at relationship retrieval: zero active heads omit an occurrence, one returns its
exact reference, and multiple fail the ordinary fetch with ambiguity. Explicit
all-heads reads return one exact reference per head. The candidate adds a
LineageReference variant and preserves a branching lineage as one unresolved entry,
reporting ambiguity on later version-dependent access. Both alternatives retain
existing relationship cache authority, default saved-key actual-key matching,
trait-hidden lifecycle differences, staged references, and normal cardinality
validation over the retrieved relationship result. Under the baseline, fetch
ambiguity prevents that result from reaching cardinality; under the candidate,
an unresolved entry can be counted before later content access fails.

The remaining text in this section details the candidate for comparison. No
implementation choice between these alternatives has been made.

Ordinary related_holons reads, including freshness-hint variants, retain the flat
HolonCollection contract. Fetch performs eager active-head discovery for each saved
Lineage-bound logical occurrence, but defers singular selection for ambiguous
lineages. Callers do not inspect directional TargetBinding:

- Zero active heads omit that occurrence before returning the collection.
- One active head yields one LineageReference with that exact version selected.
- Multiple active heads yield one unresolved LineageReference for that occurrence.
  The fetch succeeds and other members remain usable. Ordinary ReadableHolon access
  requiring a singular version attempts default ActiveHeads selection and reports
  ambiguity if multiple candidates remain; it neither selects a preferred branch
  nor combines branch content.
- A Version-bound occurrence yields a LineageReference whose selected version is
  immediately the exact target, including after Delete of that version.
- Operational discovery failures, malformed graphs, and transport failures fail
  retrieval. They are not deferred as ambiguity or represented as empty membership.
- Transient and uncommitted staged authored collections retain their explicit bound
  references. Lifecycle routing stays behind reference traits; no saved-only
  descriptor requirement or prospective saved-navigation staged overlay is added.

Explicit policies remain BindingDefault, ActiveHeads, StructuralHeads, Root, and
History, with collection, exactly-one, and at-most-one selection requirements.
Ordinary fetch uses the zero/one/multiple behavior above rather than eagerly enforcing
an at-most-one selection requirement. Explicit all-active-heads collection reads
return one selected LineageReference per head. Explicit singular selection still
reports ambiguity. BindingDefault on Version binding stays exact; incompatible
lineage-selection requests fail even on empty channels. Exact topology reads remain exact.

#### Runtime LineageReference

HolonReference supports a LineageReference variant encapsulating lineage identity,
a root reference, and optional selected-version reference through existing bound
handles. It implements ReadableHolon. HolonReference promises a singular version's
readable state upon successful access. If selection is absent, an ordinary
version-dependent operation performs default singular ActiveHeads selection: zero
or multiple candidates are errors, one establishes selection and delegates. This
access-time zero case is distinct from fetch-time zero-head omission. Multiple-head
ambiguity is attached to that reference, not the entire retrieved collection.

Once selected, the version remains pinned for that handle. Refresh may return new
references but never retargets earlier selected references. Selection/discovery state
belongs to the returned reference and existing relationship result retention; it
is not a separate refreshable lineage-resolution cache. Lineage-specific operations
are available through explicit access to LineageReference without exposing lifecycle
variants to ordinary consumers. Wire/SDK projection must preserve lineage identity
and selected/unresolved state rather than silently choosing a head. Concrete
equality/hash rules and the lineage-specific accessor remain separate design work.

The explicit policy-bearing read retains occurrence grouping, semantic occurrence
identity where available, persisted target/lineage identity, authoritative occurrence
properties, and physical-link provenance. Preserve zero-head groups in the richer
result, although ordinary flattening omits them. An ordinary branching occurrence
contributes one unresolved reference; explicit all-heads selection contributes one
selected reference per head in its group. Repeated authored occurrences remain
separate; convergence cannot multiply a selected version within one occurrence.
Historical keyed Owns entries are provenance for one logical membership.

Occurrence properties and historical/index keys must not masquerade as selected
versions' content. Ordered channels use authoritative occurrence order; unordered
channels use deterministic presentation order without claiming semantic order.
Head groups use exact-ID order; History uses deterministic topological order with
exact-ID tie breaks. SequencePosition belongs to an occurrence group, not each
selected version, and is never fabricated from vector/storage order.

The existing relationship cache policy is the authority for retaining and
refreshing relationship-read results. Version selection happens behind that cache:
a permitted hit returns the retained result; a miss, expiry, or required refresh
retrieves relationship facts, performs binding-aware version selection, and
produces the selected/unresolved reference result governed by the same cache policy. Immutable
membership can point to an evolving lineage, but this introduces neither an
independent head-freshness lifetime nor a separate lineage-resolution cache.

RequireFresh bypasses relationship-result reuse and re-runs retrieval and version
selection through the existing freshness path. Different explicit policies and
result requirements cannot reuse incompatible resolved results. Previously returned
references remain exact and are not retargeted by refresh or cache reset.

A new logical transaction does not itself force re-resolution when the existing
relationship cache policy permits reuse. Temporary resolver traversal/deduplication
state may be transaction-bounded, but must not become a remembered-resolution cache,
a second freshness policy, or a cross-call head-visibility guarantee. Bulk and Query
reads follow the same cache authority. No additional lineage-specific invalidation
on publication or Delete is required; preserve existing cache/lifecycle behavior.
These reads do not provide an atomic or globally current DHT snapshot.

The [Knowledge Evolution Architecture](../architecture/knowledge-evolution-architecture.md#56-structural-and-active-heads)
defines head and visibility semantics. The
[relationship constraints specification](../type-system/relationship-constraints-design-spec.md#active-target-availability-at-commit)
defines ordinary Commit cardinality validation over the retrieved effective
relationship result. Validation accepts existing cache policy, applies the existing
Minimum/Maximum constraints, and treats a zero-head omission as absent linkage.
No separate active-target availability check or forced validation refresh is added.

### Commit-established membership and speculative realization alternatives

**Shared invariant, independent of design selection:** Commit establishes lineage
membership for version topology. Ordinary reads traverse successor links without
fetching intermediate records to revalidate lineage membership. Safe traversal
bookkeeping and structural transport decoding remain. Delete evidence is still
needed for terminal heads because retraction is a later observable fact. Required
read failures never become valid emptiness or "not deleted".

**Speculative alternatives, not adopted:** removing membership revalidation changes
the cost comparison but does not eliminate eager discovery's topology and Delete
reads. Eager discovery performs those reads for every distinct target lineage before
returning the current-target collection. The current Delete-evidence path returns
record details, so terminal-head checks remain potentially expensive. Full discovery
of an all-linear collection still needs one head-status check per distinct lineage.
Lazy retrieval returns bound occurrence references first and incurs that work only
when a target or realized view is requested. Realizing an entire collection still
pays the same discovery cost; laziness changes timing and unused-work avoidance.

The lazy candidate can distinguish Unrealized (occurrences not yet checked),
MembershipRealized (zero-head occurrences omitted, branching retained once), and
FullyVersionResolved (every remaining reference has one selected version).
Version-bound collections can start fully resolved; lazy Lineage-bound collections
start unrealized. A fully_version_resolved flag alone cannot distinguish a valid
membership count from an unchecked occurrence count. Precise representation and
API effects remain open.

Iteration over unrealized entries can remain inexpensive reference iteration;
active-target iteration/counting needs membership realization, explicitly or through
a suitable fallible Reference Layer operation. Existing synchronous/infallible count
and SDK length cannot silently acquire network semantics. Validation may receive a
membership-realized view and then apply existing constraints under existing cache
policy; no separate availability rule or forced refresh is implied. Resolving
ambiguous members into new selected references yields a derived view, preserving
original collection/reference identity. These are comparison proposals, not selected
APIs or a revision of the baseline implementation contract.

### Descriptor binding metadata and reference abstraction

Descriptor computation consumes HolonReference and ReadableHolon rather than
branching on transient, staged, or saved variants. Existing lookup implementations
own scope and staged-first precedence; reference implementations own backing access.
Do not convert a staged descriptor to a saved identity or require persistence to
read its TargetBinding or authored relationship references.

Prepared relationship associations include completed directional TargetBinding.
A bounded Core role-to-definition lookup supplies foundational bindings without
recursively acquiring the effective descriptor under construction; the
[descriptor specification](descriptors/descriptors-design-spec.md#foundational-targetbinding-acquisition)
defines this acquisition path. Ordinary descriptor callers retain trait-based
relationship reads. The foundation mechanism neither guesses missing binding values
nor introduces a blanket persisted-membership read requirement.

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

`get_saved_holon_by_key(key)` is the public, host-callable saved-holon lookup
operation. It returns the sole currently visible active head whose actual Key
matches the requested key, as a bound `SmartReference`. Its guest implementation may use internal keyed-`Owns` index
lookup and successor-traversal helpers; those helpers are not
separate public operations. A returned head's actual `Key` is equal to the
requested key. Retained historical keyed Owns entries discover candidate lineage
roots; they are not public aliases for a differently keyed current version. In
`V1(K1) -> V2(K1) -> V3(K2) -> V4(K2)` with only V4 active, K1 yields
HolonNotFound and K2 yields V4. There is no fallback to V2. Resolve all active
heads, filter by actual key, then require one distinct exact match; do not apply
ordinary reference access's unfiltered singular-selection check before matching;
relationship fetch itself preserves an ambiguous lineage as one unresolved reference.
Explicit relationship version policies remain available, but do not implicitly
turn default saved-key lookup into historical-key alias resolution.

The side-neutral `HolonServiceApi` exposes generic SmartLink expansion
capabilities. Client-side implementations reach their guest counterparts
through dances, because dances are the host-to-guest ingress mechanism. This
transport boundary does not turn generic expansion or the internal helpers
into transaction-level operations.

`HolonError` is the single error hierarchy for this operation. The following
outcomes remain distinct across service, dance, host/IPC, and loader
serialization boundaries:

- no matching visible head: `HolonError::HolonNotFound(key)`;
- two or more distinct matching active heads, within or across candidate lineages:
  `MultipleLineageHeads { key, lineage_roots, head_ids }`;
- malformed or cyclic visible successor topology:
  `LineageIntegrityError { key, lineage_root, reason }`, where `reason` is
  `CycleDetected`, `InvalidSuccessorTarget { target }`, or
  `MalformedSuccessorLink { detail }`;

These existing diagnostic forms do not require ordinary traversal to load successor
records to re-prove lineage membership. Cross-lineage membership violations are
rejected at Commit. Missing data is reported when a required operation actually
reads it, rather than by eager existence/membership preflight of every successor.

`HolonErrorKind` contains corresponding kinds for the two structured
errors. SmartLink, conductor, WASM, service, and wire failures propagate as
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
