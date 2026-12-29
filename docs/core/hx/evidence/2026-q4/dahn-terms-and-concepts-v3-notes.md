# DAHN terms and concepts — revision 3

[Concept infographic PNG](dahn-terms-and-concepts-v3.png) ·
[Initial edit prompt](dahn-terms-and-concepts-v3-prompt.txt) ·
[Feedback-connector correction](dahn-terms-and-concepts-v3-edit.txt).

Revision dated December 22, 2026. Generated with the built-in image-generation
tool by extending [revision 2](dahn-terms-and-concepts-v2.png), then correcting
the evidence-return connector. Earlier drafts and their prompts remain preserved.
The image now introduces [Section 4 of the DAHN design](../../dahn-design-spec.md#4-design-concept).
It explains intended concepts; it does not revise the closeout delivery inventory.

## Added agency and feedback relationships

- The Human Agent supplies choices, preferences and adaptive settings to the
  Rust-owned DAHN Selector. Applicable Slot, subject and Theme/MDS contracts
  constrain semantic selection or established-binding reuse.
- The Agent personalizes and interacts with the presented experience. Meaningful
  evidence can inform salience/affinity policy for default preparation or
  agent-requested reconsideration. The feedback arrow ends at the Selector,
  not at an interaction wire or directly at a replacement presentation.
- Salience is contextual relative importance, informing prominence, ordering and
  disclosure. It does not authorize Actions or establish data availability.
- Affinity is meaningful association or preference. Learned association evidence
  does not author semantic relationships or change descriptor structure.
- Personal control remains authoritative. Collective signals are advisory and
  governed by contribution settings and Agent Space governance; personal
  configuration alone does not establish collective-contribution consent.
- Eligibility and protected choices remain binding. Feedback does not silently
  replace established choices or mounted presentations.

These concepts are established in [§4.5](../../dahn-design-spec.md#45-selector-functions),
[§4.6](../../dahn-design-spec.md#46-agent-agency-and-personalization),
[§4.8](../../dahn-design-spec.md#48-adaptive-human-experience),
[§14.5](../../dahn-design-spec.md#145-recursive-selection) and
[interaction reporting](../../dahn-design-spec.md#148-adaptive-interaction-reporting).
The detailed scoring, collective aggregation protocol and control interfaces
remain outside this diagram; it does not freeze those open design questions.

## Vocabulary retained and aligned

The first four panels retain the token/MDS/Theme model, seven governing Visualizer
kinds, recursive Slot contracts, subject and Operator distinctions, and separate
Binding, Occurrence, VisualizerPreference and VisualizerUsage concepts. See the
[revision 2 notes](dahn-terms-and-concepts-v2-notes.md) for their detailed grounding.
The new Section 4 primer links these terms to §§9–11, §14 and §45, and its prose
now consistently distinguishes remembered choice, retained configuration and live
occurrence state. The previous focused composition diagram is preserved in §4.1.

The graphic's labels and arrow directions were visually inspected, particularly
Agent → Selector, Selector → experience, experience → evidence, and evidence →
Selector. Compatibility, contribution governance and feedback timing were checked
against the existing contracts summarized in design v2.24. Image generation and
this editorial alignment add no runtime test or implementation-delivery claim.
