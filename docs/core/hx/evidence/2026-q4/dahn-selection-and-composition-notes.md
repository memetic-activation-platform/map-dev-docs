# DAHN selection and recursive composition infographic

Companion to [DAHN terms and concepts](dahn-terms-and-concepts.png), December 21,
2026. [Download PNG](dahn-selection-and-composition.png).

Generated with the built-in image-generation tool, then refined with two targeted
control-flow edits. Exact prompt set: [initial generation](dahn-selection-and-composition-prompt.txt),
[first edit](dahn-selection-and-composition-edit-1.txt),
[reuse-connector edit](dahn-selection-and-composition-edit-2.txt).
This illustrates the current target design, not a claim that every stage is
implemented or an adoption requirement for the Arcos pilot.

## Design grounding

- [DAHN §11: Slots and declarative composition demand](../../dahn-design-spec.md#11-visualizerslot):
  owners declare activation, subject bindings and child contracts. Presentation
  activates logical constituents, including offscreen fields; Demand waits for
  explicit activation. Declaring an inactive Slot does not select its child or
  load its population.
- [DAHN §14.5: Established decisions and evaluation](../../dahn-design-spec.md#145-recursive-selection):
  reuse a captured answer covering the requested scope. Fresh evaluation is for
  new demand or agent-requested reconsideration, not ordinary rerenders or newly
  published alternatives. The shared Rust/guest interpreter follows each selected
  owner's effective Slot descriptors recursively; TypeScript does not orchestrate
  child selection or issue a separate semantic dispatch per child.
- [DAHN personal precedence](../../dahn-design-spec.md#1452-reuse-and-personal-preference):
  explicit/current or applicable local choice, cross-cutting preference, compatible
  prescribed/prepared default, then localized discovery when the default has no
  matching declaration. Each proposed choice must be eligible for its actual
  owner/Slot, subject semantics, participation contract, Theme/MDS, runtime and
  authorization. A protected explicit choice/pin cannot be silently bypassed.
- [Developer defaults](../../dahn-design-spec.md#developer-prescribed-slot-defaults):
  exact descriptor, nearest supported ancestor, then general declaration. A matching
  unusable recommendation stops with a diagnostic; it is not a miss authorizing
  a farther/default/discovery fallback. Discovery uses the active policy among
  eligible candidates; ambiguity is an error only when that policy leaves it
  unresolved. Malformed/conflicting metadata and lookup failures remain errors.
- [DAHN §45: Theme/MDS compatibility](../../dahn-design-spec.md#45-design-tokens-meta-design-systems-and-theme-ownership):
  the complete required token set must be a subset of the effective MDS vocabulary.
- [Selection and executable realization](../../dahn-design-spec.md#selection-and-executable-realization):
  semantic selection precedes host/client artifact verification, materialization,
  loading, callable admission and occurrence mounting. Local artifact presence,
  loadability and already-loaded state are not selection gates. Realization
  failure reports/stops the attempt without a TypeScript fallback selector or
  an automatic retry loop.

## Reading the diagram

The violet fast path bypasses fresh precedence/ranking and joins the same binding
output. The green eligible-choice path reaches that output; red STOP paths do not.
Matching **A** connectors return active child requests to Step 1, including its
reuse check. The no-active-child branch completes that scope; resolved results
feed the separate host/client realization lane. Recursive evaluation naturally
returns child results to their owning composition.

The graphic condenses details rather than prescribing a global mount plan or
new wire protocol. Retained bindings include exact selected references, contracts,
configuration/defaults and choice reason. Usage is optional; automatic defaults
need no durable personal Usage creation. Shared bindings/metadata do not merge
live occurrence state. Subject metadata/contextual ValueTypes support selection;
actual values/populations are bound or retrieved for realization as needed.

Labels, precedence order, token condition, terminal diagnostics, matching child
continuations, reuse connection and realization boundary were visually reviewed
against DAHN design v2.23. No new runtime test or implementation delivery is claimed.
