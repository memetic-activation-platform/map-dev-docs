# DAHN terms and concepts infographic

First draft, December 21, 2026. Generated with the built-in image-generation tool,
using the archived validation/query terminology illustrations as visual guidance.
The generator received a text prompt, not an image edit. The [exact prompt](dahn-terms-and-concepts-prompt.txt)
and [PNG](dahn-terms-and-concepts.png) are archived here. This is a conceptual design
illustration, not a delivery-status claim or pilot implementation proposal.

## Design grounding

- [DAHN §45: Tokens, Meta Design Systems and Themes](../../dahn-design-spec.md#45-design-tokens-meta-design-systems-and-theme-ownership):
  an MDS defines a guaranteed vocabulary of reusable named, typed token roles;
  the selected Theme identifies one effective MDS and supplies exactly one typed
  assignment for each defined token, with no additional tokens.
- [DAHN §11: VisualizerSlot](../../dahn-design-spec.md#11-visualizerslot):
  the owner declares a composition/substitution boundary with role, accepted
  Visualizer types, subject binding and context. The owner does not prescribe
  the selected child's internals. Dancers and Visualizers may define Slots.
- [DAHN §14: Selection Service](../../dahn-design-spec.md#14-dahn-visualizer-selection-service):
  Rust selects a semantic Visualizer under Slot, subject, Theme/MDS and policy
  constraints; executable realization is separate.

## Relationships checked

- Theme → MDS: `ForMetaDesignSystem`.
- MDS → token vocabulary: `DefinesDesignToken`.
- Visualizer → required tokens: `ConsumesDesignToken`.
- Required Visualizer tokens must be a subset of the effective MDS vocabulary;
  this is necessary compatibility, not the entire selection policy.
- Tokens can participate in multiple MDS vocabularies; membership does not confer
  ownership. A Visualizer depends on tokens, not an MDS identity.
- Dancer → Slot → selected Visualizer → optional child Slot → selected Visualizer
  illustrates recursive composition, not a mandatory fixed hierarchy.
- The worked example distinguishes a Slot accepting `NodeVisualizer` from a
  candidate applicable to `Book`, with a Book Holon as the bound subject.

The Surface/Text/Focus/Space values are illustrative; they do not prescribe a
production Theme. Labels, arrow directions, subset condition, example types and
semantic/executable distinction were visually reviewed against DAHN design v2.23.
No runtime validation or implementation delivery is asserted.
