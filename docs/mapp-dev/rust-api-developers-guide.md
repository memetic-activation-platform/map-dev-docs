# MAP Rust-API Developer Guide

The **reference layer** is the boundary between your application code and the underlying holon store and services. It provides:

* **Uniform handles (“references”) to holons**, regardless of whether they are transient, staged, or cached/saved.
* A **small, consistent read/write API** that hides internal manager and phase differences.
* High-level **operations** for staging, committing, and deleting.
* A **curated prelude** for ergonomic imports and a stable public API.

This guide explains the API surface and shows how to perform the most common tasks.

---

## 1. Prelude

To simplify imports, use the MAP prelude:

```rust
use holons_prelude::prelude::*;
```

This brings into scope:

* Core value and identifier types (`BaseValue`, `MapString`, `HolonId`)
* Reference traits and types (`HolonReference`, `ReadableHolon`, `WritableHolon`, `TransientReference`, `StagedReference`, `SmartReference`)
* Transaction-context types (`TransactionContext`, `TransactionContextHandle`)
* Collection read types (`HolonCollection`, `HolonCollectionHandle`, `HolonCollectionReadGuard`, `RelationshipMap`)
* Type-name helpers (`CorePropertyTypeName`, `CoreRelationshipTypeName`, `ToPropertyName`, `ToRelationshipName`)
* Dance protocol builders (`holon_dance_builders::*`)
* Query types (`Node`, `NodeCollection`, `QueryExpression`)

> Use `holons_prelude::prelude::v1::*` if you need to pin to a stable prelude version.

---

## 2. Context: your execution environment

A TransactionContext supplies transaction-scoped resolution and mutation services.
Runtime HolonReferences are bound to that context. Ordinary reference operations
use the binding already carried by the reference; callers do not pass a separate
context to key, property or relationship reads and writes.

```rust
let label = reference.key()?;
let title = reference.property_value(P::Title)?;
let children = reference.related_holons(R::HasChild)?;
```

Creation, staging and Commit use the transaction's orchestration surface. That
is distinct from passing context into every reference operation. Keep references
within their supported transaction lifetime and let the Reference Layer enforce
access and phase rules.

---

## 3. Reference Kinds

`HolonReference` is the umbrella type that can represent any phase:

* **`TransientReference`** — in-memory, mutable, not persisted.
* **`StagedReference`** — managed and ready to commit.
* **`SmartReference`** — read-only, backed by a saved holon in cache or storage.

All three implement the `ReadableHolon` trait; transient and staged also implement `WritableHolon`.

| Type                 | Backing store | Read | Write | Commit |
| -------------------- | --------------| ---- | ----- | ------- |
| `TransientReference` | In-memory | ✅ | ✅ | ❌ (must stage) |
| `StagedReference` | Staging area | ✅ | ✅ | ✅ |
| `SmartReference` | Saved/cache | ✅ | ❌ | ❌ |

---

## 4. Collections

HolonCollection stores target references, conditional aligned occurrence IDs and
key indices. It is not necessarily a set: ordering and duplicate policy come
from the governing relationship descriptor. Reference-level reads return a
HolonCollectionHandle with a restricted read guard, not a writable collection.

### Reading related holons

```rust
let tasks = project_ref.related_holons(R::HasTask)?;
let view = tasks.read()?;
for task_ref in view.get_members() {
    println!("Task title: {:?}", task_ref.property_value(P::Title)?);
}
```

### Count, indexed lookup and target membership

```rust
let count = view.get_count();
if count.0 > 0 {
    let first = view.get_by_index(0)?;
    println!("First task: {:?}", first.key()?);
}
let has_task = view.get_members().contains(&some_ref);
let target_references = view.get_members().clone();
```

The vector above contains target references only. To preserve occurrence IDs and
key indices as well, take an explicit detached collection snapshot:

```rust
let snapshot = tasks.snapshot()?;
let occurrence_ids = snapshot.occurrence_ids();
```

A snapshot does not grant write access to the source's membership. Original
member references retain their normal target access and resolution context.

### Keyed lookup

```rust
if let Some(found) = view.get_by_key(&MapString("task-42".into()))? {
    println!("Found task: {:?}", found.key()?);
}
```

Keyed lookup is not an occurrence selector when a target is repeated.

### Mutation and lifecycle

Release the read guard before mutating the source. Every read handle is
restricted, including handles obtained from transient or staged sources.
If project_ref is writable, structural source changes use its bound
WritableHolon operations:

```rust
drop(view);
project_ref.add_related_holons(R::HasTask, vec![child_ref])?;
project_ref.remove_related_holons(R::HasTask, vec![old_child_ref])?;
```

The source's access rules, descriptor policy and lifecycle govern these calls.
Mutating a detached snapshot does not edit its original source. There is no
public raw collection write lock, concrete-type Deref, HolonCollectionApi trait
or standalone TransientCollection struct.

