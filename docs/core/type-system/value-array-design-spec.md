# Value Array Design Specification

## Purpose and scope

Value arrays are ordered, flat, homogeneous collections of supported scalar values.
One property holds one array value. Array items are not holons, relationship targets,
or repeated occurrences of a property. Supported element representations are string,
Boolean, signed 64-bit integer, enum token, and bytes.

This specification owns native representation, runtime serialization, authored
literals, loader completion, equality, property presence, and element diagnostic
locations. The descriptor kernel owns type selection and conformance; the
[value constraints specification](value-constraints-design-spec.md) owns constraint
semantics; [PVL](../validation/pvl-design-spec.md#66-collection-values) owns
descriptor-independent native limits.

## Native representation

Retain the existing PropertyValue = BaseValue alias. Add ArrayValue(ValueArray)
to BaseValue without wrapping or replacing any existing scalar variant. Preserve
existing variant ordering, names, and serialization attributes when extending the
format. ValueArray has these variants:

    enum ValueArray {
        String(Vec<MapString>),
        Boolean(Vec<MapBoolean>),
        Integer(Vec<MapInteger>),
        Enum(Vec<MapEnumValue>),
        Bytes(Vec<MapBytes>),
    }

Each array variant contains scalar wrappers, not BaseValue or ValueArray.
Homogeneity and the exclusion of nested value arrays therefore follow from the
Rust representation. Bytes elements are scalar MapBytes values; their internal
byte vectors do not introduce nested value arrays.

BaseValueValueType accepts every supported native BaseValue representation,
including arrays. AnyBaseValue classification consequently includes arrays.
Scalar-specific value descriptors continue to reject array values. Broad
representation acceptance does not bypass native validity or applicable constraints.

## Property presence and non-emptiness

When no values are authored for an array-valued property, omit the property.
A populated array property must contain at least one element. A required array
property requires a non-empty assignment; an optional array property may be absent
but must be non-empty when present.

An explicit empty array assignment is invalid. It does not mean omission,
property removal, a default request, or successful empty conformance. Do not
silently drop it or manufacture a provisional empty-array kind. The same rule
applies to programmatic assignments and array-valued defaults.

Ordinary producer default population remains explicit and precedes Commit.
A valid non-empty default may populate a required property. Optional properties
do not acquire defaults; the ordinary DS-DEFAULT-001 rule remains authoritative.
Commit validates final explicit state and does not populate defaults.

Non-emptiness concerns the outer property array. A populated string array can
contain an empty string, and a populated bytes array can contain an empty bytes
scalar, subject to the existing scalar limits and descriptor constraints.
False and zero remain populated scalar values. Arrays retain duplicate elements
unless an applicable UniqueItemsConstraint rejects them.

## Runtime wire and persistence encoding

Use externally tagged serialization. Every existing scalar encoding remains
unchanged:

    {"StringValue":"hello"}
    {"BooleanValue":true}
    {"IntegerValue":42}
    {"EnumValue":"Nursery"}
    {"BytesValue":[1,2,3]}

The array encoding has one outer ArrayValue tag and one scalar-kind tag:

| Kind | Encoding |
| --- | --- |
| String | {"ArrayValue":{"String":["a","b"]}} |
| Boolean | {"ArrayValue":{"Boolean":[true,false]}} |
| Integer | {"ArrayValue":{"Integer":[1,-2]}} |
| Enum | {"ArrayValue":{"Enum":["Nursery","LineageRegistry"]}} |
| Bytes | {"ArrayValue":{"Bytes":[[1,2],[]]}} |

No per-element runtime tags or descriptor references are embedded in an array.
ElementValueType supplies the exact semantic element descriptor. In particular,
Enum identifies token representation, not membership in a particular enum.

An empty typed vector has an unambiguous structural encoding, for example
{"ArrayValue":{"Enum":[]}}. A decoder may reconstruct that shape for validation,
but it is not a valid populated property value. Decodability is not conformance.

Reject unknown tags, malformed shapes, null elements, wrong scalar representations,
and nested value-array encodings. Apply bounded decoding and the existing native
collection, element, and complete-entry limits. Never reinterpret a bytes scalar as
an integer array or lose exact integer values through floating-point conversion.

The canonical encoding is deterministic. Preserve existing scalar encodings,
including persisted scalar bytes and their identity consequences. Array values
extend the format; they do not make older readers array-capable. Every participant
reading or writing array-bearing state must support the new representation.
Unsupported readers fail explicitly, without stringification or scalar fallback.
Historical JSON-in-string values are not automatically migrated or reinterpreted.

## Equality

Arrays are equal exactly when their native array kinds, lengths, order, and
corresponding scalar values are equal. Enum tokens compare exactly, string values
are not Unicode-normalized, and bytes elements compare their byte sequences.
An array and a scalar are distinct, as are enum and string arrays or bytes and
integer arrays. Equality neither sorts nor deduplicates.

UniqueItemsConstraint uses this canonical typed value equality. Array interpolation
into semantic keys and general array query operators are separate capabilities;
representation or equality support does not implicitly enable them.

## Descriptors and validation

A concrete array value type selects exactly one usable scalar ElementValueType.
Its classification and semantics come from exact descriptor identities and ordinary
Extends inheritance, never type-name or key-suffix matching. Abstract array anchors
do not directly describe runtime values.

Shared preparation acquires the exact element descriptor, its effective constraints,
and enum membership when applicable. Reuse existing derived descriptor products and
consumer-declared preparation demand; do not derive an element's schema per item.
Evaluation after preparation performs no backend acquisition or new derivation.

Validate representation, outer non-emptiness, every element's selected semantic type,
and every applicable array and element constraint through the shared value capability.
ItemCountConstraint measures the outer element count and retains its existing
bound/inclusivity semantics. UniqueItemsConstraint rejects duplicates without
rewriting the value. A minimum of zero does not authorize an explicit empty property.
Mandatory constraints do not depend on optional ValidationBindings and are not
evaluated twice.

The shared literal-validation capability accepts supported BaseValue representations,
including arrays, without staging a dummy holon. Commit uses the same pure element
and array checks and adds subject/provenance attribution.

DefaultValue retains the existing contextual ValueType rule: the holding property
descriptor's selected ValueType governs its default. Non-empty array defaults use
the same element and array checks and the existing producer completion path, not
a second default resolver.

## TDL and JSON import literals

Concrete syntax determines native representation before descriptor resolution.
Quoted strings are strings; enum tokens and bytes use explicit scalar literal forms.
Arrays are ordinary lists of these scalar literals. These rules apply equally to
ordinary properties and DefaultValue declarations.

| TDL property literal | Generated / authored JSON property value | Native BaseValue |
| --- | --- | --- |
| `"Version"` | `"Version"` | StringValue |
| `enum("Version")` | `{"EnumValue":"Version"}` | EnumValue |
| `true` | `true` | BooleanValue |
| `42` | `42` | IntegerValue |
| `bytes([0,255])` | `{"BytesValue":[0,255]}` | BytesValue |
| `["Version","Lineage"]` | `["Version","Lineage"]` | ArrayValue(String) |
| `[enum("Version"),enum("Lineage")]` | `[{"EnumValue":"Version"},{"EnumValue":"Lineage"}]` | ArrayValue(Enum) |
| `[true,false]` | `[true,false]` | ArrayValue(Boolean) |
| `[1,-2]` | `[1,-2]` | ArrayValue(Integer) |
| `[bytes([1,2]),bytes([])]` | `[{"BytesValue":[1,2]},{"BytesValue":[]}]` | ArrayValue(Bytes) |

`enum(...)` and `bytes(...)` are literal syntax, not callable functions, descriptor
names, references, or schema-defined operators. Enum syntax requires a quoted
string and preserves its exact spelling. Bytes syntax requires a list of integer
bytes in 0..255; there is no hexadecimal, base64, numeric-string, or floating-point
conversion. Integer literals retain the signed 64-bit contract and existing SDK
precision boundary.

The JSON forms reuse the existing EnumValue and BytesValue scalar tags. Each such
object has exactly one recognized key and the required payload shape. These two
reserved literal objects do not introduce general object-valued properties.
Unknown tags, extra keys, null, malformed payloads, and arbitrary property objects
fail explicitly. Other scalar runtime envelopes, such as StringValue, are not
additional source-literal forms.

### Source encoding versus runtime wire encoding

Source arrays remain plain lists of source scalar forms. An enum-array source list
contains EnumValue objects, but its native runtime/wire value remains
`{"ArrayValue":{"Enum":["Version","Lineage"]}}`. A bytes-array source list
contains BytesValue objects, but its runtime/wire value remains
`{"ArrayValue":{"Bytes":[[1,2],[]]}}`. Source imports do not author ArrayValue
envelopes. Runtime scalar and array encodings in this specification are unchanged.
Relationship-target lists and their reference/context markers retain their separate
relationships-map syntax and meaning.

### Parsing and LoaderHolon construction

TDL-to-JSON lowering preserves explicit enum and bytes forms mechanically. JSON-to-TDL
emits enum(...) and bytes(...) from their recognized source objects. Neither direction
acquires descriptors, resolves enum membership, supplies defaults, or infers a native
kind from a property name or token spelling.

The existing loader builder constructs native values directly in LoaderHolon's
existing property map: EnumValue objects become MapEnumValue, BytesValue objects
become MapBytes, and populated homogeneous lists become the corresponding ValueArray
variant. No new literal property, JSON-string payload, intermediate semantic model,
transport pool, or cache is needed. The guest mapper copies already typed values to
its staged targets.

Determine an array's representation from the explicit scalar forms of all its items,
not from a descriptor or a guess based on the first item. Mixed representations,
including a string mixed with an enum token, are invalid. General nested lists such
as [[1,2],[3,4]] are invalid property literals; byte vectors are permitted only inside
explicit bytes(...) / BytesValue scalars. A flat [1,2] always denotes an integer
array, never a bytes scalar. Preserve order and duplicates without sorting,
deduplication, dropping invalid elements, or stringification.

An explicit empty property list [] is invalid; omit an unpopulated property. Do not
manufacture a provisional empty kind. In contrast, bytes([]) / {"BytesValue":[]} is
an unambiguous empty bytes scalar. A populated bytes array may contain that scalar,
subject to its selected scalar constraints.

### Descriptor validation and defaults

ValueType and ElementValueType govern conformance, not source representation.
A string assigned to an enum property, a string array assigned to an enum-array
property, or an integer array assigned to a bytes-scalar property is a type mismatch.
No loader, completion, default-population, read, or Commit operation retypes it.
Unknown explicitly authored enum tokens retain their exact spelling for ordinary
semantic membership findings; parsing requires no enum descriptor.

DefaultValue uses the same literal syntax and is native-typed in LoaderHolon before
any attachment-time or later default-population attempt can copy it. The existing
contextual ValueType resolver selects the type against which the default is validated;
it does not choose or change that default's representation. Ordinary producer default
population can still retry after reference resolution. It copies existing typed
values and does not need import-origin tests or enum/bytes repair. Commit validates
final explicit state and supplies no defaults.

Malformed literal/native shapes follow ordinary source/native diagnostic handling,
with source/property/item attribution. Representable semantic defects, including
unknown tokens and mismatches against resolved descriptors, follow shared validation
and Commit reporting. Missing or unusable descriptors remain explicit conformance
resolution failures and never authorize representation guessing.

## Source-format compatibility

Explicit enum and bytes forms are required in source documents. Prior plain strings
used as enum tokens must be reauthored explicitly, including scalar and array-valued
defaults. Prior integer lists intended as bytes scalars, and nested lists intended as
bytes arrays, must use explicit bytes forms. An already explicit ordinary string or
integer-array assignment keeps its representation and may consequently fail an
incompatible descriptor contract.

Generated imports must be regenerated from their authored sources. Decoders must not
retain descriptor-dependent conversion as a compatibility fallback. Historical
JSON-in-string values and persisted native values are not automatically migrated,
reinterpreted, or rewritten. Existing native scalar bytes, hashes, and runtime wire
encodings remain unchanged; source-format migration is distinct from stored-data
migration.

## Diagnostics

Extend the existing ValidationSubjectPath vocabulary with one flat element location:

    ArrayElement {
        holon_identity,
        property,
        index,
    }

Index is zero-based. Keep existing Holon, Property, Value, Relationship, and
Transaction path shapes unchanged. Element representation, enum, and element-
constraint findings use ArrayElement; outer non-emptiness, item-count, and
uniqueness findings use the existing Value location. Preserve exact constraint,
selected element-type, and declaring-descriptor provenance.

Wire and SDK diagnostic representations carry the same structured location,
not an index embedded only in message text. Native/PVL diagnostics retain their
existing property attribution and include item indexes where applicable, using
the shared stable error-code registry rather than a second array error authority.
