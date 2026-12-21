# Agent Spaces Implementation Plan

## Status and intended outcome

**Version:** 0.18 (Q4 closeout and forward delivery reconciliation)

**Date:** 2026-12-21

**Status:** AS1 and the stable-Space/atomic-Commit foundation are delivered. AS2 constitution/Open, shared lifecycle authorization/continuity, and AS3–AS5 personalization have partial delivery with remaining acceptance. AS6–AS8 remain future capabilities with design gates. The [December 20 closeout](agent-spaces-q4-2026-closeout.md) archives the cumulative assessment; this plan owns go-forward work.

Implement the target architecture defined exclusively by [Agent Spaces design specification](agent-spaces-design-spec.md) v0.13 through reviewable increments. The initial delivery establishes a durable first personal HolonSpace hosting local CoreSchema, an established PersonAgent identity, atomic PersonAgent creation/acquisition and authorized runtime opening, and Agent-owned VisualizerUsages used by DAHN selection. The first AgentSpace must reopen without reprovisioning. Multi-AgentSpace infrastructure is anticipated in early interfaces but **not implemented or required through AS5**; it is a separate AS6 undertaking. Personas, shared We-Spaces, and governed collectives follow in AS7–AS8.

**Document boundary:** The design specification alone defines target semantics, invariants, and unresolved design gates. This implementation plan contains only delivery sequence, dependencies, repository touchpoints, implementation tasks, migration steps, and verification evidence. Where a design gate remains open, the step is to resolve it **in the design specification first**, then implement it; this plan does not settle it by implication. Candidate names below are references to design-spec proposals, not approvals.

## Supported lifecycle scope and hybrid reconciliation — 2026-12-05

