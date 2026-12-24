# Query authoring and execution: target Rust API

This page proposes the concrete Rust signatures used by the
[developer walkthrough](query-developer-experience.md). These are target API
contracts to implement, not a claim that the checked-out runtime already exposes
them. The [design specification](map-queries-design-spec.md) governs semantics.
The catalog fixes names, arguments, ownership and return types for calls made
in the walkthrough; it is not an inventory of every future query convenience.

The authoring surface extends `holons_core::query_layer::authoring` rather than
requiring a fluent builder framework. Existing predicate/literal/projection
helpers are reused or evolved in the same migration. Existing typed query
references remain in `holons_core::query_layer::query_core`.

## Shared types

Signatures below use these existing Rust types:

```rust
use std::sync::Arc;
use base_types::BaseValue;
use core_types::HolonError;
use type_names::ToOperatorName;
use holons_core::core_shared_objects::transactions::TransactionContext;
use holons_core::descriptors::{HolonDescriptor, ValueDescriptor};
use holons_core::reference_layer::{HolonReference, TransientReference};
use holons_core::query_layer::query_core::{
    FocalSpaceReference, HolonCollectionReference, QueryExecution, QueryReference,
};
```

New lightweight wrappers have private representation and ordinary bound holon
references, not additional holon types. QueryBindingHandle is exported from
`query_layer::authoring`; QueryResultReference from `query_layer::query_core`.
The following is a signature catalog: function bodies are intentionally omitted.

```rust
#[derive(Clone, Debug)]
pub struct QueryBindingHandle { /* private */ }

impl QueryBindingHandle {
    pub fn declaration(&self) -> &HolonReference;
    pub fn introducing_expression(&self) -> &HolonReference;
}

#[derive(Clone, Debug)]
pub struct QueryResultReference { /* private */ }
```

A binding handle exposes the automatically created QueryBinding and its
introducing expression. It holds no matched value or execution BindingSchema.
It can be cloned while assembling later expressions without introducing another
binding. References remain subject to normal transaction/lifecycle rules.

## Authoring functions

These declarations are in `query_layer::authoring`:

```rust
pub fn new_query(
    context: &Arc<TransactionContext>,
) -> Result<QueryReference, HolonError>;

pub fn append_input(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
    alias: Option<&str>,
) -> Result<QueryBindingHandle, HolonError>;

pub fn append_expand(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
    source: &QueryBindingHandle,
    relationship_name: &str,
    alias: Option<&str>,
    expansion_predicate: Option<HolonReference>,
) -> Result<QueryBindingHandle, HolonError>;

pub fn new_property_selector(
    context: &Arc<TransactionContext>,
    source: Option<&QueryBindingHandle>,
    property_name: &str,
) -> Result<TransientReference, HolonError>;

pub fn new_literal_operand(
    context: &Arc<TransactionContext>,
    value_type: &ValueDescriptor,
    value: BaseValue,
) -> Result<TransientReference, HolonError>;

pub fn new_comparison_predicate<O: ToOperatorName>(
    context: &Arc<TransactionContext>,
    selector: HolonReference,
    selected_type: &HolonDescriptor,
    operator: O,
    ordered_authored_operands: Vec<HolonReference>,
) -> Result<TransientReference, HolonError>;

pub fn append_filter(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
    predicate: HolonReference,
) -> Result<(), HolonError>;

pub fn append_project(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
    bindings: &[QueryBindingHandle],
) -> Result<(), HolonError>;

pub fn append_distinct(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
) -> Result<(), HolonError>;

pub fn new_projection_field(
    context: &Arc<TransactionContext>,
    selector: HolonReference,
    output_name: Option<&str>,
    output_is_required: Option<bool>,
) -> Result<TransientReference, HolonError>;

pub fn new_projection_specification(
    context: &Arc<TransactionContext>,
    fields: Vec<HolonReference>,
) -> Result<TransientReference, HolonError>;

pub fn append_construct(
    context: &Arc<TransactionContext>,
    query: &mut QueryReference,
    specification: HolonReference,
    alias: Option<&str>,
) -> Result<QueryBindingHandle, HolonError>;

pub fn find_binding(
    query: &QueryReference,
    effective_name: &str,
) -> Result<QueryBindingHandle, HolonError>;
```

