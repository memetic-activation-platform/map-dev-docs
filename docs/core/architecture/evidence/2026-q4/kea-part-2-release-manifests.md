# KEA Part 2 — EU release versions, exact manifests and explicit adoption

**Cumulative delivery baseline:** December 20, 2026. Final example revision: December 20, 2026.

![EU release versions, exact member manifests and explicit pull adoption](kea-part-2-release-manifests.png)

## Accessible transcript

One Evolutionary Unit K is a coarse-grained unit of versioning and adoption. Its
release versions Rx and Ry have distinct release identities. Each release
manifest lists the exact versions of the exact member holons:

| Member holon | Release Rx | Release Ry |
| --- | --- | --- |
| Holon A | A3 | A5 (updated) |
| Holon B | B7 | B8 (updated) |
| Holon C | C2 | Absent |
| Holon D | Absent | D1 (added) |

Dropping C from Ry changes release membership; it does not delete or retract C2.
Rx and its manifest remain unchanged. A small holon update does not automatically
create a new EU release. The planned producer workflow proposes a manifest,
assesses it, obtains steward approval, and offers the release.

Publishers offer releases; consumers choose when to pull. Dependent artifact X1
uses EU K / Rx. The consumer assesses compatibility, authorizes the pull, stages
the update, validates and commits new dependent version X2 using EU K / Ry. X1
remains available. Another consumer E1 remains on Rx, and downstream dependent F1
remains pinned to X1. X2 does not rewrite F1. Prior authorization may automate a
pull; publication alone cannot. Adoption changes accepted dependencies, not Home
Space ownership. Existing versions and adopted releases remain exact.

## Delivery boundary and authority

Delivered foundations include exact version identity, lineage history, explicit
resolution, staged editing and atomic local Commit. EU release versions, manifest
materialization, release governance and adoption workflows remain planned
coordinated capabilities. Conceptual roles are shown; concrete schema and storage
representation remain to be specified. The inventory is not a claim that every
mutable non-definitional relationship fact is frozen by a version identifier.

Authority: [Knowledge Evolution Architecture](../../knowledge-evolution-architecture.md),
especially §§5 and 11–14, and the [Holon Evolution design specification](../../holon-evolution-design-spec.md).
This illustration changes no design or retraction policy and adds no delivery credit.

Generated with built-in image generation; visually reviewed for manifest accuracy,
release/member identity separation, pull authorization, preserved prior dependents
and delivered/planned boundaries. Prompts: [original](kea-part-2-release-manifests-prompt.txt)
and [final example edit](kea-part-2-release-manifests-v2-edit.txt).

## Companion views

- [Final delivery dashboard](kea-implementation-dashboard.md).
- [Part 1: holonic foundations and lineage resolution](holon-foundations-and-resolution.md).
- [Part 3: reconciliation, compatibility and release](kea-part-3-release-manifest.md).
- [Implementation plan](../../holon-evolution-impl-plan.md).
