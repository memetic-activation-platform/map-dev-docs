# DAHN Q4 closeout and Q1 direction

Decision recorded **December 21, 2026**, from the project owner's direction in this conversation.

The **Q4 development focus is closed out**. Space Navigator served as a useful
DAHN exploration vehicle and helped establish a usable foundation. **Investment
in the current Space Navigator is paused**: the owner does not see enough promise
in its complex use of real estate to justify continuing that experience.
The implementation, evidence and lessons remain useful.

## Q1 2027: Arcos on MAP

Start the **Arcos on MAP pilot**. The owner-selected direction centers on Arcos's
collection visualizers with item views / Holon Inspectors as a **side-peek**.
Pilot experience will shape harvesting and adapting useful Arcos visualizers into
DAHN Visualizers, along with further development of the shared DAHN foundation.
This records direction, not a claim of delivered integration or a fully specified
pilot architecture.

Actual pilot use should expose where MAP infrastructure falls short. An
infrastructure gap or bug may warrant early Q1 work when evidence shows it hampers
Arcos adoption. The historical Navigator backlog is not a speculative prerequisite
program for the pilot.

When a shortfall is encountered, capture the attempted workflow, expected and
observed behavior, and a reproducible case. Establish whether it belongs to shared
MAP infrastructure, the pilot integration or the paused Navigator. Use that evidence
to choose a focused fix needed by the pilot. No new infrastructure work has been
scheduled by this closeout decision.

## Remaining findings and priorities

The closeout audit records delivered and unfinished capabilities against the
historical plan. These percentages remain unchanged. Pausing investment changes
priorities; it does not turn unfinished work into completion or classify it as
superseded by a technical design decision.

The three partial Navigation & view context criteria remain:

| Finding | Closeout disposition |
| --- | --- |
| SN-10-AC1: property-array tab activation | Remains partial in the current Navigator; relevance to Arcos is unestablished |
| SN-10-AC4: explicit empty-collection inspection | Remains partial in the current Navigator; relevance to Arcos is unestablished |
| SN-18-AC4: remembered-mode Restore | Remains a Navigator conformance bug; no prerequisite fix is scheduled for the side-peek direction |

Other recorded gaps, including action availability, runtime/implementation wiring
and transaction/editor integration, remain evidence to consult if pilot work
encounters related behavior. This closeout has **not established any of them as
an Arcos blocker**. No speculative cross-experience fix is proposed here.

## Delivery record and verification

The dashboard remains **319 active criteria, 4 design-superseded criteria**;
**218 met, 56 partial and 45 unmet**. Navigation & view context remains **70/73 =
95.9%**. The four design exclusions retain their normative rationale; the investment
pause creates no additional exclusions or score changes. No overall completion
percentage is calculated.

[Current dashboard](component-completion-dashboard.html) ·
[Full historical criterion inventory](component-completion-assessment.md) ·
[Latest verification findings](verification-gap-resolution.md) ·
[Design supersession record](design-reconciliation.md).

This direction update changes closeout documentation and presentation only.
Runtime code and normative design specifications were not changed. Prior test
results retain their recorded scope; no runtime tests were rerun for this update.
Dashboard regeneration checks unchanged criterion scores, accounting, SVG syntax
and text bounds; the rendered image is visually inspected.