new_query creates a described transient Query ready for authoring, not an
executable empty definition. append_input sets its RootExpression and refuses
an existing root. Other append functions connect their expression to the end
of the current linear Next chain; they refuse a missing root or unsupported
composite topology rather than invent a branch. This convenience contract does
not replace low-level holon graph authoring or add composite execution support.

append_input, append_expand and append_construct automatically create and
attach their QueryBinding and return a handle. A source/selected handle must
belong to this query and be in scope at the insertion point; merely sharing a
type or name is insufficient. append_project preserves the supplied order,
refuses zero/repeated binding outputs, and removes unselected bindings from the
continuation's scope. It creates no binding. Existing SeedHolons authoring must
use the same automatic-declaration principle; its full acquisition-helper
signature is outside this example's API catalog.

new_property_selector stores PropertyName and, when supplied, SourceBinding to
the handle's declaration. None preserves member-local selection. It cannot
validate an eventual insertion scope by itself; the query attachment/execution
checks still apply. new_comparison_predicate uses selected_type to guide early
property/operator validation. This caller-supplied descriptor does not override
the eventual schema's declared type or replace execution validation.

The existing ProjectionField/ProjectionSpecification holon vocabulary is reused
for Construct's property-to-output-field contract. The field helper now takes a
PropertySelector reference. Construct still extends matches with a new binding;
Project only selects bindings. The wider canonical declaration decisions remain
tracked separately; these signatures do not introduce another materializer.

find_binding obtains the same owned declaration through existing keyed collection
lookup and name rules. It rejects missing/ambiguous effective names, never creates
a binding, and does not require a runtime schema. No SourceBindingName selector
is stored. Low-level definition access supplies any raw-reference wrapping needs;
the walkthrough does not require a separate public handle constructor.

## Execution and result access

These target signatures extend the existing `query_core` types:

```rust
impl QueryReference {
    pub fn as_holon_reference(&self) -> &HolonReference;

    pub fn create_execution(
        &self,
        context: &Arc<TransactionContext>,
        focal_space: FocalSpaceReference,
        input: Option<HolonCollectionReference>,
        bindings: Vec<HolonReference>,
    ) -> Result<QueryExecution, HolonError>;
}

impl QueryExecution {
    pub fn instance(&self) -> &TransientReference;
    pub fn run(self) -> Result<QueryResultReference, HolonError>;
}

impl QueryResultReference {
    pub fn as_holon_reference(&self) -> &HolonReference;
    pub fn collection(&self) -> Result<HolonCollectionReference, HolonError>;
    pub fn binding_schema(&self) -> Result<HolonReference, HolonError>;
    pub fn bound_holon(
        &self,
        record: &HolonReference,
        binding: &QueryBindingHandle,
    ) -> Result<HolonReference, HolonError>;
}
```

create_execution renames/evolves begin_execution, retaining its existing
parameter list. bindings remains invocation-parameter input and must be empty
in this refactor; it is unrelated to the automatically created QueryBindings.
It allocates Pending state without expression evaluation. run consumes the
execution handle; clone its instance reference before calling run when failure
inspection is needed. No partial QueryResult is returned on failure.

collection and binding_schema validate the required result relationships.
bound_holon is a thin typed inspection helper: resolve the requested declaration
in this result's schema, validate the supplied record's shape, and return its
original BoundHolon reference. It rejects a binding absent from the output
schema. It does not index by names, unwrap all outputs, or add a second record
representation. Generic consumers may instead use ordinary relationships.

Existing APIs used directly by the example remain unchanged:

- HolonCollectionReference::new(HolonReference), element_type() and members().
- FocalSpaceReference::new(HolonReference).
- ReadableHolon::property_value and related_holons.
- HolonCollectionHandle::read and its read guard's get_members.

This catalog specifies only the Query side of QueryDance: its success body is
QueryResult and its failures follow existing Dance behavior. It does not invent
new Dance builders or failure payloads.