[#870](https://github.com/evomimic/map-holons/issues/870) now scopes AS2 to supported first-space provisioning, constitution and compatible Open. Upgrade/rehabilitation are deferred under design §6.7/D14. This supersedes the older AS2-U sequence and Upgrade checklist requirements, while preserving constitution, sovereignty and authorized-Open guarantees and their shared handoffs.

[PR #880](https://github.com/evomimic/map-holons/pull/880), reviewed head `0e26cd97`, merged as `4c24ab5ccf85fc77fc2a8d895879853cfe96b8c2`, extends existing constitution and packaged Navigator mechanisms: root packaged startup, compatible identity-preserving restart into Navigator, and explicit separate-environment selection on incompatibility. Its engineering profile is not complete CS-L1 or historical-sovereignty acceptance. The PR records the tested engineering checkpoint; it does not establish compatibility with the subsequently revised hybrid declarations. The approved keyless PersonAgent and stable-Space policies remain authoritative, rather than reopening the earlier name-key proposal. Older dated observations below remain historical checkpoints rather than current completion claims.

Validation enhancements belong to the [Commit Validation implementation plan](../validation/commit-validation-impl-plan.md). Client Security owns #872 and its security handoffs. Agent Spaces consumes those outputs and #910's delivered atomic outcomes: Complete/no-write Rejected, verified abort retaining host pre-call work, and non-retryable OutcomeUnknown. It introduces no competing validator, rollback mechanism or transaction subsystem.

### Shared lifecycle and removal handoffs

Consume the [Holon Evolution stable-Space delivery contract](../architecture/holon-evolution-impl-plan.md#stable-space-and-spaceprofile-delivery-ownership)
and the [lifecycle/removal follow-up](https://github.com/memetic-activation-platform/map-dev-docs/pull/105).
#834 owns generic non-versionability, fixed membership, governing-descriptor
continuity and source-registration/removal/retry safety. #897 owns coordinated
hybrid declarations and compact metadata; #898 owns general navigation activation.
#870 owns Welcome choices and constitution/Open orchestration; Client Security
owns authority and credential admission. None of those handoffs is replaced by
Welcome diagnostics, a new retry protocol or an AS2-specific validator.

The first Space retains one non-versionable identity. PersonAgent successors
preserve fixed Home Space/interior association; optional SpaceProfile successors
carry evolving descriptive properties without replacing that Space. HasInterior /
IsInteriorOf and OwnedBy / Owns retain the approved Version/Lineage pairs. Exercise
those contracts and retained Commit identities when validating constitution and
restart; historical Space-successor tests do not establish the revised target.
No incompatible-store migration or transfer is required to deliver these choices. Older #870 wording requiring Lineage/Lineage sovereign bindings or independent Space successors is superseded by the shared hybrid contract; it is not an additional design gate. This extraction does not amend that issue.

## Delivery baseline and go-forward work — 2026-12-21

The [dated closeout](agent-spaces-q4-2026-closeout.md) records ten capability rows, linked evidence and the archived graphics. Runtime main was rechecked at `d7bc24d2c34fe4ce39b565b5405275ed5895d0d7`; no later delivery changes the December 20 graphic assessment. This is source/recorded-delivery review, not newly executed acceptance or profiling.

| Unit / owner | Reuse delivered work | Remaining action |
| --- | --- | --- |
| AS1 | [#871](https://github.com/evomimic/map-holons/pull/871): minimal Agent schema and ordinary configured imports | Preserve delivery; distinguish repeat-create rejection from identity-reusing import. The later keyless PersonAgent reconciliation belongs to AS2. |
| AS2 / [#870](https://github.com/evomimic/map-holons/issues/870) | [#878](https://github.com/evomimic/map-holons/pull/878), [#880](https://github.com/evomimic/map-holons/pull/880): constitution, retained Open and Navigator engineering integration | Reconcile keyless PersonAgent and supported first-space choices; finish integrated positive, negative, restart and fault acceptance. |
| Shared safety / continuity | [#910](https://github.com/evomimic/map-holons/pull/910): stable keyless Space, optional profile schema, lifecycle/removal safety and atomic outcomes; [#904](https://github.com/evomimic/map-holons/pull/904): resolution foundation | Consume [#897](https://github.com/evomimic/map-holons/issues/897)/[#898](https://github.com/evomimic/map-holons/issues/898) hybrid preparation/activation and shared affected-endpoint/history enforcement. No new rollback subsystem or production profile enablement follows. |
| Client Security / [#872](https://github.com/evomimic/map-holons/issues/872) | Existing bounded packaged-profile checks | Complete supported admission, credential custody, principal binding, durable privilege retirement and authorized Open assurance. |
| AS3–AS5 / DAHN | #880 and current shared code: Agent-owned Usage/preference access and retained selection | Verify complete ownership/context/key isolation, accepted state after restart, background-save behavior and measured profiling. Reconcile the delivered foundation before implementing gaps. |
| AS6 | December 20 MS1–MS5 decomposition and applicable shared reference/runtime contracts | Settle design gates; ground bounded additional-context, authoritative CoreSchema and semantic-provisioning slices. No blanket AS3–AS5 dependency. |
| AS7–AS8 | Established conceptual distinctions | Resolve identity/admission/privacy, collective eligibility and governance contracts before implementing selected workflows. |

**Next AgentSpaces work remains supported first-space choices under #870**, including the actual PersonAgent key-policy delta. Current TDL selects `PersonAgentName.FormatRule`; `stage_personal_agent` still supplies that key. The approved target is `Canonical.NoneRule`. Stable keyless HolonSpace delivery does not resolve this separate delta.

Welcome constitution/Navigator paths remain bounded to the packaged debug local-constitution profile. Full AS2 and CS-L1 acceptance is open. Preserve atomic Complete/no-write Rejected, verified abort and non-retryable OutcomeUnknown handling; general crash/unknown-outcome recovery remains separately deferred. Upgrade, DHT migration and incompatible-Space rehabilitation remain outside AS2 closure.

The [pre-closeout plan](agent-spaces-impl-plan-history-2026-12-21.md) preserves every earlier checkpoint, AS1 authoring instruction and branch-era observation. Those records are history, not work to recreate or proof of current completion. Design intent remains in the owning specifications; later delivery belongs here, not in the frozen closeout images.

## Authority and boundaries

- [Agent Spaces specification](agent-spaces-design-spec.md): Agent versus I-Space,
  relational AgentSpace, BioSocialAgent sovereignty, operational versus moral agency, Persona privacy, and collective identity.
- [DAHN §11.1](../hx/dahn-design-spec.md#111-visualizerusage): personal Usage,
  authorized agent/context access, applicable scope, default rendering without
  personal records, and selection authority.
- [Core runtime](../core-runtime/index.md),
  [Space Session](../core-runtime/space-session-design-spec.md), and
  [runtime shared types](../core-runtime/runtime-shared-types.md): execution,
  lifetime, and Focal Space boundaries.
- [Core Schema bootstrap](../core-schema-bootstrap/core-schema-bootstrap-design-spec.md)
  and its [implementation alignment](../core-schema-bootstrap/core-schema-bootstrap-implementation-plan.md):
  Core readiness and post-Core provisioning boundaries.
- [TDL specification](../type-system/tdl/tdl-spec.md) and
  [descriptor semantics](../type-system/descriptor-semantics-rules.md): exact
  schema dependencies, single inheritance, relationship contracts, and validation.
- [DAHN roadmap](../hx/dahn-implementation-plan.md) and
  [integrated plan](../space-navigator/space-navigator-impl-plan.md): surrounding
  selection, composition, and personalization work.

The [AgentSpace architecture](agent-space-arch.md) is an overview subordinate to the design specification. Agent, HolonSpace, Holochain author and provisioned runtime remain distinct; the target hApp/coordinator names do not imply that implementation renaming has landed.

## HolonSpace wrapper alignment

The legacy receptor discovery/routing DTO is named `DeprecatedHolonSpace` in
Rust and TypeScript. This is a source-level rename: its serialized fields,
legacy command registrations and discovery behavior remain unchanged.

The [HolonSpace wrapper design](../architecture/holon-layered-representation-design-spec.md#holonspace-domain-wrapper)
remains provisional. HolonSpace and possible I-Space/We-Space aspect wrappers,
including their APIs and responsibility boundaries, require further design
before implementation. The rename implements none of those wrappers and does
not change Commit remediation/resubmission semantics. Retirement
of obsolete receptor discovery APIs is separate work, not part of this rename
or a prerequisite for documenting the wrapper.

## Constitution implementation boundaries

The current refactor separates Agent Spaces behavior from the Tauri container:

- `shared_crates/holons_core/src/agent_spaces.rs` owns fresh sovereign-membership
  observation and PersonAgent staging through bound references. These are domain
  operations, not HolonSpace or aspect wrapper implementations.
- `shared_crates/type_system/type_names/src/agent_space_names.rs` owns typed names
  for the separately packaged Agent Spaces schema. Descriptor lookup for creation
  uses that vocabulary; no schema package/version literal is used as a status gate.
- `host/crates/map_commands_runtime/src/personal_constitution.rs` owns the short
  observation transaction and constitution transaction orchestration, including
  ordinary Commit outcomes and retention for remediation/resubmission.
- Conductora owns packaged Welcome ingress, window/origin enforcement, presentation
  state and wire projection. Its `welcome_lifecycle.rs` maps observations to display
  state and assurance blockers; it does not perform domain reads or mutations.

Status observations reuse adopted Space identity and read sovereign membership
fresh. They do not separately look up and discard the Agent Spaces schema root
or PersonAgent descriptor. Provision and compatible Open retain their compatibility
responsibilities; PersonAgent creation resolves its descriptor when needed. Upgrade
and incompatible-Space rehabilitation are separate future design work.
Membership classification preserves the existing zero/one/ambiguous behavior;
this refactor does not add historical lineage enforcement or new acquisition
arbitration. The shared operations can later be exposed by domain wrappers once
that design is resolved. The legacy APIs and current persistent store are unchanged.

## Local packaged coordinator maintenance

The explicit local engineering command
`npm run welcome:start -w map-host -- --upgrade-coordinators` updates only the
coordinator code of an already installed packaged application, through the
native Holochain administration boundary. It is limited to the packaged debug
`local-constitution` profile, accepts no caller-selected application, cell or
package path, and opens no administration or application WebSocket. Ordinary
Welcome launches continue to verify the installed package and refuse silent
coordinator replacement.

The operation checks the existing role, DNA, author, integrity definitions,
coordinator names and dependencies before updating changed coordinator WASM.
It verifies the installed definition and cell/author identities afterward;
reapplying the same code is a no-op. It does not reinstall the hApp, replace the
Space, recreate the PersonAgent, replay imports, rotate credentials or modify
ordinary Commit outcomes. An interrupted attempt is reconciled by inspecting
the installed definition and explicitly retrying the same approved package.
This is coordinator-code maintenance, not delivery of general schema migration,
credential recovery or a supported semantic Agent Spaces Upgrade. That broader capability is future design work outside AS2.

`npm run welcome:build -w map-host` builds the hApp and packaged Welcome bundle;
`npm run welcome:start -w map-host` launches that existing bundle without rebuilding.
PR #880 changed root `npm start` to build and launch the packaged Welcome flow. The earlier development-mode/root-entrypoint distinction is historical; ordinary host Cargo builds still do not refresh the packaged macOS app bundle. Reusing a retained compatible environment is Open evidence, not incompatible-Space recovery.

## Local Welcome-to-Navigator handoff

The packaged debug `local-constitution` flow starts with Welcome on every launch.
After an ordinary Complete constitution and a fresh saved-association read, or
a successful Open of an already acquired Space, Welcome requests the native
`open_space_navigator` handoff once. This request accepts no Agent or Space IDs.
Pending or retained constitution transactions prevent handoff and remain available
for ordinary remediation/resubmission. A handoff failure leaves Welcome available
with a Navigator retry action, never a repeated constitution request.

The host runtime's `application_launch` service reuses the adopted Space and the
existing RuntimeSession, obtains its saved sovereign Agent through the shared
relationship operation, and runs the existing Canvas/home-Dancer selection.
It passes that Agent to the selector and projects the selected identities into
the runtime-only application session. It neither provisions a second Space,
replays imports, creates another PersonAgent nor restarts the conductor. The
same selector is used by development startup; no parallel Navigator UI or
selection policy is introduced.

Conductora creates the packaged Navigator window only after that selection
succeeds, then closes Welcome. The Navigator consumes the existing application
session and MAP Commands runtime. Its separate capability grants session reads,
command dispatch, native source selection, window sizing and read-only access
to the packaged import-schema file; it grants neither
constitution commands nor conductor administration. Backend admission also
checks the exact packaged Navigator origin/window and the backend-established
acquired local session. Welcome retains only status, constitution and handoff
permissions. The native-only conductor remains without external app/admin
listeners. The packaged Angular production build keeps script/style minification
but disables critical-CSS inlining: its generated inline stylesheet-load handler
is incompatible with the packaged script CSP and can leave the Canvas display
at zero height. Blocking external CSS avoids that handler without weakening CSP. This local engineering handoff does not claim completion of Client
Security's production authorization/delegation assurance work or generalized
multi-space runtime selection.

## Repository baseline

Use runtime `d7bc24d2c34fe4ce39b565b5405275ed5895d0d7` as the closeout baseline and refresh against current main before implementation. The [historical baseline table](agent-spaces-impl-plan-history-2026-12-21.md#repository-baseline) predates Agent schema and Agent-rooted personal access.

Current schema includes Agent/BioSocialAgent/PersonAgent, UsageForAgent/HasPersonalVisualizerUsage and preference ownership. Shared `dahn/usage.rs`, `dahn/preferences.rs` and `dances/visualizer_usage_resolution.rs` initialize or read personal state through the Agent. Retained selection is recorded in the [DAHN reconciliation](../hx/dahn-implementation-plan.md). These are reuse targets, not absent features. Full key/scope isolation, restart and profiling acceptance remain distinct; `record_key` still derives from Visualizer and subject IDs and must be assessed against the intended multi-context scope.

## Delivery guardrails

Follow design-spec §§2, 5–10 and 12 for authoritative constraints. For implementation, maintain these guardrails:

1. Keep Core HolonSpace query, transaction, validation, and navigation paths usable before acquisition and without an Agent association.
2. Introduce Agent/PersonAgent and the approved sovereign **relationship**, not AgentSpace, ISpace, or WeSpace HolonType specializations. Avoid in-place type rewrites during acquisition.
3. Keep Home Space, semantic Agent ownership, and applicable Usage scope distinct. Preserve Core `OwnedBy`/`Owns` semantics.
4. Use ordinary bound references, TransactionContext/Commit, ingress binding, and egress projection; no direct-storage shortcuts.
5. Preserve acyclic packages and direct descriptor dependencies. Do not make Core depend on Agent Spaces or DAHN.
6. Resolve principal, Holochain author, executor, and active space explicitly; do not infer PersonAgent from public key, host process, account, Persona, or caller-supplied ID.
7. Keep the bootstrap authority constrained and enforce the transition to sovereign/delegated authorization at trusted boundaries. Consume the approved Client Security local contract; distinguish unverified implementation assurance from the production authority model.
8. Default-only rendering creates no durable personal Usage; background saves must not block foreground usability.
9. Operational Dancers require the acquired-space authority and runtime readiness defined in design §2.2/§6. Definitions/packages may load before acquisition; do not add an acquisition prerequisite to schema import.
10. Keep single-home schema stewardship and immutable reference/cache identity explicit, without implementing remote CoreSchema resolution in AS0–AS5.
11. **Do not add multi-AgentSpace provisioning, cross-DHT discovery, remote schema reads, TrustChannels, or shared-space admission to AS0–AS5.** Representing multiple Agents as holons is not multi-AgentSpace operation.

## Sequence and usable milestones

| Unit | Depends on | Reviewable outcome |
| --- | --- | --- |
| AS0 — Resolve first delivery contracts | None | Owning design-spec gates D1–D8 resolved for the affected increments; schema/package and migration contracts reviewed |
| AS1 — Load minimal Agent/PersonAgent schema | AS0 decisions needed for AS1 | Minimal non-Core Agent/PersonAgent descriptors and sovereign relationship contracts load; plain HolonSpace remains usable |
| AS2 — First sovereign AgentSpace | AS1, applicable AS0 decisions | Initial personal HolonSpace with local CoreSchema, PersonAgent constituted with its interior, runtime ready; Provision/constitution/compatible Open and restart verified; valid choices reflect current compatibility and authority |
| AS3 — Persist Agent-owned personal Usages | AS2, Usage design gates | Personal configuration stored and retrievable through authorized Agent/context access |
| AS4 — Agent/context selection | AS3 | Rust selection reuses correctly scoped personal-state index; defaults remain write-free |
| AS5 — Profile and close first milestone | AS4 | Measured selection costs, correct ownership and restart behavior; no multi-space prerequisite |
| AS6 — Incremental multi-space substrate | Existing first-space foundation and applicable D9/runtime/reference/security contracts; no blanket AS3–AS5 dependency | MS1 context/provisioning, MS2 CoreSchema access and MS3 selected operations; MS4 constitution and MS5 governed interaction separately gated |
| AS7 — Personas and shared We-Space participation | Identity/admission/privacy gates; MS1–MS3 for additional contexts and MS5 only where the workflow crosses Spaces | Contextual identities and shared interaction without implicit collective identity |
| AS8 — Governed collective and Agreement capabilities | Applicable identity features, collective authority and shared enforcement; MS5 only for actual cross-space workflows | Accountable participation, collective sovereignty, and delegated execution |

AS1–AS2 establish the first durable sovereign AgentSpace; their actual engineering evidence and remaining acceptance are recorded above. AS3–AS5 deliver Agent-owned personalization and selection performance. AS6 retains its identifier and is decomposed into MS1–MS5 below; its former after-AS5 ordering is superseded. The first Space's personalization and the bounded additional-Space investigation can proceed independently once their own contracts are satisfied. Multiple Agent holons in the first Space or raw-cell installation do not count as independent semantic Space provisioning. Labels identify planning units, not runtime types, approved APIs or newly created issues.

### AS0 — Close implementation-relevant design contracts

Use design-spec §§2–3, 5–6, 10–13 as authority. The latest reconciliation settles the core ontology and cardinality; do not reopen those decisions as implementation preferences. Record additional semantic decisions in their owning specification: Agent Spaces domain, Client Security, or shared transaction/validation infrastructure, not this plan.

- Reconcile D1/D5 with canonical TDL: exact Agent/BioSocialAgent/PersonAgent descriptors, abstractness, properties/keys, package identity and direct dependencies; declared/inverse names, endpoints, bindings, duplicates/order policy and enforcement boundaries.
- Map the settled interior requiredness, space-side optionality, Home Space correspondence and staged/committed boundary to existing descriptor-aware assessment and ordinary Commit. Identify how inverse-side conflicts and removal/reassignment on saved sources are detected; no parallel validator.
- Apply resolved D2 Local Sovereign Constitution. Route local authority and assurance decisions to Client Security CS-L1, commitment/history mechanisms to shared transaction/validation owners, and lifecycle completion/compatibility predicates to Agent Spaces D4/D6. Preserve the same first personal HolonSpace and its local CoreSchema without retyping or a second space; the display name is independent of CoreSchema hosting.
- Verify acquisition integration with shared atomic local Commit and its actual outer error boundary. Distinguish Complete/Rejected, known-not-executed, verified MAP abort and unknown publication. Preserve available host pre-call work/diagnostics; unknown outcomes block retry and mutation while permitting inspection/disposal. General crash/unknown-outcome recovery remains open and deferred. Transaction ID or transport success alone is not completion evidence.
- Inspect the existing bootstrap/import path to distinguish loadable Dancer definitions/packages from operational Dancer execution; preserve pre-acquisition imports while gating operation at trusted boundaries.
- Resolve D7/D8 before AS3/AS4: Agent-owned Usage direction/inverse, key isolation, scope, Home Space, migration, background authority and derived-index validity. Evaluate a separate Agent Spaces–DAHN integration package versus one-way dependency without cycles.
- Reconcile older organism, AgentSpace subtype, I-Space participation and exclusivity wording in its owning documents. Use PersonAgent for the sovereign personal Agent; do not require an ordinary Person record.
- Review compatibility for future spaces without designing or implementing AS6 transport/discovery/reference protocols.

**Exit evidence:** the schema-affecting subset is approved for AS1; D2's authority model is approved; implementation-security, lifecycle and atomicity contracts are approved before enabling the corresponding privileged paths; later gates remain named. Settled decisions stay in the design specification and no multi-space dependency is introduced.

### AS1 — Load the minimal Agent Spaces schema

**Delivered foundation:** [#871](https://github.com/evomimic/map-holons/pull/871), closing [#860](https://github.com/evomimic/map-holons/issues/860), supplies the minimal non-Core Agent/BioSocialAgent/PersonAgent package, name properties, sovereign relationship descriptors and ordinary configured-import integration. Preserve Core independence and pre-acquisition import/operation boundaries.

Reuse the existing TDL/compiler/generated-resource/loader route. Check current package versions and direct dependencies rather than copying historical v0.1.0 instructions. Later keyless PersonAgent policy is not established by the original schema merge; AS2 owns its reconciliation. Shared relationship validation and sovereign historical acceptance remain their owning dependencies. Valid fixture success does not prove race-free acquisition, authorized Open or all negative-case rejection.

Repeat create-import rejection without duplicates is an interim limitation, not successful identical-version identity reuse or an upgrade protocol. The [historical AS1 contract and evidence](agent-spaces-impl-plan-history-2026-12-21.md#as1-load-the-minimal-agent-spaces-schema) preserve original authoring and acceptance detail; do not recreate delivered schema or revive superseded name-key instructions.

### AS2 — Supported first-space provisioning, constitution, and Open

**Lifecycle delivery:** provision one eligible unclaimed HolonSpace with its local semantic foundation; support human-initiated Local Sovereign Constitution through Client Security; establish PersonAgent and sovereign association using shared commitment/validation; Open/restart compatible state without replacing identities or repeating acquisition; present only currently valid supported choices. Upgrade and rehabilitation are outside this milestone. Apply design v0.13 §§5–6 and 11–13. AS1 is merged via [PR #871](https://github.com/evomimic/map-holons/pull/871), merge `36a577c2fa5b6c78419897ecdfcca4e56b32b79b`, reviewed head `70de9d6f`; its fixtures do not establish acquisition guarantees.

<a id="reconciled-implementation-units--proposal-for-review-2026-11-16"></a>

#### Reconciled implementation units — updated scope, 2026-11-25

AS2 remains the lifecycle milestone tracked by [#870](https://github.com/evomimic/map-holons/issues/870). [CS-L1 #872](https://github.com/evomimic/map-holons/issues/872) supplies its bounded security mechanisms. Their completion criteria are not interchangeable with checkpoints, preparatory code slices or PR boundaries. The following decomposition now follows the revised supported-first-space boundary in #870 and design v0.13. The earlier AS2-U delivery requirement is superseded by separate future design work; AS2-P/C/O remain the lifecycle outcomes. Existing engineering-profile evidence does not establish complete shared guarantees.

**Next Agent Spaces increment: currently valid first-space choices.** Reuse the existing startup, constitution and Welcome paths to expose supported Provision, admitted constitution, compatible authorized Open or explicit fresh-environment creation. Do not make expanded diagnostic messages the feature. Work on choice derivation/presentation can proceed now; actions requiring undelivered validation/security guarantees remain unavailable in the supported flow. Full AS2-C acceptance still requires its handoffs. Neither parent issue closes merely because this increment merges.

| Unit | Owned outcome and dependencies | Review/merge exit |
| --- | --- | --- |
| AS2-P — Durable first-space foundation | AS2 owns Provision versus Open classification, fixed local foundation and retained Space identity; consumes CS-L1.1's supported packaged execution boundary. This is a prerequisite contract, not personal constitution. | The supported packaged path provisions exactly once, reopens the same unclaimed Space/content without create-import replay, and refuses or explicitly remediates incomplete/incompatible state without replacement. Live startup must reach a terminal verified state, not only a responsive Welcome window. |
| AS2-C — First personal constitution | Consumes AS2-P, CS-L1.1/2, shared key/relationship/validation/Commit handoffs; integrates CS-L1.3 principal binding and durable retirement in the constitution transaction. | Explicit Welcome initiation produces the complete supported personal constitution, preserves the existing Space, exposes its actual committed outcome and passes the detailed contract below. Acquired-state recognition and retired acquisition authority survive restart; operational authorized Open/Navigator may remain unavailable. |
| AS2-O — Authorized Open and Navigator handoff | AS2 owns runtime reconstruction/presentation; consumes CS-L1.4 retained-credential authorization and a reconciled finite Navigator operation inventory. | Valid credentials open the same acquired Agent/Space after process/conductor restart without schema replay, reacquisition or bootstrap reopening; the authorized built-in Navigator experience appears. Missing/inconsistent credentials deny operation while preserving sovereignty. Only explicitly inventoried operations are exposed. |

**Former AS2-U:** removed from AS2 delivery and closure criteria. Upgrade, DHT migration and rehabilitation require the separate future design described below.

CS-L1.1–4 are delivery labels defined in the [Client Security plan](../security/map-client-security-impl-plan.md#reconciled-cs-l1-implementation-units-proposal-for-review-2026-11-16), not new issues or a new security framework. CS5 assurance accompanies every exposed path; it is not a final permission to defer necessary security checks. AS2-C requires the security properties it exercises, not all future security capabilities. AS2-O remains required to finish the supported lifecycle. AS2-U is no longer a milestone requirement. Consume the applicable CS-L1 contracts; do not implement Client Security mechanisms or validation enhancements inside the Agent Spaces increment.

##### Current-work allocation

This is an implementation/evidence inventory, not a declaration that a unit is complete.

| Current work | Allocated unit | Evidence and remaining gap |
| --- | --- | --- |
| Merged AS1 schema and conforming fixtures (`36a577c2`) | Existing dependency of every unit | Schema/import baseline only. Retain AS1 TDL while prerequisite work is reconciled; the former Lineage/Lineage target is retired. Version/Lineage materialization, fixed-association enforcement and ordinary lineage resolution must activate together. Do not enable real constitution under a silently weakened relationship contract. |
| Saved local-Space discovery/adoption and skipping configured imports on Open (`e3bf588f`) | AS2-P; reused by AS2-O | Real native-conductor tests preserve Space identity after restart. This is not sovereign authorization, and does not by itself prove the complete packaged lifecycle. |
| Restricted packaged Welcome, native-only conductor access and narrow command/capability boundary (`c9316ce3`) | CS-L1.1; consumed by AS2-P/C | Mechanism tests and basic packaged-page evidence exist. Required actual-interface/local-caller/content security checks remain bounded gates; the checkpoint is not complete CS-L1. |
| Ordinary `npm start`, early development window and dev orphan-cache backup (`c9316ce3`) | Engineering startup support; relevant evidence for AS2-P | A real conductor/visible Navigator was observed. Development still selects a fresh temporary conductor store on every normal launch; full bootstrap repeats. Reusing an isolated development store is a correctness/tooling follow-up, not a reason to restore the test-key/cache-reset optimization. Development is not the supported constitution security profile. |
| State-aware Welcome and deny-only target/admission projection (working tree) | AS2-P/C presentation and CS-L1.2 preparation | 35 host and 3 shipped-page-script tests passed in the final AS2-P verification; all constitution requests remain denied. No usable credential, principal or acquired Space has been created by this work. An empty observed inverse is deliberately not classified as authoritative unclaimed eligibility. |
| Extended native test: foundation checks/current inverse, fresh-runtime adoption and restart (working tree) | AS2-P evidence; later reused by AS2-C/O | The final 35-test host suite passes, including fresh provisioning, explicit missing-definition/incompatible-version refusal and retained Space/content identity after restart with no import replay. Does not prove historical absence, actual acquisition, protected custody, retirement or authorized acquired-space Open. |
| Native conductor startup and packaged retained foundation | Shared native startup prerequisite consumed by AS2-P | The pinned native DHT dependency now range-searches gossip sectors instead of repeatedly scanning the store. The rebuilt packaged app reached terminal foundation-present and checked 31 configured definitions without import replay or resetting the retained store. The additive index migration and future migration-history compatibility are documented in `host/patches/README.md`; this is not an AgentSpace transaction/authorization mechanism. |

##### Prerequisite handoffs for AS2-C

The handoff is a concrete supported contract plus evidence on a named revision. Existing machinery must be reused; listing a gate is not a claim that all its mechanisms are absent. Shared negative-case coverage must be verified before real constitution, rather than inferred from descriptor declarations or valid fixtures.

| Gate / owner | Minimum handoff to AS2-C | Current disposition and first action |
| --- | --- | --- |
| Foundation / AS2-P | Stable supported packaged installation and Space; required local foundation; terminal startup and repeated-launch identity/content evidence; deterministic refusal or supported reconciliation of partial provisioning | Delivered by map-holons `c2d3d105`; see the AS2-P delivery record below. The real-conductor provision/restart test preserves Space/content identity without import replay, and the packaged retained-store run reaches foundation-present. The fixed dependency checks do not claim the separately owned full-Core readiness predicate or sovereign authorization. Isolated development-store reuse remains a bounded tooling follow-up. |
| PersonAgent instance key policy | Explicit NoneRule, absent Key, required/optional names preserved; discovery by committed association and IDs | The 2026-11-16 keyless decision removes #868/#87 from the creation critical path. Those issues remain shared composer work; no private renderer or fixture-key substitution is needed. |
| Relationships/references / shared owner | Authoritative saved association/absence lookup, source-version carry-forward, successor/inverse traversal and same-lineage accounting for the approved sovereign pair; explicit ambiguity policy | Not established by current Welcome observation tests. Supply the bounded shared contract/evidence, then integrate the approved canonical binding delta through ordinary tooling. Retain AS1 TDL until that integration is ready; no TDL edit is part of this reconciliation. |
| Constraints / shared descriptor-driven Commit validation | Required endpoints/cardinality/inverse effects, Home Space correspondence, both historical continuity invariants and affected saved endpoints, using approved shared constraint declarations/evaluation | Current schema declarations and declaration validation are not evidence of these acquisition rejections. Confirm the smallest missing configured/shared evaluation capability in its owning workplan; no AS2-local validator or new semantics property by convenience. |
| Commit/retry / shared transactions and persistence | Acquisition consumes atomic local Commit, paired effects, typed MAP abort diagnostics and OutcomeUnknown safety; verified abort retains host pre-attempt work, while unknown publication prohibits retry/mutation | #834 supplies the bounded shared contract. Verify real rollback, conflicts and preserved diagnostics; general unknown-outcome user recovery is open and deferred, not implied by a fresh transaction. No separate constitution-completion artifact or cross-cell transaction is introduced. |
| Admission/custody / CS-L1.1/2 | Verified packaged request boundary, backend credential custody, exact installation/Space/operation scope and enforcement against reachable alternate paths | Partial boundary and deny-only code exist. Resolve and verify custody and scoped allowed admission in the owning Client Security contract. An empty-passphrase Lair instance, localhost, author key or supplied flag is not the required handoff. |
| Binding/retirement / CS-L1.3 integrated with AS2-C | Durable meaning and binding of principal/author/executor authority, retirement and retry/consumption behavior tied to committed constitutive state | Not delivered. Settle the minimal representation/lookup contract in the owning security/persistence architecture, then integrate and test with real constitution. Do not require CS-L1's complete AS2 integration to be finished before building this integration; that would be circular. |

Minimum compatible schema/security evidence interpretation is required for AS2-C; Upgrade, migration and rehabilitation implementation are not prerequisites. Mechanism design choices still open in the owning specifications must be settled there before enabling the corresponding path. Local Sovereign Constitution and the trusted packaged-Welcome boundary remain approved; no external identity proofing or independent native confirmation is reopened.

##### Proposed first-personal-constitution PR acceptance contract

**PR objective:** an eligible installation with one existing unclaimed HolonSpace lets its human explicitly constitute their PersonAgent through packaged Welcome, with a real saved sovereign association, required authorization effects and durable retirement of acquisition authority. A successful feature demonstration ends in an evidence-backed constitution result in Welcome. Navigator handoff and full operational Open belong to AS2-O; a disabled button or schema fixture does not satisfy this PR.

1. **Supported first-space lifecycle.** On the supported packaged profile, first launch provisions one Space/foundation before the PersonAgent exists. A second launch before constitution preserves its exact Space identity/content and skips original create imports. Partial/incompatible/unreadable provisioning is explicitly blocked or follows an approved reconciliation path, never silently replaced.
2. **Explicit trusted initiation.** Welcome accepts only the required personal name data (LastName required; optional FirstName/MiddleName under the retained schema). Those values are data, not authority. Backend resolution selects the eligible installation/Space; supplied Agent/Space/author IDs, keys and bootstrap flags cannot confer authority. Approved packaged initiation works without external identity proofing or independent OS confirmation.
3. **Scoped protected admission.** Relevant CS-L1.1/2 controls are demonstrated on the supported configuration: credential custody, origin/content isolation, caller admission, operation/Space binding and protection/closure of alternate reachable IPC, management, signing and zome paths. The frontend receives no reusable constitution authority. Required security properties are verified before the action is enabled; an unsigned bundle or passing unit test alone does not establish them.
4. **One logical constitution transaction.** Using ordinary bound references and TransactionContext, stage the PersonAgent in the intended Home Space, declared HasInterior and all required authorization effects as one complete logical operation. Create a keyless PersonAgent under NoneRule; do not write Key. Preserve the Space's lineage/type/content and existing schemas; do not independently author IsInteriorOf or intentionally commit Agent creation as a separate completed transaction.
5. **Correct acquired-state and onboarding reporting.** Read committed IsInteriorOf through the approved authoritative lineage-aware lookup as the settled acquisition predicate. No completion record or Recognized stage is introduced. A committed association remains acquired if other onboarding effects need remediation; report those effects as incomplete rather than reporting full onboarding success or calling the Space unclaimed again. Full success requires the complete supported outcome, not transport success or process-local readiness.
6. **Shared semantic enforcement.** Required shared tests reject missing/multiple interiors, wrong endpoints/Home Space, removal/replacement and another Agent lineage acquiring the Space, including graph-only changes and affected saved endpoints. Initial valid constitution succeeds. Shared evidence demonstrates ordinary endpoint evolution and same-lineage accounting without changing the established pair or unintended Agent propagation; it does not expand packaged mutation permissions.
7. **Shared atomic Commit outcomes.** Complete publishes the full local write set; Rejected returns findings without writes. A verified MAP abort permits retry from host pre-call work without provisional guest progress. Unknown publication enters non-retryable OutcomeUnknown with inspection/disposal available. Cover both persistence passes and actual conductor/IPC failures; general recovery remains open and deferred.
8. **Duplicates, concurrency and ambiguous responses.** Repeated clicks, competing local attempts and response loss recover the original allowed outcome or an explicit conflict/incomplete/unknown result. They cannot create a second PersonAgent lineage/association as a retry strategy. An unavailable or ambiguous authoritative query cannot trigger fresh acquisition; committed historical association remains authoritative even if a current prospective inverse appears empty.
9. **Durable retirement and minimal restart recognition.** After completed constitution, restart rediscovers the same Agent/Space association and cannot reissue acquisition-only authority, even when the technical author retains invocation rights. Missing credentials deny privileged execution without erasing sovereignty or offering reacquisition. This is the minimum restart/retirement proof for AS2-C, not a claim that full authorized Open or Navigator is delivered.
10. **Currently valid choices.** Through explicitly inventoried lifecycle/identity reads, Welcome offers only supported actions under current compatibility, evidence and authority. Show completed constitution or an unavailable continuation accurately; internal findings do not require a detailed diagnostic experience. Offer retry/remediation only when the existing contract actually supports it, and never imply that retaining an incompatible Space makes it recoverable. Unsupported operational Dancers, mutations, generic dispatch and Navigator actions remain unavailable or protected. No standing bootstrap/admin bypass results from successful constitution.
11. **Real-boundary evidence.** Proposed AS2-C cases include ConstitutionHappyPath, RejectedRemediation, ConfirmedRollbackRetry, DuplicateAndConflict, UnknownOutcomeSafety, RestartRetirement and UnauthorizedConstitution. These are planned labels, not existing test identifiers. Map them to actual IPC/runtime/zome entrypoints and tests. UnknownOutcomeSafety covers Tauri/host failure after possible dispatch, non-retryability and retained inspection where available; it does not claim restart recovery of lost pools. Use fresh references and real restart where claimed, without treating mocks as admission proof.
12. **Review scope and closure.** Record exact source/dependency revisions, supported configuration, security assumptions, passed checks and limitations. All first-constitution requirements above must pass or the PR remains draft/not merge-ready. The PR references #870/#872 as partial delivery; it does not close either milestone or claim complete CS-L1, production readiness, authorized Navigator, Upgrade or AS3 personalization.

##### Execution and review sequence

1. Deliver the currently-valid-choices increment described below using existing lifecycle paths. Keep baselined Commit outcomes, retention and supported remediation/resubmission intact.
2. Consume Rashaan's [Commit Validation track](../validation/commit-validation-impl-plan.md) for reusable semantic enforcement and the [Client Security plan](../security/map-client-security-impl-plan.md) for admission, custody, authority binding, retirement and authorized Open. Resolve missing contracts in their owning tracks; do not turn them into Agent Spaces implementation scope.
3. Integrate available handoffs and verify AS2-C, then AS2-O with its finite authorized operation inventory. Keep engineering evidence distinct from completed supported security/sovereignty acceptance. No additional acquisition authority is enabled by choice/presentation work alone.
4. Close #870 only when its revised supported-first-space requirements are met. Upgrade, DHT migration and rehabilitation are not closure gates; #872 retains its own security completion criteria.

**Tracking alignment:** #870's supported-choice scope retains its November 25
reconciliation and historical PR #880 evidence. Its active implementation
instructions are reconciled with the accepted Version/Lineage sovereignty pair,
stable keyless/non-versionable Space, keyless PersonAgent and optional profile;
older named-Space/successor behavior remains historical evidence, not the target.
The active handoffs include confirmed-abort retry, unknown-outcome fencing and
the profile-enablement gate above. Its former Upgrade requirement remains
superseded. Older #870/#872 passages retaining partial-prefix retry or Upgrade
requirements need reconciliation in their owning tracks; they do not expand this
increment or override atomic Commit. Dev Docs #101/#105 are merged. Scope
publication remains distinct from AS2/CS-L1 completion.

##### Currently-valid-choices increment

| Current condition | Available behavior |
| --- | --- |
| No provisioned Space and provisioning is permitted | Provision one first Space/foundation, then offer constitution only when eligible and admitted. |
| Compatible provisioned unclaimed Space with required handoffs | Continue constitution in that existing Space. An empty current inverse alone does not prove eligibility. |
| Compatible acquired AgentSpace with valid authority/readiness | Open the same Agent/Space/content without import replay or reacquisition. |
| Rejected or confirmed-aborted acquisition | Offer correction/resubmission only through the supported retained host-work contract; do not stage a replacement Agent. |
| Unknown outcome, ambiguous, incomplete evidence or unauthorized state | Withhold unsupported actions. OutcomeUnknown prohibits mutation/resubmission; do not infer fresh acquisition or invent recovery. |
| Incompatible Space | Refuse Open/constitution. Offer a separate fresh environment only where supported and explicitly selected; this does not recover or transfer the old Space. |

Implement through existing startup/Welcome/orchestration paths; no general environment manager, detailed-diagnostics project, new persistence protocol or cross-process recovery engine is included. Verify that available choices match the evidence, existing compatible restart preserves identities/content, unavailable actions do not execute, and incompatible-store retention/listing/selection is never presented as rehabilitation. Reuse existing tests and engineering-profile evidence where applicable; record the configuration and missing handoffs.

##### Separate future design: Upgrade, migration and rehabilitation

Design §6.7/D14 owns this deferred capability boundary. Before planning implementation, identify code/schema component compatibility and consider prior-code selection/rebuild, older-schema updates and migration to a new DHT when integrity changes alter DNA identity. Define authorization, identity/content treatment and interruption behavior for any actual supported transition. Retaining a prior Space directory does not supply any of these operations. Neither fresh-environment creation, initial import, coordinator-only maintenance nor no-op Open demonstrates rehabilitation or a semantic Upgrade. No new future-work issue, transition protocol or migration implementation is created by this plan update.

**Tracking reconciliation still required:** align #870/#872 and their pinned authority with shared atomic Commit, MAP abort classification and OutcomeUnknown safety, replacing successful Incomplete/persisted-prefix continuation. Remove superseded constitution-completion-record language without claiming general unknown-outcome recovery is solved; that concern remains open and deferred. This pass changes neither issue body nor runtime code and invents no new shared issue identifiers or delivered guarantees.

#### Stable Space and profile handoff

[Map-holons #910](https://github.com/evomimic/map-holons/pull/910), closing
[#834](https://github.com/evomimic/map-holons/issues/834), delivered stable,
keyless, property-free HolonSpace, minimal Core SpaceProfile, fixed Version-bound
ProfileOfSpace and Lineage-bound HasSpaceProfile, bootstrap/resources and basic
persistence verification. Dev Docs #105 is merged. #910 also delivered the minimal
Welcome adapter removing named-Space succession/re-pointing and creating no
profile. Preserve that adapter rather than scheduling it again. #870 retains
remaining Welcome/constitution/Open integration and gated optional profile flows.

Do not enable production SpaceProfile creation/replacement as conforming until
shared effective version selection and prospective inverse-cardinality
enforcement are available. Coordinate that enablement with #898 and the shared
validation owner; basic schema/persistence fixtures do not waive the gate or move
those mechanisms into AS2. Profile absence remains valid: provisioning,
constitution and compatible Open must not require a profile merely to proceed.

Inject constitution failure after node creation and before required links finish:
the whole local attempt must roll back. For a verified abort, #870 consumes #910's
retained host-candidate contract, preserving the original intended association
and exact governor and refusing changed-association/governor resubmission before
writes. Unknown publication fences retry and mutation; an absent inverse is not
permission to create another Agent. No new retry protocol, completion artifact
or rollback mechanism is introduced in Agent Spaces.

#### AS2-owned implementation

1. Integrate the existing bootstrap/import lifecycle as supported Provision, constitution and compatible Open, exposing only currently valid choices. Preserve existing TransactionContext, Reference Layer and transport binding paths. Recheck `core_schema_bootstrap.rs`, `space_imports.rs`, `ensure_core_schema_space()` and guest completion/index handling on the implementation baseline; do not create a competing bootstrap.
2. Reuse the delivered provisioning of one stable keyless HolonSpace with packaged local CoreSchema and Agent Spaces. Preserve its designated identity without name-key discovery, replacement/retyping or duplicated content. Any optional descriptive profile follows the separate enablement gate above.
3. Provide foundational Welcome and scoped definition imports. Request constitution authorization through the CS-L1 contract; do not implement credential issuance/custody or a capability framework in AS2.
4. Deliver Version-bound HasInterior and Lineage-bound IsInteriorOf with one shared Agent-root membership, retaining definitional status and derived IsInteriorOf. Declare Home Space and historical continuity requirements using the approved shared mechanisms. General evaluators and binding-aware traversal are prerequisites, not AS2 implementations.
5. Orchestrate one complete constitution: stage PersonAgent in its intended Home Space, declared HasInterior and required authorization effects through ordinary references/transactions. Consume shared admission, validation and atomic local Commit. Do not split creation/acquisition into separate completed transactions or author inverses independently. Verified abort retains host pre-call work for retry; unknown publication blocks replay and retains available inspection/disposal, with general recovery open and deferred.
6. Use committed IsInteriorOf as completed constitution, preserving authored HasInterior and the owning lineage lookup contract. Integrate conflict/interruption/retry outcomes through existing persisted-state queries; no completion artifact, Recognized state or read-time acquisition revalidation. Keep current authorization/compatibility and legitimate provisioning/loading checks distinct.
7. Integrate durable acquisition-privilege retirement and authorized runtime reconstruction through CS-L1. Admit the built-in House Troupe under the approved containing-space policy, not a supplied identity or author key. Enumerate required supported operations in the CS-L1 integration inventory; no general membership/role engine, negotiated Agreements or TrustChannels. All exposed privileged operations require authorization; unsupported paths remain unavailable/protected.
8. Implement compatible valid-credential Open/restart and safe incompatible-state refusal. Preserve Agent/Space/content identity on Open. Where supported, fresh-environment creation is a separate explicit choice; retained incompatible state is not recovery. Upgrade, DHT migration and rehabilitation remain separate future design work.

There is no persistent Active sovereignty transition. Closed/Opening/Ready/Closing remains runtime state.

#### Explicit minimum dependencies

These labels identify bounded work, not newly created GitHub issues. Owners must link delivery issues and verified revisions before the corresponding path is enabled.

| Dependency | Owner and minimum handoff | Broader work outside the dependency |
| --- | --- | --- |
| [CS-L1 #872](https://github.com/evomimic/map-holons/issues/872) | [Client Security plan](../security/map-client-security-impl-plan.md#minimum-operation-inventory): approved local trust contract, scoped constitution, credential custody, durable retirement, opening/restarting the same acquired AgentSpace and only the finite operations mapped to AS2-Local-Lifecycle, with security evidence for one supported configuration | General Dancer authorization, arbitrary delegation, WeSpace roles, universal policy engine, adaptive risk, rotation/revocation, credential recovery and TrustChannels |
| Local acquisition commitment | Shared atomic Commit and error classification: Complete, no-write Rejected, verified abort/host-work retry, and non-retryable OutcomeUnknown with available inspection/disposal; paired effects and local conflicts | No separate transaction subsystem, constitution-completion artifact, general recovery journal or cross-cell coordination. Unknown-outcome user recovery remains open and deferred. |
| Relevant relationship/constraint enforcement | [Shared Commit validation](../validation/commit-validation-impl-plan.md): required endpoints/cardinalities/inverses, Home Space correspondence, both historical invariants and affected saved endpoints through reusable assessment | Unrelated constraint coverage or general dynamic rule loading |
| Lineage/reference behavior | Shared relationship/reference infrastructure: binding-aware comparisons, successor/inverse traversal and same-lineage accounting needed by the sovereign pair | General cache or version-adoption redesign |
| Approved type key policy | Consume the approved schema policy; keyless PersonAgent under NoneRule does not depend on #868 / DevDocs #87. Reconcile the shipped name-key policy separately. | Shared key composition remains independently owned, not an AS2 implementation task |
| Compatibility contracts | Each owner defines supported current code/schema/evidence/security interpretations; AS2 selects valid first-space actions and refuses incompatible Open | Upgrade, code/schema reversion or repair, DHT migration and rehabilitation |

No missing prerequisite may be replaced by UI gating, an AS2-local validator, a bootstrap flag or incomplete persistence presented as successful acquisition. Completing every future security/transaction capability is not required.

#### Requirement ownership ledger

| Requirement group | Authoritative owner | AS2 integration |
| --- | --- | --- |
| Self-constitution, eligible unclaimed target, provisioning before Agent | Agent Spaces | Welcome and first-space flow |
| Agent/Space identity, contents, names and CoreSchema-hosting distinction | Agent Spaces | Preserve existing Space and content |
| Human/principal/author/executor distinctions | Agent Spaces semantic identities; Client Security execution authority | Pass resolved authority through lifecycle operations |
| Issuance, custody, trusted initiation, caller admission, scope and replay | Client Security | Consume CS-L1; supply domain operation/Space scope |
| Tauri/webview/native/conductor/zome enforcement | Client Security | Use supported ingress |
| Durable privilege retirement, operation/Dancer authority, restart credentials | Client Security architecture | Consume only the CS-L1 lifecycle inventory for AS2; defer general Dancer/delegation authorization without allowing unsupported privileged paths |
| Home Space, HasInterior, cardinality and historical sovereign continuity declarations | Agent Spaces | Declare and construct conforming domain state |
| General cardinality/inverse/history assessment and affected-endpoint scheduling | Shared validation/descriptors | Consume required enforcement |
| Binding normalization, source versions, inverse accounting and authoritative lookup | Shared relationships/references/persistence | Verify endpoint evolution and historical continuity |
| Approved instance key policy | Shared descriptor/key infrastructure | Use keyless PersonAgent with Canonical.NoneRule; shared synthesis is not a prerequisite |
| Required acquisition effects and completed-constitution predicate | Agent Spaces | Identify full domain effects and classify outcomes |
| Baselined Commit outcomes, concurrency, stale reads, caught failures and lost-response retry | Shared transactions/persistence | Consume existing outcomes and supported remediation/resubmission |
| Authorization evidence meaning / reliable storage / domain completion | Client Security / shared persistence / Agent Spaces respectively | Integrate without prescribing a record type |
| Supported Provision/constitution/Open choices and incompatible-state refusal | Agent Spaces, consuming each owner's compatibility contract | Offer only currently valid actions; retention does not imply recovery |
| Mechanism-level tests and assurance | Corresponding shared owner | Selected real-lifecycle acceptance scenarios |

#### Acceptance and evidence

AS2 acceptance demonstrates one durable Space with local schemas; explicit human constitution through approved admission; PersonAgent Home Space and declared/derived association; PersonAgent evolution with stable Space identity and optional SpaceProfile evolution; rejection of removal, replacement and conflicting acquirers; deterministic duplicate/interruption/lost-response outcomes; valid-credential restart without reload/reacquisition/bootstrap reopening; missing-credential denial; scoped imports with unauthorized Dancer denial; and currently valid first-space choices with incompatible-state refusal. Upgrade, migration and rehabilitation are not AS2 acceptance requirements. Include non-root references, affected saved endpoints and historically acquired Spaces with prospectively empty inverses.

Shared owners supply mechanism-level security tests, reusable validator tests and persistence fault/conflict evidence. AS2 repeats selected end-to-end scenarios through the real conductor and published contracts; it does not own every attack/fault test or certify the entire security roadmap. Required security assurance for the supported deployment cannot be waived. Map the finite CS-L1 operation inventory to actual AS2-Local-Lifecycle entrypoints and test identifiers before enabling them; shared versioning/validation tests do not implicitly expand it. Record exact dependency revisions, configuration and unverified guarantees.

Lifecycle discovery/classification, compatibility analysis, Space-identity preservation and Welcome presentation/request contracts can proceed independently. Acquisition and privileged execution remain disabled until their bounded dependencies are delivered. No second Space/DHT, remote CoreSchema, shared admission, general Declaration/Agreement implementation or recovery framework is required.

### Historical AS2 engineering checkpoints

<a id="as2-p-delivery--bounded-first-space-foundation-2026-11-16"></a>

The [state-aware Welcome](agent-spaces-impl-plan-history-2026-12-21.md#as2-delivery-increment-state-aware-packaged-welcome-2026-11-16) and [AS2-P foundation](agent-spaces-impl-plan-history-2026-12-21.md#as2-p-delivery-bounded-first-space-foundation-2026-11-16) records remain dated engineering evidence. They do not establish full supported lifecycle/security acceptance. This anchor preserves the Client Security handoff.

### AS3 — Persist Agent-owned personal Usages

**Partial delivery:** reuse the PersonAgent ownership associations, Agent-rooted access and personal Usage creation delivered through DAHN/#880. Finish and verify the integration/context contract; this section is remaining acceptance, not a claim that the associations are absent.
Persist the PersonAgent ownership association for the initial personal flow as part of admitting new personal state, preserving
Core home-space ownership and the shared Visualizer's independent identity.
Ensure the actual background persistence transaction retains the correct Agent
and authorized context, not merely the foreground transient object.

Make Agent-to-Usage traversal usable through the existing Reference Layer and
appropriate command/Dance boundary. Project only the records authorized for the
consumer. A public Visualizer or externally visible Persona must not become a
back door to private Agent configuration.

Update identity/key construction, preference references, specialization, and
configuration-copy behavior where needed to prevent collisions across Agents,
contexts, or explicit scopes. Implement the approved existing-record transition
and test it before enabling the new discovery path; keep unresolved records out
of another Agent's personal results.

**Exit evidence:** accepted personal configuration survives restart and is
retrievable from its owning PersonAgent. Two Agents using the same Visualizer and
subject type cannot see, overwrite, or inherit each other's configuration merely
because those inputs match. Declared and inverse ownership traverse correctly.
Persistence failure/retry preserves the current usable configuration and subject
transaction isolation. Default-only rendering produces no durable personal Usage.

### AS4 — Use Agent/context access in selection

**Partial delivery:** Agent/context personal access and retained-selection mechanisms already exist. Reconcile them against the [DAHN retained-evaluation foundation](../hx/dahn-implementation-plan.md) before adding anything. Full AS4 scope/validity/isolation acceptance remains open.

Bulk-acquire relevant personal state through authorized Agent/context access and
construct a derived Rust index. Reuse it for compatible selections instead of
rediscovering all Usages from each Visualizer or subject ancestor. Scope keys
must reflect the approved personal policy, not every occurrence identity.

Honor DAHN precedence, explicit choices/pins, cross-cutting preferences,
composition-local overrides, subject applicability, Slot contracts, Theme,
runtime compatibility, and current authorization. Evaluate ancestry against
available metadata; an ownership index is not permission to ignore eligibility
or silently flatten distinct scopes. TypeScript consumes Rust-authorized results.

Specify validity and refresh triggers for personal edits, background-save
completion/failure, context/Agent changes, relevant schema or policy changes,
and Space Session reset. Retire derived state with its owning lifecycle. Cache
a successful absence only within that validity context; an error or incomplete
read must not become a personal-state miss. This increment does not invent a
cross-context registry for uncommitted personal state.

**Exit evidence:** repeat compatible requests reuse personal state without
per-slot ownership discovery; switching Agent/context cannot reuse another
Agent's results; committed changes and Session reset refresh the index. A
preferred date interactor applies across compatible compositions, a local
override stays local, and absence renders defaults without creating a Usage.
Ambiguity and unauthorized access remain visible errors rather than defaults.

### AS5 — Resume profiling and close the first milestone

**Open acceptance:** historical profiling and retained-evaluation evidence do not close the current integrated milestone.

Reconcile `codex/profile-visualizer-selection` with the implementation baseline;
retain useful selector/IPC spans and the summarizer without adopting unrelated
branch differences automatically. Record the exact tested revisions and data
transition before collecting a new baseline.

Compare the same application/data workload before and after AS4: fresh process,
repeat navigation within a Session, no-personalization startup, accepted personal
configuration, and an Agent/context switch. Separate first acquisition and index
construction from repeated applicability checks, metadata reads, candidate
discovery, realization, and background persistence.

Record usable-content time, selector requests, backend fetches, conductor calls,
personal-state loads/index reuse, and required Usage writes. Preserve correlation
IDs and raw logs with the summary. The branch's metadata-fetch counts describe
host-service calls, not SQL queries; nested inclusive spans must not be summed
as independent wall time.

**Exit evidence:** controlled before/after results establish whether personal
lookup duplication was removed and identify remaining costs. Default-only startup
has zero durable personal Usage creations; required personal saves do not gate
foreground usability. Report residual discovery/materialization costs explicitly.
No percentage improvement or absolute startup target is presumed.

<a id="as6--introduce-multi-agentspace-infrastructure"></a>

### AS6 — Incremental multi-space substrate (MS1–MS5)

**Planning status — December 20, 2026:** retained candidate decomposition, not implementation
delivery or approval of a transport, installation profile or schema. Resolve applicable D9
decisions in the [design specification](agent-spaces-design-spec.md#53-future-multi-agentspace-coreschema-access)
and owning shared designs before grounding implementation issues. The current delivery record
above remains authoritative for the first-space baseline; none of its first-space evidence
establishes a second semantic Space.

#### Dependency boundaries and earliest usable outcome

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

#### Candidate deployment route and alternatives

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

#### MS1 — Independent context and semantic provisioning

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

#### MS2 — CoreSchema access and reference persistence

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

#### MS3 — Explicit Space selection and permitted local operations

Bind each selected semantic Space to its actual app/CellId, caller, transaction session and
availability/compatibility state. Begin with backend selection and a finite exposed-operation
inventory; generalized DAHN multi-space navigation or multiple Navigator windows are not required.

**Acceptance:** discovery and selection work after cold restart; permitted reads/operations target
the selected context; wrong-context handles, caches, local IDs and disallowed actions are rejected.
An unavailable second context cannot reset the first. Selecting an unacquired Space establishes
neither sovereignty nor permission for arbitrary execution. Acquired-space Open consumes its
applicable security contract.

#### MS4 — Repeatable sovereign constitution

Reuse the supported constitution flow against an eligible additional Space. Preserve its contents,
identity, admitted exact governor and Home Space relationships. Consume AS2-C/AS2-O and CS-L1
custody, principal binding, privilege retirement and historical sovereign-eligibility evidence;
a filtered-empty inverse cannot establish eligibility.

**Acceptance:** distinct intended Agent lineages and Space associations, duplicate/conflicting and
historical-replacement rejection, valid-credential Open, missing-credential denial and personal-state
isolation. Use current atomic local Commit outcomes: rejection and confirmed-abort retry remain
distinct from OutcomeUnknown fencing. Do not restore partial-publication recovery, a new retry
protocol or incompatible-Space rehabilitation.

#### MS5 — Bounded authorized cross-space interaction

Define the chosen operation and returned-data scope, admitted caller/principal/author context,
exact references, disclosure and failure behavior through the owning contracts. Reuse existing
transport/reference surfaces where adequate; a class called TrustChannel proves no governance.

**Acceptance:** allowed and denied calls, permitted response projection, Home Space/version
preservation, unavailable-origin/timeout outcomes and supported retry/refusal without authority
expansion. Two installed cells or a bounded Core read do not establish production inter-space
assurance, general remote queries, Agreement negotiation or cross-cell atomicity.

#### Design gates and evidence before implementation

1. Approve the installation/clone route, modifiers, author custody and modifier-aware package checks.
2. Specify trusted Core source/version binding, exact external identity, required dependency closure,
   guest read placement and unavailable/ambiguous behavior.
3. Resolve later-Space staging/designation and durable external descriptor endpoint support with
   shared bootstrap/reference/persistence owners. Preserve ordinary validation and local Commit.
4. Define per-operation development admission and per-context availability independently of
   constitution/acquired Open. Routing never grants authority.
5. Resolve only the additional history, credential, disclosure and governance contracts required by
   MS4/MS5 and concrete AS7/AS8 workflows.

The earlier investigation inspected map-holons
[`0e26cd973dc03eb91987ee164633545e4c08fcc0`](https://github.com/evomimic/map-holons/tree/0e26cd973dc03eb91987ee164633545e4c08fcc0).
Its observations about one-app/one-cell checks, zero clone limits, bootstrap hooks, external cache
routing and local-only persistence were historical source evidence, not a current audit.
Re-audit native setup/configuration, native access/cell callers, per-context readiness,
bootstrap/designation, cache routing, guest reads, loader dependency binding and external-target
publication before specifying the corresponding change. Later atomic Commit and lifecycle delivery
in #910 supersedes the old retry/outcome assumptions; the first-space delivery table above retains
that evidence.

No new multi-space experiment or runtime test was run for this documentation reconciliation.
No MS increment is marked delivered here. Each implementation PR must record revisions,
admitted operation inventory, source/context/Space mapping, positive and negative real-boundary
results, restart behavior and preservation of the first Space. Shared reference/persistence work
may be separately reviewed; do not hide it in an all-in-one multi-space PR.

### AS7 — Add Personas and shared We-Space participation

Implement the approved qualified Agent-side HasRoleIn participation contract, not ISpace BelongsTo. Preserve complementary I-Space/We-Space aspects, constituent membership and sovereignty as distinct concerns. Do not add aspect wrappers merely to represent these roles.

For workflows requiring additional contexts, consume the applicable AS6 infrastructure and settled design gates; full AS6 completion is not a prerequisite for every participation workflow. Provision contextual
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

### AS8 — Add governed collective and Agreement capabilities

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

## Validation and delivery records

For schema increments, run the applicable schema compilation/check commands,
regeneration consistency checks, and descriptor-kernel tests. For shared runtime
changes, validate host consumers and the hApp WASM boundary. For loader,
provisioning, relationship persistence, and restart behavior, use real-conductor
integration scenarios in addition to unit tests. Consult the sweettest-framework
skill before authoring tests under `tests/sweetests/`.

Use focused SDK/UI tests for changed transport/projection behavior and selection
consumers; no UI dependency is required for Core-only verification. Complete the
repository's applicable checks for each implementation PR. This documentation
change does not claim any runtime checks or performance experiments were run.

For each delivered unit, append its actual status, issue/PR links when created,
verified revision, test evidence, transitional limitations, and remaining gates.
Keep design intent in the owning specifications; completion of an intermediate
unit does not silently narrow their target state.

## Milestone acceptance checklist

### AS0–AS2: first sovereign AgentSpace

- [ ] Plain HolonSpace operations remain usable without a PersonAgent/AgentSpace association.
- [ ] HolochainAgent initialization and CoreSchema provisioning do not require an existing MAP PersonAgent.
- [ ] The first personal HolonSpace retains identity/content through constitution; its display name is independent of CoreSchema hosting and current MAP.CoreSchemaSpace implementation assumptions are reconciled.
- [ ] Welcome/onboarding is available under constrained bootstrap authority without an independently authorized Dancer; explicit human initiation and backend authorization implement Local Sovereign Constitution without external identity recognition.
- [ ] PersonAgent identity is distinct from Holochain AgentPubKey and device identity; ordinary Person domain holons are not acquiring Agents.
- [ ] Creation/acquisition commits PersonAgent, Home Space, required interior relationship and authorization/completion evidence together, preserving the HolonSpace's identity/type.
- [ ] Commit rejects incomplete Agents, Home Space mismatch, invalid local inverse cardinality and ordinary removal/reassignment that violates the settled contract.
- [ ] Repeated, interrupted, or conflicting acquisition attempts cannot produce conflicting sovereign owners.
- [ ] Constitution issuance/custody, scope, trusted invocation and replay/conflict prevention are verified; acquisition-only privileges are durably retired and cannot bypass ordinary authorization after acquisition or restart.
- [ ] Closed/reopening runtime does not remove acquired sovereignty; no persistent Active state or reacquisition is introduced.
- [ ] Dancer definitions/packages can load before acquisition; exposed operational execution requires appropriate acquired authority and readiness. Unsupported privileged paths are denied; general Dancer/delegation authorization is not a CS-L1 milestone requirement.
- [ ] Valid-credential compatible Open/restart reopens the same Agent, Space and saved holons without reprovisioning; missing credentials fail closed.
- [ ] Welcome offers only currently valid supported first-space choices. Incompatible Open is refused; a supported explicit fresh-environment choice is not reported as recovery.
- [ ] Retention/listing/selection of an incompatible Space makes no reconnect/rehabilitation claim. Upgrade, DHT migration and rehabilitation are separate future design work, not completion gates.
- [ ] No multi-AgentSpace infrastructure is required to pass the first milestone.

### AS3–AS5: Agent-owned DAHN state

- [ ] Personal VisualizerUsage is semantically owned by a PersonAgent independently of its Home Space and applicability scope.
- [ ] Two Agents cannot read, overwrite, or inherit each other's personal Usages merely by sharing Visualizer/subject identifiers.
- [ ] Personal Usage can be discovered through authorized Agent/context access, and its persistence survives restart.
- [ ] Default-only rendering creates no durable personal Usage; required background saves do not gate foreground usability.
- [ ] Derived selection state is invalidated correctly on context, policy, schema, and session changes.
- [ ] Profiling reports first-load and repeated-selection costs without assuming an arbitrary performance target.

### Future multi-AgentSpace acceptance (not AS0–AS5)

- [ ] MS1a precursor evidence is distinguished from a semantically provisioned second Space.
- [ ] The minimum MS1b/MS2/MS3 result preserves the first Space, Agent, authoritative CoreSchema
  and content; the additional Space has distinct durable identity and the approved independent context.
- [ ] Both contexts survive cold restart and support explicit selection with transaction/cache/local-ID isolation.
- [ ] Guest-capable Core interpretation and persisted external descriptor references preserve
  source Home Space and exact-version identity without importing another authoritative Core graph.
- [ ] Admitted operations target the selected context; wrong sources, incompatible versions,
  unavailable dependencies, unauthorized reads and unsupported references refuse explicitly.
- [ ] Additional provisioning and context failures leave first-space identity, data and Open intact.
- [ ] MS4 supplies its own constitution/history/credential/isolation evidence and authorized Open;
  MS1–MS3 do not imply it.
- [ ] MS5 supplies the selected interaction's positive/negative and disclosure evidence; no general
  inter-space trust, multi-device continuity, remote query or distributed atomicity is inferred.
- [ ] Shared We-Space participation creates no implicit collective Agent or private Persona disclosure.

## Reconciliation and change-control record

- **Design authority:** the current Agent Spaces design specification (v0.13 at closeout); this plan does not establish ontology or authorization semantics.
- **December 21 closeout:** archive the December 20 cumulative assessment and selected graphics under #136; preserve the complete pre-closeout plan, retire obsolete baseline claims and recognize partial Agent-owned DAHN delivery.
- **Dependencies preserved:** December 20 AS6 MS1–MS5 decomposition, per-workflow AS7/AS8 gates, stable-Space/atomic-Commit ownership and the supported-first-space boundary remain unchanged. No runtime implementation issue is closed by this documentation reconciliation.
- **Historical evidence:** [original delivery records](agent-spaces-impl-plan-history-2026-12-21.md#as1-readiness-record-2026-11-12) retain revisions, tests, temporary limitations and superseded choices; they are not current acceptance claims.

## Exact inverse integration handoff

Coordinate sovereign/profile binding declarations with Holon Evolution IE2/IE3/IE5 and their current stable-Space contract. Preserve exact occurrence and selected-version semantics through ordinary reference/navigation operations; do not infer historical eligibility from a current inverse observation. Reuse the delivered Commit outcomes and retained retry identities. Regenerate canonical and packaged schemas with the owning implementation, and retain affected-endpoint, history and cardinality acceptance with the shared owners. The [original handoff](agent-spaces-impl-plan-history-2026-12-21.md#exact-inverse-integration-handoff) remains archived; this closeout claims no further runtime delivery.