Positional insertion/movement, opaque mutation anchors and the scoped
OrderedCollection adapter belong to the target design; RC1's delivered read
surface alone does not establish those operations or saved manual ordering.
The [shared collection contract](https://github.com/memetic-activation-platform/map-dev-docs/blob/codex/890-manually-ordered-relationships/docs/core/architecture/holons-shared-objects-layer-design-spec.md#relationship-collection-representation)
and [ordered mutation contract](https://github.com/memetic-activation-platform/map-dev-docs/blob/codex/890-manually-ordered-relationships/docs/core/architecture/holon-layered-representation-design-spec.md#ordered-relationship-mutation-on-writableholon)
define the target; the [delivery plan](https://github.com/memetic-activation-platform/map-dev-docs/blob/codex/890-manually-ordered-relationships/docs/core/architecture/relationship-collections-impl-plan.md#delivery-checkpoint)
records the implemented boundary and temporary limits.

| Operation | Surface | Meaning |
| --- | --- | --- |
| get_count / get_members | Read guard | Count or inspect target references |
| get_by_index / get_by_key | Read guard | Fallible position/key lookup |
| occurrence_ids | Read guard or snapshot | Inspect conditional aligned membership metadata |
| snapshot | Read handle | Copy membership and metadata into a detached value |
| add_related_holons / remove_related_holons | Writable source reference | Edit source membership under access/lifecycle rules |

---

## 5. Read API (all reference types)

Every `HolonReference` implements `ReadableHolon`. That means **the same read calls work** on `TransientReference`, `StagedReference`, and `SmartReference` alike. Reads are phase-safe and use the transaction binding already carried by the reference.

### Core calls

```rust
let key_opt      = reference.key()?;                               // Option<MapString>
let vkey         = reference.versioned_key()?;                     // Versioned key (type+key+rev/epoch)
let title_opt    = reference.property_value(&P::Title)?;         // Option<PropertyValue>
let children     = reference.related_holons(R::HasChild.as_relationship_name())?; // HolonCollectionHandle
```

Other useful calls:
- `all_related_holons()` – returns a RelationshipMap whose public lookup/iteration exposes restricted collection handles under the existing retrieval policy
- `holon_id()` – low-level persistent identifier (when applicable)
- `predecessor()` – previous version (if any)
- `definitional_equivalence(other)` – diagnostic comparison of two holon
  definitions
- `into_model()` – materialize a snapshot model (e.g., for serialization or UI presentation)

---

### Ergonomic usage patterns

#### 1) Keys and versioned keys
Use `key()` where present (some holons may be keyless) and fall back gracefully:

```rust
let label = reference
    .key()?
    .map(|k| format!("key: {}", k.0))
    .unwrap_or_else(|| "keyless".to_string());

let vkey = reference.versioned_key()?; // Stable for logs, audit, and idempotency
```

#### 2) Properties with defaults
`property_value` returns `Option<PropertyValue>`. Provide sensible defaults at the edge:

```rust
let title = reference
    .property_value(&P::Title)?
    .and_then(|v| v.as_string())                // Convert if your ValueType is String-like
    .unwrap_or_else(|| "Untitled".to_string());
```

> Tip: keep **type conversion at the edge** (e.g., UI layer). Treat raw `PropertyValue` as data until you must render or compute.

#### 3) Navigating relationships
Use relationship constants for clarity and refactor safety:

```rust
let children = reference.related_holons(R::HasChild.as_relationship_name())?;
for child in children.read()?.get_members() {
    let ck = child.key()?;
    let ct = child.property_value(&P::Title)?.and_then(|v| v.as_string());
    println!("child {:?} titled {:?}", ck, ct);
}
```

Fetch all relationships when you need to render a full card/graph:

```rust
let relmap = reference.all_related_holons()?;
for (rel_name, collection) in relmap.iter() {
    println!("{}: {} linked holons", rel_name, collection.read()?.get_count().0);
}
```

#### 4) Lineage-aware reads
When building edit screens for saved holons:

```rust
if let Some(prev) = reference.predecessor()? {
    println!("has predecessor with key {:?}", prev.key()?);
}
```

#### 5) Snapshotting for UI/persistence
Prefer `into_model` for immutable snapshots passed to views or serialization:

```rust
let model = reference.into_model()?;
// pass `model` to your presentation layer or serializer
```

---

### Applicability (access rules)

- **Read is allowed on all phases**: Transient ✅, Staged ✅, Smart ✅.
- Access control is automatically enforced; if a read is not permitted **you’ll get an error** (see below).
- The same method set works across phases, so you can write one code path for all references.

> You never need to detect the phase to read. Call the method; the context routes it correctly.

---

### Error behavior you should expect here

All reads return `Result<_, HolonError>`. Common cases for this section:

- `HolonError::NotAccessible` — read not permitted for the current state of this holon
- `HolonError::InvalidHolonReference` — reference cannot be resolved (e.g., missing, malformed, or out-of-scope).
- `HolonError::InvalidType` / `HolonError::UnexpectedValueType` — property exists but the value type doesn’t match your expectation.
- `HolonError::EmptyField` — property required by your logic is unset.

> The guide’s **Error Handling** section enumerates all variants and recommended remedies. In read paths, prefer **graceful fallbacks** and **edge validation** (e.g., default titles, optional render elements).

---

### Practical examples

**Read a title with a default and render children count**
```rust
fn render_card(
    item: &HolonReference,
) -> Result<(), HolonError> {
    let title = item.property_value(&P::Title)?
        .and_then(|v| v.as_string())
        .unwrap_or_else(|| "Untitled".to_string());

    let kids = item.related_holons(R::HasChild.as_relationship_name())?;
    println!("{} ({} items)", title, kids.read()?.get_count().0);
    Ok(())
}
```

**Copy relationship snapshots while retaining occurrence metadata**
```rust
fn gather_relationships(
    item: &HolonReference,
) -> Result<Vec<(RelationshipName, HolonCollection)>, HolonError> {
    let relationships = item.all_related_holons()?;
    let mut out = Vec::new();
    for (name, collection) in relationships.iter() {
        out.push((name, collection.snapshot()?));
    }
    Ok(out)
}
```

Use occurrence-aware transport for these snapshots. The legacy target-only
NodeCollection all-related response refuses identity-bearing collections;
converting to a vector of targets is not a lossless membership transfer.

---

### Summary table

| Method | Returns | Notes |
|---|---|---|
| `key()` | `Result<Option<MapString>, HolonError>` | Keyless holons return `None`. |
| `versioned_key()` | `Result<MapString, HolonError>` | Stable identifier for logs/audits. |
| `property_value(P::X)` | `Result<Option<PropertyValue>, HolonError>` | Convert at the edge (`as_string()`, etc.). |
| `related_holons(R::X)` | `Result<HolonCollectionHandle, HolonError>` | Restricted collection read capability. |
| `all_related_holons()` | `Result<RelationshipMap, HolonError>` | Public entries expose restricted read handles. |
| `holon_id()` | `Result<HolonId, HolonError>` | May be unavailable for purely transient holons. |
| `predecessor()` | `Result<Option<HolonReference>, HolonError>` | Present on versioned/saved lineages. |
| `definitional_equivalence(other)` | `Result<EquivalenceOutcome, HolonError>` | Diagnostic definition-level comparison. |
| `into_model()` | `Result<HolonNodeModel, HolonError>` | Immutable snapshot for UI/serialization. |

**Takeaways**
- One trait, all phases: **write once, read anywhere**.
- Treat properties as optional until rendered; **fail soft** at the edge.
- Use relationship constants for clarity and stability.

## 6. Write API (transient/staged only)

Available via `WritableHolon`:

```rust
reference.with_property_value(P::Title, "Hello".into())?;
reference.remove_property_value(P::Obsolete)?;
reference.add_related_holons(R::HasChild.as_relationship_name(), vec![child_ref])?;
reference.remove_related_holons(R::HasChild.as_relationship_name(), vec![child_ref])?;
reference.with_descriptor(descriptor_ref)?;
reference.with_predecessor(Some(prev_ref))?;
```

---

## 7. Staging and Commit

High-level helpers in `holon_operations_api`:

* **Stage a new holon**
  ```rust
  let staged = stage_new_holon_api(context, transient)?;
  ```
* **Stage a new version** of a saved holon
  ```rust
  let staged = stage_new_version(context, smart_ref)?;
  ```
* **Commit all staged changes**
  ```rust
  let commit_response = commit_api(context)?;
  ```

`CommitResponse` includes:
* `saved_holons`
* `abandoned_holons`
* `commits_attempted`

`(saved + abandoned == attempted)` indicates completion.

---

## 8. Cloning holons

MAP offers three public clone operations, depending on your intent.

### A. `ReadableHolon::clone_holon` → `TransientReference`

```rust
fn clone_holon(
    &self,
    context: &dyn HolonsContextBehavior,
) -> Result<TransientReference, HolonError>
```

Any holon—saved, staged, or transient—can be cloned.  
The result is always a **new transient holon**, detached from lineage or staging metadata but preserving its property and relationship data.

Use this for creating a **scratch copy**:

```rust
let transient_clone = any_reference.clone_holon(context)?;
transient_clone.with_property_value(P::Title, "Draft copy".into())?;
```

---

### B. `stage_new_version` → `StagedReference`

```rust
fn stage_new_version(
    context: &dyn HolonsContextBehavior,
    current_version: SmartReference,
) -> Result<StagedReference, HolonError>
```

Creates a **new staged holon** as an update to an existing saved holon, retaining lineage through the `Predecessor` relationship.

```rust
let staged = stage_new_version(context, saved_ref)?;
staged.with_property_value(P::Status, "Revised".into())?;
```

---

### C. `stage_new_from_clone` → `StagedReference`

```rust
fn stage_new_from_clone(
    context: &dyn HolonsContextBehavior,
    original_holon: HolonReference,
    new_key: MapString,
) -> Result<StagedReference, HolonError>
```

Creates a **new staged holon** from any existing one, **without** lineage.  
Ideal for templates or derivatives.

```rust
let staged_clone = stage_new_from_clone(context, original_ref, MapString("copy-123".into()))?;
```

| Operation | Input | Output | Lineage | Typical use |
|------------|--------|---------|----------|--------------|
| `clone_holon` | Any | `TransientReference` | ❌ | Scratch copy |
| `stage_new_version` | `SmartReference` | `StagedReference` | ✅ | Update existing |
| `stage_new_from_clone` | Any | `StagedReference` | ❌ | Derive new holon |

---

## 9. Typical Flows

### Create → stage → commit

```rust
let t = create_empty_transient_holon(context, MapString("MyType".into()));
t.with_property_value(P::Key, "example-1".into())?;
let staged = stage_new_holon_api(context, t)?;
let resp = commit_api(context)?;
```

### Fetch saved holon → stage new version

```rust
let smart = HolonReference::from_id(saved_id);
let staged = stage_new_version(context, smart)?;
staged.with_property_value(P::Title, "updated".into())?;
let resp = commit_api(context)?;
```

### Derive new staged holon from existing

```rust
let staged_clone = stage_new_from_clone(context, existing_ref, MapString("copy-2".into()))?;
```

---

## 10. Relationships

* **Read**:  
  Smart holons fetch from cache (with fetch-on-miss).  
  Staged and transient holons use local relationship maps.

* **Write**:  
  Only staged or transient references can modify relationships.  
  Use `add_related_holons`, `remove_related_holons`, or `with_descriptor`.

---

## 11. Query Layer

`Node`, `NodeCollection`, and `QueryExpression` express queries over holons.

```rust
let expr = QueryExpression::property_equals(P::Title, "Hello".into());
let nodes: NodeCollection = run_query(context, expr)?;
for node in nodes {
    println!("Found: {:?}", node.key()?);
}
```

> Note: The query API is evolving. Current support includes basic property and relationship predicates.

---

## 12. Dance Builders

`holon_dance_builders::*` provides ergonomic constructors for standard Dances:

```rust
let request = build_commit_dance_request(staged_refs);
let response: DanceResponse = send_dance(context, request)?;
if response.status_code == ResponseStatusCode::Ok {
    println!("Commit succeeded!");
}
```

Builders are the preferred way to trigger standardized Dances that cross the membrane boundary.

---

## 13. Access Control

All reference operations are validated against an `AccessType`:

| AccessType | Transient | Staged | Smart |
|-------------|------------|--------|--------|
| Read | ✅ | ✅ | ✅ |
| Write | ✅ | ✅ | ❌ |
| Clone | ✅ | ✅ | ✅ |
| Commit | ❌ | ✅ | ❌ |
| Abandon | ✅ | ✅ | ❌ |

Unauthorized actions raise `HolonError::NotAccessible`.

---

## 14. Error Handling

All functions return `Result<_, HolonError>`.  
Common variants include:

* `NotAccessible` – operation not permitted in this phase
* `InvalidHolonReference` – bad or missing reference
* `InvalidType`, `UnexpectedValueType`, `EmptyField` – schema or data errors

Errors returned through Dances can also be mapped to `ResponseStatusCode`.

---

## 15. Style & Conventions

* Use explicit suffixes (`*_reference`) for reference variables.
* When APIs expect `Vec<HolonReference>`, wrap explicitly:

  ```rust
  HolonReference::Transient(transient_reference)
  ```

---

## 16. Where to Look

* **Prelude:** `holons_prelude::prelude`
* **Context behavior:** `reference_layer/context_behavior.rs`
* **Operations API:** `reference_layer/holon_operations_api.rs`
* **Reference traits and types:** `reference_layer/holon_reference.rs`, `readable_holon.rs`, `writable_holon.rs`, `staged_reference.rs`, `transient_reference.rs`
* **Access and state:** `core_shared_objects/holon/state.rs`
* **Dance builders:** `holon_dance_builders`
* **Query layer:** `reference_layer/query_api.rs`

---

## 17. Evolving Areas

* Validation runs primarily at commit.
* Fluent chaining (`&Self`) is being standardized in setters.
* The query API will expand to richer predicates.
* Additional Dances (Loader, Validation) will reuse the same reference layer interface.
