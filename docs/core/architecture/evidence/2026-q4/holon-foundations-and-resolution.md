# Holon evolution: from staged state to resolved relationships

Integrated KEA Part 1 infographic, assessed December 20, 2026.

![Integrated holon staging, relationship semantics, target binding and lineage resolution](holon-foundations-and-resolution-final.png)

This combines the foundational staging/Commit/relationship diagram with the earlier
linear, branching and reconciliation walkthrough. It is a new combined revision;
the earlier standalone assets remain unchanged.

## Reading sequence

1. **Lifecycle:** editable staged creation or update candidates are assessed before
   Commit. A version-producing update preserves the prior version. Property and
   definitional-relationship changes create successors; permitted non-definitional
   relationship-only changes may remain graph-only. No change creates no successor.
2. **Relationship semantics:** declared occurrences are authoritative authored facts;
   Commit derives required local inverses. Definitional status concerns source-version
   significance. Declared target binding chooses exact version versus lineage identity.
3. **Resolution:** a lineage-bound stored relationship retains its root anchor while
   the applicable exact target can change as committed ancestry evolves. Returned
   exact references stay pinned. Ordinary navigation activation remains an integration
   target in this delivery baseline.

## The three resolution snapshots

In every panel, the same source S has the same stored relationship to lineage root
V1. Teal arrows represent that stored relationship; dark arrows represent ancestry
from an earlier version to a successor. Green rings identify selected exact results.

| Snapshot | Committed target ancestry / hypothetical extension | LatestSettled result |
| --- | --- | --- |
| Linear | V1 → V2 | V2 |
| Branched | V1 → V2; V2 → V3a and V2 → V3b | V2, the common settled ancestor |
| Reconciled, planned authoring | Both V3a and V3b become predecessors of new V4 | V4 if it is the sole structural head and is unretracted |

The third panel's dashed violet V4 and incoming edges describe planned normal
multi-parent authoring. The delivered resolver can interpret such topology; this
does not establish a delivered merge-authoring workflow. No graph node or history
is erased, and reading does not rewrite the stored source-to-root relationship.

The examples assume known unaffiliated lineages, valid observed topology and
unretracted versions. General resolution can return successful absence; required
evidence failures remain errors. Retraction alone does not reconcile branches.
Retracted structural heads still participate in common-ancestry settlement. This
is why the reconciliation condition explicitly says **sole structural head and
unretracted**, correcting the looser condition in the older attached reference.

## Authority and review

- [Holon Evolution Design Spec rev. 0.21](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/architecture/holon-evolution-design-spec.md): §§2–3 for exact/lineage identity and evidence; §5 for LatestSettled; §7 for stored/resolved navigation and reference stability.
- [Transactions design specification](../../../transactions/transactions-design-spec.md): staging and Commit lifecycle.
- [Cumulative delivery baseline](kea-cumulative-delivery-baseline.md): delivered foundations versus remaining integration and planned authoring.

Generated with the built-in image-generation tool using both earlier images as
references. The generation prompt and final presentation correction are preserved
in `holon-foundations-and-resolution-prompt.txt` and
`holon-foundations-and-resolution-final-edit.txt`.

Visual review checked staging and disposition labels, the A → B declaration and
B → A inverse, exact target pinning, separation of stored anchors from selected
results, all three source-to-root arrows, each ancestry edge, selection of V2 in
the linear/branched panels, both dashed incoming V4 edges, the structural-head
condition and green/amber/violet delivery distinctions. No runtime tests were
executed for this visual revision.

## Companion views

- [Final delivery dashboard](kea-implementation-dashboard.md).
- [Part 2: EU release manifests and explicit adoption](kea-part-2-release-manifests.md).
- [Part 3: reconciliation, compatibility and release](kea-part-3-release-manifest.md).
- [Implementation plan](../../holon-evolution-impl-plan.md).
