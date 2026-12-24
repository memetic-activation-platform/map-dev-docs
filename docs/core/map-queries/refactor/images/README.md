# Query refactor model image

[query-algebra-q1-2027-model.png](query-algebra-q1-2027-model.png) illustrates
the proposed refactor and is subordinate to the
[design specification](../map-queries-design-spec.md).

Generated with the built-in imagegen tool during the December 22 discussion,
updated December 23 for QueryBinding identity/lifecycle, and revised December 24
to reflect the subsequent decisions. [Latest edit prompt](query-algebra-q1-2027-model-prompt.txt).

The current image shows:

- QueryBinding holons and required BindingId references, with normal mutable
  transient/staged lifecycle and descriptor TargetBinding = Version.
- Root-only Input and SeedHolons; match collection/schema import deferred.
- Separate Project selection/ordering and Construct holon creation plus binding
  introduction, with the closed BindingRecord carrier preserved.
- create_execution followed by run; direct callers retain the instance reference.
- Success-only QueryResult and its required collection/schema pair, including
  typed empty results.
- Completed generated Schemas tracked from ExecutionInstance, with generating
  Construct provenance, including after later failure.
- Reference/keyed collection lookup and optional naming rules as of generation;
  the later selector decision stores SourceBinding references only, with keyed
  name lookup confined to authoring convenience.
- A coordinated refactor with legacy support outside scope.

Markers reflect D2 selector declarations and D4 Project/Construct
relationship declarations, and D7 QueryDance failure-time invocation access as of image generation. The
December 24 decision subsequently defers that access; the D7 image marker is
not a remaining implementation gate. Canonical result/invocation relationship
declarations remain open in the written specification.
The image does not invent a failure response, error envelope, persisted-plan
requirement, versioning service or per-expression execution holon.

The original approved image is preserved in
[asset commit 44c81ad](https://github.com/memetic-activation-platform/map-dev-docs/blob/44c81ad99cb6e77563d7d999a26880d1be0ffe99/docs/core/map-queries/proposals/issue-133/query-algebra-q1-2027-model.png).
Prior revisions remain in Git history. Existing pre-refactor and Q4 images are
unchanged.

D2 was subsequently resolved: PropertySelector stores required PropertyName and
optional SourceBinding -> QueryBinding, preserving unqualified member-local
selection. Its image marker is no longer an open gate. No stored name-qualified
selector or runtime name-lookup branch remains in the target design.
