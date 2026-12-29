# KEA Part 3 — Reconcile holons, assess impact, approve an EU release

**Cumulative baseline:** December 20, 2026.

**Example consistency revision:** December 21, 2026. Matches Part 2 v2; no new delivery audit or design change.

![KEA Part 3: reconciliation, compatibility analysis and EU release manifests](kea-part-3-release-manifest.png)

## Organizing concepts

An Evolutionary Unit provides coarse-grained versioning and adoption. Each EU
release has its own release identity/version and a manifest identifying the exact
versions of the exact holons composing that release. Release identity and member
holon-version identities are different.

Generic Holon A/B/C/D labels deliberately replace the earlier illustrative domain
examples: no domain-specific holon kind is required by the EU concept.

## Accessible transcript

**KEA-03 — Merge and reconciliation, planned authoring.** Common base A3 branches
into A4a and A4b. Both become predecessors of proposed reconciled version A5.
Reconciliation compares the base and branches, combines compatible changes,
resolves conflicts and stages candidate state. Properties and authoritative
declared relationships are compared; inverse projections are derived rather than
independently merged. Candidate state remains fluid until Commit. Existing
storage/resolver DAG support does not establish normal multi-parent authoring.

**KEA-05 — Compatibility and evolution analysis, planned capability.** Compare
the existing EU release Rx with proposed release Ry:

| Holon identity | Rx release manifest | Proposed Ry manifest |
| --- | --- | --- |
| Holon A | A3 | A5 |
| Holon B | B7 | B8 |
| Holon C | C2 | Absent |
| Holon D | Absent | D1 |

A changes from A3 to A5; B changes from B7 to B8. C is dropped from Ry and D is added at D1. C2 remains in Rx; this membership change does not delete or retract C. The reconciliation example illustrates A's change, while the release includes additional changes. Intrinsic compatibility concerns the
artifact's changes; dependent-relative compatibility concerns a particular
consumer's requirements. Change classification, compatibility evidence and
migration guidance inform release/adoption decisions. Analysis does not
automatically approve a release.

**KEA-04 — Publication and release.** Stage and assess candidate state, then
publish exact holon versions through atomic local Commit. Finalize the release
manifest and obtain steward approval of EU release Ry. Ry's final manifest lists
A5, B8 and D1. Rx and its A3/B7/C2 manifest remain unchanged. Consumers using Rx
continue doing so until they explicitly adopt a new release.

Atomic local Commit is a delivered primitive. Normal multi-parent authoring,
EU release manifest/governance workflows and KEA compatibility analysis remain
planned. Delivered exact identity/history, branching, explicit LatestSettled,
registry, staging and existing validation checks provide supporting foundations,
not a delivered end-to-end coordinated release system.

## Authority, scope and review

- [KEA merge/reconciliation architecture, §9](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/architecture/knowledge-evolution-architecture.md#9-merge-and-reconciliation-architecture)
- [KEA release architecture, §12](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/architecture/knowledge-evolution-architecture.md#12-release-architecture)
- [KEA compatibility architecture, §13](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/architecture/knowledge-evolution-architecture.md#13-compatibility-architecture)
- [Delivery count basis](holon-evolution-delivery-dashboard.md) and [wider KEA dashboard](kea-implementation-dashboard.md)

The user clarified the release-version/manifest emphasis during preparation.
Concrete schema representation and complete release capture of mutable
non-definitional relationship facts remain design work; the exact-version
inventory shown here is not a promise that every relationship bucket is frozen.
No design spec, retraction policy or runtime implementation was changed.

Visual review checked the two A5 predecessor edges, exact manifest rows in all
three tables, analysis informing approval, release/member identity distinction,
preservation of Rx, explicit pull adoption, and delivery boundaries. Parts 1 and
2 were left unchanged. No runtime tests were executed for this infographic.

Generated with the built-in image-generation tool. The original prompt is
`kea-part-3-release-manifest-prompt.txt`; this revision uses
`kea-part-3-release-manifest-v2-edit.txt`. The earlier domain-example draft is
superseded by this release/manifest-centered revision.

## Companion views

- [Final delivery dashboard](kea-implementation-dashboard.md).
- [Part 1: holonic foundations and lineage resolution](holon-foundations-and-resolution.md).
- [Part 2: EU release manifests and explicit adoption](kea-part-2-release-manifests.md).
- [Implementation plan](../../holon-evolution-impl-plan.md).
