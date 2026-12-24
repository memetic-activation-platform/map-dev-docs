# Query developer experience: author, execute, inspect

This walkthrough describes the proposed Q1 query-refactor developer experience.
The [design specification](map-queries-design-spec.md) is authoritative; the
[implementation plan](map-queries-impl-plan.md) tracks delivery. The examples are
Rust snippets against the explicit [target Rust API](query-rust-api.md). That
catalog fixes the calls made here; it is proposed API to implement, not a claim
that these helpers are already shipped. Only application setup and presentation
are omitted. No undeclared fluent-query or property-expression syntax is used.

## The example and output contract

Find authors who live in cities with more than one million residents, together
with their books. For this query, explicitly return the original book, author
and city references for each qualifying association.

Assume these saved domain relationships, with traversal in the listed order:

| Book | Author | City | City Population |
| --- | --- | --- | ---: |
| A | Alice | Paris | 2,000,000 |
| A | Bob | Rome | 2,800,000 |
| A | Clara | Lyon | 500,000 |
| B | Bob | Rome | 2,800,000 |

A and B are original Book holons, Alice/Bob/Clara are Person holons, and the
cities are City holons. The supplied collection contains references to A and B,
in that order, with declared ElementType Book. No query result has been created
yet. Clara belongs to the graph and authors A, but her association will fail
the city population condition.

## Author the reusable definition

Choose an imperative path: books, then authors, then cities, then the filter.
Automatic declarative compilation/optimization is a separate future capability.

The snippets assume an enclosing function returning Result<_, HolonError> and
these imports. context is an Arc<TransactionContext>; city_type is the declared
City HolonDescriptor and integer_type the population operand's ValueDescriptor,
obtained through the application's existing schema/descriptor access. They are
inputs to this example, not new lookup APIs.

```rust
use base_types::{BaseValue, MapInteger};
use core_types::HolonError;
use type_names::CoreOperatorTypeName;
use holons_core::query_layer::authoring;
use holons_core::query_layer::query_core::{
    FocalSpaceReference, HolonCollectionReference,
};
use holons_core::reference_layer::{HolonReference, ReadableHolon};
```

```rust
let mut query = authoring::new_query(&context)?;
let books = authoring::append_input(&context, &mut query, Some("book"))?;
let authors = authoring::append_expand(
    &context, &mut query, &books, "AuthoredBy", Some("author"), None,
)?;
let cities = authoring::append_expand(
    &context, &mut query, &authors, "LivesIn", Some("city"), None,
)?;
let population = authoring::new_property_selector(
    &context, Some(&cities), "Population",
)?;
let threshold = authoring::new_literal_operand(
    &context, &integer_type, BaseValue::IntegerValue(MapInteger(1_000_000)),
)?;
let predicate = authoring::new_comparison_predicate(
    &context, population.into(), &city_type,
    CoreOperatorTypeName::GreaterThanOperator, vec![threshold.into()],
)?;
authoring::append_filter(&context, &mut query, predicate.into())?;
authoring::append_project(
    &context, &mut query, &[books.clone(), authors.clone(), cities.clone()],
)?;
```

The notation appends expressions in the written order. Each binding-introducing append call
creates its expression and one QueryBinding declaration automatically. Query
owns those declarations; you do not create binding holons separately. The
returned handles let later operations reference the introduced components:

| Authoring handle | Definition created automatically | Runtime meaning |
| --- | --- | --- |
| books | QueryBinding b1, introduced by Input | The original book assigned in one match. |
| authors | QueryBinding b2, introduced by Expand | An author associated with that match's book. |
| cities | QueryBinding b3, introduced by Expand | The city associated with that match's author. |

b1/b2/b3 are labels for ordinary holon references, not string IDs you allocate.
The handles refer to declarations, not result collections or actual books,
authors or cities. Copying a handle creates no new declaration. Filter and
Project introduce none.

new_property_selector creates a PropertySelector with PropertyName Population
and SourceBinding referencing b3. The comparison also authors the appropriate
operator and typed literal operand under the existing predicate contract.
The helper receives city_type explicitly for early property/operator validation;
execution still validates the actual declared input types before member reads.

The definition contains no invocation-specific BindingRecords, BindingSchema or
saved book input collection. The supplied collection enters when you create an
execution. SourceBindingName is not stored on the selector.

### Handles, names and unqualified properties

