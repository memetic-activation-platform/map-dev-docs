# Proposed amendments to existing AS2 and lifecycle issues

> Review checkpoint: [confirmed decisions](decisions.md) supersede older recommendations and open questions below. This remains an unpublished draft.

**Status:** Review text only. Do not create duplicate issues or treat these amendments as already applied.

## Issue 870

Retain the supported first-space lifecycle, current valid-choice table, bounded #872 security handoffs, Complete/Rejected/Incomplete behavior, and explicit exclusion of Upgrade/migration/rehabilitation. Retain credit for #878/#880 engineering behavior and #887 shared descriptor foundations.

Replace remaining-scope item 1's requirement for independent Agent/Space evolution with: **Agent successors preserve their established association with one non-versionable saved HolonSpace identity.** Consume #834's reusable lifecycle and fixed-ownership enforcement. Validate Home Space correspondence, relevant cardinality/inverse effects, immutable sovereign membership and historical no-replacement/no-reacquisition rules over authoritative history. Ordinary LatestSettled or empty effective IsInteriorOf is not eligibility evidence.

Replace the unconditional requirement to change HasInterior to Lineage with an explicit decision gate: reconcile the declared/inverse pair against stable-Space identity before changing the schema. Current code is Version/Lineage; the selected final target is not yet approved. Do not require a temporary Lineage rewrite solely to satisfy old wording.

Record that #834 owns removal of named Space successor/resource-offering copy writes and direct adopted-Space lookup, with #870 verifying the integrated constitution/Open workflow. Keep presentation naming independent from sovereignty. Settle whether PersonAgent remains keyless or uses the shipped name rule; names need not become identity merely because the renderer exists.

Distinguish a separate Agent Spaces schema with a Core-only dependency from whether the packaged foundation installs it. The inspected schema remains separate and Core-only-dependent; publication timing belongs to bootstrap/lifecycle documentation.

Preserve conflict, partial persistence, lost-response/restart, durable privilege retirement, missing-credential refusal and finite Navigator operation acceptance. Link exact shared delivery revisions as they land. The whole Holon Evolution roadmap is not a blanket dependency of AS2; enablement depends on the precise history/navigation semantics actually exercised.

## Issue 834

Keep the existing scope rather than create overlapping new mutation issues. Its latest body already contains non-versionability, write-once ownership, governing DescribedBy continuity, one exact-source continuation, physical removal safety and retry obligations.

Suggested reviewed increments inside the existing issue:

1. Exact-source continuation admission and defensive reconstructed-workset rejection. Preserve original work, same-handle retry, independent clones and distinct exact saved sources.
2. Approved shared lifecycle policy representation, enforcement and the producer/consumer adaptation needed to preserve one saved Space. Activate Space non-versionability with constitution/Open adaptation so the existing successor-producing workflow is not broken mid-delivery.
3. Supported set-style physical removal/contributor accounting and real Incomplete retry evidence. Preserve #880's delivered baseline and all historical keyed Owns entries.

Resolve before increment 2:

- Durable Space naming and whether the label can be derived from PersonAgent without persisted Space-property edits.
- Final inbound Space binding declarations; keep Owns lineage ownership distinct.
- Exact selected governing contract/adoption semantics under DescribedBy Lineage. A later selected descriptor version must not weaken established lifecycle restrictions.
- Names, defaults and descriptor-family placement for the reusable policies. Reuse #887's prepared restrictive InstanceDeletionAllowed pattern rather than create a parallel descriptor framework.
- Generic write-once activation on initially empty optional relationships. Required Home Space is established at creation; do not block its invariant on unnecessary optional-membership generalization.

No new ordered-collection editor, ownership transfer, cross-cell coordination, schema migration, security framework or descriptor-governor adoption framework is implied. Preserve the current fresh-environment boundary and explicit compatibility refusal.

## Issue 872

Retain the existing shared security owner. The inspected code has working engineering mechanisms, but an accepted caller/operation inventory, credential/principal binding, durable acquisition-only retirement and authorized restart evidence remain separate gates. Avoid reproducing these mechanisms inside #870 or Holon Evolution.

## Issue 885 and related plans

Keep #885 closed as Not Planned. Its closure preserves the need for lineage-aware navigation, not its old reference variant or no-registry design. Replace old plan instructions with references to PR #101 and the adopted grounded evolution increments. Retain legitimate invariants: exact topology, committed lineage membership, required errors, lifecycle-hidden staged references and prospective cardinality.

## Verification anchors

- Current code baseline: `104ec3f9be8cce7c3b8049b6b864fc2f5d1b32e3`.
- [#870](https://github.com/evomimic/map-holons/issues/870), [#834](https://github.com/evomimic/map-holons/issues/834), [#872](https://github.com/evomimic/map-holons/issues/872).
- [#885 closure](https://github.com/evomimic/map-holons/issues/885#issuecomment-7285733467).
- [DevDocs PR #101](https://github.com/memetic-activation-platform/map-dev-docs/pull/101).

These are proposed issue-body changes, not comments sent to maintainers. No issue was updated.
