# Holon Data Loader Authoring Guide (v1.2)

---

## 📘 Overview

The **Holon Data Loader** enables the import of holons and their relationships into a MAP Space using JSON files.

This guide provides a **complete reference for authoring valid import data**, including:
- JSON structure
- Holon composition
- Relationship modeling
- `$ref` usage
- Validation expectations

It is intended for both human authors and tooling systems generating MAP-compatible data.

---

## 🧠 Core Authoring Principles

- **Everything is a holon** — including types, properties, and relationships
- **One import targets one HolonSpace**
- **All required describing holons must be present or preloaded**
- **Keyed relationship targets use `$ref`; the explicit loading_space context target refers to the runtime-designated Space**
- **Holons may reference others defined in the same file or already persisted**
- **Resolution is staged-first** — references prefer holons defined in the current import
- **Order does not matter** — references are resolved after all holons are staged

---

## 📂 JSON Import Structure

A JSON import file contains:

```
{
  "meta": { ... },        // optional
  "holons": [ ... ]       // required
}
```

### `meta` (optional)
Metadata about the import (e.g., version, description, author)

### `holons` (required)
An array of holon definitions

---

## 🧩 Holon Structure

Each holon is defined as:

```
{
  "type": "<TypeRef>",
  "key": "<optional-key>",
  "properties": { ... },
  "relationships": [ ... ]
}
```

### Fields

| Field | Required | Description |
|------|----------|-------------|
| `type` | ✅ | `$ref` to the descriptor holon that describes this holon; in canonical JSON import this is shorthand for `DescribedBy` |
| `key` | ⚠️ | Required for keyed holons |
| `properties` | ✅ | Map of property values |
| `relationships` | optional | Array of relationship definitions |

For ordinary runtime data, `type` usually points to a concrete holon, property, value, or relationship descriptor that already exists in the current import set or persisted schema.

For schema imports, descriptor holons also use the same `type` field, but there it points to the appropriate TypeKind-specific meta-type. The loader does not use a separate syntax for schema descriptors.

---

## 🔑 Keyed vs Keyless Holons

### Keyed Holons

- Have a `key`
- Are uniquely identifiable within a space
- Can be referenced via `$ref`

### Keyless Holons

- Do **not** have a `key`
- Cannot be referenced via `$ref`
- Must be embedded inside another holon

---

## 🔗 Relationships

Each relationship is defined as:

```
{
  "name": "<RelationshipName>",
  "target": <Target>
}
```

### Target forms

#### 1. Reference
```
{ "$ref": "some-key" }
```

#### 2. Multiple references
```
[
  { "$ref": "a" },
  { "$ref": "b" }
]
```

Ordinary loader references use authored keys. Use programmatic staging to create holons
that are keyless under their effective key rule.

#### 3. Runtime-designated Space

Use this explicit target when the relationship should point to the Space receiving the load:

    {
      "name": "OfferedByHolonSpace",
      "target": { "$context": "loading_space" }
    }

The equivalent TDL target is bare loading_space. This supports a saved Space or the staged keyless
Space designated during bootstrap. It does not create or name a Space. The same file can load
unchanged into another Space. No designated Space is an error, not a key-lookup fallback.

A target object must contain either $ref or $context, never both. $context accepts only
"loading_space" and only in relationship-target positions. $ref with value "loading_space"
remains an ordinary keyed reference; quoted "loading_space" in TDL also names that ordinary key.
Target lists may mix keyed and contextual objects while retaining order and multiplicity.
This is the intended [loader contract](https://github.com/memetic-activation-platform/map-dev-docs/blob/100-introduce-holon-evolution-design-specification/docs/core/holon-data-loader-design-spec.md#contextual-target-loading_space);
implementation is tracked by [#834](https://github.com/evomimic/map-holons/issues/834).

---

## 🔁 Declared vs Inverse Relationships

- Imports must author relationships in their **declared orientation**
- Commit derives and materializes the local inverse occurrence from the declared occurrence

### Authoring rule

Do not express an inverse relationship in JSON. The loader does not reverse its endpoints or rewrite
it into declared form. The loader stages the input, and Commit rejects populated inverse or unknown
relationship names before persistence with `RuleViolation { code: "UndeclaredRelationship" }`.
The load status is `Rejected`, and the offending staged holon retains a finding identifying the
source, relationship name, and target for correction and retry. Operational loader failures remain
separate from this semantic rejection.

Author the declared relationship from its declared source endpoint. Do not define both directions of
the same relationship in one import.

---

## 🔗 `$ref` Usage

All relationship targets referencing keyed holons must use `$ref`.

---

## ✅ Supported `$ref` Formats

### 1. Local Reference by Key

Allowed forms:

- `future-primal`
- `#future-primal`

**Guidance:**
- Use simple key references whenever possible
- The loader treats keys as opaque strings
- If a key happens to contain punctuation such as `:`, that punctuation is part of the key
- The `#` prefix is optional and has no effect on behavior

---

## 🔍 Resolution Behavior

### Key-based references

1. Check holons in current import
2. If not found, check persisted holons
3. If not found, fail

### Important implications

- You can reference holons defined later in the file
- Circular references are supported
- Import ordering is irrelevant

---

## ⚠️ Constraints

- `$ref` targets must resolve successfully
- Only keyed holons may be referenced
- Keyless holons must be embedded
- Keys must be unique within the import
- If a key exists in both import and persisted data:
  - The import version takes precedence
- `#` prefix does not affect behavior
- There is no staged vs saved syntax distinction
- The loader does not interpret type information from key text

---

## 🧪 Validation Expectations

### Pre-load (Schema Validation)
- JSON structure must conform to schema
- `$ref` strings must be valid format

### Loader resolution diagnostics
- All `$ref` targets must resolve
- No references to keyless holons
- Keys must be unique
- Relationship definitions must be well-formed enough to stage

### Commit validation
- Enforced as the first semantic stage of Commit via the descriptors referenced by `type`
  (`DescribedBy` in the graph)
- Includes:
  - required properties
  - value types
  - relationship constraints
  - cardinality rules

The loader stages and resolves content; it does not independently accept or reject semantic
conformance. The same Commit boundary applies to loader, API, Dance, and programmatic producers.

---

## 📘 Example

```
{
  "type": "#Book.HolonType",
  "key": "future-primal",
  "properties": {
    "title": {
      "type": "MapString",
      "value": "Future Primal"
    }
  },
  "relationships": [
    {
      "name": "AuthoredBy",
      "target": { "$ref": "charles-eisenstein" }
    }
  ]
}
```

---

## 🧩 Best Practices

- Prefer simple key-based `$ref`s
- Keep keys stable and meaningful
- Group related holons together
- Avoid relying on implicit matches to existing data
- Use embedding for contextual, non-reusable data

---

## 🚫 Removed / Deprecated Concepts

- `temp_key` is no longer used
- There is no staged-only reference syntax
- `$ref` does not encode lifecycle state

---

## 🔮 Future Enhancements

- JSON Schema validation for `$ref`
- Authoring tools with autocomplete
- Preview (dry-run) mode
- Improved diagnostics for resolution failures

---

## 📎 Summary

This guide defines how to author valid MAP import data using:

- A consistent holon structure
- A simplified, key-based `$ref` system
- Two-pass resolution enabling flexible authoring

Authors can rely on:
- minimal syntax
- strong validation
- deterministic behavior

while maintaining clarity and expressiveness in JSON imports.
