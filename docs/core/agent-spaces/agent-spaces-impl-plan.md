# Agent Spaces Implementation Plan

**Version:** 0.20 — remaining work only

**Updated:** December 29, 2026

This plan contains unfinished implementation, integration, design-gate resolution and acceptance work. Use the [Q4 closeout](agent-spaces-q4-2026-closeout.md) for capability status, completed work, engineering checkpoints and supporting evidence. The [Agent Spaces design specification](agent-spaces-design-spec.md) owns intended semantics; resolve new semantic decisions there before implementing them.

## Next actions and dependencies

Start with the remaining supported first-space lifecycle and authorization work under [AS2 #870](https://github.com/evomimic/map-holons/issues/870), using the [current delivery record](agent-spaces-q4-2026-closeout.md#december-24-runtime-delivery-completion) to identify outstanding deltas. Choice derivation and presentation can proceed while the owning tracks supply the validation and security contracts required to enable each action.

| Work unit | Remaining action | Required handoff |
| --- | --- | --- |
| AS2 — First personal lifecycle | Finish supported Provision, constitution, compatible Open and explicit fresh-environment choices; verify the integrated lifecycle | Applicable Client Security, shared validation, reference and persistence contracts |
| Client Security integration | Bind admission, credential custody, principal/author/executor authority, privilege retirement and authorized restart to actual lifecycle entrypoints | [CS-L1 #872](https://github.com/evomimic/map-holons/issues/872) and its finite AS2 operation inventory |
| Sovereign continuity integration | Coordinate hybrid declarations/activation and verify affected-endpoint, inverse, cardinality and historical-continuity behavior | [#897](https://github.com/evomimic/map-holons/issues/897), [#898](https://github.com/evomimic/map-holons/issues/898), shared validation and reference owners |
| AS3 — Personal-state persistence | Close ownership/context/key-isolation, background-save, transition and restart acceptance gaps | Authorized personal lifecycle and [DAHN personal-state contracts](../hx/dahn-design-spec.md#111-visualizerusage) |
| AS4 — Personal selection integration | Close scoped reuse, validity, explicit reconsideration, session-lifecycle and error-isolation acceptance gaps | AS3, DAHN selection contracts and Space Session ownership |
| AS5 — Integrated profiling | Measure controlled first-use/repeat-selection workloads and close the personal-experience milestone | AS3/AS4 integration and a recorded reproducible workload |
| Shared loader follow-up | Ground same-version import identity reuse and explicit changed-content/version handling; verify exact identity preservation and no duplicate publication | Owning loader/schema identity contract; keep this separate from first-constitution acceptance |
| AS6 — Additional-Space substrate | Resolve applicable design gates, then implement bounded independent-context, CoreSchema-access, semantic-provisioning and routing increments | Shared bootstrap/reference/persistence/security contracts; no blanket AS3–AS5 dependency |
| AS7 — Personas and shared participation | Resolve contextual identity, privacy and admission gates, then implement selected workflows | Only the AS6 contexts or boundary crossings needed by the workflow |
| AS8 — Collective agency and Agreements | Resolve collective eligibility, representation and governance gates, then implement selected constitution/commitment workflows | Applicable identity, authority and shared enforcement contracts |

AS labels identify work units, not new runtime types or a mandatory serial schedule. Personalization and additional-Space investigation may proceed independently when their own prerequisites are satisfied. Additional sovereign constitution and actual cross-Space interaction require their separate handoffs.

## Implementation boundaries

- Route schema changes through authoritative TDL and ordinary generated-resource tooling. Preserve Core independence, acyclic packages and explicit direct dependencies.
- Route domain operations through TransactionContext and bound references; retain transport binding/projection at ingress/egress. Keep domain reads and mutation out of Welcome presentation code.
- Keep Home Space stewardship, sovereign association, personal ownership and applicability scope distinct. Preserve pre-acquisition foundation/import operation while requiring applicable authority for operational Dancers.
- Consume [shared validation](../validation/commit-validation-impl-plan.md), [transaction](../transactions/transactions-design-spec.md), [reference](../core-runtime/index.md) and [Client Security](../security/map-client-security-impl-plan.md) contracts through their owners. Do not add an AgentSpaces-specific validator, authorization framework, bootstrap flag or persistence/retry subsystem.
- Coordinate stable-Space/profile integration with the [Holon Evolution ownership contract](../architecture/holon-evolution-impl-plan.md#stable-space-and-spaceprofile-delivery-ownership). Preserve exact occurrence and selected-version semantics; do not infer historical eligibility from current inverse membership.
- Keep uncommitted state and runtime/session state within their owning contexts. Do not serialize bound handles or retag another context's local IDs.
- Resolve provisional HolonSpace/aspect-wrapper APIs in the [layered representation design](../architecture/holon-layered-representation-design-spec.md#holonspace-domain-wrapper) before implementing them. Wrapper design, obsolete receptor API retirement and general environment management are separately scoped work.

## AS2 — Supported first-space provisioning, constitution, and Open

Finish [#870](https://github.com/evomimic/map-holons/issues/870) against design §§5–6 and 11–13. Keep Upgrade, DHT migration and incompatible-Space rehabilitation outside this milestone.

### Native-window regression procedure

For future changes to the shell or backend lifecycle, verify window-based capture
manually with Zoom or Discord through startup, reset from Welcome, saved-environment
reactivation and entry into Navigator. Confirm the capture target and user placement
remain continuous; shared title/position alone does not establish native-window
identity. Record the application/version and tested transitions, distinguish
fullscreen coverage from ordinary placement, and identify any independent
native-handle/bounds measurements. Keep reported capture results separate from
mock-WebView and backend integration evidence. This procedure does not reopen
completed acceptance in the [delivery record](agent-spaces-q4-2026-closeout.md#december-24-runtime-delivery-completion).

### Supported choices and operation boundaries

| Condition to establish | Behavior to finish and verify |
| --- | --- |
| No provisioned Space; provisioning admitted | Provision one first Space/foundation within human-initiated first-space setup; the admitted native workflow then constitutes automatically and verifies the saved association before readiness. Collect no names and offer no separate constitution action. |
| Compatible provisioned, eligible unclaimed Space | Continue automatic native constitution in that existing Space only within admitted first-space setup. Status polling grants no authority; an empty current inverse alone does not prove eligibility. |
| Compatible acquired Space with valid authority/readiness | Open the same Agent, Space and content without import replay, reacquisition or bootstrap-authority reopening. |
| Rejected or verified-aborted acquisition | Correct/resubmit through the retained host-work contract; preserve intended association/governor and do not stage a replacement Agent. |
| OutcomeUnknown, ambiguous/incomplete evidence or unauthorized state | Withhold unsupported actions; prohibit mutation/resubmission after unknown publication. Provide only supported inspection/disposal. |
| Incompatible Space | Refuse Open/constitution; offer a separate fresh environment only when supported and explicitly selected. Preserve the old environment. |

Integrate these choices through startup, Welcome and runtime orchestration. Verify that unavailable actions cannot execute and handoff failure offers Navigator retry rather than repeated constitution. Derive valid choices from owner-supplied compatibility, authority and lifecycle evidence; expanded diagnostics alone do not complete the feature.

Keep AS2-P/C/O as distinct integration/acceptance units:

| Unit | Remaining acceptance |
| --- | --- |
| AS2-P — Supported provisioning/Open classification | Verify the supported packaged configuration reaches a terminal state, provisions once, preserves unclaimed Space/content across restart, and refuses incomplete/incompatible state without replacement. |
| AS2-C — Supported constitution | Bind human initiation of first-space setup to the admitted automatic native constitution path, eligible target evidence, principal binding and durable privilege retirement. Verify remaining atomic outcome, conflict, interruption and restart cases without a separate constitution confirmation. |
| AS2-O — Authorized Open and Navigator | Verify valid credentials reconstruct the same acquired Agent/Space and the finite supported Navigator operation inventory. Missing/inconsistent credentials must deny operation while preserving sovereignty. |

### Required shared handoffs

| Owner | Contract and evidence required before enabling the dependent path |
| --- | --- |
| Client Security / CS-L1 | Supported packaged boundary, trusted initiation, backend credential custody, exact installation/Space/operation scope, principal/author/executor binding, durable acquisition-privilege retirement and retained-credential authorization. Map actual entrypoints and test identifiers to the finite AS2-Local-Lifecycle inventory. |
| Shared relationships/references | Authoritative association/absence lookup, approved Version/Lineage binding, source carry-forward, successor/inverse traversal, same-lineage accounting and explicit ambiguity policy. |
| Shared descriptor-driven validation | Required endpoints/cardinalities/inverse effects, Home Space correspondence, both sovereign historical-continuity invariants and affected saved endpoints through ordinary reusable assessment. |
| Shared transactions/persistence | Complete, no-write Rejected, verified abort with host pre-call work retained, and non-retryable OutcomeUnknown; paired local effects, conflict behavior and preserved diagnostics. |
| Compatibility owners | Supported code/schema/evidence/security interpretations for each exposed choice; incompatible Open refusal. |

Implement only AgentSpaces orchestration and declarative commitments within this track. Require the applicable handoff, not every future capability of the owning subsystem. Do not replace a missing handoff with UI gating or a local mechanism. Reconcile tracking text with the owning current contracts before implementation, including atomic outcomes and the completed-constitution predicate.

### Constitution and continuity integration

- Stage PersonAgent in its intended Home Space with declared HasInterior and required authorization effects through one logical transaction. Preserve the existing stable HolonSpace identity and contents; do not author IsInteriorOf independently.
- Integrate Version-bound HasInterior, Lineage-bound IsInteriorOf and shared Agent-root membership with the approved hybrid activation. Coordinate canonical/package regeneration with #897/#898 and shared validation.
- Use the committed sovereign association through the owning lineage/history contract as the completed-constitution predicate. Keep acquisition eligibility, runtime readiness and current operation authorization separate; introduce no separate completion artifact or persistent Active sovereignty transition.
- Integrate durable acquisition-privilege retirement and authorized runtime reconstruction through CS-L1. Admit only the inventoried built-in House Troupe operations under the containing-space policy; a supplied Dancer name or author key establishes no authority.
- Preserve exact intended association and governor on verified-abort resubmission. Reject changed association/governor before writes. Unknown publication must fence retry and mutation; missing inverse visibility must not permit another Agent.
- Gate production SpaceProfile creation/replacement on shared effective version selection and prospective inverse-cardinality enforcement. Coordinate with #898 and shared validation. Keep provisioning, constitution and Open usable without an optional profile.

### Acceptance to close AS2

Verify through the supported deployment and actual conductor boundary:

- Human-initiated first-space setup admits automatic native constitution establishing PersonAgent, Home Space, declared/derived sovereign association and required authorization state together, preserving prior Space content. No name form or separate constitution action is introduced.
- Agent evolution retains the exact stable Space association. Include non-root references and affected saved endpoints.
- Incomplete Agents, Home Space mismatch, inverse conflicts, invalid cardinality, historical replacement and ordinary sovereign removal/reassignment reject through the shared mechanisms. Include a historically acquired Space whose prospective inverse is empty.
- Concurrent, repeated, interrupted and lost-response cases cannot create conflicting sovereign Agents or silently repeat acquisition.
- Inject failure after node creation and before required links finish: the local attempt must roll back. Verified abort retains valid host work; unknown publication prohibits replay and mutation.
- Valid-credential cold restart preserves Agent/Space/content without import replay or reacquisition. Missing, invalid or mismatched credentials deny operation; acquisition-only privileges stay retired after restart.
- Definition imports can precede acquisition; exposed operational Dancer execution requires the inventoried authority/readiness. Unsupported privileged ingress remains unavailable or protected.
- Welcome choices agree with the condition table. Incompatible-store retention/listing/selection and explicit fresh-environment creation must not be described as recovery.

Shared owners supply mechanism-level security, validation and persistence evidence. Run selected integrated lifecycle scenarios against those contracts, recording exact revisions, configuration and remaining uncertainty before closing #870. #872 retains its own completion criteria.

### Separately scoped recovery and Upgrade design

Before planning Upgrade, schema/code migration, integrity/DNA migration or incompatible-Space rehabilitation, resolve design §6.7/D14: supported transitions, authorization, identity/content treatment, prior-code/schema handling and interruption behavior. Coordinator-only maintenance, initial import, retained directories and fresh-environment creation must not stand in for semantic recovery. General crash/unknown-outcome user recovery also requires its separately owned design; it is not an AS2 completion gate.

## AS3 — Personal-state persistence acceptance

Close the remaining integration and verification gaps against DAHN's personal-state contracts. Determine the smallest code changes from the [closeout baseline](agent-spaces-q4-2026-closeout.md#cumulative-capability-inventory) rather than scheduling whole capabilities again.

- Verify the actual background save transaction retains the admitted PersonAgent and authorized context independently of the foreground subject transaction.
- Assess and correct record keys, preference references, specialization and configuration-copy paths where necessary to prevent cross-Agent/context/scope collisions.
- Apply only the approved retained-record transition; keep unresolved records out of another Agent's results. Test the transition before enabling affected access.
- Verify declared and inverse personal ownership through the Reference Layer and command/Dance boundary. Project only authorized records; shared Visualizers or public Personas must not expose private configuration.
- Demonstrate accepted personal state survives restart, ownership remains distinct from Home Space/applicability scope, and two Agents cannot read, overwrite or inherit each other's settings by sharing Visualizer/subject identifiers.
- Exercise failure/retry while preserving usable configuration and subject-transaction isolation. Verify default-only presentation writes no durable Usage and required saves do not block foreground usability.

## AS4 — Scoped selection integration and acceptance

Use [DAHN's selection and retention contracts](../hx/dahn-design-spec.md) and the [Space Session lifecycle](../core-runtime/space-session-design-spec.md) to close the remaining scope, validity and isolation gaps. Keep TypeScript consumers on Rust-authorized results.

- Verify authorized Agent/context access and appropriately scoped personal-state reuse, without per-slot rediscovery of the personal population.
- Assess scope keys against personal policy rather than every occurrence identity. Verify switching Agent/context cannot reuse another Agent's decisions or settings.
- Preserve DAHN precedence, explicit choices/pins, cross-cutting preferences, composition-local overrides, ancestry/applicability, Slot, Theme, runtime and authorization checks.
- Integrate personal edits, background-save success/failure, schema/policy/context changes and Session reset with the owning validity and explicit-reconsideration rules. Do not introduce automatic semantic reselection where the design requires explicit adoption/reconsideration.
- Distinguish reconstruction of a captured decision from a new selection. Retire derived handles with their owner; cache valid absence only within its context. Errors and incomplete reads must not become misses/defaults.
- Verify cross-composition Date preference, local override scope, authorized absence/default rendering, ambiguity and access-denial behavior. Do not create durable personal records solely to render defaults.

## AS5 — Integrated profiling and milestone closure

Prepare a reproducible workload and exact dependency/data revisions. Reuse applicable instrumentation and the selector-profile summarizer; keep unrelated branch changes out of the measurement work.

Compare controlled first-process startup, repeated Session navigation, no-personalization startup, accepted personal configuration and Agent/context switch workloads. Separate initial personal acquisition/index construction from repeat applicability checks, metadata reads, discovery, realization and background persistence.

Record usable-content time, selector requests, backend metadata fetches, conductor calls, personal-population loads/reuse and required Usage writes. Preserve correlation IDs and raw logs. Identify the counted boundary: host metadata calls are not SQL queries; nested inclusive spans must not be summed as independent wall time.

**Acceptance:** establish whether repeated personal lookup was removed, verify zero durable Usage creation on default-only startup, and demonstrate required personal saves do not gate foreground usability. Report residual costs and uncertainty without assuming a percentage improvement or fixed startup target.

<a id="as6--introduce-multi-agentspace-infrastructure"></a>

## AS6 — Incremental multi-space substrate (MS1–MS5)

Resolve applicable D9 decisions in the [design specification](agent-spaces-design-spec.md#53-future-multi-agentspace-coreschema-access) and owning shared designs before grounding implementation issues. Treat installation profile, transport and external-reference schema choices as design gates.

### Dependency boundaries and earliest usable outcome

The minimum bounded development outcome combines **MS1b + MS2 + MS3**: an independently
provisioned additional unacquired Space, access to the existing authoritative CoreSchema and
explicit routing of a finite permitted operation set. MS1a is a precursor, not that outcome.
A second PersonAgent, general DAHN selection, personal Usages, profiling and full inter-space
governance are not blanket dependencies.

| Candidate increment | Required inputs | Reviewable result |
| --- | --- | --- |
| MS1a — Additional cell/context precursor | Existing ready first-space foundation; approved development installation/admission and package/author/modifier contract | Durable independent execution context with isolated runtime state and restart discovery; no claim of semantic Space provisioning |
| MS2a — Bounded CoreSchema lookup/read | Existing authoritative Core source; admitted source/version/read contract and guest-capable Reference Layer path | Exact source-preserving descriptor and relationship reads with explicit unavailable/ambiguous outcomes |
| MS2b + MS1b — Semantic additional-Space provisioning | MS1a, MS2a and shared external-reference persistence plus later-Space staging/designation contracts | Ordinarily described, homed and committed additional HolonSpace without duplicating CoreSchema |
| MS3 — Selected local operations | Provisioned semantic context, per-context availability and admission for each exposed operation | Explicit Space-to-execution-context routing with cross-context misuse rejection |
| MS4 — Repeatable constitution | MS1–MS3 plus applicable AS2-C, Client Security, historical eligibility and shared enforcement; AS2-O for acquired Open | Additional sovereign association and authorized restart without replacing either Space |
| MS5 — Governed cross-space interaction | The actual operation's reference, TrustChannel/Agreement, authority and disclosure contracts | A bounded supported interaction; MS4 only if sovereign participants are required |

MS1a and MS2a investigations may proceed independently; semantic provisioning joins them.
Context-selection development may start on the precursor, but semantic local-operation acceptance
requires the provisioned Space. AS2 supported choices and AS3–AS5 retain their own first-space
dependencies. AS7/AS8 consume only the contexts, identity features and boundary crossings their
chosen workflows need.

### Candidate deployment route and alternatives

Investigate a second installed instance of the same packaged hApp in the existing development
conductor, with explicitly approved instance modifiers, app identity and author custody.
This is a candidate to assess, not an enabled path. Distinct app labels or authors alone do not
prove independent DNA/DHT contexts. Preserve the retained first installation, keystore, Space,
CoreSchema and content; do not reinstall it or weaken integrity/coordinator/package verification
to enable an experiment.

| Alternative | Review boundary |
| --- | --- |
| Additional configured instance | Assess install/list/enable and cell-bound caller reuse, modifier-aware package verification, custody and durable context discovery. |
| Cloned cell | Recheck clone limits and packaged role/one-cell assumptions; generic Holochain support alone is not an admitted MAP route. |
| Separate conductor/store | Isolation can be useful, but directory selection alone supplies neither live Space routing nor shared Core access. |
| General network discovery and TrustChannels | Remain separately governed capabilities; a bounded configured-origin bootstrap contract needs its own admission and reference design. |
| Import another authoritative Core graph | Excluded: it hides the external-reference dependency and violates the single-origin bootstrap design. |

A configured-origin read bridge or a provenance-preserving immutable dependency capture can be
investigated only through the owning bootstrap/reference/security contracts. Neither host cache
availability nor a generic local-cell call proves guest interpretation, authorized access or
external descriptor persistence. Do not add arbitrary zome-call ingress, a wire bootstrap flag,
a shadow resolver, a general registry/journal or a direct-storage provisioning shortcut.

### MS1 — Independent context and semantic provisioning

MS1a inventories native setup, app/cell enumeration, package verification, custody and separate
RuntimeSession/HolonSpaceManager/SpaceSession instances. Each context retains its own transactions,
cache and readiness. Changing one manager's Space ID cannot retag already bound handles.

MS1b stages a keyless, non-versionable, domain-property-free HolonSpace through ordinary
TransactionContext/Reference Layer/loader/Commit boundaries. It establishes the later Space's
durable local designation only after the required successful publication. It must not invoke
first-origin Core bootstrap or a legacy direct-persist helper as a substitute. No sovereign
association, Space successor, mandatory SpaceProfile or second Core graph is implied.

**Acceptance:** independent execution and saved Space identities, enumeration and cold restart;
ordinary description and Home Space evidence; no first-space rebootstrap; first identities,
content and Open preserved on both success and failure. Record MS1a precursor results separately
from semantic provisioning results.

### MS2 — CoreSchema access and reference persistence

MS2a defines the trusted origin, compatible schema/version basis, allowed lookup/node/relationship
reads, dependency closure and identity transformation at the boundary. Host and guest consumers
must preserve source Home Space, exact selected identity and required descriptor dependencies.
Origin-local references cannot be reinterpreted as local references in the new context.

MS2b integrates the shared external-reference persistence needed to describe the new Space and
its admitted foundation. Consume the [Proxy Holon baseline](../core-runtime/proxy-holon-design-spec.md)
and ordinary relationship publication; the concrete descriptor-proxy/schema integration is still
open. Reads alone do not establish writable local endpoint support. First-origin and
external-Core readiness must remain distinct.

**Acceptance:** both contexts reach the same selected authoritative definitions; guest-side
interpretation and relationship reads work; saved references survive restart/cache reconstruction.
Wrong origin/version, unavailable dependencies, unauthorized reads and unsupported external
references refuse explicitly, without local Core import, new ownership claims over source
descriptors or validation weakening.

### MS3 — Explicit Space selection and permitted local operations

Bind each selected semantic Space to its actual app/CellId, caller, transaction session and
availability/compatibility state. Begin with backend selection and a finite exposed-operation
inventory; generalized DAHN multi-space navigation or multiple Navigator windows are not required.

**Acceptance:** discovery and selection work after cold restart; permitted reads/operations target
the selected context; wrong-context handles, caches, local IDs and disallowed actions are rejected.
An unavailable second context cannot reset the first. Selecting an unacquired Space establishes
neither sovereignty nor permission for arbitrary execution. Acquired-space Open consumes its
applicable security contract.

### MS4 — Repeatable sovereign constitution

Reuse the supported constitution flow against an eligible additional Space. Preserve its contents,
identity, admitted exact governor and Home Space relationships. Consume AS2-C/AS2-O and CS-L1
custody, principal binding, privilege retirement and historical sovereign-eligibility evidence;
a filtered-empty inverse cannot establish eligibility.

**Acceptance:** distinct intended Agent lineages and Space associations, duplicate/conflicting and
historical-replacement rejection, valid-credential Open, missing-credential denial and personal-state
isolation. Use current atomic local Commit outcomes: rejection and confirmed-abort retry remain
distinct from OutcomeUnknown fencing. Do not restore partial-publication recovery, a new retry
protocol or incompatible-Space rehabilitation.

### MS5 — Bounded authorized cross-space interaction

Define the chosen operation and returned-data scope, admitted caller/principal/author context,
exact references, disclosure and failure behavior through the owning contracts. Reuse existing
transport/reference surfaces where adequate; a class called TrustChannel proves no governance.

**Acceptance:** allowed and denied calls, permitted response projection, Home Space/version
preservation, unavailable-origin/timeout outcomes and supported retry/refusal without authority
expansion. Two installed cells or a bounded Core read do not establish production inter-space
assurance, general remote queries, Agreement negotiation or cross-cell atomicity.

### Design gates and evidence before implementation

1. Approve the installation/clone route, modifiers, author custody and modifier-aware package checks.
2. Specify trusted Core source/version binding, exact external identity, required dependency closure,
   guest read placement and unavailable/ambiguous behavior.
3. Resolve later-Space staging/designation and durable external descriptor endpoint support with
   shared bootstrap/reference/persistence owners. Preserve ordinary validation and local Commit.
4. Define per-operation development admission and per-context availability independently of
   constitution/acquired Open. Routing never grants authority.
5. Resolve only the additional history, credential, disclosure and governance contracts required by
   MS4/MS5 and concrete AS7/AS8 workflows.

Before specifying changes, audit native setup/configuration, native access/cell callers, per-context readiness, bootstrap/designation, cache routing, guest reads, loader dependency binding and external-target publication against the implementation baseline.

Require each MS implementation to identify admitted operations, source/context/Space mapping, positive and negative real-boundary results, restart behavior and preservation of the first Space. Keep shared reference/persistence changes separately reviewable rather than hiding them in one multi-space PR.

## AS7 — Add Personas and shared We-Space participation

Implement the approved qualified Agent-side HasRoleIn participation contract, not ISpace BelongsTo. Preserve complementary I-Space/We-Space aspects, constituent membership and sovereignty as distinct concerns. Do not add aspect wrappers merely to represent these roles.

For workflows requiring additional contexts, consume the applicable AS6 infrastructure and settled design gates; require only the AS6 increments needed for the chosen participation workflow. Provision contextual
Personas and We-Spaces through the supported durable lifecycle. Keep the Agent's
private Persona mapping in its interior context; verify externally visible
identity does not imply universally traversable Agent identity. Decide key
lifecycle and Holochain identity mapping before binding them in runtime code.

Introduce contextual participation without conflating it with collective
membership. A venue can exist and accept guests without creating a collective
Agent or becoming an I-Space. Resolve We-Space personal/shared configuration
policy before extending AS4's index to those contexts. Specify the first shared
We-Space's invitation/admission behavior and its relationship to eventual
Agreement governance before implementation, following design §§2.4–2.5 and D11; the complementary We-Space aspect does not authorize an unenforced membership mechanism.

Reconcile reusable disclosure selections under design §7.3. Identity continuity does
not itself authorize access or transfer trust. Editing a reused disclosure policy
must not silently expand an existing Agreement's grant. Apply data-access limits
to returned values and derivations across retrieval paths, not only to invocation
permission or graph shape. Detailed TrustChannel endpoints and We-Space routing
remain separately gated design work.

**Exit evidence:** supported Persona reuse/separation and participation scenarios
preserve privacy and identity distinctions. No Persona, key, Role, or software
Agent automatically gains Agreement-party eligibility. Admission rejects
unsupported participation; disclosure-policy changes do not silently enlarge
previous grants or expose a participant's private identity graph.

## AS8 — Add governed collective and Agreement capabilities

Deliver the collective-emergence pathway from design §2.5: an existing We-Space can support organization before a sovereign collective exists; legitimately constitute, create and acquire the collective Agent in one transaction within that same space, preserving continuing shared participation. Verify Home Space correspondence, distinct membership/participation, and the collective Agent's participation in other We-Spaces. Do not introduce a mandatory Emergent state. No part of this later delivery becomes an AS0–AS5 prerequisite.

Deliver further vertical slices after positive accountable-party eligibility,
representation, delegation, and governance rules are settled. Candidate
AgreementParticipation and Role models remain design work until approved.
Model accountable party, representing Persona, executing software Agent, and
execution authority as distinct facts. Apply software-agent Agreement
restrictions at the relevant admission boundary, not merely in the UI.

Recognize collective Agents explicitly and give them distinct I-Spaces when
appropriate; do not infer either from a We-Space's existence. Integrate LifeCodes,
Agreements, TrustChannels, and Promise Weave incrementally as their contracts
mature. Full Promise Weave execution and cryptographic protocol implementation
are not gates for AS1–AS5.

**Exit evidence:** allowed and forbidden commitment/delegation cases are tested,
collective membership differs from venue participation, and records preserve who
executed an activity versus who undertook its commitment.

## Validation and completion workflow

For each remaining increment, define the exact code/configuration and dependency handoffs to verify. Use schema compilation, regeneration consistency and descriptor-kernel checks for authored declarations; validate shared runtime changes through host and hApp WASM boundaries. Use real-conductor scenarios for loader, provisioning, persistence, lifecycle and restart claims. Consult the sweettest-framework skill before authoring tests under `tests/sweetests/`.

Use focused SDK/UI checks when transport, projection, Welcome or selection consumers change. Keep mechanism-level assurance with its owning track and identify the integrated scenarios needed to close the AgentSpaces work item. Record unverified guarantees explicitly; a valid fixture or transport success cannot substitute for required negative/fault evidence.

When an increment meets its acceptance criteria, archive its scope, issue/PR links, exact revisions, configuration, test/measurement evidence and limitations in the closeout record, then remove the completed item from this plan. Leave only remaining tasks and live dependency/acceptance references here. Keep intended semantics in the design specifications.
