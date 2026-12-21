# MAP Type Definition Language (TDL) Specification v0.14

## **Validation status:**

The Schema 2.0 Core Schema TDL corpus is the primary test of this specification's syntactic
completeness and expressive adequacy. Conformance to this revision requires explicit
enum/bytes literals and preservation of their native distinctions in generated imports;
legacy conversion by an older loader does not establish conformance. The corpus expresses
graph-derived Instance TypeKind
classification through explicit `DefinesInstanceTypeKind` anchor values and contains no authored
legacy `TypeKind` property, enum, or key rule.

The representation architecture is resolved: the TDL parser produces the same schema-backed
`LoaderRefRep` holon graph as the MAP JSON parser. Source conversion may render JSON or TDL
directly from that graph. When loading, the existing Holon Loader resolves `LoaderRefRep` into the
staged Holons Core shared-object and Reference Layer representation. Guest-side Schema 2.0
semantics operate through `HolonDescriptor` and its typed descriptor wrappers. There is no separate
semantic IR or graph-adapter layer.

Descriptor-semantic conformance is owned by Descriptor-Aware Holon Validation, not by TDL. Core
defines the Commit `ValidationRule` families and typekind-compatible `ValidationBindings`
relationships; the [Validation Schema extension](../../validation/validation-schema-design-spec.md)
defines implementations, results, and non-Commit rule families. TDL may author these holons and
relationships like any other schema content, but the TDL parser does not execute validation-rule
semantics during source conversion.

## ChangeLog

Entries before `v0.14` describe the model implemented by those historical revisions. Where they
conflict, the `v0.14` rules are authoritative.

- `v0.14`

  - defines the source package used to bind authored references: an explicit `ComponentOf` or
    `RuleOf` owner, otherwise the file's declared Schema
  - defines the authored reference surface shared by static source verification and runtime
    DS-SCHEMA-002 enforcement
  - rejects authored `Predecessor` relationships; infrastructure records version ancestry
  - requires keys to be unique across the repository source corpus

- `v0.13`

  - makes enum tokens and bytes explicit with enum("token") and bytes([0,255])
  - preserves these scalar forms as EnumValue / BytesValue objects in generated JSON
  - keeps arrays as homogeneous lists of scalar literals and removes descriptor-dependent
    representation conversion, including enum/default repair after loading
  - requires explicit enum literals in deletion_semantic clauses

- `v0.12`

  - retires the `allows_additional_properties` and `allows_additional_relationships` keywords with
    the obsolete Core Schema properties they represented
  - requires every authored property and relationship-map entry to bind to the effective contract

- `v0.11`

  - moves directional relationship cardinality from relationship-descriptor properties to explicit,
    named `CardinalityConstraint` instances attached through `Constraints`
  - retains `cardinality min..max` / `cardinality min..*` as compact syntax only inside a compatible
    explicitly authored cardinality-constraint instance
  - forbids the compiler from synthesizing a constraint holon, its identity, ownership, or a
    `Constraints` occurrence from a relationship declaration

- `v0.10`

  - Added _Appendix C  Mechanical Decompile Keyword Selection_
  - Clarified that TDL delegates descriptor-semantic conformance to Descriptor-Aware Holon
    Validation and may author Core validation vocabulary and Validation Schema extension holons as
    ordinary schema content.

- `v0.9`

  - aligns TDL with Descriptor-Kernel Semantic Rules v2.0.1 and its four kernel jobs
  - adds `DefinesInstanceTypeKind` as an ordinary authored Boolean descriptor property whose
    local `true` value explicitly designates an abstract Instance TypeKind anchor
  - derives `InstanceTypeKind(T)` from the nearest designated anchor in `L(T)` while retaining
    descriptor identity and `Extends` as the authority for subtype classification
  - retires `TypeKind.PropertyType`, `TypeKind.MapEnumValueType`, and
    `TypeKindRule.KeyRuleType` from the Schema 2.0 TDL corpus
  - permits any descriptor to be self-describing when it satisfies the ordinary describing-type
    compatibility and conformance rules; no semantic rule follows `DescribedBy` transitively
  - delegates descriptor validation to the stable `DS-*` rules instead of restating a second
    TDL-specific semantic checklist
  - authors inverse pairing once, through declared-side `HasInverse`, and removes the redundant
    inverse-side `inverse (...)` clause
  - records the current corpus dependency cycles and parser failure as implementation work rather
    than weakening the normative dependency or syntax rules

- `v0.8`

  - resolves the semantic middle as the explicit Holons Core graph accessed through
    `HolonDescriptor` and existing Reference Layer operations, retiring the separate Canonical
    Holon IR as a target architecture
  - unifies the descriptor hierarchy by defining `MetaTypeDescriptor Extends HolonType`
  - defines one generalized `(HolonType)-[DescribedBy]->(TypeDescriptor)` relationship and
    `(TypeDescriptor)-[Instances]->(HolonType)` inverse
  - introduces abstract `RelationshipType` as the shared classification parent of declared and
    inverse relationship descriptor roots
  - distinguishes meta-type conformance contracts from endpoint types
  - defines endpoint compatibility through the endpoint holon's direct describing type
  - requires explicit directional deletion semantics on declared and inverse relationship
    descriptors
  - identifies `MetaValueType` as the Core Schema describing type for enum-variant descriptor
    declarations
  - permits abstract descriptor holons to omit category-specific positive-minimum conformance
    members while enforcing the universal descriptor baseline and validating supplied members
  - introduces `instance` as the generic holon declaration form while retaining specialized
    descriptor declaration forms and the compilation-scoping `schema` form
  - derives descriptor category from identity and transitive `Extends` rather than authored
    `TypeKind`
  - requires quoted keys and references when whitespace makes bare form ambiguous
  - renames descriptor shorthand `keyrule` to `instance_keyrule`, which lowers to
    `InstanceKeyRule`
  - represents unbounded relationship cardinality as `min..*`, lowering `*` to an absent optional
    `MaxCardinality` rather than a finite sentinel
  - defines `BaseValueValueType` as the broad representation type for `DefaultValue`, with
    dependent validation against the carrying property descriptor's selected `ValueType`

- `v0.7`

  - requires every descriptor declaration to provide an explicit `type` clause that lowers to
    `DescribedBy`
  - makes `Extends` genuinely optional for every descriptor; omission means that no local
    `Extends` relationship is populated
  - defines the declaration identifier as the descriptor's authored key and validates that key
    against the effective key rule supplied by the descriptor's explicit type
  - requires descriptor and schema references to use keys
  - replaces holon property/relationship attachment shorthand with an explicit relationship map
    capable of representing both instance-contract declarations and other populated descriptor
    relationships
  - removes TDL name-based and declaration-kind-based bootstrap exceptions
  - preserves only representation-level bootstrap sufficient to resolve keys, references, and the
    explicitly authored reflective graph

- `v0.6`

  - aligns TDL lowering and validation with the Schema 2.0 two-hierarchy model rooted at
    `MetaTypeDescriptor` and abstract `TypeDescriptor`
  - removes general `TypeKind` compatibility from `Extends` validation
  - separates descriptor self-conformance, described-instance contracts, and inherited populated
    descriptor values
  - replaces blanket Boolean omission handling with guest-side materialization of required
    descriptor defaults during Holon Loading
  - aligns contract inheritance, kernel inheritance rules, admissibility, endpoint, and key-rule
    semantics with the shared descriptor-semantics kernel
  - retains a fixed grammar by expressing schema-defined descriptor properties through one generic
    property-assignment clause rather than schema-specific keywords

- `v0.5`

  - replaces projected-TypeKind and fixed-slot validation with descriptor-driven holon conformance
  - establishes shared descriptor-semantics behavior over the explicit holon graph through
    `HolonDescriptor`
  - makes the existing descriptor inheritance rules authoritative for lineage, inherited-member
    flattening, identity-based deduplication, and cycle/cardinality errors
  - retains source-adapter syntax/default responsibilities and the existing runtime-loader boundary
  - clarifies that R5 code generation and R6 editor services consume, but do not redefine, the
    shared descriptor semantics established in R4

- `v0.4`

  - renamed Domain Specific Lanuguage (DSL) to Type Definition Language (TDL) 
  - moved complete formal EBNF grammar for TDL to the Appendix
  - aligns TDL validation with a source-neutral holon-representation boundary
  - replaces non-extensible property/relationship rules with TypeKind-compatible inheritance
  - defines layered diagnostics, post-lowering requiredness, relationship inverse completeness,
    effective key-rule validation, semantic diff/fidelity, and loader projectability

- `v0.3`

  - aligned the DSL with the then-current `DescriptorRoot` model, superseded by the Schema 2.0
    two-root model in `v0.6`
  - replaces implicit `DescribedBy #TypeDescriptor` with TypeKind-specific
    meta-type injection
  - clarifies that the JSON `type` field compiled by the DSL is shorthand for
    `DescribedBy`
  - clarifies that `extends` remains single inheritance and defaults to the
    appropriate abstract type anchor
  - replaced examples that used the then-removed `TypeDescriptor` node with
    `DescriptorRoot` or concrete descriptor identifiers
  - treated `DescriptorRoot` and top-level abstract anchors as bootstrap
    exceptions rather than ordinary DSL declarations

- `v0.2`

  - introduces explicit document versioning
  - adds schema-level `depends_on` declarations
  - adds schema declaration bodies with `header` and openness flags
  - adds `properties` and `relationships` attachment blocks for `holon`
    declarations
  - adds qualified relationship references for attachment blocks
  - promotes braced declaration bodies and nested block styling as the
    preferred authoring form
  - renames generic metadata blocks to `header` blocks
  - adds `deletion_semantic` as an explicit relationship clause
  - adds `allows_additional_properties` and
    `allows_additional_relationships` as explicit holon openness flags
  - clarifies compiler responsibilities for `InstanceProperties` and
    `InstanceRelationships`

This document rigorously defines a Type Definition Language (TDL) for authoring MAP schema packages
in a compact, human-readable form that lowers deterministically into the source-neutral
`LoaderRefRep` holon graph used by the Holon Loader. That graph can be rendered as MAP JSON or
canonical TDL without introducing another semantic representation.

TDL supports generic holon instances as well as specialized declaration forms for type descriptor
holons. The specialized forms provide descriptor-oriented shorthand; they do not establish a
separate representation or author category metadata. The specialized `schema` form establishes
compilation scope and lowers to the schema holon contributed by the file.
MAP JSON and TDL are concrete source syntaxes. Both lower to `LoaderRefRep`; neither is the semantic
middle. After guest-side reference resolution, the staged Holons Core shared-object and Reference
Layer representation is the graph over which descriptor semantics operate.
In compiled JSON, the `type` field is shorthand for a holon's `DescribedBy` relationship.
Every non-schema declaration therefore supplies an explicit `type` clause. A descriptor may
describe the instance shape of its type by populating `InstanceProperties` and
`InstanceRelationships` through its relationship map.

