# KEA delivery status dashboard

Assessment: **December 20, 2026**. Cumulative progress includes earlier quarters.

This dashboard accompanies DevDocs issue #135 and the adjacent
`kea-cumulative-delivery-baseline.md` in the repository evidence archive.

## Artifacts

- `dashboard-data.json`: capability groups, evidence references, milestones and limitations.
- `delivery-dashboard.png`: shareable raster dashboard.
- `delivery-dashboard.svg`: scalable version with linked delivery references.
- `delivery-dashboard.html`: responsive dashboard fragment with evidence links and expandable scope notes.
- `render-dashboard.py`: deterministic PNG/SVG renderer from the JSON data.

## Method

The three groups are **delivered foundations**, **remaining integration**, and
**broader planned capabilities**. They are qualitative groupings, not equal-sized
work units, effort estimates, or an exhaustive obligation register. No overall
completion percentage is calculated. Reusable substrate is acknowledged without
crediting it as the completed broader capability. Shared prerequisites may support
several capabilities and are not additive completion credit.

Implementation snapshot: map-holons `d7bc24d2c34fe4ce39b565b5405275ed5895d0d7`.
Design snapshot: map-dev-docs `f12031809f86e43cd779fc39fc6251d5d7a8cb6f`.
Classification and historical test evidence come from the dated baseline; no new
runtime tests were executed to create the dashboard. This is not a production
deployment claim.

Explicit resolution supports the currently unaffiliated scope. Ordinary navigation,
query/key consumers and coordinated schema/runtime activation remain separate.
Storage/resolver support for multi-parent ancestry does not imply normal merge
authoring. Atomic Commit does not imply artifact release governance. General
prospective cardinality remains with Capability 4, and production profile flows
retain their activation gate.

## Regeneration

Run `python3 render-dashboard.py` with Pillow installed and the macOS Arial family
available at `/System/Library/Fonts/Supplemental/`. It reads the adjacent JSON and
writes the PNG and SVG without network access. No dependency changes are needed
when using the configured bundled Python runtime.

The responsive HTML fragment is maintained alongside the JSON. If wording changes,
update both, then regenerate PNG/SVG. The HTML uses theme colors supplied by its
visualization host; the exported images use a fixed publication palette.
