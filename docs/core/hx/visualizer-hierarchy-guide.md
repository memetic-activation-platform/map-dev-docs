# How the Visualizer hierarchy is built

**Reviewed:** December 18, 2026. **Illustration:** December 7, 2026.
This guide summarizes the intended design for contextual ValueTypes and retained
evaluation. The governing specifications define the contracts; the implementation
plan records delivered functionality and remaining integration work.

![Visualizer hierarchy flow: establish context, read owner-declared Slots, resolve contextual types, reuse or evaluate, and realize independent live occurrences. Shared retention requires reconstructible saved semantic inputs; staged semantic inputs stay request-local. The text below explains retention, reset and reconsideration.](media/visualizer-hierarchy.png)

## From context to live presentation

1. **Establish the admitted context.** The PersonAgent and personal I-Space belong
   to the evaluation registry owner. The requested presentation supplies its
   subject, Theme/MDS and scope. Startup, authority and dependency readiness follow
   their owning contracts; a usable identifier alone confers no authority.
2. **Read the selected owner's effective Slots.** The owner declares child
   contracts, subject bindings and activation. Presentation demand participates
   now, including offscreen scalar fields; inactive Demand Slots wait for a
   request. In this context, owner means the Visualizer declaring the Slot, not
   the person stewarding the data.
3. **Resolve property occurrences through shared core.** Keep the holding holon
   and PropertyDescriptor bound through child composition. An ordinary property
   uses its declared ValueType. The canonical DefaultValue occurrence on a
   PropertyType uses that holder's selected ValueType. For example, DefaultValue
   on InstanceDeletionAllowed has a broad BaseValue declared representation but
   a Boolean contextual type. Neither its stored contents nor populated/unset
   state determines the type. Missing dependencies are errors, not permission
   to infer a type from the native value or select a broad fallback.
4. **Reuse a covered answer or evaluate new demand.** A retained decision covering
   the admitted scope avoids repeated selection. An uncovered scope is evaluated
   in Rust using the applicable explicit choice/personal preference, developer
   default and localized discovery contracts. Eligibility, ambiguity and unusable
   recommendation rules still apply. Each selected child's effective declarations
   determine its next level of composition; there is no fixed global mount plan.
5. **Realize the admitted bindings.** The host obtains and verifies executable
   artifacts, checks current callable/runtime/authorization requirements, creates
   component instances and binds current values. Realization consumes composition's
   demand rather than activating an inactive child through a fallback selector.
   Binding reuse does not share focus, expansion, edits, navigation or UI instances.

A Holon Inspector can contain Title, PropertyMap and ActionBar presentations,
plus a Collection presentation when demanded. The PropertyMap composes labels
and contextually typed Values. Opening another subject or requesting an inactive
collection introduces demand; it need not reconsider unrelated retained choices.

## Three different activities

| Activity | What happens |
| --- | --- |
| Compatible presentation | Reuse the captured decision; read or reproject current subject data as needed. |
| Payload eviction or Space Session reset | Retire affected projections/handles and reconstruct the same captured answer from its recipe. Do not rerun selection, adopt successors or revive retired TemporaryIds. Missing reconstruction inputs cause an explicit failure. |
| Agent-requested reconsideration | Evaluate the requested scope against its admitted inputs. Preserve unrelated retained scopes. Replacing a mounted view still follows readiness, state-survival and explicit publication contracts. |

The retained recipe captures exact selected Visualizer and implementation
versions, effective configuration, compatibility scope and contributing
relationship facts. Exact node identities alone cannot reconstruct an answer
derived from mutable inverse populations. Holder/contextual-type dependencies
remain part of scope where they affect selection. Compatible occurrences can
share a decision without manufacturing durable personal Usages.

Shared retention requires reconstructible saved semantic dependencies and the
captured facts needed to reproduce their meaning. Evaluations depending on
uncommitted descriptors, preferences or configuration remain request-local;
the registry does not retain caller pools or promote their TemporaryIds into
shared recipes. An ordinary subject can still be rebound to the current caller
when the captured scope permits it and its identity or uncommitted content did
not supply a semantic dependency of the decision. Request-local evaluations
retain their normal transaction and foreground-state lifetime; the shared
reconstruction behavior above applies to eligible retained decisions.

Publishing successors, changed defaults or saved preferences does not reconsider
established answers automatically. Authorization revocation, unavailable runtime
support, verification/loading failures and missing callables stop the affected
use; they do not initiate fallback selection. Retention adds no process-restart
recovery guarantee or automatic staleness monitoring.

## Hybrid bindings and live data

A captured exact selection is a derived decision, not a change to authored
Version/Lineage binding. Evaluation uses the shared hybrid resolution and actual
participation evidence; the recipe preserves the resulting answer. Lineage
registry invalidation does not implicitly reconsider it. Neither the recipe nor
its reconstruction freezes subject values, relationship populations or the
entire Space graph.

## Governing specifications

- [Core contextual ValueType semantics](../type-system/descriptor-semantics-rules.md#contextual-valuetype-resolution)
  and [descriptor-layer resolution](../core-runtime/descriptors/descriptors-design-spec.md#83-contextual-valuetype-resolution).
- [DAHN evaluation and reconstruction](dahn-design-spec.md#1454-runtime-index-and-preparation-validity)
  and [directional target bindings](dahn-design-spec.md#dahn-target-binding-contract).
- [Space Session typed participants](../core-runtime/space-session-design-spec.md#typed-registry-participants)
  and [captured decisions](../core-runtime/space-session-design-spec.md#captured-decisions-and-reconstruction-recipes).
- [Value Visualizer composition](visualizers/value/kind-spec.md#selection-and-binding)
  and [Holon Evolution](../architecture/holon-evolution-design-spec.md).

## Delivery boundary

The retained-evaluation foundation and shared contextual ValueType interpretation
are delivered functionality. The full hybrid declaration/navigation activation
and its integrated verification remain outstanding. This illustration explains
the target contracts; it does not certify that all hybrid paths are active.
See the [DAHN delivery reconciliation](dahn-implementation-plan.md#delivery-reconciliation-and-outstanding-ownership)
for implementation evidence and the owners of remaining work.

The earlier illustration's implementation findings and claim that reuse ends at
a resolution round are historical, rather than current constraints on this design.
