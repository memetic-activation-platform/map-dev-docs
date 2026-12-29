# MAP Queries — Q4 2026 Delivery Closeout

Status: documentation checkpoint recorded December 19, 2026, under
[DevDocs #128](https://github.com/memetic-activation-platform/map-dev-docs/issues/128).
MAP quarters follow the equinoxes and solstices: Q4 runs from the September
equinox to the December Solstice. This closes out the old delivery-plan
presentation at a checkpoint before that solstice; it does not mark all intended
query capabilities complete. Later deliveries belong in the
[forward implementation plan](queries-impl-plan.md); keep this snapshot dated.

**Core query runtime — foundation delivered.** Six of six foundational slices
are complete: QRY0, QRY1, QRY2 and QRY4a–c. This recognizes reusable definitions,
expression dispatch/execution, linear chaining, typed collections, execution
records, failure handling and direct/QueryDance entry. It does not imply that
composite execution, invocation binding/replay or every intended operation exists.

## Baseline and evidence

| Item | Recorded baseline |
| --- | --- |
| Documentation before reset | [`f707ea9`](https://github.com/memetic-activation-platform/map-dev-docs/commit/f707ea9b62ac04322e99f8479781722c11a46614), December 19, 2026 |
| Runtime main reviewed | [`d7bc24d`](https://github.com/evomimic/map-holons/commit/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7), PR #915, December 18, 2026 |
| Latest query capability merge | [`8d84bbd`](https://github.com/evomimic/map-holons/commit/8d84bbd62899b8b566890b8ab9af3c49ab2a96e6), C2 / PR #911, December 13, 2026 |
| Integration follow-ups | PR #910 hardened graph-only relationship removal / saved lifecycle; PR #915 added static schema-reference checks. Neither adds a remaining query slice. |
| Original plan and estimates | [Pre-reset plan snapshot](queries-impl-plan-history-2026-12-19.md), including checkpoints, accepted decisions, estimates and dated adjustments |
| Graphics provenance | Seven conversation-generated explanatory images from [asset commit `b813106`](https://github.com/memetic-activation-platform/map-dev-docs/commit/b813106408ffe5e078604bc8d9dd5d641b8e3655), integrated with metadata and repaired copyable GQL; combined delivery diagram simplified December 20 and three focused status companions added |

The latest runtime main CI [run 50381980727](https://github.com/evomimic/map-holons/actions/runs/50381980727)
passed fmt, light, all three heavy shards and the aggregate gate; **dance was
skipped**. This is not proof that the query semantic matrix ran in CI.

| Recorded runtime evidence | Scope and limit |
| --- | --- |
| [PR #900](https://github.com/evomimic/map-holons/pull/900) | C1 units, schema/host/WASM checks, direct/QueryDance binding fixture and focused navigation/filter/order regressions |
| [PR #908](https://github.com/evomimic/map-holons/pull/908) | Single-source projection units and focused direct/QueryDance projection, binding and runtime conductor cases |
| [PR #911](https://github.com/evomimic/map-holons/pull/911) | C2 units and focused conductor runs for qualified selectors, bindings, projection, filtering, ordering, pagination and query runtime; reports the disabled CI dance job |

These are source/merged-PR and recorded-test evidence, not a new runtime audit,
performance run or certification of every combination. The author-first example
was not newly runtime-tested. This documentation change validates documentation
and artifacts; it makes no new runtime-test claim.

## Delivery ledger

Delivered means delivered at any time, including before Q4. Dates below are merge
dates, not issue-closure dates; several old issues were closed later as cleanup.

| Slice | Delivered behavior | Merge evidence | Period |
| --- | --- | --- | --- |
| QRY0 | Independently owned Query schema and separate QueryDance adapter schema | [#648](https://github.com/evomimic/map-holons/pull/648), [#650](https://github.com/evomimic/map-holons/pull/650), August 18 | Before Q4 |
| QRY1 | Definition/runtime-state separation, direct and Dance execution scaffold | [#712](https://github.com/evomimic/map-holons/pull/712), September 21 | Before Q4 |
| QRY2 | SeedHolons, descriptor-validated Expand and linear Next chaining | [#727](https://github.com/evomimic/map-holons/pull/727), [#729](https://github.com/evomimic/map-holons/pull/729), [#731](https://github.com/evomimic/map-holons/pull/731), September 26–27 | Q4 |
| QRY4a | Transient authoring, OrderBy, Skip and Limit | [#766](https://github.com/evomimic/map-holons/pull/766), [#767](https://github.com/evomimic/map-holons/pull/767), October 2–5 | Q4 |
| QRY4b | Reference-identity Distinct and deferred OrderBy regressions | [#813](https://github.com/evomimic/map-holons/pull/813), [#814](https://github.com/evomimic/map-holons/pull/814), October 11 | Q4 |
| F1 | Shared typed Contains predicate path, Filter and seed/expansion attachments | [#819](https://github.com/evomimic/map-holons/pull/819), [#821](https://github.com/evomimic/map-holons/pull/821), [#827](https://github.com/evomimic/map-holons/pull/827), October 16 | Q4 |
| F2 | Equals through the shared predicate path | [#840](https://github.com/evomimic/map-holons/pull/840), October 27 | Q4 |
| F3 | Recursive Not, AllOf and AnyOf with eager validation/evaluation | [#849](https://github.com/evomimic/map-holons/pull/849), November 4 | Q4 |
| F4 | Strict/inclusive ordered comparisons on supported integer/string domains | [#859](https://github.com/evomimic/map-holons/pull/859), November 10 | Q4 |
| F6 | Literal StartsWith and EndsWith using shared text policy | [#873](https://github.com/evomimic/map-holons/pull/873), November 19 | Q4 |
| C1 | BindingRecord, BindingSchema, Bind and ExtendBindings | [#900](https://github.com/evomimic/map-holons/pull/900), December 7 | Q4 |
| QRY4c | Single-source Project; described materialized outputs; conditional transient generated schema | [#908](https://github.com/evomimic/map-holons/pull/908), December 13 | Q4 |
| C2 | Variable-qualified Filter/OrderBy using declared variable types | [#911](https://github.com/evomimic/map-holons/pull/911), December 13 | Q4 |

Supporting deliveries include shared scalar authored-value validation
([#869](https://github.com/evomimic/map-holons/pull/869)), selected property reads
([#882](https://github.com/evomimic/map-holons/pull/882)) and occurrence-aware
collections ([#899](https://github.com/evomimic/map-holons/pull/899)). They do not
earn additional credit in the slice dashboard.

## Dashboard and counting method

![MAP Queries cumulative delivery dashboard](evidence/2026-q4/delivery-dashboard.png)

| Group | Counted slices | Full / total | Meaning |
| --- | --- | --- | --- |
| Core query runtime — foundation delivered | QRY0, QRY1, QRY2, QRY4a, QRY4b, QRY4c | 6 / 6 = 100.0% | A delivered foundation milestone, not the complete engine/product |
| Filtering | F1–F4, F6–F8 | 5 / 7 = 71.4% | F7/F8 remain; dropped F5 is excluded |
| Correlated composition | C1–C4 | 2 / 4 = 50.0% | C3/C4 remain |

Counts weight named slices equally, not effort. Separate groups share underlying
infrastructure; there is no combined completion percentage. QRY5 composite
execution and QRY6 invocation binding/replay are unfinished extensions shown
separately, not a reduction of the completed six-slice foundation. See the
[machine-readable inventories](evidence/2026-q4/dashboard-data.json).

## Infographic archive

The seven-image baseline, with its combined delivery diagram simplified, and three
focused delivery-status companions are stored
locally in [the artifact index](evidence/2026-q4/README.md).
They are explanatory snapshots subordinate to the normative specifications and
verified implementation, not new authorities. In particular, a type declaration
does not establish executable behavior, and a GQL illustration is not an
implemented language front end.

### Query expressions and delivery status

![QueryExpression model with cumulative delivery status](evidence/2026-q4/query-expression-delivery-status.png)

This focused companion adds the December 19 cumulative status to the
[design spec’s status-independent expression model](query-engine-design-spec.md#initial-expression-set).
Bind seeds binding records from input holons; ExtendBindings expands from a bound
holon while retaining prior assignments; DistinctBindings compares complete
assignments to remove duplicate binding records. Bind and ExtendBindings are
delivered; DistinctBindings execution remains planned. Single-source Project is
delivered while binding-source Project remains planned. QuerySubTree’s schema is
delivered while composite execution remains planned. Filter’s core predicates are
delivered; Like and MatchesRegex remain planned.

### Query engine, QueryDance and delivery status

![Query engine and QueryDance with cumulative delivery status](evidence/2026-q4/query-engine-and-querydance-delivery-status.png)

Both direct invocation and the QueryDance adapter are delivered and use the same
core query runtime foundation: six of six foundational slices complete. Reusable
definitions, linear chains, per-invocation execution records, collection-based
execution and both return contracts are delivered. Invocation parameter binding,
including the RequestParameters mapping, remains QRY6; QuerySubTree execution
remains QRY5. Concrete saved definitions can execute, while the general
parameter-binding and save/replay workflow remains unfinished. This companion
adds the December 19 cumulative status; the
[design spec’s engine/QueryDance diagram](query-engine-design-spec.md#normative-execution-model)
retains its status-independent execution model.

### Reusable definitions, runtime state and delivery status

![Reusable definitions versus runtime state with cumulative delivery status](evidence/2026-q4/query-definitions-and-runtime-state-delivery-status.png)

Reusable Query/QueryExpression definitions and separate per-invocation
ExecutionInstance/QueryExpressionExecution records are delivered, including
context, status, input/result collections and references back to the definitions.
ResultBindingSchema carries delivered correlation scope (C1/C2); GeneratedSchema
records a generated schema for delivered single-source Project when needed.
RuntimeParameters describes the invocation-binding design, whose execution
support remains QRY6. Concrete saved definitions can execute; general parameter
binding and save/replay remain unfinished. The
[design spec’s definition/runtime diagram](query-engine-design-spec.md#normative-execution-model)
retains its status-independent model.

### Terminology and delivery boundaries

![Query terminology](evidence/2026-q4/query-terminology.png)

![Query definitions, collections, correlation and cumulative delivery status](evidence/2026-q4/delivery-status.png)

The combined diagram omits the former Entry and Execute blocks. The focused
engine/QueryDance companion above covers invocation routes; the reusable
definitions/runtime companion covers per-invocation execution state. The remaining
sections focus on definitions, typed collections, correlation and planned
capabilities. Its December 19 delivery snapshot is unchanged.

QueryDance is the delivered adapter into the same direct engine. QuerySubTree's
schema is delivered while composite execution remains QRY5. Single-source
Project is delivered while binding-source Project remains C3. Some saved concrete
definitions execute; general invocation binding and replay remain QRY6.

### A concrete binding example

> For authors living in cities with more than a million people, list their books,
> showing the author's name and city alongside each title.

![Book, author and city walkthrough](evidence/2026-q4/book-author-city-walkthrough.png)

Book A has authors Alice, Bob and Clara; Book B has Bob. Alice lives in Paris
(2,000,000), Bob in Rome (2,800,000), and Clara in Lyon (500,000). The book-first
chain has 2 → 4 → 3 records. Clara's assignment fails the population predicate;
the original graph is not modified. The three surviving assignments are
A/Alice/Paris, A/Bob/Rome and B/Bob/Rome. Book A appears twice because two
qualifying authors wrote it. Entries retain original references; domain holons
are not copied. Binding-source materialization of the requested fields remains C3.

### Declarative meaning and execution choice

![Book-first and author-first execution](evidence/2026-q4/execution-order-comparison.png)

![Declarative intent and authored or optimized plans](evidence/2026-q4/declarative-intent-and-plans.png)

The author-first chain binds authors, follows LivesIn with the city predicate,
then follows the saved AuthorOf inverse to books: 3 → 2 → 3 records. Named
bindings preserve associations even though binding order differs. Both examples
use delivered operations, but this author-first composition is illustrative.

The same sample matches do not establish general rewrite equivalence. Starting
from selected books fixes a book scope; author-first inverse traversal may find
additional books. Any optimizer must preserve scope, match multiplicity,
relationship meaning and required observable semantics. Ordering is not implied,
and fewer intermediate records do not prove fewer DHT requests or lower cost.

![Illustrative GQL compilation into alternative MAP plans](evidence/2026-q4/gql-to-map-execution.png)

The [copyable GQL example](evidence/2026-q4/book-author-city.gql) states MATCH,
WHERE and RETURN without prescribing traversal order. Its MAP label/descriptor
mapping is illustrative. Today authors choose expression chains; the planned
compiler/optimizer would lower supported declarative semantics to executable
MAP plans and choose a valid strategy. C3 is also needed for the illustrated
multi-binding RETURN materialization. No ORDER BY or DISTINCT is requested.

## Work transferred to the forward plan

| Unit | Status at this checkpoint | Destination |
| --- | --- | --- |
| C3 | Planned; single-source Project/C2 prerequisites delivered | [Binding-source Project](queries-impl-plan.md#qry-c3-binding-source-project) |
| C4 | Planned; C1/QRY4b prerequisites delivered | [DistinctBindings](queries-impl-plan.md#qry-c4-distinctbindings) |
| F7/F8 | Pattern contracts and execution remain | [Pattern operators](queries-impl-plan.md#qry-f7-and-qry-f8-pattern-operators) |
| QRY5 | Schema only; subtree runtime remains | [Composite execution](queries-impl-plan.md#qry5-composite-execution) |
| QRY6 | Partial substrate; binding/replay workflow remains | [Invocation binding and replay](queries-impl-plan.md#qry6-saving-invocation-binding-and-replay) |
| QRY7/QRY8 | Planned distribution and declarative compilation/optimization | [QRY7](queries-impl-plan.md#qry7-distributed-coordination), [QRY8](queries-impl-plan.md#qry8-declarative-compilation-and-optimization) |
| Search | Open consumer integration, not missing predicate/QueryDance infrastructure | [map-holons #792](https://github.com/evomimic/map-holons/issues/792) |
| Identity bug | Open false Next-cycle detection for keyless transient definitions | [map-holons #909](https://github.com/evomimic/map-holons/issues/909) |

QRY3's invocation-binding scope moved to QRY6. F5 Between was dropped on
November 18; bounded ranges compose ordered comparisons under AllOf. Neither is
a missing unit to implement under its retired identifier. The
[historical plan](queries-impl-plan-history-2026-12-19.md) preserves the original
delivery boundaries, the October 6 estimates and roll-up, the F5 adjustment,
and subsequent dated refinements. They are not remaining-effort estimates.

The transition is complete when this documentation change is merged: the fixed
record and graphics retain the baseline, while the forward plan owns remaining
work and later status. Closing #128 closes this documentation task only; it
does not close the open implementation issues or certify completion of all
intended query capabilities.
