# DAHN terms and concepts — revision 2

[Revised infographic PNG](dahn-terms-and-concepts-v2.png) ·
[Exact edit prompt](dahn-terms-and-concepts-v2-prompt.txt) ·
[Original draft and grounding](dahn-terms-and-concepts-notes.md).

December 21, 2026. Generated with the built-in image-generation tool as an edit
of the original terms infographic. The original PNG and its prompt are preserved.
The four-section layout adds VisualizerKind and essential supporting terms while
retaining the shared vocabulary and recursive-composition model.

## Visualizer kinds

[DAHN §10](../../dahn-design-spec.md#10-visualizerkind) names seven initial
top-level kinds: **Canvas, Node, Collection, Structure, PropertyMap, Value and
Action**. Kind expresses a presentation capability's semantic subject shape,
independently of its layout. Graph, Rooted Navigation and Geospatial specialize
Structure rather than constituting additional peer kinds. Property, TitleBar and
ActionBar are not added as governing kinds in this target-design vocabulary.

A Visualizer's governing kind is resolved through its describing type lineage;
each Slot declares a required kind, and these must agree. Accepted Visualizer
types, applicability and participation contracts still constrain compatibility.
[Slot declaration authority](../../dahn-design-spec.md#declarative-composition-demand)
keeps role, kind, subject binding, activation and context distinct. TypeKind is
the separate descriptor-kernel grounding vocabulary, not another name for
VisualizerKind or a layout classification.

## Additional key terms

- **Subject:** the semantic input being presented, interpreted according to the kind.
- **Visualizer Operator:** a schema-described callable contract; Slots require
  Operators and candidates offer them. See [Operators and Operations](../../dahn-design-spec.md#visualizer-operators-and-operations).
- **Binding:** the resolved Slot/subject/selected-Visualizer/configuration association.
- **Occurrence:** a live presentation with its own interaction state; sharing
  semantic bindings does not share live occurrence state. See
  [matching context and state ownership](../../dahn-design-spec.md#1453-matching-context-and-state-ownership).
- **VisualizerPreference / VisualizerUsage:** remembered choice versus retained
  personal configuration. A preference need not refer to a Usage; automatic
  default rendering requires no durable Usage. A Usage neither fulfills the Slot
  nor represents an occurrence. See [Usage](../../dahn-design-spec.md#111-visualizerusage)
  and [general preferences](../../dahn-design-spec.md#general-visualizerpreference).

The [algorithm companion](dahn-selection-and-composition-notes.md) carries the
additional operational concepts of activation, retained-decision reuse, precedence,
recursion and runtime admission. Detailed adaptation controls, Commons stewardship,
version/lineage machinery and all Operator signatures remain outside this concept
summary rather than crowding its central relationships.

The seven-kind list, type/subject example, subset rule, arrow directions and
choice/configuration/occurrence distinctions were visually reviewed against DAHN
design v2.23. This is the target-design vocabulary, not an audit of the current
runtime enum or a claim that all contracts are implemented. No runtime test or
new delivery result is asserted.
