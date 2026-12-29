# AgentSpaces — Q4 2026 delivery closeout

**Assessment: December 20, 2026. Archive and plan reconciliation: December 21, 2026.**

This records the cumulative AgentSpaces checkpoint for [DevDocs #136](https://github.com/memetic-activation-platform/map-dev-docs/issues/136). MAP solar quarters follow the equinoxes and solstices; Q4 runs from the September equinox to the December solstice. The images retain their December 20 assessment date. Delivered means delivered at any time, including before Q4. Closing the documentation issue does not complete AgentSpaces, AS2 or Client Security.

## December 24 runtime delivery completion

Runtime [PR #922](https://github.com/evomimic/map-holons/pull/922) merged into
`main` on December 24, 2026 at
[`9a5eef4c1c837e217b9897e5ebe6350ab2e04831`](https://github.com/evomimic/map-holons/commit/9a5eef4c1c837e217b9897e5ebe6350ab2e04831),
closing [#917](https://github.com/evomimic/map-holons/issues/917). Runtime review,
integration and the bounded nameless/keyless setup, shared native shell and
in-process reset/reactivation delivery are complete. No remaining runtime work
is scheduled under #917.

The [published runtime review](https://github.com/evomimic/map-holons/pull/922#issuecomment-8038266166)
records applicable CI passing on reviewed head
`6f3aa94ddfd5ef875e1a6611ecfc533c42fbb4fa` (the dance job was skipped), and the
author's successful `build:happ`, `build:host`, `npm test`, `npm start` and
screen-sharing verification. These are recorded review/author results, not new
test runs by this documentation reconciliation. Detailed automated checkpoint
evidence and the user-reported sharing result follow below. Conference-app/version
coverage, separate fullscreen coverage and independent native-handle/bounds
measurements were not supplied; the completion record does not imply those results.

This completion record, reconciled December 29, supersedes all pending runtime
review/merge, uncommitted-implementation, full-pipeline-rerun and live-sharing
statements in the historical checkpoints below. Their patch hashes and local
results remain evidence for their stated revisions. This documentation PR is
non-draft and subject to its own review. The December 20 dashboard counts are
unchanged. #870, full AS2/CS-L1, production custody/admission, historical sovereignty,
profile enablement and general host-crash/unknown-outcome recovery retain their
existing owners and gates.

## Baseline and evidence

| Item | Baseline |
| --- | --- |
| DevDocs before closeout | [f120318](https://github.com/memetic-activation-platform/map-dev-docs/commit/f12031809f86e43cd779fc39fc6251d5d7a8cb6f), including December 20 incremental multi-space planning |
| Runtime main | [d7bc24d](https://github.com/evomimic/map-holons/commit/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7), December 18; remote main rechecked December 21 and unchanged |
| Original plan | [Pre-closeout implementation-plan snapshot](agent-spaces-impl-plan-history-2026-12-21.md) |
| Authorities | [Agent Spaces design](agent-spaces-design-spec.md), [architecture overview](agent-space-arch.md), [DAHN plan](../hx/dahn-implementation-plan.md) |

The December 18 plan reconciliation is the delivery starting point. This archive refreshes it with source and published merge evidence, especially the PersonAgent-owned personal-state and retained-selection implementation in DAHN. It is not a new conductor/security acceptance audit or performance experiment. Current-main evidence takes precedence over older branch/checkpoint reports.

## December 24 shared-shell and backend-reset scope revision

The approved #917 scope now explicitly includes a shared lazy native window service
and in-process backend reset/reactivation. This supersedes the earlier environment
restart exception: fresh-Space setup and saved-environment selection must retain the
same native window and conferencing capture target. Previous automated checkpoints
below are historical evidence for their stated revisions; they do not establish the
new reset lifecycle. Implementation and automated verification are recorded below;
runtime review and manual capture acceptance were open at this scope revision and
are superseded by the completion record above. Actual
whole-application exit/relaunch still ends the window lifetime. Security, historical
sovereignty and general unknown-outcome recovery gates remain open.

## December 24 user-reported screen-sharing verification

Following the focused checklist for startup, reset from Welcome, saved-Space
reactivation and entry into Space Navigator, the user reported: “Manual
verification of screen sharing has passed.” Record the screen-sharing acceptance
check as passed. The report does not specify conference-app/version coverage,
separate fullscreen coverage, or native-handle/bounds measurements; do not infer
those details. Reset/reactivation controls currently exist only in Welcome, so
Navigator entry is the final step of this test sequence.

This supersedes the earlier pending live-sharing status below. Runtime review and
integration were still open at this checkpoint; the completion record above records
their subsequent completion and #917 closure. #870 and broader security gates remain open.

## December 24 shared window and in-process reset implementation checkpoint

The expanded #917 implementation is complete in the uncommitted working tree on
`917-enhancement-agent-spaces-as2-keyless-personagent-creation`, based on runtime
main `87fa2efff386f28f9005e4e377ab06dc51279356`. The full implementation patch,
including new source files and staged/unstaged implementation changes relative to
HEAD, excluding unrelated `work/` content and the existing package-lock diff,
has SHA-256 `9400d5d1cecb4f0662fc2291f78f5fa2952f44581d3798d154eac2527eab9873`.
This records a historical local implementation checkpoint before runtime acceptance
and merge; the completion record above supplies the final delivery status.

Conductora's shared native window service lazily creates one `map-shell` and
serializes registry lookup, creation and fixed Welcome/Navigator surface requests
on the UI thread. Repeated requests reuse the existing surface; content transitions
retain the shell and retire only the previous child WebView. Separate capabilities
and exact origin/window admission remain. The initial 1280×1040 window fits the
work area once; later user placement is preserved.

The packaged native-only conductor now has an explicit backend owner independent
of the app/window lifetime. The generic Holochain plugin remains on the development
path. Reset and saved-environment reactivation fence ingress, invalidate old
observations, clear old session identities/selections, confirm native shutdown,
select the independently retained environment and run the common startup pipeline.
Neither operation requests application restart. The owned transition guard excludes
concurrent launch/reset/environment changes until the asynchronous operation ends.

Both active and archived staged/unknown work refuse switching. Uncertain backend
launch/shutdown stays fenced; failures keep the shell and diagnostic state without
silent fallback or retry. Late server observations and renderer status responses
cannot restore old readiness. Unsupported environment mutations are disabled while
inventory remains readable. Process-launch coordinator maintenance intent is consumed
once and never carried into another environment. Nameless/keyless creation and the
existing profile/custody/security gates remain unchanged; schema release stays v0.0.14.

Verification passed: 110 runtime units, 17 Welcome units, 44 non-conductor Conductora
checks (including actual mock-UI-thread concurrent requests and repeated surface
transitions), full web tests (569 passed, one existing skip), host/hApp/WASM/web
checks, formatting and the packaged macOS app build. The session-clearing case was
strengthened to seed prior Agent/Space/Canvas/Dancer bindings through the normal
launch-state API; its targeted rerun passed. The shipped-page rerun passed all 45
cases after updating reset/reactivation help text. The bundle was rebuilt afterward.

The real native reset/reactivation integration passed in 244.01 seconds on its final
run (initial run: 175.20 seconds). Using the same backend owner and disposable stores,
it refuses overlapping startup and invalid selection, creates a distinct fresh
Agent/Space/author, then reopens the old environment with its exact identities and
no import replay. It verifies absent names/Key, exact interior/Home Space bindings
and one-time process intent across the replacements. Tests used normal host network
permissions and the supported Holochain shutdown API. Window-management and real
backend evidence are separate boundaries.

Web/build commands used matching arm64 Node v24.22.3 and the established Angular
SQLite cache settings. Rust 1.95 and hc 0.7.1 were selected from installed toolchains;
the native test build used the bundle's 14.0 deployment target when matching the
bundle environment. No dependencies were installed or lockfiles changed. Unrelated
staged content and the pre-existing package-lock diff match their starting hashes;
no staging/reset/commit commands were issued. No retained user Space was opened,
reset, migrated or deleted for verification.

**Updated acceptance:** live screen-sharing verification subsequently passed by user
report, as recorded above. Independent native-handle/bounds measurements and separate
fullscreen coverage were not supplied. Tauri mock-registry and renderer tests provide
additional ownership/transition evidence. The full npm test
pipeline was not rerun. Complete OS-process-equivalent resource teardown, full
AS2/CS-L1, historical sovereignty and general host-crash/unknown-outcome recovery
remain outside this checkpoint. At that time the documentation PR was draft and
#917 and #870 were open; the completion record above supersedes that status.

## December 24 onboarding contract revision

The approved #917 scope now removes the name-entry form and separate Make This
Space Mine action. All PersonAgent name properties are optional, and admitted
native setup creates the nameless Agent/Space association before readiness.
Welcome and Navigator retain isolated WebViews inside one persistent native
window, preserving window-based screen sharing and user placement. The design
and security specifications own this revised contract; implementation and its
verification are recorded below; review was open at this revision and subsequent user-reported
screen-sharing acceptance is recorded above. The December 23 tests below cover the
earlier required-LastName/request-based revision and are historical evidence,
not acceptance of this expanded revision. Broader AS2/security gates remain open.

## December 24 nameless setup and continuous-window implementation checkpoint

The revised implementation is complete in the uncommitted runtime working tree on
`917-enhancement-agent-spaces-as2-keyless-personagent-creation`, based on main
`87fa2efff386f28f9005e4e377ab06dc51279356`. The tracked implementation patch,
excluding the pre-existing package-lock diff, has SHA-256
`09b95dee9b58b1277276f59fcf461b032c77407d0aeb5b373ad377a3d0d0cecf`.
This records local verification, not merge or full AS2 acceptance.

All three PersonAgent names are optional. Admitted native startup creates the
nameless keyless PersonAgent and its association to the adopted Space through
ordinary atomic Commit. The original transaction remains retained until saved
membership is verified. The name form, separate Make This Space Mine action and
renderer constitution command/permission are removed. Status polling reads saved
evidence only; compatible acquired state does not repeat creation. The existing
compiled engineering admission and production security gates are unchanged.

One `map-shell` native window hosts separately scoped Welcome and Navigator
WebViews. The development `main` capability cannot match that shell. Handoff
replaces only the child WebView, retains Welcome on refusal, and does not move,
resize, hide or recreate the native shell. Packaged Navigator also has no native
size/position mutation permission. Enter my space remains explicit.

The packaged release is `MAP Core Schema-v0.0.14`; TDL, canonical imports,
bootstrap/contribution resources and exact dependencies were regenerated.
Bootstrap digests and packaged byte parity pass. Earlier retained development
stores remain incompatible and preserved; no user Space was opened, reset or
migrated during verification.

Local verification passed: 913 core units, 109 runtime units, 16 Welcome units,
the schema suite, four Tauri mock-runtime window/origin/capability checks, full web
tests (565 passed, one pre-existing skip), host/hApp/WASM/web checks, formatting,
schema reference/fidelity/round-trip checks, hApp build and the packaged macOS app
build. Shipped Welcome assets match their sources. Runtime regressions include
busy/retained admission refusal and existing abort/unknown-outcome fencing.

The native conductor lifecycle passed automatic nameless setup, duplicate refusal,
exact Agent/Space/author identities, content retention and no import replay across
two cold restarts (167.67 seconds). The focused Agent Spaces conductor case passed
nameless Commit, fresh persisted empty/whitespace/padded name edits, distinct exact
Agent version IDs with continuing lineage, unchanged exact Space associations and
repeat-import rejection (120.31 seconds). Both used disposable test-owned
environments and normal host networking permissions. The latter used the standard
`MAP_SWEET_STARTUP_TIMEOUT_SECS=60` and ran from `tests/sweetests`.

Web commands used matching arm64 Node v24.22.3; Rust used installed Rust 1.95 and
hc 0.7.1. The default production web build crashed inside Angular's native LMDB
cache addon; Angular's supported `NG_BUILD_CACHE_STORE=sqlite` option (with
`NG_BUILD_MAX_WORKERS=2`) passed production and packaged builds. No dependency,
lockfile or repository cache configuration change was made. The existing bundle
budget warning remains. The integration build waited for RustRover's Cargo lock;
the user's IDE was not interrupted. A temporary cache copy was stopped and removed.

**Historical remaining acceptance:** the single-shell tests use Tauri's mock runtime and the
renderer allocation tests; actual macOS window-handle/geometry/fullscreen
observation and live Zoom/Discord window-sharing continuity were not performed.
Those manual results were required before treating native capture continuity as accepted;
the later user report and completion record above supersede the pending sharing status.
Runtime changes were uncommitted and this documentation PR was draft pending
review/acceptance at this checkpoint. Unrelated staged changes and the package-lock diff were preserved
byte-for-byte. The full npm test pipeline was not rerun; the affected checks above
were run. Full AS2/CS-L1, historical sovereignty and general host-crash/unknown-outcome
recovery remain with their existing owners; #870 remains open.

## December 23 keyless PersonAgent implementation checkpoint

The implementation for [map-holons #917](https://github.com/evomimic/map-holons/issues/917)
on `917-enhancement-agent-spaces-as2-keyless-personagent-creation`, based on runtime
`87fa2efff386f28f9005e4e377ab06dc51279356`, applies the approved keyless policy
through the existing producer and personal-constitution path. This companion
documentation PR was a draft pending runtime acceptance at that checkpoint;
the completion record above supplies the subsequent merge evidence.

PersonAgent selects `Canonical.NoneRule` in authored/generated/bootstrap/package
artifacts. The producer creates no Key and preserves exact name values and
optional-name absence. The packaged CoreSchema release advances to
`MAP Core Schema-v0.0.13`; exact source dependencies, resources and digests are
regenerated. Earlier development environments are preserved and incompatible;
no retained store is rekeyed, reset or migrated.

Local verification passed: 912 core units, 108 host runtime units, 18 Welcome
units, the schema suite, 52 Sweettest library checks and 9 fixture-authoring
checks, generated-schema/reference/round-trip verification, host/hApp checks,
formatting, the hApp build and Welcome JavaScript syntax validation. The isolated native lifecycle
test passed constitution, repeat-request refusal and two cold restarts with
the same exact Agent/Space/author identities and no import replay. Its first
sandboxed attempt was blocked by socket-binding permissions before provisioning;
the successful run used normal host permissions and a disposable environment.
The focused Agent Spaces integration case passed missing-LastName rejection,
repair with a present empty string, fresh persisted empty/whitespace/padded-name
reads, keyless successors with distinct exact version IDs and continuing lineage,
and unchanged exact Home Space/interior association. It also retains repeat-create
import rejection. The successful run used the repository's standard
`MAP_SWEET_STARTUP_TIMEOUT_SECS=60` and normal host permissions; the upstream
ten-second readiness attempt timed out before schema bootstrap.

Welcome's names-only request remains unchanged. Its obsolete browser nonempty
LastName constraint was removed; the request still always supplies LastName and
omits blank optional form fields. The request boundary preserves explicitly supplied
empty/whitespace strings. Exact tested working-tree provenance is runtime baseline
`87fa2efff386f28f9005e4e377ab06dc51279356` plus implementation-patch SHA-256
`24b67d054d8d505132f452651d485759b03c61dbaf119ef4f8a234c1d9b39c9b`
(tracked implementation changes, excluding the pre-existing package-lock change).

A subsequent full web run found one stale test expecting the former nonempty
LastName restriction. That test was replaced with shipped-page cases for present
empty/whitespace/padded LastName, blank optional-name omission and exact optional-name
whitespace. The corrected full `npm run web:test` run passed 570 tests with one
pre-existing skip, including all 47 packaged Welcome cases. The whole `npm test`
pipeline was not rerun for this test-only correction.

This is the bounded keyless correction. Full AS2, Client Security, historical
sovereign validation, profile enablement and identical-version import reuse
retain their existing owners and acceptance gates. The dated dashboard counts
are unchanged. The forward plan contains remaining work only.

## What the architecture provides

Agents act and participate; HolonSpaces provide environments. A committed BioSocialAgent has exactly one sovereign interior. Acquisition establishes the Agent's HasInterior relationship to an existing HolonSpace, preserving that Space's durable identity. The same Space can function as sovereign I-Space and shared We-Space. Dancers extend authorized agency through the shared runtime.

![AgentSpaces conceptual architecture](evidence/2026-q4/conceptual-architecture.png)

![AgentSpaces ontology](evidence/2026-q4/ontology.png)

TechnicalAgent/SoftwareAgent classification is conceptual, not approved complete type lineage. The TechnicalAgent note records that they have no moral agency and cannot sign MAP Agreements. AgentSpace/I-Space and We-Space are roles, not subclasses. The owning specifications remain authoritative.

## Cumulative capability inventory

| Capability | Design | Runtime | Evidence and remaining boundary |
| --- | --- | --- | --- |
| AS-CAP-01 — Minimal Agent schema & imports | Established | Delivered foundation | Agent → BioSocialAgent → PersonAgent; interior relationships. [Evidence 1](https://github.com/evomimic/map-holons/pull/871) |
| AS-CAP-02 — Stable Space & Commit safety | Established | Delivered foundation | Stable identity, profile schema, atomic outcomes; profile UI separate. [Evidence 1](https://github.com/evomimic/map-holons/pull/910) |
| AS-CAP-03 — Constitution, Open & Navigator | Established | Partial delivery | Packaged engineering flow works; complete AS2 acceptance open. [Evidence 1](https://github.com/evomimic/map-holons/pull/878) [Evidence 2](https://github.com/evomimic/map-holons/pull/880) [Evidence 3](https://github.com/evomimic/map-holons/issues/870) |
| AS-CAP-04 — Trusted lifecycle authorization | Bounded contract established | Partial delivery | Admission checks exist; full CS-L1 assurance remains open. [Evidence 1](https://github.com/evomimic/map-holons/issues/872) |
| AS-CAP-05 — Keyless PersonAgent | Established | Not yet delivered | Accepted NoneRule policy; current producer still uses name-derived key. [Evidence 1](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/schema-src/agent-spaces/schema.tdl) [Evidence 2](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/agent_spaces.rs) |
| AS-CAP-06 — Sovereign continuity & navigation | Established | Partial delivery | Safety/resolution foundations; hybrid activation and full acceptance open. [Evidence 1](https://github.com/evomimic/map-holons/pull/904) [Evidence 2](https://github.com/evomimic/map-holons/pull/910) [Evidence 3](https://github.com/evomimic/map-holons/issues/897) [Evidence 4](https://github.com/evomimic/map-holons/issues/898) |
| AS-CAP-07 — Personal Usages & selection (AS3–AS5) | Core contracts established | Partial delivery | Agent-owned access and retained selection exist; full acceptance/profiling open. [Evidence 1](https://github.com/evomimic/map-holons/pull/880) [Evidence 2](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/dahn/preferences.rs) [Evidence 3](https://github.com/evomimic/map-holons/blob/d7bc24d2c34fe4ce39b565b5405275ed5895d0d7/shared_crates/holons_core/src/dances/visualizer_usage_resolution.rs) |
| AS-CAP-08 — Independent multi-space operation (AS6) | Direction set; gates open | Not yet delivered | Incremental provisioning/Core access/routing plan; no second semantic Space evidence. [Evidence 1](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/agent-spaces/agent-spaces-impl-plan.md) |
| AS-CAP-09 — Personas & shared participation (AS7) | Concepts set; gates open | Not yet delivered | Contextual identity, privacy and participation require further design. [Evidence 1](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/agent-spaces/agent-spaces-design-spec.md) |
| AS-CAP-10 — Collectives & Agreements (AS8) | Concepts set; gates open | Not yet delivered | Collective sovereignty, eligibility and governance remain future capabilities. [Evidence 1](https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/agent-spaces/agent-spaces-design-spec.md) |

Schema/import delivery is bounded to the minimal ontology and then-supported loading path, not every later design decision. Stable-Space delivery covers shared safety mechanisms and profile schema, not full profile presentation or historical-sovereignty acceptance. At the December 20 assessment baseline, keyless PersonAgent remained a delta: the inspected schema selected PersonAgentName.FormatRule and its producer supplied a key. The subsequent keyless implementation is recorded separately below; the approved NoneRule policy is unchanged.

AS3–AS5 are **partial**, not wholly absent: schema and code contain UsageForAgent/HasPersonalVisualizerUsage, preference ownership checks, Agent-rooted access and retained selection. These mechanisms do not establish every isolation, restart, background persistence, scope or profiling acceptance criterion. The older plan baseline describing Visualizer-rooted access is historical and must not be used as the current work queue.

## Dashboard and counting method

![AgentSpaces design and delivery by capability count](evidence/2026-q4/delivery-dashboard.png)

| Assessment | Numerator / denominator | Other rows |
| --- | --- | --- |
| Established core/bounded design contracts | 7 / 10 = **70.0%** | 3 retain design gates |
| Delivered runtime foundations | 2 / 10 = **20.0%** | 4 partial, 4 not yet delivered |
| First personal Space runtime subset | 2 / 6 = **33.3%** | 3 partial, 1 not yet delivered |
| Personal experience runtime subset | 0 / 1 = **0.0%** | 1 partial |
| Social/multi-space runtime subset | 0 / 3 = **0.0%** | 3 not yet delivered |

The same curated ten-row inventory underlies design and runtime. Each row has equal weight; partial delivery earns no completion credit. The three runtime subsets partition that inventory and must not be added as extra rows. Design counts established core/bounded contracts, not closure of every design detail. Runtime counts only delivery within the stated row boundary. Neither percentage estimates effort, schedule, whole-roadmap completion or production readiness. No blended design/runtime percentage is defined. See [machine-readable data](evidence/2026-q4/dashboard-data.json) and [methodology](evidence/2026-q4/counting-methodology.md).

The delivered runtime rows are minimal Agent schema/imports (#871) and stable Space/Commit safety (#910). These acknowledge shared infrastructure as consumed foundations without treating security, validation or evolution as independently completed AgentSpaces subsystems.

## How foundations enable capabilities

![AgentSpaces foundations and capability relationships](evidence/2026-q4/foundations-and-capabilities.png)

The schema describes the Agent/interior association; stable Space identity and atomic Commit support durable acquisition. Client Security, shared validation and evolution constrain valid acquisition and authorized Open. Agent-owned personal state feeds DAHN selection. Additional-Space provisioning consumes independent contexts, authoritative CoreSchema access and explicit routing; it does not wait for AS3–AS5 completion. Additional constitution and actual cross-Space workflows have further authority, reference and governance dependencies.

The social/collective cluster identifies future capabilities and design gates, not a second-Space prerequisite for every shared activity. Arrows express enabling relationships rather than a mandatory serial roadmap. The [artifact index](evidence/2026-q4/README.md) includes prompts, the supplementary register and interpretation notes.

## Archived delivery and engineering records

The following records belong to the December 20 assessment and December 21 archive, not the active work queue. They add implementation context to the capability inventory without adding percentage credit. Use the [pre-closeout snapshot](agent-spaces-impl-plan-history-2026-12-21.md) for the original dated observations, temporary limitations and superseded instructions.

### AS1 schema and configured imports

[PR #871](https://github.com/evomimic/map-holons/pull/871) supplies the minimal non-Core Agent/BioSocialAgent/PersonAgent package, name properties, sovereign descriptors and configured imports. Its [review acceptance](https://github.com/evomimic/map-holons/pull/871#issuecomment-6862640430) records passing CI and conductor coverage for loading, required names, forward/inverse traversal, lineage and repeat-create rejection. Repeat-create rejection is an interim loader limitation, not successful identical-version identity reuse. Key composition and later keyless PersonAgent policy are separate from this bounded schema delivery.

### Archived AS2 engineering checkpoints

The [state-aware Welcome record](agent-spaces-impl-plan-history-2026-12-21.md#as2-delivery-increment-state-aware-packaged-welcome-2026-11-16) and [AS2-P foundation record](agent-spaces-impl-plan-history-2026-12-21.md#as2-p-delivery-bounded-first-space-foundation-2026-11-16) preserve exact revisions, test results, the conductor startup correction and remaining readiness/security limits. Later constitution/Open and Navigator integration is recorded by [#878](https://github.com/evomimic/map-holons/pull/878) and [#880](https://github.com/evomimic/map-holons/pull/880). These are bounded engineering deliveries, not full AS2/CS-L1 acceptance.

The stable-Space/atomic-Commit foundation in [#910](https://github.com/evomimic/map-holons/pull/910) includes the minimal Welcome adapter, optional profile schema and safety mechanisms. The shared resolution foundation is [#904](https://github.com/evomimic/map-holons/pull/904). Their wider integration limits remain as stated in the inventory.

### Other recorded implementation context

The legacy receptor discovery/routing DTO rename to `DeprecatedHolonSpace` is a source-level naming change, not a HolonSpace/aspect wrapper implementation. Its serialized fields, legacy command registrations and discovery behavior remain the checkpoint baseline. Wrapper APIs and receptor retirement require separate future work.

### Constitution implementation boundaries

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

### Local packaged coordinator maintenance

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

### Local Welcome-to-Navigator handoff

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


## Remaining work and ownership

1. **AS2 / #870:** finish currently valid Provision/constitution/Open/fresh-environment choices and supported lifecycle acceptance.
2. **Client Security / #872:** finish supported admission, credential custody, principal binding, durable bootstrap-privilege retirement and authorized Open evidence. Existing packaged debug-profile flow is not full CS-L1 assurance.
3. **Shared validation/evolution:** consume #910's safety and #904's resolution foundation; #897/#898 and shared validation retain coordinated hybrid activation, affected-endpoint and historical continuity acceptance. Preserve no-write rejection, known abort and non-retryable unknown-outcome behavior; general unknown-outcome recovery remains separately deferred.
4. **AS3–AS5 / DAHN:** reuse delivered ownership, access and retained-selection code; close remaining key/scope isolation, background persistence, restart and measured-performance acceptance. Do not recreate shipped mechanisms or claim the whole milestone complete.
5. **AS6 / MS1–MS5:** settle applicable provisioning, CoreSchema/reference and admission gates before implementation; distinguish raw-context precursor evidence from a second semantic Space. Additional sovereign constitution and governed interaction remain separately gated.
6. **AS7–AS8:** settle contextual identity, privacy, participation, collective eligibility and Agreement governance contracts before bounded runtime slices.

Upgrade, DHT migration and incompatible-Space rehabilitation remain separate future design work, not restored AS2 gates. No runtime issue is edited or closed by this archive. The [active implementation plan](agent-spaces-impl-plan.md) contains remaining work only. Archive subsequent deliveries as separately dated closeout records and remove completed items from that plan; preserve this checkpoint and its images as dated evidence.