Aliases are optional. Omit them and the same handle-based expressions still
work. Constructors derive useful default names when possible, without forced
fallback names. A UI or developer revisiting a definition may use:

```rust
let same_cities = authoring::find_binding(&query, "city")?;
let population = authoring::new_property_selector(
    &context, Some(&same_cities), "Population",
)?;
```

This authoring lookup uses existing keyed HolonCollections and returns a handle
to the same b3 declaration. Unknown or ambiguous effective names are errors;
lookup does not choose an arbitrary duplicate-key winner. The selector stores
the resolved reference, so an alias edit does not retarget it.

Without SourceBinding, a selector remains member-local. On the match collection,
a PropertySelector created with source None and PropertyName Key selects
BindingRecord's own Key, not a book's Key. Population with source None does not
select the city, even when only one binding exists.
Use handles to select bound properties. Candidate-local seed/expansion predicates
retain their candidate context.

## Create and run an invocation

Assume focal_space is a FocalSpaceReference for the local HolonSpace and
selected_books is a HolonCollectionReference for the original A/B collection.
Their existing new(HolonReference) constructors validate the reference kinds.
The final Vec::new() is the unchanged invocation-parameter argument; parameter
binding is deferred, so this vector is empty. It is not the QueryBinding list.

```rust
let execution = query.create_execution(
    &context, focal_space.clone(), Some(selected_books.clone()), Vec::new(),
)?;
let instance: HolonReference = execution.instance().clone().into();
let outcome = execution.run();
```

create_execution validates the invocation contract and creates a Pending
ExecutionInstance. It neither evaluates expressions nor optimizes a plan.
Retaining instance before run keeps diagnostic access even if the Rust execution
handle is consumed by run. Execution moves through Running to Complete or Failed.

Input requires the supplied ordinary collection. To acquire candidates from the
focal space instead, author SeedHolons as the root and supply no initial input;
SeedHolons also introduces a binding automatically. Both sources are root-only.
Importing BindingRecord collections and their BindingSchemas is deferred.

For this input, the logical execution is:

| Expression | BindingSchema components | Records |
| --- | --- | ---: |
| Input | b1: Book | 2 |
| Expand AuthoredBy | b1: Book, b2: Person | 4 |
| Expand LivesIn | b1: Book, b2: Person, b3: City | 4 |
| Filter Population | Same three bindings | 3 |
| Project books, authors, cities | Same three bindings in that order | 3 |

The executor carries intermediate collection/schema pairs. You do not supply or
manage intermediate schemas. The expression-level table describes execution;
it does not imply persisted step-execution holons or an inspectable step trace.

## Inspect the successful QueryResult

On success, outcome contains a QueryResult reference. Use the declared typed result accessors to follow its two required
relationships, then existing ordinary relationship access for schema variables:

```rust
let result = match outcome {
    Ok(result) => result,
    Err(error) => {
        let status = instance.property_value("ExecutionStatus")?;
        eprintln!("Query failed ({status:?}): {error}");
        return Err(error);
    }
};
let collection = result.collection()?;
let schema = result.binding_schema()?;
let variables = schema.related_holons("BindingVariables")?
    .read()?.get_members().clone();
```

The collection declares ElementType BindingRecord. The execution-local schema
contains BindingVariable holons with these declaration references and types:

| BindingId | VariableType | DefaultName | Alias |
| --- | --- | --- | --- |
| b1 | Book | Book | book |
| b2 | Person | AuthoredBy | author |
| b3 | City | LivesIn | city |

Inspect each record's ordered Bindings relationship and each BindingEntry's
required BindingId and BoundHolon relationships. Entry order corresponds to the
schema; select by declaration identity when addressing a particular component.
VariableName is optional inspection metadata, not the identity or schema source.

| BindingRecord | b1: book | b2: author | b3: city |
| --- | --- | --- | --- |
| R1 | A | Alice | Paris |
| R2 | A | Bob | Rome |
| R3 | B | Bob | Rome |

A schema-aware consumer can conceptually perform:

```rust
for record in collection.members()? {
    let book = result.bound_holon(&record, &books)?;
    let author = result.bound_holon(&record, &authors)?;
    let city = result.bound_holon(&record, &cities)?;
    println!("{:?} / {:?} / {:?}",
        book.property_value("Title")?,
        author.property_value("Name")?,
        city.property_value("Name")?,
    );
}
```

