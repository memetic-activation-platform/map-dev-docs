# Query developer experience: author, execute, inspect

This walkthrough describes the proposed Q1 query-refactor developer experience.
The [design specification](map-queries-design-spec.md) is authoritative; the
[implementation plan](map-queries-impl-plan.md) tracks delivery. The examples are
illustrative pseudocode, not executable Rust, shipped methods or a commitment
to a particular fluent builder. They show the responsibilities and reference
flow that concrete helpers must support.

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

```text
query = new_query()
books   = query.input(alias: "book")
authors = query.expand(source: books, relationship: AuthoredBy, alias: "author")
cities  = query.expand(source: authors, relationship: LivesIn, alias: "city")
query.filter(cities.property(Population) > 1_000_000)
query.project(books, authors, cities)
```

The notation appends expressions in the written order. Each introducing call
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

The property expression creates a PropertySelector with PropertyName Population
and SourceBinding referencing b3. The comparison also authors the appropriate
operator and typed literal operand under the existing predicate contract.
Concrete helper signatures may need type context to guide authoring; execution
still validates the actual declared input types before member reads.

The definition contains no invocation-specific BindingRecords, BindingSchema or
saved book input collection. The supplied collection enters when you create an
execution. SourceBindingName is not stored on the selector.

### Handles, names and unqualified properties

Aliases are optional. Omit them and the same handle-based expressions still
work. Constructors derive useful default names when possible, without forced
fallback names. A UI or developer revisiting a definition may use:

```text
cities = query.binding("city")
population = cities.property(Population)
```

This authoring lookup uses existing keyed HolonCollections and returns a handle
to the same b3 declaration. Unknown or ambiguous effective names are errors;
lookup does not choose an arbitrary duplicate-key winner. The selector stores
the resolved reference, so an alias edit does not retarget it.

Without SourceBinding, a selector remains member-local. On the match collection,
bare Key refers to BindingRecord's own Key, not a book's Key. Bare Population
does not mean cities.property(Population), even when only one binding exists.
Use handles to select bound properties. Candidate-local seed/expansion predicates
retain their candidate context.

## Create and run an invocation

Assume context is your active transaction, focalSpace is the local HolonSpace,
and selectedBooks is the typed collection of original A/B references.

```text
execution = query.create_execution(
  context: context,
  focal_space: focalSpace,
  input: selectedBooks
)
instance = execution.instance()   // retain an ordinary holon reference
outcome = execution.run()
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

On success, outcome contains a QueryResult reference. Follow its two required
relationships using ordinary reference/collection access or equivalent typed
helpers. The following is conceptual traversal notation:

```text
result     = successful_value(outcome)
collection = result.related_one(ResultCollection)
schema     = result.related_one(BindingSchema)
variables  = schema.related_ordered(BindingVariables)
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

```text
for record in collection.members():
  assignments = read_assignments(record, schema)
  book = assignments[books.declaration_reference()]
  author = assignments[authors.declaration_reference()]
  city = assignments[cities.declaration_reference()]
  display(book.property(Title), author.property(Name), city.property(Name))
```

read_assignments denotes the existing record-shape validation and reference
reads, not a new required public map API. A malformed entry or missing required
reference is an error. BoundHolon supplies original references, preserving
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

```text
query.project(authors, cities)
query.distinct()
```

Project removes book context and leaves three records with schema [b2, b3].
Distinct compares complete assignments of original references and returns two:
Alice/Paris and Bob/Rome. Keep books in the schema and the two Bob records remain
distinct. Record-wrapper identity does not determine assignment equality.

### Construct summaries from those distinct associations

Continue the author/city tail above with:

```text
summaries = query.construct(
  alias: "summary",
  fields: [
    AuthorName     <- authors.property(Name),
    CityName       <- cities.property(Name),
    CityPopulation <- cities.property(Population)
  ]
)
query.project(summaries)
```

Construct automatically creates b4 and its authoring handle. During execution
it resolves or generates the output type once, creates one fresh summary holon
per input record and extends the schema from [b2, b3] to [b2, b3, b4]. The final
Project selects [b4], leaving two BindingRecords bound to two summary holons.
Project(authors, summaries) would instead expose [b2, b4], combining original
authors with constructed summaries. The author never chooses wrapper allocation.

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
| AffordingHolon | focalSpace |
| Request | QueryDanceRequest holon |
| Request.RequestedQuery | The authored Query reference. |
| Request.InitialInput | selectedBooks for this Input-root query; omit for SeedHolons. |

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
