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

Human-authored sources use plain arrays, not runtime serialization tags:

    Foo ["Nursery", "LineageRegistry"]

The corresponding JSON property is:

    "Foo": ["Nursery", "LineageRegistry"]

The property definition supplies the selected array ValueType and ElementValueType.
Parsing preserves literal content without acquiring descriptors, constructing
defaults, inferring an enum from token spelling, or introducing a semantic IR.
Relationship-target arrays retain their existing distinct relationships-map syntax.

For populated source arrays, LoaderHolon's existing native property map carries
source-shaped values. Reuse the existing transient pool, mapper, staged-source
association, relationship-resolution passes, and final value-completion pass.
There is no additional literal property, JSON-string payload, pool, or cache.

### Conversion and completion

| Source and selected contract | Loader representation and completion |
| --- | --- |
| Strings under a string-array contract | Carry ValueArray::String and retain exact strings. |
| Strings under an enum-array contract | Carry ValueArray::String; after descriptor resolution materialize MapEnumValue elements into ValueArray::Enum. |
| Booleans under a Boolean-array contract | Carry ValueArray::Boolean; do not accept string or numeric substitutes. |
| Integers under an integer-array contract | Carry ValueArray::Integer, preserving signed 64-bit values exactly. |
| Integer lists under a bytes-array contract, such as [[1,2],[255,0]] | Carry ValueArray::Bytes built from bytes-scalar source lists; every byte must be an integer in 0..255. The resolved element descriptor must accept bytes. |

The parser/builder recognizes source representation; only the resolved property
contract establishes semantic validity. Do not choose a semantic type from the
first item. Mixed or unrepresentable source values fail explicitly with source
and item location. Never stringify arrays, discard bad elements, sort, or deduplicate.

A flat [1,2] source list is an integer-array candidate, not two one-byte elements.
When the property instead selects a bytes scalar, descriptor-aware completion may
materialize that whole integer list into MapBytes after checking every byte.
This scalar case does not authorize integer-array to bytes-array coercion.
Bytes-scalar source lists inside a populated bytes array may be empty.
No general nested-array, object, null, numeric-string, hexadecimal, or base64
conversion is implied.

Only the loader performs these source-completion conversions. An ordinary typed
runtime assignment with a mismatched array kind is invalid, not silently coerced.
Unknown enum tokens retain their exact spelling for enum conformance findings;
never replace them with defaults or infer variants by names outside the selected enum.

An explicit empty property array is invalid rather than a source conversion case.
Omitted array properties remain absent. Do not generate or type empty arrays
merely to represent omitted values.

After relationships are assembled, complete locally authored default declarations
before populating consumer defaults, then complete imported property values,
including values supplied by earlier default attempts. The final pass is
authoritative, preserves authored values, and does not depend on Nursery ordering.

Missing or unusable descriptor facts are explicit resolution/interpretation failures.
Native source-conversion failures follow ordinary loader error handling; semantic
findings use existing shared validation and Commit reporting. Preserve that
distinction instead of treating every invalid enum token as a parse error.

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