bound_holon is explicitly declared in the target API as a thin result-schema/
record validation helper. It selects by the handle's QueryBinding reference and
returns the original BoundHolon. A malformed entry or missing required reference
is an error. BoundHolon supplies original references, preserving
identity, access context and navigation; values are not reconstructed from keys.
A generic consumer without authoring handles can inspect the schema's BindingId
references and type/name metadata to decide what to display.

Clara is absent because the predicate was evaluated on her associated city.
Both Bob rows remain because they carry different book assignments. Project
selects the three bindings; it does not implicitly deduplicate or construct
summary holons.

## Choose a different output shape

The following are alternative definition tails after the population Filter,
not modifications to a query while it is executing.

### Original authors and cities, once per association

```rust
authoring::append_project(
    &context, &mut query, &[authors.clone(), cities.clone()],
)?;
authoring::append_distinct(&context, &mut query)?;
```

Project removes book context and leaves three records with schema [b2, b3].
Distinct compares complete assignments of original references and returns two:
Alice/Paris and Bob/Rome. Keep books in the schema and the two Bob records remain
distinct. Record-wrapper identity does not determine assignment equality.

### Construct summaries from those distinct associations

Continue the author/city tail above with:

```rust
let mut fields = Vec::new();
for (binding, property_name, output_name) in [
    (&authors, "Name", "AuthorName"),
    (&cities, "Name", "CityName"),
    (&cities, "Population", "CityPopulation"),
] {
    let selector = authoring::new_property_selector(
        &context, Some(binding), property_name,
    )?;
    let field = authoring::new_projection_field(
        &context, selector.into(), Some(output_name), None,
    )?;
    fields.push(field.into());
}
let specification = authoring::new_projection_specification(&context, fields)?;
let summaries = authoring::append_construct(
    &context, &mut query, specification.into(), Some("summary"),
)?;
authoring::append_project(&context, &mut query, &[summaries.clone()])?;
```

Construct automatically creates b4 and its authoring handle. During execution
it resolves or generates the output type once, creates one fresh summary holon
per input record and extends the schema from [b2, b3] to [b2, b3, b4]. The final
Project selects [b4], leaving two BindingRecords bound to two summary holons.
Passing &[authors.clone(), summaries.clone()] to append_project would instead
expose [b2, b4], combining original authors with constructed summaries. The author never chooses wrapper allocation.

Constructing before deduplication creates a fresh summary per occurrence;
Distinct after Project(summaries) will not merge equal-valued fresh holons.
Use Project/Distinct on original assignments first when that is the intent.

## Empty results, failures and repeat execution

A successful empty result still has both QueryResult relationships. Inspect the
BindingSchema to learn the output components/types without sampling records.
Construct resolves its output type even with no matches; it creates no member
holons in that case.

On run failure, there is no QueryResult or successful partial output. A direct
caller retaining instance can inspect its Failed status, failing-expression
context and diagnostics. Completed generated Schemas remain linked from the
instance, each referencing its generating Construct expression, even if later
member construction or another expression fails. Incomplete descriptor
generation is not published as a completed generated schema. Errors before
invocation allocation have no ExecutionInstance to inspect.

Reuse the Query definition by calling create_execution again with another
compatible input/context. Each invocation has separate runtime state and does
not change the definition's binding identities. Do not mutate the definition
while an execution depends on it. Runtime results, schemas and references remain
transaction-bound; reuse of a definition does not serialize or persist runtime
handles or supply cross-transaction replay.

## Execute through QueryDance

The Dance route invokes the same query engine. Assemble a DanceInvocation for
QueryDance using the existing Dance builders/conventions:

| Member | Example |
| --- | --- |
| AffordingHolon | focal_space.as_holon_reference() |
| Request | QueryDanceRequest holon |
| Request.RequestedQuery | query.as_holon_reference() |
| Request.InitialInput | selected_books.as_holon_reference() for Input; omit for SeedHolons. |

A successful QueryDanceResponse's ResponseBody references the engine's
QueryResult. Follow ResultCollection and BindingSchema exactly as above; the
adapter does not infer or copy the result schema. Across a host/guest boundary,
use the existing boundary reference/state-transfer behavior rather than treating
bound runtime references as directly serializable.

On failure, DanceV2 returns HolonError. Existing transport failure envelopes
normally contain mapped status, description and the original error with no body.
QueryDance adds neither a failure QueryResult nor a special error payload.
Failure-time access to ExecutionInstance through QueryDance is deferred; the
direct caller's retained-instance pattern is not a Dance access guarantee.