---

# 1. Design Principles

The TDL is designed to satisfy the following constraints:

1. TDL can author generic holon instances and type descriptor holons in one schema package.
2. Every non-schema declaration explicitly supplies exactly one `type` key, which lowers to
   `DescribedBy`. Declaration forms do not select or default the describing type.
3. Every descriptor may supply at most one `extends` clause. Omission means that the descriptor
   has no local `Extends` target.
4. Every descriptor belongs to exactly one schema via the `ComponentOf` relationship implied by
   its containing TDL file.
5. A TDL file contributes holons to **exactly one schema**. Implicit `ComponentOf` applies only to
   descriptor declarations, not generic instances. A generic `Constraint`, `ValidationRule`, or
   key-rule instance explicitly authors its required `RuleOf` relationship to its one
   origin Schema; `Rules` is the derived inverse. A concrete `KeyRuleType` declaration remains a
   descriptor Component and does not author `RuleOf` merely by describing such instances.
6. The specialized `depends_on` clause establishes the dependency closure needed for resolution
   and lowers to the schema holon's semantic `DependsOn` relationship.
7. `Extends` uses optional single inheritance in the unified hierarchy rooted at abstract
   `TypeDescriptor`; `MetaTypeDescriptor Extends HolonType` establishes the meta-type branch.
8. Descriptor classification and runtime-wrapper admissibility derive from resolved descriptor
   identity and transitive `Extends`. A descriptor's `InstanceTypeKind` is the nearest abstract
   anchor in that lineage with a local `DefinesInstanceTypeKind true` value. Legacy `TypeKind` is
   not authored or persisted descriptor state.
9. Every populated descriptor member follows the kernel's `InheritanceRules`
   table through the type's own `Extends` lineage. `InstanceProperties`,
   `InstanceRelationships`, `AffordsCommand`, `AffordsDance`,
   `AffordsOperator`, `ValidationBindings`, and `Constraints` are `Additive`;
   `InstanceKeyRule` is `Override`; all other members are `Local`.
10. Presence-based Boolean keywords lower to explicit `true`. Their absence is an omission, not a
   general implicit `false`; Holon Loading materializes `false` only when a required property
   declares that default.
11. Instance-contract declarations are ordinary populated relationships in the declaring
    descriptor's relationship map: `InstanceProperties` targets property descriptor keys, while
    `InstanceRelationships` targets declared relationship descriptor keys.
12. The TDL supports both:
    - complete schema files
    - documentation fragments.
13. The TDL supports both a compact line-oriented surface form and a braced
    block surface form. They are semantically equivalent.
14. Concrete-syntax parsers own syntax and source-to-`LoaderRefRep` lowering. Holon Loading owns
    automatic descriptor-default materialization; the Holon Validator invokes descriptor semantics
    through `HolonDescriptor` after the guest constructs the staged application graph.
15. TDL/JSON source-conversion fidelity compares normalized `LoaderRefRep` graphs, not concrete
    source text or default-materialized application holons.
16. Descriptor validity is derived from resolved descriptors. Validators must not replace
    descriptor-declared property, relationship, value, or inheritance rules with hard-coded
    schema-specific tables or name-based inference.
17. Loaded and runtime holons use the same `HolonDescriptor` surface for inheritance and effective
    descriptor behavior. The host-side TDL parser does not execute descriptor semantics.
18. Every TDL-produced holon is eventually submitted to Descriptor-Aware Holon Validation when it is
    loaded for commit; its own `Extends` lineage separately determines its classification and, for
    a descriptor, the effective specification it imposes on described instances.
19. Abstractness never creates a blanket conformance exemption. The descriptor kernel applies
    minimum cardinality according to each member's completeness policy and validates every supplied
    value under the same effective member definition used for concrete instances.

---

# 2. File Structure

A complete TDL file begins with a schema declaration.

```tdl
schema <SchemaKey>

Optional schema dependency clauses may follow:

depends_on <SchemaKey>
```

The document or its containing package must bind interpretation to a specific Core Schema version.
Ordinarily, the schema dependency closure supplies that binding. Requiredness, defaults,
descriptor kinds, relationships, cardinalities, and validation rules are resolved against that
version.

The schema declaration may also use the braced form when the schema holon itself needs body
declarations such as a header or fixed property assignments:

`schema <SchemaKey> {
  SchemaBodyClause*
}`

All descriptors following this declaration implicitly compile with:

`ComponentOf <SchemaKey>`

The schema declaration key is the authored key of the schema holon contributed by the file.
`depends_on` entries are likewise schema holon keys. Schema creation validates the authored schema
key against the effective key rule of the bound `Schema` type.

`depends_on` binds the current versioned schema to an exact dependency schema identity. The
resulting schema dependency graph must be acyclic. A schema must not depend on itself, and no
dependency path may return to its source.

Every descriptor reference whose source and target are owned by different schemas requires a
direct `depends_on` declaration from the source schema to the target schema. A transitive
dependency makes the target available in the resolution closure but does not satisfy this direct
dependency declaration requirement.

Several TDL files may name and contribute to the same schema. Their components may use forward or
circular references because those references remain within one schema node. The multi-pass loader
resolves that within-schema closure; it does not make cycles among distinct schema holons valid.

Schema syntax is specialized because it establishes compilation and dependency-resolution scope
before ordinary holon validation. `depends_on` is therefore not merely relationship-map sugar,
although it lowers to the ordinary semantic `DependsOn` relationship.

Example:

`schema "MAP Metaschema-v0.0.2" {
  depends_on "MAP Core Schema-v0.0.7"

  header {
    description: "Schema containing MAP metaschema descriptors."
  }
}

def relationship (TypeDescriptor)-[ComponentOf]->(Schema) {
  type MetaDeclaredRelationshipType
  extends DeclaredRelationshipType
  source TypeDescriptor
  target Schema
}

property Description.PropertyType {
  type MetaPropertyType.MetaTypeDescriptor
  extends PropertyType.TypeDescriptor
  value MapStringValueType.StringValueType
  IsValueRequired true
}
`
---

# 3. Declaration Separation

Declarations are separated by:

- blank lines
- or the appearance of a new top-level declaration-form keyword.

Semicolons are not used. Commas are optional between entries in braced maps and lists.

Indentation is used for readability but is not semantically significant beyond grouping clauses under a descriptor.

Braces may be used to group descriptor bodies and nested blocks such as
`header`, `relationships`, and `variants`. The braced style is
the preferred house style for examples because it makes large schema
definitions easier to scan.

Map and list blocks remain newline-oriented by default. Commas are optional between relationship
map entries and variant entries. Commas are recommended between targets inside bracketed
relationship target collections. These rules do not apply to `header` fields.

---

# 4. Reserved Keywords

The following tokens are reserved:

schema  
instance
abstract  
value  
property  
relationship  
inverse  
def  
enum  
bytes
variant
holon  
type
extends  
source  
target  
instance_keyrule
cardinality  
deletion_semantic
ordered  
duplicates
depends_on
header
relationships
variants
loading_space

---

# 5. Declaration Forms

TDL provides the specialized compilation-scoping form:

schema

the generic holon form:

instance

and the following descriptor-oriented forms:

value  
property  
relationship  
inverse relationship  
enum  
variant  
holon

Each declaration compiles to a holon. Descriptor-oriented forms compile to type descriptor holons
and make descriptor-specific shorthand available. `instance` provides only explicit `type`, fixed
property assignments, and a relationship map.

The declaration form selects available surface clauses. It does not select or default a
declaration's `type` or classify the resulting holon. Category follows the resolved descriptor's
transitive `Extends` lineage.

---

# 6. Identity, Properties, and References

The key following a declaration-form label is the holon's explicitly authored key.
It is not merely a local symbol or a `type_name`.

Every non-schema declaration must provide exactly one:

    type <TypeKey>

The `type` key resolves the descriptor that describes the declared holon and lowers to the declared
holon's unique `DescribedBy` target. The authored key must conform to the effective instance key
rule supplied by that describing type. A holon descriptor's own `instance_keyrule` clause is
different: it populates `InstanceKeyRule` and governs holons described by that descriptor, not the
key of the descriptor itself. The clause references a rule instance.

#### Local semantic names

