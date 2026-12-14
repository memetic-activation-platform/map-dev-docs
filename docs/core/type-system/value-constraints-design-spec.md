# Value Constraints Design Spec

## Purpose and authority

This specification defines the Schema 2.0 model and representation-neutral
semantics for constraints that refine the values accepted by a `ValueType`.
Exact descriptor identities and declarations are authoritative in the Core
Schema TDL corpus under `map-holons/schema-src`.

The [schema design specification](schema-design-spec.md) owns the surrounding
structural model. The
[descriptor semantic rules](descriptor-semantics-rules.md) own effective-value
calculation and conformance orchestration. This document owns the specialized
meaning of value-constraint declarations.

## Model

`ConstraintType.HolonType` is the abstract root of the generic constraint-type
hierarchy. Core value constraints are direct descendants of that root; they do
not inherit from string-, integer-, bytes-, or value-array-specific constraint
families merely to obtain configuration members.

A constraint is an ordinary descriptor-backed holon. Its concrete describing
type determines the semantic invariant and parameter contract; its properties
supply reusable configuration that one or more type definitions may adopt explicitly. The
constraint type declares the descriptor families to which it is applicable through
`ApplicableToDescriptorTypes`. It does not acquire applicability merely from
its name or from a validator implementation.

Value types attach constraint holons through the generic `Constraints`
relationship. `DS-CONSTRAINT-002` requires every target to be applicable to the
constrained value descriptor through its `Extends` lineage; the generic relationship is not
replaced by family-specific relationship pairs. The kernel's
`InheritanceRules` table assigns `Constraints` the `Additive` rule: subtypes
retain inherited constraints and may add constraints that narrow the accepted-
value set. A local weaker constraint is redundant at best and must be rejected
when it attempts to relax a supertype constraint.

#### DS-CONSTRAINT-001: Constraint monotonicity

`DS-CONSTRAINT-001` is defined generically by the descriptor-kernel semantic
rules. For value constraints, the effective accepted-value set of a subtype
must be a subset of, or equal to, the accepted-value set of its parent. Because
`Constraints` is additive, a subtype cannot remove an inherited constraint;
all inherited and local constraints must pass. A locally authored bound may be
individually broader than an inherited one if the *combined* effective set is
still narrower (for example, an inherited `1..10` range plus local `0..9`
still accepts only `1..9`). Authoring tools may diagnose a dominated or
redundant contribution, but it is not a competing override mechanism.

## Initial normalized constraint types

| Value family | Concrete constraint type | Configuration carried by each constraint holon |
|---|---|---|
| String | `StringLengthConstraint.ConstraintType` | Optional lower and upper Unicode grapheme-cluster bounds, each with its own inclusivity indicator |
| Bytes | `BytesLengthConstraint.ConstraintType` | Optional lower and upper byte-length bounds, each with its own inclusivity indicator |
| Integer | `NumericRangeConstraint.ConstraintType` | Optional lower and upper integer bounds, each with its own inclusivity indicator |
| Value array | `ItemCountConstraint.ConstraintType` | Optional lower and upper item-count bounds, each with its own inclusivity indicator |
| Value array | `UniqueItemsConstraint.ConstraintType` | Presence of the constraint requires duplicate rejection; it has no enable/disable parameter |

The paired `MinimumLength` / `MaximumLength`, `MinimumValue` / `MaximumValue`,
and `MinimumItems` / `MaximumItems` constraint types are superseded by the
single normalized types above. They must not remain Core executable constraint
types, aliases, or a second authoring representation. The old
`ConstraintLength`, `ConstraintIntegerValue`, `ConstraintItemCount`,
`ConstraintIsInclusive`, and `ConstraintEnabled` one-bound configuration
model is likewise superseded.

### Bound configuration contract

Each bounded normalized constraint holon has this exact Core property contract:

| Property key | Value | Presence |
|---|---|---|
| `Minimum` | integer lower bound | optional |
| `Maximum` | integer upper bound | optional |
| `MinimumIsInclusive` | Boolean | required if and only if `Minimum` is present |
| `MaximumIsInclusive` | Boolean | required if and only if `Maximum` is present |

