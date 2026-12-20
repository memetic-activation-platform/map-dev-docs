# MAP Queries — Q4 2026 checkpoint artifacts

Cumulative implementation snapshot as of December 19, 2026. Delivered means delivered at any time, including before Q4. This is a checkpoint near quarter end, not a claim that the quarter has ended.

The [Q4 closeout](../../queries-q4-2026-closeout.md) owns this dated delivery record; the [forward plan](../../queries-impl-plan.md) owns later work.

These AI-generated graphics are explanatory artifacts. The closeout record, merged implementation evidence and normative specifications govern where a graphic simplifies or conflicts with them. No new comprehensive runtime audit was performed to prepare this package. The author-first example is illustrative, not newly runtime-tested. GQL compilation, optimization and C3 output are proposed future integration.

## Artifact index

| Artifact | Purpose |
| --- | --- |
| [Delivery dashboard](delivery-dashboard.png) | Core query runtime — foundation delivered: 6/6 foundational slices complete (100.0%); filtering 5/7 (71.4%); correlation 2/4 (50.0%). |
| [Query expressions and delivery status](query-expression-delivery-status.png) | Focused collection → expression → collection model, complete expression family and cumulative status; Bind seeds records, ExtendBindings expands, DistinctBindings deduplicates assignments. |
| [Query engine and QueryDance delivery status](query-engine-and-querydance-delivery-status.png) | Delivered direct/adapter routes and runtime foundation; QRY5 composite execution and QRY6 invocation binding/save/replay remain unfinished. |
| [Reusable definitions and runtime state delivery status](query-definitions-and-runtime-state-delivery-status.png) | Delivered definition/runtime separation, correlation scope and conditional generated schema; invocation parameter binding and general save/replay remain QRY6. |
| [Terminology](query-terminology.png) | Query, expressions, QueryDance, QuerySubTree, execution and data relationships. |
| [Delivery status](delivery-status.png) | Combined definition/collection/correlation model and delivery status, with Entry and Execute blocks removed; focused companions cover invocation routes and per-invocation runtime state. |
| [Book/author/city walkthrough](book-author-city-walkthrough.png) | Clara lives in Lyon; 2 books → 4 author assignments → 3 qualifying triples. |
| [Execution order comparison](execution-order-comparison.png) | Book-first versus author-first binding evolution and scope caveats. |
| [Declarative intent and plans](declarative-intent-and-plans.png) | Today’s authored plans versus planned GQL compiler/optimizer. |
| [GQL to MAP execution](gql-to-map-execution.png) | Illustrative GQL, descriptor-aware compilation, alternative plans and planned C3 projection. |
| [Dashboard data](dashboard-data.json) | Counted slice inventories, methodology and limitations. |
| [Illustrative GQL](book-author-city.gql) | Copyable syntax; not executable in MAP today. |

## Counting methodology

- Core query runtime — foundation delivered: QRY0, QRY1, QRY2, QRY4a, QRY4b and QRY4c complete: 6/6 = 100.0%. This is a foundation milestone, not a claim that every intended engine capability is complete.
- QRY5 composite execution (schema only) and QRY6 invocation binding/replay (partial substrate) remain separate unfinished capabilities, alongside C3/C4, F7/F8, QRY7/QRY8 and Search integration.
- Filtering: F1–F4 and F6 delivered; F7/F8 planned: 5/7 = 71.4%. F5 Between was deliberately dropped and excluded.
- Correlated composition: C1/C2 delivered; C3/C4 planned: 2/4 = 50.0%.
- Equal weight per named slice, not effort; no combined project completion percentage. Roadmap/feature groups remain separate and may share infrastructure.
- QRY3 is not another missing slice: invocation binding moved to QRY6.

## Evidence and interpretation

Latest December implementation: map-holons PRs [900](https://github.com/evomimic/map-holons/pull/900), [908](https://github.com/evomimic/map-holons/pull/908), [911](https://github.com/evomimic/map-holons/pull/911). The [pre-reset plan](../../queries-impl-plan-history-2026-12-19.md) preserves stale checkpoints as historical evidence; the [forward plan](../../queries-impl-plan.md) records remaining work.

The book-first and author-first plans agree on the example’s matches under the same selected graph/input scope and inverse-access assumptions. This does not establish unrestricted rewrite equivalence, identical ordering/errors, or a performance improvement. Match multiplicity and observable semantics must be preserved. Counts are BindingRecords, not DHT calls. No ORDER BY or DISTINCT is requested in the GQL example.

[GQL syntax reference](https://learn.microsoft.com/en-us/fabric/graph/gql-language-guide).

## Artifact validation and provenance

The original seven-image baseline comes from supporting asset commit `b813106408ffe5e078604bc8d9dd5d641b8e3655`. Six baseline PNGs remain unchanged; `delivery-status.png` was replaced on December 20 with the approved simplified version removing both Entry and Execute blocks. The original and intermediate versions remain in Git history. Their wording/diagrams simplify the model and do not override the surrounding closeout text. The GQL text artifact was repaired during integration to match the shown MATCH/WHERE/RETURN query (the initial generated text file was invalid). The dashboard metadata records slice inventories, not a test coverage or effort metric. Later implementation should update the forward plan rather than reinterpret these images as live status.

The expression-status companion was generated with the built-in imagegen tool on
December 20 from the design spec’s status-independent expression model, using the
December 19 delivery snapshot. It clarifies the operations underlying Bind,
ExtendBindings and DistinctBindings. It supplements the original seven artifacts;
the design spec retains its status-independent image.

The engine/QueryDance status companion was generated with the built-in imagegen
tool on December 20 from the design spec’s status-independent engine/QueryDance
diagram, using the December 19 delivery snapshot. It marks delivered invocation
routes, runtime foundation and return contracts separately from planned QRY5/QRY6
capabilities. The design spec retains its status-independent original.

The definition/runtime status companion was generated with the built-in imagegen
tool on December 20 from the design spec’s status-independent definition/runtime
diagram, using the December 19 delivery snapshot. It distinguishes delivered
execution records, ResultBindingSchema and conditional GeneratedSchema from
planned RuntimeParameters execution support and general save/replay (QRY6).
The design spec retains its status-independent original.