An explicit `TypeName` property assignment takes precedence over shorthand.
When omitted, use the first segment of the authored key for ordinary
descriptors and standalone abstract variants. Use the inline label for an
inline variant, the last key segment for a standalone concrete variant, and
the bracketed name for a relationship descriptor. For example, a standalone
concrete variant keyed `DeletionSemantic.MapEnumValueType.Allow` defaults to
`Allow`.
Reject conflicting explicit declarations. Every explicit or shorthand
`TypeName` must satisfy the
[local name contract](../schema-design-spec.md#81-common-type-descriptor-surface).
Preserve an explicit name that differs from shorthand when emitting TDL.
Relationship name and endpoint declarations must remain consistent with the
qualified relationship key.

Ordinary references elsewhere in TDL use keys. The explicit contextual relationship target
loading_space is the exception described below; it is not a key reference. An ordinary reference
may resolve to a holon in the current schema
package and its dependency closure. An authored reference must bind to exactly
one version, even when competing versions share a lineage. Later semantic
validation uses the resolved version identity. Binding
must not fall back to `type_name`, display name, declaration form, or suffix inference.

The current unqualified-key model requires keys to be unique within that bound closure. How
independent Extension Schemas with colliding local keys coexist or qualify their references is part
of the deferred Extension Schema identity design, not an inference made by TDL.

A key or reference containing whitespace must be quoted. Delimiter-free keys may be written bare.
Quoting is lexical only and does not change key identity. Fully qualified relationship keys retain
their dedicated structural syntax.

## Source packages and reference binding

This section defines the scope in which authored references bind and the references that scope
governs. Static source verification and runtime DS-SCHEMA-002 enforcement share this surface; the
dependency rules themselves are stated in [File Structure](#2-file-structure) and
[Schema Design §14](../schema-design-spec.md#14-schemas-and-dependencies).

**Source package.** A holon belongs to the Schema named by its explicit `ComponentOf` or `RuleOf`;
a holon with neither belongs to the Schema declared by its file. Descriptors receive `ComponentOf`
from the file's schema declaration, so for them the two coincide. An ownership reference must name
exactly one Schema defined in the analyzed source. Holons without an owner, such as Theme
instances, design tokens and visualizers, use their file's Schema only as their binding unit;
dependency-driven loading may later assign them owners.

**Binding scope.** A reference binds within its source package's closure: that Schema plus every
Schema reachable through transitive `depends_on`. The target's package is determined by the same
rule, so a holon owned by one Schema but declared in another Schema's file binds as a member of its
owner on both ends of a reference.

**Authored reference surface.** These authored keys are references and must bind:

- `type`, which lowers to `DescribedBy`;
- every key target lowered from descriptor clauses and relationship maps, including `ComponentOf`
  and `RuleOf`.

`depends_on` targets must name Schemas defined in the analyzed source. They establish the closure
rather than binding within it. These are not key references and are not checked: contextual
`loading_space` targets (a quoted `"loading_space"` is an ordinary key), relationship names,
property values, and inverse occurrences, which are derived rather than authored.

**Version ancestry.** `Predecessor` is recorded by infrastructure when a new version is staged.
TDL rejects an authored `Predecessor` relationship. A source key names a lineage rather than a
version, so binding within the closure cannot identify "the previous version" of a definition.
Authoring ancestry between Schema releases, if it is needed, belongs to schema-evolution design and
would require its own binding scope.

**Direct dependencies.** For a holon with an explicit owner (a Component or Rule), a reference whose
target belongs to another Schema requires a direct `depends_on` from the owner to that Schema.
Ownership references establish the package and are exempt. A holon without an owner needs only to
bind within its closure.

**Repository source uniqueness.** The repository's schema source roots are analyzed as one
compilation, and keys must be unique across that corpus. This is stricter than the per-closure
uniqueness stated above and in
[Schema Design §9.6](../schema-design-spec.md#96-key-composition-and-identity-contract), and it
follows from loading the repository corpus together. Extension Schema identity may relax it for
independently authored packages.

### Static source verification

`map-schema verify-references` checks the repository's schema source roots together in schema
verification and CI. Compiler diagnostics, including duplicate keys and authored `Predecessor`,
are reported first; binding is checked only when there are none. It then reports:

| Finding | Condition |
| --- | --- |
| `SOURCE_UNRESOLVED_REFERENCE` | No definition in the analyzed source, or a `depends_on`, `ComponentOf` or `RuleOf` target that is not a defined Schema |
| `SOURCE_MULTIPLE_OWNERS` | A holon's ownership references name more than one Schema |
| `SOURCE_REFERENCE_OUTSIDE_CLOSURE` | The target's package is outside the source package's closure |
| `SOURCE_MISSING_DIRECT_DEPENDENCY` | A Component or Rule reaches another Schema's definition without a direct `depends_on` |
| `SOURCE_DEPENDENCY_CYCLE` | A `depends_on` path returns to its starting Schema; reported on the closing edge |

The check verifies authored provenance only. It selects no versions and adds no loader or runtime
resolver. At runtime, DS-SCHEMA-002 enforces direct dependencies for staged Components and Rules
over this same surface, and DS-SCHEMA-001 enforces acyclicity.

## Contextual relationship target: loading_space

The unquoted reserved keyword loading_space names the runtime-designated destination Space for
this load. It is permitted only as a target in a relationships map, alone or within a target
list alongside ordinary keyed targets. It cannot name a declaration, a relationship source, a
relationship map entry, or a target in type/extends/source/target and other descriptor clauses.
Quoted "loading_space" remains an ordinary key; the keyword is recognized through syntax, not
by reinterpreting key text.

```tdl
relationships {
  OfferedByHolonSpace -> loading_space
}
```

Compilation preserves an explicit contextual target in LoaderRefRep. Canonical loader JSON uses
{"$context": "loading_space"}, distinct from {"$ref": "loading_space"}, which is an ordinary
keyed reference. The contextual form contains no $ref or other target identity. Decompilation
restores the bare keyword only from that explicit marker; it never resolves a Space or guesses
context from a key. Preserve target order and multiplicity through TDL/JSON conversion.

The guest loader resolves the marker to the Space already designated for the executing load,
including a staged keyless Space during bootstrap. Missing designation is an operational resolution
error without key fallback. The parser creates/designates no Space, performs no lookup and acquires
no descriptor. Normal relationship validation establishes the actual endpoint's validity. After
resolution it is an ordinary bound reference subject to existing Commit/inverse/retry contracts,
not a new HolonReference variant or persistent contextual relationship kind. See the
[loader contract](../../holon-data-loader-design-spec.md#contextual-target-loading_space).

A qualified relationship key has the form:

    (<SourceTypeKey>)-[<RelationshipName>]->(<TargetTypeKey>)

The complete expression identifies one authoritative declared relationship descriptor. Its source,
target, cardinality, deletion behavior, ordering, duplicate policy, and inverse pairing come from
that descriptor. Using the key as a relationship-map target does not redeclare or
override any of those semantics.

Every relationship endpoint is a holon. Endpoint validation uses:

    TypeSubstitutable(T, requiredType)
        iff
    requiredType is in L(T)

    EndpointCompatible(H, requiredType)
        iff
    TypeSubstitutable(D(H), requiredType)

Every holon is tested through its direct describing type's lineage. Descriptor holons are no
exception: endpoint type declarations for descriptor holons name the compatible describing meta-type,
not the descriptor holon's own classification category. Qualified relationship keys still use
their descriptor source and target identities; that key structure does not add another endpoint
classification path.

TDL uses one fixed property-assignment form for descriptor properties that do not have dedicated
surface syntax:

    <PropertyName> <PropertyValue>

The property name resolves through the describing type's effective property contract. That
contract determines the authoritative property descriptor, value type, requiredness, constraints,
and default. During descriptor binding, ambiguous or undeclared names are errors. Source-only
parsing and conversion do not perform that binding. The schema does not dynamically create new
grammar productions or keywords.

Property member names and relationship member names come from the required local `TypeName` of
their descriptors and occupy separate namespaces. Within either namespace, binding compares exact,
case-sensitive `MapString` values without Unicode normalization. Any ergonomic spelling conversion
is an adapter operation performed before binding.

Examples:

    IsValueRequired true
    DefaultValue false
    Binding enum("Version")
    Digest bytes([0,255])
    Labels ["Version","Lineage"]
    Bindings [enum("Version"),enum("Lineage")]
    Digests [bytes([1,2]),bytes([])]

The enum(...) and bytes(...) forms are fixed literal syntax, not function calls,
reference resolution, or schema-defined operators. Enum tokens require quoted strings.
Byte payloads contain integer bytes in 0..255. Quoted strings, booleans, and signed
64-bit integers retain their ordinary native representations. A plain [1,2] is always
an integer array; [[1,2]] is an unsupported nested property array, not a bytes array.

Lower enum("Version") to the JSON property value {"EnumValue":"Version"} and
bytes([0,255]) to {"BytesValue":[0,255]}. Source arrays remain plain JSON lists of
these scalar forms. These are the only reserved object-valued scalar forms in property
source JSON; they have exactly one recognized key and the required scalar payload.
No native ArrayValue envelope is authored in source JSON. Decompilation preserves the
scalar distinction by emitting the explicit literal forms, without descriptor lookup.

Parsing establishes representation. ValueType and ElementValueType subsequently
establish conformance; they never cause string-to-enum or integer-array-to-bytes
conversion. Unknown explicit enum tokens retain their spelling for membership findings.
Existing bare key/reference spelling in a scalar property position denotes string key
text, not an enum token or a resolved reference. Reference positions such as type,
extends, value, and relationship targets keep their own existing rules. Enum variant
declarations name descriptors and are not token-valued literal assignments.

Property arrays contain homogeneous scalar literals and must be non-empty; omit an
unpopulated property. Source-only conversion must not erase an explicit invalid empty
array. bytes([]) is instead an unambiguous empty bytes scalar, allowed subject to scalar
constraints. Relationship-target lists retain their distinct reference syntax. See the
[Value Array source contract](../value-array-design-spec.md#tdl-and-json-import-literals).

Inheritance policy is not a TDL property assignment. The kernel selects it
from canonical relationship identity, so no TDL form may author, omit,
materialize, or emit `InheritanceMode`. Any required property without a
default must be supplied explicitly.

Concise TDL may omit values that a load workflow completes deterministically. Source-only
TDL/JSON conversion preserves that omission because it performs no descriptor binding or default
materialization. Canonical TDL rendered from an already completed graph emits the materialized
values through the same property-assignment form. Changing a bound-schema default can therefore
change the created state produced from unchanged concise TDL and is a schema-versioning event.

---

# 7. Surface Styles

The TDL supports two equivalent surface styles.

Compact form:

value MapLocalizedString.MapStringValueType
type MetaStringValueType.MetaValueType
extends MapStringValueType.StringValueType

Braced form:

value MapLocalizedString.MapStringValueType {
  type MetaStringValueType.MetaValueType
  extends MapStringValueType.StringValueType
}

Examples in this specification prefer the braced form.

---

# 8. Value Type Descriptors

Syntax:

[abstract] value <ValueTypeKey>
type <TypeKey>
[extends <TypeKey>]
Clause*
HeaderBlock?

or

[abstract] value <ValueTypeKey> {
  type <TypeKey>
  Clause*
  HeaderBlock?
}

Example:

abstract value ValueType.TypeDescriptor {
  type MetaValueType.MetaTypeDescriptor
  extends TypeDescriptor
  DefinesInstanceTypeKind true
}

value MapLocalizedString.MapStringValueType {
  type MetaStringValueType.MetaValueType
  extends MapStringValueType.StringValueType
}

Compilation rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored. Omission produces no local `Extends` target.
- If `abstract` is present, lower `IsAbstractType true`.
- `abstract` does not imply `DefinesInstanceTypeKind`. A descriptor is an Instance TypeKind anchor
  only when its body explicitly assigns `DefinesInstanceTypeKind true`.

---

# 9. Property Type Descriptors

Syntax:

[abstract] property <PropertyTypeKey>
type <TypeKey>
[value <ValueTypeKey>]
Clause*
HeaderBlock?

or

[abstract] property <PropertyTypeKey> {
  type <TypeKey>
  [value <ValueTypeKey>]
  Clause*
  HeaderBlock?
}

Example:

property Description.PropertyType {
  type MetaPropertyType.MetaTypeDescriptor
  extends PropertyType.TypeDescriptor
  value MapStringValueType.StringValueType
  IsValueRequired true
}

Compilation rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored.
- `IsValueRequired` and `DefaultValue` use the fixed descriptor-property assignment form.
- `DefaultValue` is valid only when `IsValueRequired` is `true`.
- An explicit `extends` clause is validated by the shared Schema 2.0 hierarchy and conformance
  rules, not by a TDL-specific property-family or `TypeKind` rule.

---

# 10. Relationship Type Descriptors

Relationship descriptors define graph edge semantics.

An explicit `extends` clause on a relationship descriptor is validated by the shared Schema 2.0
hierarchy and conformance rules. TDL does not impose a separate same-`TypeKind` or
declared-versus-inverse inheritance rule.

## 10.1 Declared Relationship

relationship <RelationshipKey>
def relationship <RelationshipKey>

Syntax:

[abstract] [def] relationship <RelationshipKey>
type <TypeKey>
source <SourceType>
target <TargetType>
Clause*
HeaderBlock?

or

[abstract] [def] relationship <RelationshipKey> {
  type <TypeKey>
  source <SourceType>
  target <TargetType>
  Clause*
  HeaderBlock?
}

Example:

relationship (HolonType.TypeDescriptor)-[InstanceKeyRule]->(KeyRuleType.HolonType) {
  type MetaDeclaredRelationshipType.MetaRelationshipType
  extends DeclaredRelationshipType.RelationshipType
  relationships {
    Constraints -> ExactlyOne.CardinalityConstraint
    HasInverse -> KeyRuleForInstancesOf
  }
  source HolonType.TypeDescriptor
  target KeyRuleType.HolonType
  deletion_semantic enum("Allow")
}

## 10.2 Definitional Relationship

def relationship <RelationshipKey>
source <SourceType>
target <TargetType>

Rules:

- Presence of `def` lowers to explicit `is_definitional = true`.
- Absence of `def` leaves the property omitted; Holon Loading materializes a declared
  required default such as `false`.

Declared relationship validation:

- Every declared relationship descriptor must provide exactly one `source` clause and exactly one
  `target` clause.
- The authored relationship key must conform to the effective key rule supplied by its explicit
  type.
- The source key, relationship name, and target key encoded by a qualified authored key must match
  the descriptor's populated `SourceType`, semantic relationship name, and `TargetType`.
- Every declared relationship descriptor must author exactly one `HasInverse` target in its
  relationship map.
- The target must be an inverse relationship descriptor, and no inverse descriptor may be the
  `HasInverse` target of more than one declared descriptor. The paired inverse-side `InverseOf`
  occurrence is derived during relationship materialization rather than redundantly authored in
  TDL.
- The inverse descriptor's effective source endpoint type declaration must equal the declared descriptor's
  effective target endpoint type declaration, and its effective target endpoint type declaration must equal the declared
  descriptor's effective source endpoint type declaration. Directional cardinalities are validated independently
  and need not match.
- Every relationship descriptor must have at least one **effective** target of its `Constraints`
  relationship that resolves to an applicable `CardinalityConstraint`. A descriptor that inherits
  its relationship definition inherits its ancestor's effective cardinality constraints and need
  not restate one locally. A root or otherwise unconstrained descriptor must explicitly attach a
  separately declared, named constraint instance; relationship syntax never creates it implicitly.
- A local cardinality-constraint attachment on an inherited relationship is valid only when the
  combined effective constraints admit a subset of the inherited relationship states.
- Directional cardinality constraints are independent for the declared and inverse descriptors.
  Every effective applicable constraint must pass; an omitted maximum on one constraint means that
  constraint supplies no upper bound.
- `DeletionSemantic` is required on every declared relationship descriptor and must be supplied
  explicitly when its property descriptor does not define a default.

### 10.2.1 Cardinality-constraint instances

Cardinality is authored as an explicit generic instance and attached explicitly through the
relationship descriptor's `relationships` map. Core provides the reusable
`ZeroOrMore.CardinalityConstraint`, `ExactlyOne.CardinalityConstraint`,
`ZeroOrOne.CardinalityConstraint`, and `OneOrMore.CardinalityConstraint` instances. A schema with
a direct dependency on Core may reuse them. For example:

```text
relationship (Book.HolonType)-[Authors]->(Person.HolonType) {
  type MetaDeclaredRelationshipType.MetaRelationshipType
  source Book.HolonType
  target Person.HolonType
  relationships {
    Constraints -> ZeroOrMore.CardinalityConstraint
    HasInverse -> AuthoredBy.InverseRelationshipType
  }
  deletion_semantic enum("Allow")
}
```

A schema may also author a distinct named instance with its own `rule_of` origin and attach it
explicitly. The `cardinality` clause is the compact bound syntax for such an already-authored
instance:

```text
instance TwoToFive.CardinalityConstraint {
  type CardinalityConstraint.ConstraintType
  rule_of "Library Schema-v1"
  ConstraintName "TwoToFive"
  cardinality 2..5
}
```

Core `CardinalityConstraint.ConstraintType` declares:

```text
ApplicableToDescriptorTypes -> RelationshipType.TypeDescriptor
```

`RelationshipType.TypeDescriptor` is the descriptor family common to declared and inverse
relationship descriptors. Applicability includes its `Extends` descendants;
`RelationshipType.RelationshipType` is not a Core key and must not be used as an applicability
target.

The `cardinality` clause is valid only in an `instance` declaration whose explicit type resolves
to `CardinalityConstraint` or a compatible subtype. It lowers the minimum and finite optional
maximum into the `Minimum` and `Maximum` properties of that same explicitly named instance. `*`
lowers by omitting `Maximum`. Cardinality bounds are inclusive and do not author value-range
inclusivity properties. The Core schema corpus owns the typed property declarations.

The constraint instance's key and `DescribedBy` target are ordinary authored facts. `instance`
continues not to imply `ComponentOf`; its required package provenance is authored explicitly by
the `rule_of` clause, while any other relationship that its concrete type requires is authored in
the relationship map.

The `cardinality` clause is not valid on declared or inverse relationship declarations. The parser
must reject that former surface rather than generate a constraint identity or retain a second
cardinality representation.

## 10.3 Inverse Relationship

Syntax:

[abstract] inverse relationship <RelationshipKey>
type <TypeKey>
source <SourceType>
target <TargetType>
[extends <TypeKey>]
Clause*
HeaderBlock?

or

[abstract] inverse relationship <RelationshipKey> {
  type <TypeKey>
  source <SourceType>
  target <TargetType>
  Clause*
  HeaderBlock?
}

Example:

inverse relationship (Schema)-[Components]->(TypeDescriptor) {
  type MetaInverseRelationshipType
  extends InverseRelationshipType
  relationships {
    Constraints -> ZeroOrMore.CardinalityConstraint
  }
  source Schema
  target TypeDescriptor
  deletion_semantic enum("Block")
}

Rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored.
- Require exactly one `source` and one `target` clause.
- Validate that the authored inverse relationship key matches its populated source, semantic name,
  and target and conforms to the effective key rule supplied by its explicit type.
- Do not accept an inverse-side `inverse (...)` clause. Pairing is authored once through the
  declared descriptor's `HasInverse` relationship and is validated over the resolved graph.
- Validate that the inverse's effective source and target endpoint type declarations mirror the paired declared
  relationship's effective target and source endpoint type declarations. Do not require directional
  cardinalities to match.
- `def` is **not allowed** with inverse relationships.
- `DeletionSemantic` is required on every inverse relationship descriptor and is directional. It
  must be authored or completed independently of the paired declared relationship.

`deletion_semantic` is valid only on relationship descriptors and requires an explicit
EnumLiteral, such as deletion_semantic enum("Allow"). Bare enum-token operands must
be migrated; the compiler does not infer EnumValue from a property name.

---

# 11. Enum Type Descriptors

Syntax:

[abstract] enum <EnumTypeKey>
type <TypeKey>
Clause*
VariantBlock?
HeaderBlock?

or

[abstract] enum <EnumTypeKey> {
  type <TypeKey>
  Clause*
  HeaderBlock?
  VariantBlock?
}

Example:

enum DeletionSemantic.MapEnumValueType {
  type MetaEnumValueType.MetaValueType
  extends MapEnumValueType.EnumValueType
}

or

enum DeletionSemantic.MapEnumValueType {
  type MetaEnumValueType.MetaValueType
  extends MapEnumValueType.EnumValueType
  variants {
    variant Allow {
      type MetaEnumVariantValueType.MetaValueType
      extends MapEnumVariantValueType.EnumVariantValueType
    }
  }
}

Variants may be declared inline, but each inline variant remains a descriptor declaration and must
include the `variant` keyword and an explicit `type` clause.

The lowered variant descriptor's local `TypeName` is its canonical stored enum
token. An inline label such as `Allow` supplies shorthand under the
[local semantic name rules](#local-semantic-names). The effective key rule uses
the declaring enum for the key prefix.

Compilation rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored.
- Reject duplicate local variant names within the same enum.

---

# 12. Enum Variant Descriptors

Variants compile to independent type descriptor holons.

Syntax:

variant <VariantKey>
type <TypeKey>
HeaderBlock?

or

variant <VariantKey> {
  type <TypeKey>
  HeaderBlock?
}

Example:

abstract variant EnumVariantValueType.ValueType {
  type MetaEnumVariantValueType.MetaValueType
  extends ValueType.TypeDescriptor
}

The two abstract anchors retain the authored keys
`EnumVariantValueType.ValueType` and `MapEnumVariantValueType.EnumVariantValueType`.
Their local names are `EnumVariantValueType` and `MapEnumVariantValueType`,
respectively, as determined by the first-segment shorthand.

This standalone form remains valid for cases where a variant needs to be
declared or documented separately from the enum's inline `variants` block.

Compilation rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored.
- An inline variant contributes an authored `Variants` occurrence on its
  enclosing enum. A standalone concrete variant is selected through an authored
  `Variants` occurrence on the declaring enum. Commit derives `VariantOf`.
  See the [concrete variant publication rule](../schema-design-spec.md#93-descriptor-keys).
- Preserve the variant's required local `TypeName`; do not derive enum membership from its key or
  display metadata.

---

# 13. Holon Type Descriptors

Syntax:

[abstract] holon <HolonTypeKey>
type <TypeKey>
[extends <TypeKey>]
Clause*
[RelationshipMap]
HeaderBlock?

or

[abstract] holon <HolonTypeKey> {
  type <TypeKey>
  [extends <TypeKey>]
  Clause*
  [RelationshipMap]
  HeaderBlock?
}

Example:

holon Book {
  type MetaHolonType
  extends CulturalExpression

  relationships {
    InstanceProperties -> [
      Title.PropertyType,
      Author.PropertyType
    ]
    InstanceRelationships -> [
      (Book)-[WrittenBy]->(Person)
    ]
  }
}

Compilation rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Lower `extends` only when explicitly authored.
- Lower the relationship map to populated relationships on the descriptor holon.

## 13.1 Instance-Contract Declarations

`InstanceProperties` and `InstanceRelationships` are declared through ordinary entries in the
descriptor's relationship map:

holon DanceInvocation.HolonType {
  type MetaHolonType.MetaTypeDescriptor
  extends HolonType.TypeDescriptor
  relationships {
    InstanceProperties -> [
      InvocationSource.PropertyType
    ]
    InstanceRelationships -> [
      (DanceInvocation.HolonType)-[Target]->(HolonType.TypeDescriptor),
      (DanceInvocation.HolonType)-[Request]->(HolonType.TypeDescriptor)
    ]
  }
}

Rules:

- Every `InstanceProperties` target must resolve by key to a property descriptor.
- Every `InstanceRelationships` target must resolve by key to a declared relationship descriptor.
- Inverse relationship descriptors are derived members of their declared relationship pairs and
  must not be explicitly targeted by `InstanceRelationships`.
- The target relationship descriptor is the authoritative source of the attached relationship's
  source, target, cardinality, deletion, ordering, duplicate, inheritance, and inverse semantics.
- A qualified relationship key used as a target is an identity reference, not an inline
  relationship declaration.
- Across `DescribedBy`, `InstanceProperties` governs entries in the described instance's property
  map and `InstanceRelationships` governs its populated declared relationships. TDL does not
  synthesize or require generic `Properties` or `Relationships` relationship descriptors.

## 13.2 Descriptor Relationship Map

Syntax:

relationships {
  <RelationshipKey> -> <TargetKey>
  <RelationshipKey> -> [
    <TargetKey>,
    <TargetKey>
  ]
}

Example:

abstract holon HolonType.TypeDescriptor {
  type MetaHolonType.MetaTypeDescriptor
  relationships {
    InstanceRelationships -> [
      (HolonType.TypeDescriptor)-[DescribedBy]->(TypeDescriptor),
      (HolonType.TypeDescriptor)-[OwnedBy]->(HolonSpace.HolonType)
    ]
    AffordsCommand -> [
      CloneHolon.CommandType,
      GetKey.CommandType
    ]
  }
}

Rules:

- Every map entry name identifies exactly one relationship member in the describing type's
  effective instance contract. Zero matches or ambiguity is an error. Subsequent grouping and
  validation use the resolved declared relationship descriptor identity rather than the name.
- Every target must resolve by key and satisfy the authoritative relationship descriptor's target
  constraints.
- A scalar target is equivalent to a singleton target collection.
- Bracketed targets represent the complete locally populated target collection for that
  relationship map entry.
- Target ordering and duplicate handling follow the relationship descriptor.
- Commas between map entries are optional. Commas between bracketed targets are recommended.
- A relationship map may appear on any descriptor kind whose describing type permits the populated
  relationships; it is not limited to `holon` declarations.

## 13.3 Generic Holon Instance

Syntax:

```tdl
instance <HolonKey> {
  type <HolonTypeKey>
  rule_of <SchemaKey>
  <PropertyName> <PropertyValue>
  relationships {
    <RelationshipName> -> <TargetKey>
  }
}
```

Example:

```tdl
instance ImplementationName.FormatRule {
  type FormatRule.KeyRuleType
  rule_of "MAP Core Schema-v0.0.7"
  TypeName "ImplementationName"
  TemplateString "{0}"
  relationships {
    TemplateParameters -> ImplementationName.PropertyType
  }
}
```

Rules:

- Require exactly one explicit `type` clause and lower it to `DescribedBy`.
- Validate the authored key against the effective `InstanceKeyRule` supplied by the explicit type.
- Resolve property assignments and relationship-map members through the describing type's
  effective instance contract.
- Do not admit descriptor-only shorthand such as `abstract`, `extends`, `instance_keyrule`,
  `source`, `target`, or `variants`.
- Admit `cardinality` only when the explicit `type` resolves to `CardinalityConstraint` or one of
  its compatible subtypes. It lowers properties on this already-authored instance; it does not
  synthesize a holon or relationship occurrence.
- Do not imply `ComponentOf`; that file-level convenience applies only to descriptor declarations.
- `rule_of <SchemaKey>` is valid only on a generic `Constraint`, `ValidationRule`, or
  key-rule instance. It lowers to exactly one `RuleOf -> <SchemaKey>` occurrence. It is package
  provenance, not a component declaration, and the compiler must not infer it from the file,
  `DescribedBy`, or any type that adopts the rule. This clause is required for those instances and
  does not apply to a `KeyRuleType` descriptor declaration.

---

# 14. Declaration Clauses

Clauses refine descriptor semantics.

The formal productions for clauses and nested blocks are defined in
Appendix B. The core clause families are:

- `ExtendsClause`
- `TypeClause`
- `ValueClause`
- `PropertyAssignmentClause`
- `SourceClause`
- `TargetClause`
- `InstanceKeyRuleClause`
- `CardinalityClause`
- `DeletionSemanticClause`
- `RelationshipFlagClause`
- `RelationshipMap`
- `VariantBlock`

---

# 15. Boolean Flags

The following flags are presence-based:

abstract  
def  
ordered  
duplicates

Presence lowers to an explicit `true` value.

Absence leaves the corresponding value omitted in `LoaderRefRep`. When the graph is submitted for
Holon Loading, the guest-side descriptor-default materialization service applies an effective
default where defined. TDL does not define a blanket Boolean default.

`DefinesInstanceTypeKind` is not a declaration-form flag. It uses the ordinary fixed
property-assignment form and must be authored explicitly on each intended anchor:

    DefinesInstanceTypeKind true

The `abstract` keyword does not imply this assignment, and the assignment is not inherited as a
Boolean value.

Example:

relationship (HolonType)-[ParentOf]->(HolonType) {
  type MetaDeclaredRelationshipType
  extends DeclaredRelationshipType
  source HolonType
  target HolonType
  deletion_semantic enum("Allow")
  ordered
}

---

# 16. Header Blocks

Optional descriptor header fields are defined using a `header` block.

Formal `HeaderBlock` and `HeaderField` productions are defined in Appendix B.

Example:

header {
  description: "Links a type descriptor to the schema that contains it."
  display_plural: "Component Relationships"
}

The `header` block carries shared descriptor-holon properties declared through the applicable
meta-type contract, not arbitrary structure.

Typical header fields:

description  
display_name  
display_plural  
plural

---

# 17. Explicit `DescribedBy` and Optional `Extends`

Every non-schema declaration must contain exactly one explicit `type` clause:

    type <TypeKey>

The clause lowers to the holon's unique `DescribedBy` relationship. Declaration-form labels such as
`instance`, `holon`, `property`, and `relationship` do not select, constrain, or default the
`type` target. The resolved describing type and its effective specification determine
self-conformance.

`type` and `extends` are independent:

- `type` selects the descriptor whose effective specification the declared holon must conform to;
- `extends` determines descriptor classification and the lineage over which every populated
  descriptor member follows the kernel's `InheritanceRules` table.

The compiler must not merge the two paths.

Every descriptor may contain zero or one `extends` clause. If omitted, the descriptor has no local
`Extends` target. No declaration form supplies a default parent.

The unified hierarchy and self-describing meta-type graph are therefore expressible without reserved
names or syntax exceptions:

abstract holon TypeDescriptor {
  type MetaHolonType.MetaTypeDescriptor
}

abstract holon HolonType.TypeDescriptor {
  type MetaHolonType.MetaTypeDescriptor
  extends TypeDescriptor
  DefinesInstanceTypeKind true
}

abstract holon MetaTypeDescriptor.HolonType {
  type MetaHolonType.MetaTypeDescriptor
  extends HolonType.TypeDescriptor
}

holon MetaHolonType.MetaTypeDescriptor {
  type MetaHolonType.MetaTypeDescriptor
  extends MetaTypeDescriptor.HolonType
}

The compiler resolves forward and self references in this explicitly authored graph. It must not
infer root status, self-description, meta-type membership, or inheritance from a descriptor's key
or declaration-form label.

A descriptor may be self-describing when it satisfies the same describing-type compatibility and
conformance rules as every other descriptor. Core Schema 2.0 authors
`MetaHolonType.MetaTypeDescriptor` this way. No semantic rule follows `DescribedBy` transitively,
so TDL does not impose a reflective-root convergence rule or a special self-loop whitelist.

---

# 18. Extensibility Rules

TDL lowers `extends` to the shared Schema 2.0 `Extends` relationship. The grammar does not define a
parallel inheritance policy.

Validation rules:

- A descriptor may have at most one direct `Extends` target.
- Multi-step `Extends` chains are valid.
- The `Extends` target must resolve to a descriptor.
- The `Extends` graph must be acyclic.
- Every `Extends` edge must remain within the unified descriptor-type hierarchy rooted at abstract
  `TypeDescriptor`.
- No same-`TypeKind` compatibility rule applies to an `Extends` edge. Subtype classification is
  established by the resulting lineage.
- `DefinesInstanceTypeKind` is a required Boolean descriptor property with default `false` and
  the kernel's `Local` rule. A local `true` value designates that abstract descriptor as an Instance
  TypeKind anchor; the nearest designated anchor in `L(T)` determines `InstanceTypeKind(T)`.
- `TypeDescriptor` is the sole descriptor root without an `InstanceTypeKind`. Every other
  descriptor must resolve exactly one nearest anchor, and every anchor must be abstract.
- Legacy authored `TypeKind` and `InstanceTypeKind` values are not current Schema 2.0 descriptor
  state. Source adapters must not synthesize them from declaration keywords. Any runtime value
  exposed under those names is a derived projection of the resolved anchor identity.
- A descriptor's describing type must be compatible with the meta-type paired to its resolved
  Instance TypeKind anchor. Declaration forms and abstractness do not infer that pairing.

The shared descriptor-semantics kernel supplies related semantic products:

1. `InstanceTypeKind(T)` selects the first locally designated anchor in the self-first lineage
   `L(T)`.
2. `EffectiveValues(T, M)` resolves every populated descriptor member according to the kernel's
   `InheritanceRule(M)` and collection policy. `Local` returns the local collection, `Additive`
   combines effective ancestor contributions before local contributions, and `Override` selects
   the complete collection from the nearest type in the self-first lineage that populates `M`.
3. `EffectiveMemberDefinition(M)` resolves the semantic fields of a referenced property or
   relationship descriptor across that descriptor's own `Extends` lineage. It supplies the
   effective value type, requiredness, default, endpoints, cardinality, collection policy,
   deletion behavior, and constraints applicable to uses of `M`.
4. `EffectiveInstanceContract(T)` interprets the effective `InstanceProperties` and
   `InstanceRelationships` target collections as contract declarations. The kernel assigns
   `Additive` to both relationships; it does not provide a separate contract-inheritance algorithm.
5. `ConformanceContract(H) = EffectiveInstanceContract(D(H))` determines the
   properties and relationships that holon `H`, including a descriptor holon, must populate.

Effective collections retain semantic ordering and duplicate occurrences according to the member's
policy. Contract interpretation inspects contribution provenance so additive normalization cannot
hide an inherited-member redeclaration or a same-namespace member-name collision. `Override`
retains selected and shadowed provenance.

Descriptor self-conformance through `DescribedBy` is never flattened together with the descriptor's
own `Extends` lineage. Meta-type contract declarations therefore do not leak into ordinary
described-instance contracts.

Guest-side Holon Validation and runtime descriptor behavior access these rules through
`HolonDescriptor` and its typed descriptor wrappers. TDL parsing does not own or execute an
alternate contract, semantic-inheritance, or conformance algorithm.

The [descriptor-kernel rules](../descriptor-semantics-rules.md#39-effective-key-rule-selection)
govern effective key-rule selection. `instance_keyrule` lowers to a reference
to the selected instance. TDL preserves authored keys and lowers declarations
mechanically. Runtime key conformance checks the authored key against the
[composition contract](../schema-design-spec.md#96-key-composition-and-identity-contract).

A persisted holon's key is explicit stored state. A later schema version that changes the effective
key rule, an input to that rule, or a relevant descriptor ancestor does not recompute or mutate the
key of an existing holon version. New holons and explicitly created versions use the schema version
bound for their creation; migration and aliases are explicit operations.

---

# 19. Validation Model

TDL parsing validates concrete syntax and reports failures to lower authored constructs into
`LoaderRefRep`. It does not resolve loader references, bind members to descriptors, materialize
defaults, or execute descriptor-driven Holon Validation.

Source-to-source conversion therefore requires no descriptor binding. TDL-to-JSON and JSON-to-TDL
preserve the explicit loader graph, including omissions. Source provenance may map later guest
diagnostics back to TDL locations, but it is not another semantic representation.

When parser output is submitted for Holon Loading, responsibility proceeds in this order:

1. the existing Holon Loader resolves keyed references and explicit loading_space targets against
   the designated load context, then constructs the staged holonic graph;
2. the loader retries ordinary `WritableHolon::populate_defaults()` after relationship
   resolution; explicit literals and defaults already have their native representation;
3. operational loading/default-population errors prevent commit from being called;
4. commit invokes the shared Holon Validator; and
5. commit persists nothing when blocking validation violations remain.

The Holon Validator coordinates validation scope, context, and deterministic violation
accumulation. It invokes the descriptor kernel for the rules and products defined by
[`descriptor-semantics-rules.md`](../descriptor-semantics-rules.md). In particular, TDL does not
redefine:

- structural and schema validity (`DS-STRUCT-*`, `DS-SCHEMA-*`);
- Instance TypeKind and describing-type compatibility (`DS-KIND-*`);
- effective contract and member integrity (`DS-CONTRACT-*`);
- defaults, inverse pairs, and key-rule integrity (`DS-DEFAULT-*`, `DS-REL-*`, `DS-KEY-*`);
- member binding and holon conformance (`DS-CONFORM-*`, `DS-BIND-*`, `DS-PROP-*`); or
- relationship occurrence, endpoint, collection, and cardinality rules (`DS-OCC-*`, `DS-CARD-*`).

Effective products are computed before conformance is evaluated and are memoized by product kind
and resolved descriptor identity for one immutable graph snapshot. Self-description is finite
because conformance selects an already computed effective specification; it does not recursively
follow `DescribedBy`.

Default materialization remains outside the kernel as reusable writable-holon completion. Once
materialized, a default is ordinary explicit state. A later schema revision does not retroactively
change that value, just as a later key-rule revision does not retroactively recompute a persisted
key.

# 20. Parser and Holon Loading Responsibilities

A TDL parser and lowerer must:

1. create the existing schema-backed `LoaderRefRep` holons, properties, and keyed relationship
   references;
2. lower every non-schema `type` clause to exactly one `DescribedBy` target;
3. lower `extends` only when explicitly authored;
4. imply `ComponentOf` only for descriptor declarations contributed by a schema file;
5. lower `depends_on` to the schema holon's `DependsOn` relationships;
6. lower declaration shorthand, fixed property assignments, relationship maps, headers,
   cardinality, inverse pairing, and explicit unbounded maxima without semantic inference;
7. preserve authored values and omissions, including explicit `DefinesInstanceTypeKind true`;
8. lower `abstract` to `IsAbstractType true` without inferring an Instance TypeKind anchor;
9. preserve reference keys and explicit contextual targets for guest-side `LoaderReferenceResolution`; and
10. limit host diagnostics to syntax and source-to-`LoaderRefRep` construction failures.

The parser must not synthesize `DescribedBy`, `Extends`, `DefinesInstanceTypeKind`, legacy
`TypeKind`, or any runtime category projection from a declaration form or local name. It must not
materialize descriptor defaults or invoke the descriptor kernel during source conversion.
It also must not collect, dispatch, or evaluate `ValidationRule` semantics. Core validation
vocabulary, Validation Schema extension holons, and `ValidationBindings` relationships are
authored and lowered as ordinary schema-backed holon content.

When loading, the existing Holon Loader client serializes `LoaderRefRep` to the guest. Guest loader
components resolve the staged graph, retry ordinary default population, and invoke
commit. Native literal construction precedes descriptor resolution and copies no string
or integer list into another representation based on a descriptor. Commit orchestrates
the reusable Holon Validator before persistence. The same validator is available outside
the loader lifecycle, while descriptor-independent PVL remains a separate
Integrity-layer concern.

The current Core Schema corpus is the acceptance fixture for this boundary. It explicitly authors
the `DefinesInstanceTypeKind` anchor designations, contains no legacy authored `TypeKind` schema
artifacts, and intentionally leaves omitted `false` values for guest-side completion. Its remaining
cross-schema dependency cycles must be corrected without weakening the acyclic `DependsOn` rule.

# 21. Semantic Diff, Fidelity, and Loader Projection

TDL/JSON source-conversion fidelity compares deterministic projections of `LoaderRefRep`, including
loader holon keys, descriptor keys, explicit properties, keyed relationships, ordering, and literal
values. Formatting, JSON field order, and equivalent source-format shorthand are not differences.

Fidelity checks do not require guest construction, default materialization, or descriptor-driven
Holon Validation. A separate load operation may submit either source representation through the
existing Holon Loader flow and report guest diagnostics.

---

# 22. Example TDL File

```
schema "MAP Metaschema-v0.0.2" {
  depends_on "MAP Core Schema-v0.0.7"

  header {
    description: "Schema containing MAP metaschema descriptors."
  }
}

def relationship (TypeDescriptor)-[ComponentOf]->(Schema.HolonType) {
  type MetaDeclaredRelationshipType.MetaRelationshipType
  extends DeclaredRelationshipType.RelationshipType
  relationships {
    Constraints -> ExactlyOne.CardinalityConstraint
    HasInverse -> Components
  }
  source TypeDescriptor
  target Schema.HolonType
  deletion_semantic enum("Block")

  header {
    description: "Links a type descriptor to the schema that contains it."
  }
}

inverse relationship (Schema.HolonType)-[Components]->(TypeDescriptor) {
  type MetaInverseRelationshipType.MetaRelationshipType
  extends InverseRelationshipType.RelationshipType
  relationships {
    Constraints -> ZeroOrMore.CardinalityConstraint
  }
  source Schema.HolonType
  target TypeDescriptor
  deletion_semantic enum("Block")
}

property Description.PropertyType {
  type MetaPropertyType.MetaTypeDescriptor
  extends PropertyType.TypeDescriptor
  value MapStringValueType.StringValueType
  IsValueRequired true
}

value MapStringValueType.StringValueType {
  type MetaStringValueType.MetaValueType
  extends StringValueType.ValueType
}

holon Schema.HolonType {
  type MetaHolonType.MetaTypeDescriptor
  instance_keyrule Canonical.SchemaNameRule
  extends HolonType.TypeDescriptor

  relationships {
    InstanceProperties -> [
      Description.PropertyType
    ]
  }
}
```

# Appendix A: TDL Keyword Contracts

This section provides a concise list of the rules used on decompile (from JSON->TDL) to replace JSON clauses with keywords. And likewise, to expand keywords into JSON clauses on compile (TDL->JSON).

## Global Principles

| Principle | Contract |
| --- | --- |
| One interchange representation | JSON and TDL both parse to `LoaderRefRep`. Holon Loading resolves that graph into the staged Holons Core representation. |
| Compile direction | Each keyword defines what semantic content is injected or lowered when authoring TDL. |
| Decompile direction | Each keyword defines what canonical holon content may collapse back into the concise TDL surface. |
| Losslessness | Decompile may collapse content only when recompiling would produce the same semantic holon content. |
| Implied content | Decompile should omit only content implied by file structure or explicit keyword semantics. Declaration form does not imply `DescribedBy`, `Extends`, or descriptor-default values. Derived category projections are not serialized. |
| Fixed property form | Schema-defined properties without dedicated syntax use `<PropertyName> <PropertyValue>` and lower that authored key and value into `LoaderRefRep`. |
| Literal residue | If current TDL cannot express some content truthfully, preserve that content in literal form rather than collapsing it incorrectly. |
| Explicit type and inheritance | Every non-schema declaration emits its explicit `type`; descriptor forms emit `extends` exactly when a local `Extends` target exists. |
| No name-based reinterpretation | Decompile and compile behavior are driven by explicit syntax and resolved descriptors, not by reserved-looking names or declaration-form defaults. |
| File membership | A file-level `schema` declaration implies `ComponentOf <SchemaKey>` for descriptor declarations only. That implied relationship should not be repeated in concise decompiled descriptors. |

## Keyword Contracts

| Keyword | Compile (TDL -> LoaderRefRep) | Decompile (LoaderRefRep -> TDL) |
| --- | --- | --- |
| `schema` | Declare the schema key for the file; lower `depends_on`; imply `ComponentOf` for following descriptors; lower schema body content. | Emit the schema key and dependencies; omit descriptor-local `ComponentOf` values implied by file membership. |
| `instance` | Author a generic holon from an explicit `type`, fixed property assignments, and a relationship map. It does not imply descriptor metadata or `ComponentOf`. | Emit a generic instance when no descriptor-oriented declaration form applies losslessly. |
| declaration form | Select the surface clauses available for the authored holon shape. It does not infer `DescribedBy`, `Extends`, or category metadata. | Select a lossless surface form from explicit holon semantics without omitting `type` or populated state; do not emit derived category projections as properties. |
| `type` | Resolve the supplied type key and lower it to the declaration's unique `DescribedBy` target. Validate the declaration key against that type's effective instance key rule. | Always emit the resolved `DescribedBy` target as `type <TypeKey>`. |
| `abstract` | Set `is_abstract_type = true`. | Collapse an explicit true value to the `abstract` prefix when lossless. |
| `def` | On declared relationships only, set `is_definitional = true`. | Collapse an explicit true value to `def`; never emit `def` for inverse relationships. |
| `extends` | Lower to one local `Extends <TargetKey>` relationship. Omission produces no local `Extends`. | Emit `extends` exactly when the descriptor has a local `Extends` target. |
| `value` clause | On property descriptors, lower to `ValueType <ValueTypeKey>`. | Collapse the populated `ValueType` relationship when representable exactly. |
| descriptor property | Lower the authored property key and value into `LoaderRefRep`. | Emit schema-defined descriptor properties through the same fixed form. |
| `source` | On relationship descriptors, lower to `SourceType <SourceTypeKey>`. | Collapse the populated `SourceType` relationship when representable exactly. |
| `target` | On relationship descriptors, lower to `TargetType <TargetTypeKey>`. | Collapse the populated `TargetType` relationship when representable exactly. |
| `instance_keyrule` | Lower the rule instance reference to `InstanceKeyRule` on a holon-type descriptor. The selected instance governs holons described by that descriptor. | Emit the selected instance reference through `instance_keyrule`. |
| `rule_of` | On a generic `Constraint`, `ValidationRule`, or key-rule instance, lower the explicit Schema reference to its required `RuleOf` relationship. Never infer it from the containing file. | Collapse the required `RuleOf` occurrence on those instance families to `rule_of <SchemaKey>`. |
| `loading_space` | Preserve an explicit contextual relationship target; canonical JSON uses {"$context": "loading_space"}. Resolve only in the guest loader against the runtime-designated Space. | Emit the bare keyword from the explicit marker; preserve an ordinary key named loading_space with quotes. |
| `relationships { ... }` | Resolve each map entry name through the describing type's effective relationship contract and lower its ordinary keyed or explicit contextual targets to a populated descriptor relationship. `InstanceProperties` targets property keys; `InstanceRelationships` targets declared relationship keys. A declared relationship authors its inverse pairing as `HasInverse -> <InverseRelationshipKey>`. | Emit locally populated relationship target collections as map entries, preserving member names, complete target collections, and ordering when applicable. Emit declared-side `HasInverse`; do not emit a redundant inverse-side pairing clause. |
| `header { ... }` | Lower header fields such as description/display fields/type plural metadata to descriptor properties.                                                                                                                                                                                            | Collapse header-shaped descriptor properties back into `header { ... }` whenever they are representable by the header surface; omit compiled-form duplicates that are fully implied by concise header syntax.                                                                                                                                                                                                                                                                          |
| `cardinality` | Valid only on an explicit `CardinalityConstraint` instance. Lower the minimum and finite optional maximum to properties of that same instance; `*` omits its maximum property. It never creates a holon, key, ownership fact, or `Constraints` occurrence. | Collapse only an explicit cardinality-constraint instance whose bound properties can be represented exactly. Never emit it on a relationship declaration. |
| `deletion_semantic` | Lower its explicit enum literal to the corresponding EnumValue object on the relationship descriptor.                                                                                                                                                                                                                         | Collapse the property back to the `deletion_semantic` clause on relationship descriptors only.                                                                                                                                                                                                                                                                                                                                                                                         |
| `enum("token")` / `bytes([0,255])` | Lower the explicit scalar literal to its EnumValue / BytesValue source JSON object without descriptor lookup. | Emit the matching explicit literal, preserving native kind, exact token spelling and byte payload. |
| `ordered` / `duplicates` | Set the corresponding relationship Boolean properties to explicit `true`; preserve absent flags as omissions in `LoaderRefRep`. | Collapse true values back to presence-based flags; preserve explicit false values. |


# Appendix B. TDL Grammar (EBNF)

The grammar below defines the concrete descriptor syntax. It is intentionally
syntactic rather than semantic: rules such as unified-hierarchy `Extends` validity,
descriptor conformance, constraint applicability and bounds, relationship inverse completeness,
and "inverse relationships cannot be definitional" are enforced by validation, not by
the grammar itself.

Lexical conventions:

- `Identifier` means a valid MAP identifier token.
- `BareReference` means a delimiter-free MAP key token, including compound keys such as
  `Description.PropertyType`.
- `QuotedReference` means a JSON string containing a MAP key, required when the key contains
  whitespace.
- `Reference` means either ordinary reference form; quoting does not change key identity.
  The reserved bare token loading_space is excluded; quoted "loading_space" is an ordinary key.
- `RelationshipTarget` additionally admits the explicit contextual loading_space keyword only
  within a relationships map.
- `DescriptorKey` means either a `Reference` or a fully qualified relationship key.
- `Literal` means a JSON-style scalar literal accepted in descriptor-property assignments or
  header fields.
- `StringLiteral` is a JSON quoted string; `IntegerLiteral` is a signed decimal integer
  within the native signed 64-bit range. No floating-point property literal is supported.
- `EnumLiteral` and `BytesLiteral` specify native scalar representation without descriptors.
  Byte is an integer in 0..255; an empty ByteList denotes an empty bytes scalar.
- `ArrayLiteral` preserves a homogeneous list of scalar literals. Recursive property
  lists are not supported. Explicit empty property arrays fail the Value Array contract;
  source-only conversion must not erase them. Metadata/header JSON syntax retains its
  existing scope; it does not authorize arbitrary object-valued property assignments.
- `Integer` means a non-negative base-10 integer literal.
- `NL` means one or more line breaks.

```ebnf
File                    ::= SchemaSection DeclarationSection ;

SchemaSection           ::= CompactSchemaDecl
                         | BracedSchemaDecl ;

CompactSchemaDecl       ::= "schema" Reference NL
                            { DependsOnDecl NL } ;

BracedSchemaDecl        ::= "schema" Reference "{" NL
                              { SchemaBodyClause NL }
                            "}" NL ;

SchemaBodyClause        ::= DependsOnDecl
                         | HeaderBlock
                         | PropertyAssignmentClause ;

DependsOnDecl           ::= "depends_on" Reference ;

DeclarationSection      ::= Declaration { DeclarationGap Declaration } ;
DeclarationGap          ::= NL { NL } ;

Declaration             ::= InstanceDecl
                         | ValueDecl
                         | PropertyDecl
                         | DeclaredRelationshipDecl
                         | InverseRelationshipDecl
                         | EnumDecl
                         | VariantDecl
                         | HolonDecl ;

InstanceDecl            ::= "instance" Reference
                            ( CompactInstanceBody | BracedInstanceBody ) ;

CompactInstanceBody     ::= NL TypeClause NL { InstanceBodyClause NL } ;
BracedInstanceBody      ::= "{" NL TypeClause NL { InstanceBodyClause NL } "}" ;
InstanceBodyClause      ::= CardinalityClause
                         | RuleOfClause
                         | PropertyAssignmentClause
                         | RelationshipMap ;

RuleOfClause             ::= "rule_of" Reference ;

ValueDecl               ::= [ "abstract" ] "value" DescriptorKey
                            ( CompactValueBody | BracedValueBody ) ;

CompactValueBody        ::= NL TypeClause NL { ValueBodyClause NL } ;
BracedValueBody         ::= "{" NL TypeClause NL { ValueBodyClause NL } "}" ;
ValueBodyClause         ::= ExtendsClause
                         | PropertyAssignmentClause
                         | RelationshipMap
                         | HeaderBlock ;

PropertyDecl            ::= [ "abstract" ] "property" DescriptorKey
                            ( CompactPropertyBody | BracedPropertyBody ) ;

CompactPropertyBody     ::= NL TypeClause NL { PropertyBodyClause NL } ;
BracedPropertyBody      ::= "{" NL TypeClause NL { PropertyBodyClause NL } "}" ;
PropertyBodyClause      ::= ExtendsClause
                         | ValueClause
                         | PropertyAssignmentClause
                         | RelationshipMap
                         | HeaderBlock ;

DeclaredRelationshipDecl ::= [ "abstract" ] [ "def" ] "relationship" DescriptorKey
                             ( CompactDeclaredRelationshipBody
                             | BracedDeclaredRelationshipBody ) ;

CompactDeclaredRelationshipBody ::= NL
                                    TypeClause NL
                                    { DeclaredRelationshipBodyClause NL } ;

BracedDeclaredRelationshipBody ::= "{" NL
                                     TypeClause NL
                                     { DeclaredRelationshipBodyClause NL }
                                   "}" ;

DeclaredRelationshipBodyClause ::= SourceClause
                                 | TargetClause
                                 | ExtendsClause
                                 | DeletionSemanticClause
                                 | RelationshipFlagClause
                                 | PropertyAssignmentClause
                                 | RelationshipMap
                                 | HeaderBlock ;

InverseRelationshipDecl ::= [ "abstract" ] "inverse" "relationship" DescriptorKey
                            ( CompactInverseRelationshipBody
                            | BracedInverseRelationshipBody ) ;

CompactInverseRelationshipBody ::= NL
                                   TypeClause NL
                                   { InverseRelationshipBodyClause NL } ;

BracedInverseRelationshipBody ::= "{" NL
                                    TypeClause NL
                                    { InverseRelationshipBodyClause NL }
                                  "}" ;

InverseRelationshipBodyClause ::= SourceClause
                                | TargetClause
                                | ExtendsClause
                                | DeletionSemanticClause
                                | RelationshipFlagClause
                                | PropertyAssignmentClause
                                | RelationshipMap
                                | HeaderBlock ;

EnumDecl                ::= [ "abstract" ] "enum" DescriptorKey
                            ( CompactEnumBody | BracedEnumBody ) ;

CompactEnumBody         ::= NL TypeClause NL { EnumBodyClause NL } ;
BracedEnumBody          ::= "{" NL TypeClause NL { EnumBodyClause NL } "}" ;
EnumBodyClause          ::= ExtendsClause
                         | PropertyAssignmentClause
                         | RelationshipMap
                         | HeaderBlock
                         | VariantBlock ;

VariantDecl             ::= "variant" DescriptorKey
                            ( CompactVariantBody | BracedVariantBody ) ;

CompactVariantBody      ::= NL TypeClause NL { VariantBodyClause NL } ;
BracedVariantBody       ::= "{" NL TypeClause NL { VariantBodyClause NL } "}" ;
VariantBodyClause       ::= ExtendsClause
                         | HeaderBlock
                         | RelationshipMap
                         | PropertyAssignmentClause ;

HolonDecl               ::= [ "abstract" ] "holon" DescriptorKey
                            ( CompactHolonBody | BracedHolonBody ) ;

CompactHolonBody        ::= NL TypeClause NL { HolonBodyClause NL } ;
BracedHolonBody         ::= "{" NL TypeClause NL { HolonBodyClause NL } "}" ;
HolonBodyClause         ::= ExtendsClause
                         | InstanceKeyRuleClause
                         | PropertyAssignmentClause
                         | HeaderBlock
                         | RelationshipMap ;

TypeClause              ::= "type" DescriptorKey ;
ExtendsClause           ::= "extends" DescriptorKey ;
ValueClause             ::= "value" DescriptorKey ;
PropertyAssignmentClause ::= Identifier PropertyValue ;
PropertyValue           ::= ScalarLiteral | DescriptorKey | ArrayLiteral ;
ScalarLiteral           ::= StringLiteral | BooleanLiteral | IntegerLiteral
                          | EnumLiteral | BytesLiteral ;
BooleanLiteral          ::= "true" | "false" ;
IntegerLiteral          ::= [ "-" ] Integer ;
EnumLiteral             ::= "enum" "(" StringLiteral ")" ;
BytesLiteral            ::= "bytes" "(" ByteList ")" ;
ByteList                ::= "[" [ Byte { "," Byte } ] "]" ;
ArrayLiteral            ::= "[" [ ScalarLiteral { "," ScalarLiteral } ] "]" ;
SourceClause            ::= "source" DescriptorKey ;
TargetClause            ::= "target" DescriptorKey ;
InstanceKeyRuleClause   ::= "instance_keyrule" Reference ;
CardinalityClause       ::= "cardinality" Integer ".." CardinalityMaximum ;
CardinalityMaximum      ::= Integer | "*" ;
DeletionSemanticClause  ::= "deletion_semantic" EnumLiteral ;

RelationshipFlagClause  ::= "ordered"
                         | "duplicates" ;

RelationshipMap         ::= "relationships" "{" NL
                              { RelationshipAssignment [ "," ] NL }
                            "}" ;

RelationshipAssignment  ::= Identifier "->" RelationshipTargets ;

RelationshipTargets     ::= RelationshipTarget
                         | "[" NL
                             { RelationshipTarget [ "," ] NL }
                           "]" ;

RelationshipTarget      ::= DescriptorKey | "loading_space" ;

QualifiedRelationshipKey ::= "(" DescriptorKey ")-[" Identifier "]->("
                              DescriptorKey ")" ;

DescriptorKey           ::= Reference
                         | QualifiedRelationshipKey ;

Reference               ::= BareReference | QuotedReference ;

VariantBlock            ::= "variants" "{" NL
                              { VariantItem [ "," ] NL }
                            "}" ;

VariantItem             ::= VariantDecl ;

HeaderBlock             ::= "header" "{" NL
                              { HeaderField NL }
                            "}" ;

HeaderField             ::= Identifier ":" PropertyValue ;
```
## Appendix C: Mechanical Decompile Keyword Selection

This appendix defines how a TDL emitter selects concise TDL declaration forms when projecting `LoaderRefRep` facts back to TDL.

Decompile is a syntactic source transformation. It must not resolve descriptor references, inspect descriptor contracts, compute effective inheritance, materialize defaults, or perform descriptor-informed validation. Keyword selection is based only on authored loader facts present in the source representation and on source packaging context.

### C.1 Inputs Available to Decompile

For each loader holon, the emitter may inspect only:

- the loader holon key;
- the top-level `type` value, which is shorthand for `DescribedBy`;
- explicit property names, values, and ordering;
- explicit relationship names, targets, and ordering;
- containing file and schema context;
- syntactic key structure, such as relationship descriptor keys of the form `(Source)-[Name]->(Target)`.

The emitter must not inspect the descriptors targeted by any reference. In particular, it must not decide that a holon is a value descriptor, property descriptor, relationship descriptor, enum, variant, or ordinary holon by resolving its `type`, `Extends`, `ComponentOf`, `ValueType`, `SourceType`, `TargetType`, or other relationships.

### C.2 General Selection Principle

The emitter should select the most concise declaration form that is mechanically faithful to the authored loader facts.

A concise declaration form is mechanically faithful only when recompiling the emitted TDL produces equivalent canonical loader facts after allowed normalization. If a concise form would add facts, remove facts, reorder significant facts, or reinterpret facts, the emitter must use the smallest truthful fallback.

### C.3 Schema Declaration

Emit a `schema` declaration when the loader holon has:

- `type` equal to `Schema.HolonType`.

The schema holon's `DependsOn` relationships emit as `depends_on` clauses. Mechanically recognized schema header fields and schema properties may emit through the schema header or fixed property forms. Unrecognized schema facts remain literal residue if they cannot be represented faithfully by the schema surface.

### C.4 Relationship Declaration Forms

The emitter may use relationship declaration syntax only when all of the following are true:

- the holon key parses exactly as `(Source)-[Name]->(Target)`;
- the holon has exactly one explicit `SourceType` target;
- the holon has exactly one explicit `TargetType` target;
- the explicit `SourceType` target matches the parsed `Source` segment;
- the explicit `TargetType` target matches the parsed `Target` segment;
- the emitted TDL relationship name is the parsed `Name` segment;
- the holon has a top-level `type`;
- no other authored fact contradicts the parsed source, name, or target.

When those requirements are met:

- emit `inverse relationship` only when explicit `InverseOf` facts are present;
- emit `def relationship` only when explicit definitional facts identify the relationship as definitional;
- otherwise emit `relationship`.

The emitter may emit inverse-pair clauses only from explicit facts. It must not infer `InverseOf` or `HasInverse` from relationship names, source/target reversal, key shape alone, or corpus pairing conventions.

### C.5 Enum Declarations

The emitter may emit an `enum` declaration when the enum holon has explicit `Variants` relationship targets and those targets can be represented faithfully.

Inline `variants` may be emitted only when:

- every variant target to be inlined is present in the decompile corpus;
- the variant ordering is preserved from the authored `Variants` target order;
- each variant can be represented inline without losing or changing facts;
- recompiling the inline form emits the enum-side `Variants` relationship rather than inventing inverse-side authorship.

If any variant carries residue that cannot be represented inline, the emitter should use the smallest truthful fallback, such as standalone variant declarations or literal residue, rather than flattening unrelated enum facts.

### C.6 Variant Declarations

The emitter may emit a `variant` declaration when the variant membership is mechanically established by explicit authored facts, such as being targeted by exactly one emitted enum's `Variants` relationship.

Variant membership comes from the authored `Variants` occurrences. Preserve the local `TypeName` using an explicit assignment when emitted shorthand would supply a different name.

### C.7 Descriptor-Oriented Holon Declarations

Emit `holon` when:

- the loader holon has a top-level `type`;
- the holon is not more specifically and faithfully represented by `schema`, relationship syntax, `enum`, or `variant`;
- descriptor-oriented shorthand would not inject facts that are absent from the authored loader facts, except for the allowed file-level `ComponentOf` packaging rule.

`holon` is the safe default descriptor-oriented declaration form when a more specific concise form cannot be selected mechanically.

### C.8 Generic Instance Declarations

Emit `instance` when descriptor-oriented forms would be misleading or lossy.

Use `instance` when:

- emitting `holon` or another descriptor-oriented form would imply `ComponentOf` or other descriptor-packaging behavior not present in the authored facts;
- the holon represents ordinary non-descriptor data;
- the holon lacks facts required for a faithful descriptor-oriented shorthand;
- preserving the authored facts requires avoiding all descriptor-specific shorthand.

Generic `instance` declarations receive no implicit `ComponentOf`.

### C.9 Clause Collapse Rules

The emitter may collapse explicit facts into dedicated TDL clauses only when the mapping is mechanically exact.

Recognized clause collapses include:

| Loader fact | TDL clause |
| --- | --- |
| top-level `type` | `type <ref>` |
| one `Extends` target | `extends <ref>` |
| one `InstanceKeyRule` target | `instance_keyrule <ref>` |
| one `ValueType` target | `value <ref>` |
| one `SourceType` target on relationship declarations | `source <ref>` |
| one `TargetType` target on relationship declarations | `target <ref>` |
| Explicit `CardinalityConstraint` instance with finite bounds | `cardinality min..max` inside that `instance` declaration |
| Explicit `CardinalityConstraint` instance with an omitted maximum | `cardinality min..*` inside that `instance` declaration |
| `DeletionSemantic` | `deletion_semantic enum("<token>")` |
| explicit true `IsOrdered` | `ordered` |
| explicit true `AllowsDuplicates` | `duplicates` |

The emitter must not collapse absent values into defaults. Omission remains omission.

Explicit false boolean values must not be rendered as absence when that would change the authored loader facts. If no concise syntax preserves explicit false, the value remains literal residue.

### C.10 ComponentOf Omission

For descriptor-oriented declarations, an explicit `ComponentOf <SchemaKey>` relationship may be omitted from the emitted declaration only when all of the following are true:

- the target equals the containing file's `schema` key;
- the declaration form is not `instance`;
- recompiling the emitted TDL will recreate the same `ComponentOf` fact through file-level schema packaging.

Otherwise, `ComponentOf` must be preserved explicitly as a literal relationship.

### C.11 Literal Residue

Any authored loader fact not consumed by a mechanically faithful concise rule must be emitted literally.

Enum and bytes property literals retain their explicit forms even in literal fallback.
An emitter must not turn an EnumValue into a quoted string or unwrap a BytesValue into
an integer list. Their native distinctions are source facts, not descriptor-derived
formatting choices.

Literal residue includes:

- unknown properties;
- unknown relationships;
- explicit false booleans without faithful concise syntax;
- multi-target relationships not represented by a dedicated clause;
- repeated relationship entries whose exact order or grouping cannot otherwise be preserved;
- source facts whose concise rendering would add, remove, or reinterpret authored facts.

Literal fallback must be minimal. If only one property or relationship cannot be rendered concisely, the emitter should preserve the concise declaration and literalize only the problematic fact block.

### C.12 Fallback Rule

If a concise declaration would compile back to different canonical loader facts, the emitter must fall back to the smallest truthful surface.

Fallback order:

1. keep the concise declaration but preserve problematic properties or relationships as literal residue;
2. use a less specific descriptor-oriented declaration, such as `holon`;
3. use `instance` when descriptor-oriented declarations would imply facts not present in the source;
4. fail decompile only when no supported TDL surface can faithfully represent the authored loader facts.

### C.13 Canonical Normalization

R7 decompile fidelity uses canonical normalization rather than exact source spelling.

The JSON parser may accept compatible legacy source shapes, including scalar relationship targets or string references, but decompile and recompile should converge to canonical loader JSON. After one normalization pass, repeated round trips should be stable.

Allowed source spelling differences include representation-level differences such as relationship target spelling, provided the normalized loader facts are equivalent. Volatile or orchestration-only metadata is not authored holon content unless explicitly whitelisted by the source-conversion contract.

### C.14 Non-Goals

The emitter does not:

- resolve loader references;
- inspect referenced descriptors;
- infer descriptor category from inheritance;
- compute effective descriptor contracts;
- materialize defaults;
- validate holon conformance;
- infer relationship inverses;
- infer enum membership from key shape alone;
- preserve arbitrary original JSON formatting or spelling.

Those responsibilities belong to loader resolution, descriptor semantics, validation, or source-format preservation tools outside mechanical TDL decompile.