Bound signedness belongs to each constraint family, not to the shared `Minimum` and `Maximum`
property descriptors. `NumericRangeConstraint` bounds are signed integers. String-length,
byte-length, and item-count bounds are non-negative integers, because they bound measures that
cannot be negative.

At least one bound is required. When both bounds are present, the minimum must
be less than the maximum, or equal only when both bounds are inclusive. An
exclusive lower bound admits values strictly greater than its configured
minimum; an exclusive upper bound admits values strictly less than its
configured maximum. These conditions are part of the constraint family's
configuration semantics under `DS-CONSTRAINT-003`, not unconditional requiredness on the shared
property descriptors and not an optional validator convention.

Ordered bounds do not imply a nonempty accepted integer set: `(0, 1)` accepts no integer.
No general satisfiability solver is required. Bound comparisons must not overflow at the limits
of the integer representation.

For example, the Core type declaration and one configured string constraint
have this shape:

```tdl
holon StringLengthConstraint.ConstraintType {
  type MetaConstraintType.MetaHolonType
  extends ConstraintType.HolonType
  relationships {
    InstanceProperties -> [
      Minimum.PropertyType,
      Maximum.PropertyType,
      MinimumIsInclusive.PropertyType,
      MaximumIsInclusive.PropertyType
    ]
    ApplicableToDescriptorTypes -> StringValueType.ValueType
  }
}

instance DisplayName.StringLengthConstraint {
  type StringLengthConstraint.ConstraintType
  rule_of "MAP Core Schema-v0.0.7"
  ConstraintName "DisplayName"
  Minimum 1
  MinimumIsInclusive true
  Maximum 120
  MaximumIsInclusive true
}

value DisplayName.StringValueType {
  type MetaStringValueType.MetaValueType
  extends StringValueType.ValueType
  relationships {
    Constraints -> DisplayName.StringLengthConstraint
  }
}
```

`BytesLengthConstraint.ConstraintType`, `NumericRangeConstraint.ConstraintType`, and
`ItemCountConstraint.ConstraintType` declare the same four bound properties and are attached
through the same generic `Constraints` relation. Their measures remain distinct: byte length,
integer value, and array item count. `StringLengthConstraint.ConstraintType` alone owns Unicode
grapheme-cluster length. `UniqueItemsConstraint` instead has no
configuration property: attaching the instance is the affirmative commitment.

Each concrete constraint type declares its actual descriptor-family targets:
`StringLengthConstraint` targets `StringValueType.ValueType`,
`BytesLengthConstraint` targets `BytesValueType.ValueType`,
`NumericRangeConstraint` targets `IntegerValueType.ValueType`, and the item-count
and unique-items constraints target `ValueArrayValueType.ValueType`. A broad
constraint may instead target `ValueType.TypeDescriptor`. `DS-CONSTRAINT-002`
uses normal `Extends`-lineage compatibility; it needs no second fixed
representation-compatibility check or capability taxonomy.

The TDL corpus owns these declarations and the runtime owns their static
implementations. Arbitrary descriptor data does not become executable merely
by resembling a constraint. A validation-rule identity may provide stable
diagnostics or dispatch for that implementation, but it does not carry a
second copy of these parameters.

## Constraint validity

A valid constraint declaration satisfies all of the following:

- its concrete describing type is a `ConstraintType` applicable to the value
  descriptor through `ApplicableToDescriptorTypes` and its `Extends` lineage;
- every required bound indicator is present exactly when its bound is present
  and has the declared Boolean value type;
- every bound is an integer with the signedness its family requires: signed for
  `NumericRangeConstraint`, non-negative for string-length, byte-length, and item-count bounds;
- at least one bound is present and a combined minimum and maximum is
  internally consistent under the bound configuration contract; and
- the constraint kind has the semantic implementation required by the
  applicable validation context.

Invalid constraint declarations make the owning value-type contract invalid.
They are not silently ignored or treated as advisory.

## Value arrays

