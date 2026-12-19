# MAP _Holon Data Loader_ Design Specification (v1.6)

---

## 📘 Summary

The _Holon Data Loader_ converts holon data presented in JSON files into Holons and HolonRelationships that are staged and committed to a single MAP Space using existing MAP APIs.

Because MAP type definitions are themselves holons, the loader supports importing descriptor holons just like any other data. In canonical JSON imports, the `type` field is shorthand for a `DescribedBy` relationship, so runtime holons and schema descriptors share the same loader surface.

Input files are syntactically validated against a JSON Schema to ensure they represent well-formed holons, properties, and relationships.

Before persistence, public Commit invokes the shared, Holochain-independent semantic validator over
every live candidate in the staged Nursery. Semantic findings reject the complete Commit attempt
without writing nodes or relationships. Holochain validation callbacks remain responsible for
persistence-level integrity enforcement.

---

## Native literals before descriptor resolution

[Value Array](type-system/value-array-design-spec.md#tdl-and-json-import-literals)
defines explicit enum and bytes literals for scalar and array-valued properties.
TDL enum("Version") lowers to {"EnumValue":"Version"}; bytes([0,255]) lowers to
{"BytesValue":[0,255]}. Source arrays are plain lists of scalar forms, for example
[{"EnumValue":"Version"},{"EnumValue":"Lineage"}].

The host loader builder constructs the corresponding BaseValue / ValueArray directly
in LoaderHolon's existing property map before descriptor attachment or guest staging.
The guest mapper copies those native values. There is no extra literal property,
JSON-in-string encoding, semantic IR, pool, or cache. Parsing needs no ValueType or
ElementValueType lookup; descriptors later validate representation, membership and
constraints without converting values.

Plain strings remain strings, plain integer lists remain integer arrays, and bare
nested lists do not stand for bytes arrays. Mixed arrays, arbitrary property objects,
malformed literal objects, and null fail explicitly. Empty property arrays are invalid;
omit properties with no values. Explicit empty bytes scalars remain distinct and may
appear inside a populated bytes array.

DefaultValue follows the same rules and is already native-typed when ordinary producer
default population copies it. Preserve requiredness, contextual default validation,
and best-effort retries after relationship resolution. Remove descriptor-dependent
enum/default materialization and integer-list-to-bytes conversion; no final completion
operation distinguishes imported from ordinary values to repair their representations.
Commit validates explicit state without supplying defaults or changing representation.

## Contextual target: loading_space

Loads remain relocatable: the runtime provisions/designates their destination Space. An explicit
loading_space target refers to that existing designation, including a staged keyless Space during
bootstrap; it creates no Space, key, alias or load-set-scoped identity. Space assignment for Home
Space and this explicit domain relationship target use the same designated Space, but authoring
a domain association such as OfferedByHolonSpace remains an explicit import fact.

TDL writes the bare loading_space keyword only in relationships-map target positions. Canonical
loader JSON writes a target object {"$context": "loading_space"}; ordinary {"$ref": "loading_space"}
remains an opaque key. A target must carry exactly one keyed or contextual form. Unknown context
values, mixed identity/context fields and contextual markers in source/descriptor-key positions
are invalid input. Lists may mix contextual and ordinary targets while preserving authored order
and multiplicity. See the [TDL contract](type-system/tdl/tdl-spec.md#contextual-relationship-target-loading_space).

Both source forms lower to the existing LoaderHolonReference graph with a schema-backed explicit
context discriminator instead of HolonKey. Preserve the marker through parsing, mapping and
source conversion; the parser resolves nothing. The guest reference resolver obtains the executing
load transaction's designated Space and uses its actual bound reference. If no Space is designated,
report an operational loader-resolution error and skip Commit; do not look up a similarly named
key, select another Space or manufacture a saved identity. Descriptor endpoint validation remains
in the ordinary shared validation path after assembly.

Provisioning stages and designates the keyless Space before loading. Once the load has staged
HolonSpace.HolonType, attach the Space's DescribedBy before LoadHolons invokes its built-in Commit.
Do not import a keyed MAP.CoreSchemaSpace instance or add a second provisioning flow. Ordinary
loads reuse the designated saved Space. The same package can load unchanged into different Spaces;
the marker does not become a new reference variant, a persistent property on domain holons or an
extra relationship kind. Keep the built-in Commit inside the load call and make persistence
failure abort that entire call. On confirmed rollback, rerun LoadHolons from the same prepared
input and host pre-call transaction, preserving the already designated saved or staged keyless
Space. Do not transport a guest pre-persistence Nursery snapshot merely for this retry, and do
not allocate another bootstrap Space. Guest-local temporary/provisional identities may change;
no new node/link/index from the aborted attempt persisted. Validation rejection still returns its
staged findings for correction. Successful loading adopts returned state normally. A missing or
unusable response is an unknown outcome, not permission to assume rollback and rerun. See the
[atomic outcome contract](transactions/transactions-design-spec.md#commit-outcomes-and-resubmission).

---

## 🔄 What’s Changed in v1.6

- Explicit enum and bytes literals determine native representation during parsing.
- LoaderHolon carries native values, including defaults, before descriptor resolution.
- Default population retains its ordinary contract; descriptor-dependent conversion
  and the enum-materialization pass are removed.

## 🔄 What’s Changed in v1.4

- Descriptor attachment attempts defaults; later population attempts reconsider omissions
  after assembly. The enum-materialization behavior of that revision is superseded by v1.6.
- Saved write sources are promoted to staged replacements with net-change lifecycle accounting:
  replayed edges are no-ops, and new edges retain definitional or graph-only effects.
- Commit can target unchanged replacements accepted as `NoAction` using their saved identities;
  see [relationship anchoring](architecture/holons-shared-objects-layer-design-spec.md#relationship-anchoring).

---

## 🔄 What’s Changed in v1.3

This revision replaces inverse normalization with declared-only authoring and common Commit
validation. The loader assembles raw input while descriptor contracts may still be incomplete.

- Imports author declared relationships; the loader does not reverse inverse endpoints or rewrite
  them into declared occurrences.
- Pass 2 attaches `DescribedBy`, then `Extends`, then remaining relationships using ungoverned
  assembly writes. No loader-specific inverse-orientation classifier authorizes those writes.
- Commit rejects nonempty relationship collections absent from the completed source's effective
  declared contract before candidate persistence. Both inverse and unknown names produce
  `RuleViolation { code: "UndeclaredRelationship" }` and `LoadCommitStatus = Rejected`.
- Rejected staged sources remain available with projected actionable findings; independent
  operational loader errors remain load errors and may prevent Commit from being invoked.
- Commit materializes required inverses from accepted declared occurrences.

---

## 🔄 What’s Changed in v1.2

- **Unified `$ref` Model**
  - Replaced mixed and ambiguous reference semantics with a clean, key-based model
  - Removed distinction between staged vs saved references in syntax

- **Eliminated `temp_key`**
  - All references now use stable keys or IDs
  - Simplifies authoring and loader implementation

- **Introduced Staged-First Resolution**
  - Key-based references now resolve:
    1. Against holons in the current import
    2. Then against persisted holons
  - Enables order-independent and circular references

- **Simplified `$ref` Syntax**
  - Default form is now just `key`
  - `#` prefix retained for backward compatibility but made semantically inert

- **Opaque Key Handling**
  - Keys are treated as opaque strings by the loader
  - The loader does not parse type information out of key text
  - Any type-derived key structure is the responsibility of key rules, not loader syntax

- **Moved Authoring Details to Authoring Guide**
  - JSON structure, `$ref` usage examples, and formatting rules relocated
  - Design spec now focuses on architecture and semantics

- **Explicit `$ref` Resolution Semantics**
  - Defined deterministic resolution order
  - Established staged precedence over persisted holons

---

## 🧠 Design Principles

| Principle                  | Description                                                     |
|----------------------------|-----------------------------------------------------------------|
| Holonic Uniformity         | Everything — including types — is a holon                       |
| Two-Pass Resolution        | Prevents ordering constraints and supports circular references  |
| Identity-Based Referencing | Loader references resolve by logical identity using opaque keys |
| Descriptor Integrity       | Descriptor holons must satisfy their `DescribedBy` meta-type and inherited structural anchors |
| Import Scope               | One import targets one HolonSpace                               |
| Staged-First Resolution    | References prefer holons in the current import                  |
| Minimal Syntax             | Concise reference model with limited, consistent prefixes       |

---

## 🔗 `$ref` Model (Design-Level Specification)

Ordinary keyed holon references use a `$ref` string, interpreted as an opaque key rather than
a lifecycle marker. The explicit $context loading_space target above is the sole contextual
exception; it never reinterprets a $ref value.

### 🧠 Conceptual Model

A `$ref` identifies a holon by logical identity using its key.

The loader resolves references using a **staged-first strategy**, making imports deterministic and order-independent.

---

## ✅ Supported `$ref` Forms

### 1. Local Reference by Key

Allowed variants:

- `future-primal`
- `#future-primal`

**Design Semantics:**

- Identifies a holon by logical key
- The key is treated as an opaque string by the loader
- `#` prefix is retained for backward compatibility but is **semantically inert**

---

## 🔍 Resolution Semantics

### Key-Based References

For any reference of the form:

- `key`
- `#key`

Target resolution proceeds as follows:

1. Check staged holons (current import)
2. If not found, check saved holons (DHT)
3. If not found, fail resolution

For a relationship write source, use the staged source if present; otherwise promote the saved
holon to a staged replacement. Fail if neither exists. A base-key lookup reporting not found
means no staged match and permits the saved lookup; other lookup errors propagate.

---

## ⚠️ Critical Design Guarantees

- `$ref` syntax does **not encode lifecycle state** (staged vs saved)
- `#` prefix **MUST NOT alter resolution behavior**
- There is **no separate namespace** for staged holons
- Key-based references are **deterministic** due to staged-first resolution
- If a key exists in both staged and saved holons:
  - **Staged holon takes precedence**
- The loader treats keys as opaque strings and does not parse type information from key text

---

## 🧩 Design Implications of the `$ref` Model

### 1. Elimination of `temp_key`

- No transient identifier namespace is required
- Keys serve as stable identifiers across both staged and saved contexts
- Simplifies authoring and reduces cognitive overhead

---

### 2. Order Independence

Because references resolve against staged holons:

- Holons may reference others defined later in the file
- Circular references are naturally supported
- Import ordering is no longer significant

---

### 3. Unified Identity Model

There is no distinction in syntax between:

- referencing a holon being created
- referencing an existing holon

This enables:

- seamless merging of imports with existing data
- consistent mental model for authors and tooling

---

### 4. Opaque Keys

- Loader references remain concise and portable because they use keys
- Any type-derived key prefix is part of the key itself, not a loader qualifier
- The loader does not infer type from key text

This keeps loader behavior simple and aligned with key-rule ownership of key structure.

---

## 🧩 Process Overview

![img.png](media/DataLoaderFlow.png)

---

## 🧭 Step-by-Step Flow

1. Author TDL or MAP JSON
2. Generate MAP JSON from TDL when applicable
3. Validate the source document structure
4. Parse explicit literals into native LoaderHolon properties
5. Preserve keyed references and source provenance in the existing loader graph
6. Invoke Holon Data Loader
7. Stage holons (Pass 1)
8. Resolve relationships (Pass 2)
9. Retry ordinary default population using already native-typed values
10. Invoke Commit
11. Commit validates the actual explicit state of every live Nursery candidate
12. Commit persists only when validation succeeds

---

## 💾 Staging and Commit Process

### Pass 1: Stage Holons
- Create in-memory holon representations
- Populate properties only
- Register keys for resolution
- Queue relationships for Pass 2

---

### Pass 2: Resolve and Stage Relationships
- Resolve ordinary `$ref` targets and explicit loading_space targets through their distinct contracts
- Resolve descriptor `DescribedBy` links first through `with_descriptor()`, which may already
  populate some defaults against the contract currently available
- Resolve `Extends` links next so descriptor ancestry is queryable
- Preserve authored relationship input for common Commit validation; do not infer inverse orientation from targets
- Populate remaining relationship links against the now-queryable descriptor graph

When a write source resolves to a saved holon not yet staged, assembly writes to its staged
replacement, retaining cloned baseline relationships. Skip targets already present; after Pass 2c,
account for net additions against the assembled contract using effective `IsDefinitional`: true
produces a new version; false receives graph-only accounting. Undeclared names preserve lifecycle
and are rejected by Commit. Other classification failures are diagnosed and conservatively
produce a new version. This accounting does not authorize relationships.
Reattaching the same descriptor preserves its edge; replacing it is definitional.
See [relationship mutation](architecture/holons-shared-objects-layer-design-spec.md#relationship-mutation).

---

### Final Default Population

After relationship assembly, the loader may retry the shared
WritableHolon::populate_defaults() operation over the staged workset. This fills only
absent required properties whose typed defaults are available. Earlier attachment-time
attempts may already have supplied some defaults. Neither attempt converts literals,
retypes explicit values, or tests import origin to decide representation.

Collect operational errors with ordinary loader provenance and skip Commit if any
occur. An undescribed holon remains untouched for Commit's missing-descriptor finding.
Success establishes neither completeness nor validity; see the
[shared population contract](descriptors/layered-desc-arch.md#6-best-effort-default-population).
Diagnostic error holons author DescribedBy directly without attempting defaults, so
reporting does not depend on the malformed descriptor graph being reported.

---

### Commit
- Invoke the shared Holon Validator over the complete staged Nursery
- Persist holons and relationships only when blocking validation failures are absent
- Write nodes and SmartLinks through normal Commit processing
- Use the shared [target-identity rules](architecture/holons-shared-objects-layer-design-spec.md#relationship-anchoring),
  including saved source anchors for targets accepted as `NoAction` in this invocation

---

## 🔁 Declared vs Inverse Relationships

- Declared relationships are the authoritative authored facts
- Local inverse relationships are derived and materialized by Commit
- Cross-space inverse relationships are deferred to the receiving Space's pull-driven processing
- Inverse relationships are not directly authored by the loader

### Import Authoring Rule

Imports must author every relationship in its declared orientation. The loader does not normalize
inverse-oriented input: it neither reverses endpoints nor deduplicates an inverse-authored
occurrence against its declared counterpart.

Imported inverse or unknown relationship names are preserved during assembly. Once the graph is
complete, Commit requires each nonempty authored collection to be licensed by its source's effective
declared contract. Violations return `LoadCommitStatus = Rejected`, zero committed holons, and
`RuleViolation { code: "UndeclaredRelationship" }` findings on the offending staged sources. Their
relationship subjects identify source, name, and target through guest → wire → client projection.
The transaction remains available for correction and retry. No node or relationship is written by
the rejected invocation.

This semantic rejection is not an operational `HolonLoadError`. Unresolved import references and
other operational loader failures remain distinct and may yield `Skipped` before Commit.

Materializing the local inverse occurrence remains Commit's responsibility, derived from the declared
occurrence the import authored.

---

## 📌 Import keys

Every imported holon requires an authored key and a keyed effective rule.
`$ref` resolves through authored keys. Create holons governed by the keyless
strategy through programmatic staging. The runtime-designated keyless Space can be referenced
through loading_space without importing or assigning a key to that Space.

---

## 🔍 Validation Lifecycle

### 1. Pre-Load (Schema Validation)
- JSON Schema ensures structural correctness
- Cascading validation across Meta, Core, and Domain schemas

---

### 2. Loader Resolution Diagnostics
- `$ref` targets must resolve
- Key uniqueness enforced
- Relationship input is preserved for source-contract assessment by Commit
- Loader-specific relationship/reference diagnostics reported

---

### 3. Commit Validation
- Commit evaluates the active Capability 1 semantic rules over every live staged candidate
- Blocking semantic findings return a rejected response and prevent all node and relationship
  persistence
- Commit also checks populated authored names against effective declared relationship contracts
- Broader relationship endpoint, collection, and cardinality validation remain future capabilities

---

## 🔮 Future Enhancements

- Schema validation for `$ref` expressions
- Streaming imports
- Reference diagnostics
- Preview (dry-run) mode
- Cross-space resolution via relationship navigation or Dance requests if later required

---

## 📎 Summary

The Holon Data Loader provides:

- A unified import mechanism for types and instances
- Deterministic, order-independent loading via two-pass resolution
- A simplified, key-based `$ref` model
- Commit-driven validation across schema and runtime layers
- Seamless integration with MAP’s holonic and agent-centric architecture

The `$ref` model is central to this design, enabling deterministic staged-first, saved-second resolution while keeping loader responsibilities narrow: resolve opaque keys, not interpret key structure.