The [Value Array Design Specification](value-array-design-spec.md) defines typed
flat scalar arrays, serialization, explicit source literals, equality, and indexed findings.
Syntax determines representation before descriptor resolution. Constraints and enum
membership validate values without converting their representation.
Array property values must be non-empty; optional values are omitted when unpopulated.
Scalar-specific descriptors reject arrays, while BaseValueValueType includes them.
Reuse shared preparation and scalar element semantics for enum membership and every
effective element constraint. Execute ItemCountConstraint and UniqueItemsConstraint
through the same pure capability used by Commit and authored-literal validation.
Array-level findings use the value location; element findings carry a structured index.

## Value conformance

For a value `V` declared by value type `T`, conformance is evaluated against
the effective constraint set of `T` after ordinary descriptor inheritance and
the kernel's `Additive` rule have been resolved.

When a property descriptor selects `T`, the property validator obtains that selection from the
concrete property's own single `ValueType` target. Requiredness follows [the property
contract](schema-design-spec.md#property-requiredness); abstract property families contribute
constraints and bindings, not a different requiredness or ValueType selection. The value type's
own effective constraint set is then resolved independently through the kernel inheritance
table.

- Numeric-range, length, and item-count constraints honor each configured
  lower or upper bound and its own inclusive/exclusive indicator.
- String lengths count Unicode 17.0.0 extended grapheme clusters using the default extended
  grapheme-cluster rules of UAX #29. Segmentation operates on the stored string without Unicode
  normalization; canonically equivalent strings may therefore have different stored forms even
  when they produce the same cluster count.
- Value-array item-count constraints apply to the array as represented by its
  value type; `UniqueItemsConstraint` rejects duplicate values under canonical
  MAP value equality.
- Every applicable supported constraint must pass.

All runtimes must produce identical boundaries for the Unicode 17.0.0
`GraphemeBreakTest.txt` conformance data and shared focused fixtures. The Rust implementation must
pin a Unicode-segmentation dependency whose tables implement that version; upgrading those tables
is a semantic-versioned validation change, not an incidental dependency refresh.

TypeScript/browser counts are advisory unless they execute the same versioned implementation.

Constraint failures are conformance violations and identify the value type
and constraint type. Measured constraints report the observed measure and its
configured bound. Template syntax constraints report the syntax reason and a
half-open UTF-8 byte span in the decoded value.

## Boundaries

This specification does not define:

- generic constraint applicability or bootstrap semantics;
- relationship cardinality or other non-value constraint families;
- relationship endpoint type declarations;
- source-language syntax for authoring constraints;
- Rust wrapper or cache representations;
- PVL rules; or
- implementation sequencing.

TDL authoring delegates to the [TDL specification](tdl/tdl-spec.md). Runtime
validation invokes these semantics through the descriptor kernel as described
by the [validation architecture](../validation/validation-arch.md).

## Value validation and operator execution

Value conformance and operator execution have separate responsibilities. Shared
value validation checks native representation, enum membership where applicable,
and effective configured constraints. Data construction and validation establish
stored-value conformance; consumers validate authored literal values before use.

A resolved scalar operator checks only the native representations and operational
conditions needed to execute its semantics. It does not implicitly validate enum
membership or configured value constraints, and invocation does not read descriptor
declarations. The same boundary applies to binary convenience APIs. A caller that
needs conformance must request shared value validation explicitly.

Enum Equals compares the represented variant tokens. A token outside the declared
variant set is a validation failure when conformance is assessed, but is not itself
an operator-execution error. A non-enum value remains a representation error for enum
Equals. This does not relax authored-literal validation or stored-data validation.

## Authored literal validation

ValueDescriptor exposes a shared validate_literal capability taking a supported
BaseValue, including an array, and returning Result<(), HolonError>. It validates representation,
applicable effective value constraints and executable value validation semantics,
including enum membership where relevant. It does not stage, mutate, commit,
construct a dummy holon, or validate unrelated collection members. Missing or
unsupported required validation semantics fail explicitly rather than being
reported as successful conformance.

Consumers such as predicate validation use this capability to validate authored
values. Literal envelopes separately establish descriptor-identity compatibility
between their declared and operator-required ValueTypes. The literal must conform to both
contracts. The declared type's effective constraints include every contribution inherited from
the required type, so configured constraints are evaluated once, through the declared type.
Representation and value semantics that each type defines for itself, such as enum membership,
are checked against each type, once when the two identities coincide.
Stored subject values are not revalidated by query execution. A `Contains` substring does not
inherit the subject property's specialized value constraints; see the
[Query specification's operand conformance contract](../map-queries/query-engine-design-spec.md#typed-literal-operands).

### Constraint interpretation and errors

Commit and authored-literal validation classify every effective contribution in this order,
through the shared `interpret_constraint` capability in `holons_core` over supplied structural facts
and owned configuration:

1. **Structural validity:** exactly one `DescribedBy`, a usable describing-type `Extends` lineage,
   specialization of `ConstraintType`, and a concrete describing type.
2. **Applicability:** the constraint type applies to the constrained descriptor through
   `ApplicableToDescriptorTypes` and `Extends`.
3. **Configuration:** parse recognized Core families with the common parser. Extension families
   without a recognized Core ancestor acquire no invented configuration requirements.
4. **Executable support:** only a structurally valid, applicable, well-configured contribution
   without an evaluator for its concrete type and subject level is unsupported.
5. **Evaluation:** evaluate only when the value's representation is eligible. Commit still
   performs steps 1–4 when a native-kind mismatch prevents step 5.

Steps 1–4 complete for every effective contribution before any contribution is evaluated, so a
violated constraint never conceals a defective or unsupported one.

For authored literals, `validate_literal` returns these domain errors:

- A violated constraint returns `HolonError::ValueConstraintViolation`, carrying the stable
  family code, value-type identity, constraint identity, constraint-type identity,
  contributing-descriptor identity, and a formatted `detail` string. The pure evaluator
  produces typed `ConstraintViolationEvidence`: `Measured` carries the observed measure
  and configured bounds; `TemplateSyntax` carries the parser's reason and half-open
  UTF-8 byte span in the decoded template. The literal-validation boundary formats
  that evidence into `detail`; the public error payload does not carry the typed evidence.
- Invalid configuration or an unusable/non-concrete constraint-type lineage returns
  `DescriptorSchemaInvalid` with `SchemaInvalidityKind::InvalidConstraintConfiguration`.
  A non-applicable attachment uses `IncompatibleConstraintFamily` instead.
- A well-formed applicable contribution without executable support returns
  `UnsupportedValueConstraint`.
- Malformed describers retain `MissingDescribedBy` / `MultipleDescribedBy`. Query has no finding
  channel; Commit instead records an authored-defect `UnresolvedLocalDependency` on the affected
  subject and completes independent assessment.
- Acquisition and backend errors pass through unchanged.

Commit findings and literal errors share the stable codes `StringLengthOutOfRange`
for string length, `BytesLengthOutOfRange` for byte length, `NumericValueOutOfRange`
for signed integer range, and `PositionalStringTemplateSyntaxInvalid` for the
presence-only [positional string template syntax constraint](positional-string-template-spec.md#schema-representation).
Evaluators return violation details. Each consumer attaches the constrained
subject and contribution provenance.

Executable schemas must not attach effective constraint instances whose
validation semantics are unavailable. These declarations create contracts the
runtime cannot satisfy and therefore cause validation failures. This does not
forbid declaring constraint types ahead of their implementation. Consumers must
coordinate constrained ValueTypes with delivered evaluator capabilities; runtime
validation must still reject unknown/unsupported required constraints explicitly.

Representation-only `is_valid` accessors do not satisfy this full contract. Shared typed
constraint parameters, the configuration parser, and pure scalar evaluators belong in
`holons_core`, next to the descriptor runtime. QueryCore uses
`ValueDescriptor::validate_literal(&BaseValue) -> Result<(), HolonError>` to reach the same
semantics as Commit validation. Scalar value evaluation and relationship-cardinality evaluation
share one configuration parser, including signedness and bound inclusivity. Dependency direction remains `holons_validation -> holons_core`; a core
consumer must not import the Commit assessment crate. Existing constraint definitions remain
authoritative, including Unicode 17.0.0 grapheme-cluster measurement for string length.
