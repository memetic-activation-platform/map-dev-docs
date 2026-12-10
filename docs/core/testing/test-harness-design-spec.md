# Test Harness Design Spec

This document is normative for the **dance test** harness: fixture support, execution support, and
the step adders. It does not apply to conductor tests, which use no fixture, no `TestReference`, and
no executor — see the [Conductor Test Framework](conductor-test-spec.md) and the routing rule in the
[Testing Strategy](../map-holons-testing-strategy.md).

---

## What a TestReference Is

A **TestReference** is an immutable fixture-time contract identifying a step's source holon and
expected holon state. It is reusable across steps, but is neither a runtime handle nor a unique
logical-holon identity.

The enclosing `DanceTestStep` carries the operation and step-level expectations; see
[Step Parameters and Expected Outcomes](#step-parameters-and-expected-outcomes).

---

## Structural Overview

A TestReference consists of **two role-specific components**:

    TestReference
      ├─ SourceSnapshot    (execution input)
      └─ ExpectedSnapshot  (execution expectation)

These two components use a shared lifecycle vocabulary but serve **distinct purposes**.

---

## Snapshot Identity

Snapshots are identified by a dedicated alias rather than by the reference itself:

    pub type SnapshotId = TemporaryId;

Both `SourceSnapshot::id()` and `ExpectedSnapshot::id()` derive their `SnapshotId` from the
underlying `TransientReference`'s temporary id. Snapshot lookup maps use `SnapshotId`;
logical-holon maps use `FixtureHolonId`.

---

## Shared Lifecycle Vocabulary

All fixture-time holon intent is expressed using a shared descriptive enum.

    #[derive(Clone, Copy, Debug, Eq, PartialEq, Ord, PartialOrd, Hash)]
    pub enum TestHolonState {
        Transient,
        Staged,
        Saved,
        SavedLookup,
        Abandoned,
        Deleted,
    }

This enum is:

- Descriptive, not behavioral
- Interpreted differently depending on context (source vs expected)
- Used by fixture support and execution support

`SavedLookup` marks a partial saved-holon expectation originating from lookup. It stays partial
through subsequent staging and Commit; see [Saved-Content Comparison Semantics](#saved-content-comparison-semantics).

---

## SourceSnapshot — Execution Input

`SourceSnapshot` identifies the holon an executor should operate on and its intended lifecycle
state. Its snapshot identity locates a recorded runtime handle.

    pub struct SourceSnapshot {
        snapshot: TransientReference,
        state: TestHolonState,
    }

The embedded snapshot is immutable. When authoring a later step, adders select a new source from
the logical holon's current fixture head; they do not redirect an existing token.

---

## ExpectedSnapshot — Execution Expectation

`ExpectedSnapshot` describes the expected holon content and lifecycle state after execution.

    pub struct ExpectedSnapshot {
        snapshot: TransientReference,
        state: TestHolonState,
    }

The snapshot is always present and remains an immutable historical expectation. For `Deleted`,
it conveys identity only; its content must not be compared.

Its identity also locates recorded results through `ResolveBy::Expected`. Fixture-time chaining
and relationship construction instead follow the logical holon's current head; see
[Head Selection](#head-selection-where-it-actually-lives).

---

## TestReference — Combined Contract

    pub struct TestReference {
        source: SourceSnapshot,
        expected: ExpectedSnapshot,
    }

Both fields are private. `TestReference::new` is crate-internal, and `FixtureHolons` owns token
minting by harness convention. TestCase authors pass opaque tokens to adders; harness code
reads the halves through snapshot, identity, and reference accessors.

---

## Tight Chaining Rule (Essential Invariant)

The design enforces **tight chaining**:

> The ExpectedSnapshot produced by step *N* is the conceptual SourceSnapshot for step *N+1*.

This chaining is fixture-time and intent-based.

In Rust terms, this is supported by an explicit conversion:

    impl ExpectedSnapshot {
        pub fn as_source(&self) -> SourceSnapshot {
            SourceSnapshot::new(self.snapshot.clone(), self.state)
        }
    }

`as_source` is total — it never panics, and it does not itself decide whether a `Deleted`
expectation is a usable source. That decision belongs to `FixtureHolon`; see
[Deleted Heads and Source Fallback](#deleted-heads-and-source-fallback).

---

## Fixture-Time Head Advancement (Commit Semantics)

Commit advances fixture heads internally. Authors keep using their existing tokens; later adders
follow the logical holon's current head rather than copying a stale embedded snapshot.
[Commit Semantics](#commit-semantics-fixture-time) defines the result tokens and advancement rules.

## Why FixtureHolons Exist

Snapshots describe step-level holon intent. `FixtureHolons` separately tracks which snapshots
belong to the same logical holon and which snapshot is its current head.

---

## FixtureHolon — Logical Holon Identity (Fixture-Time)

A **FixtureHolon** is the mutable fixture-time representation of one logical holon across steps.
It owns lifecycle state and head selection and is internal to fixture support.

### Rust Structure

    #[derive(Clone, Debug)]
    pub struct FixtureHolon {
        head_snapshot: ExpectedSnapshot,
        last_live_snapshot: ExpectedSnapshot,
        pub staging_source: StagingSource,
        pub saved_identity: Option<SavedIdentity>,
    }

Logical identity is the **map key**, not a field: `FixtureHolonId` is a `Uuid` newtype under which
`FixtureHolons` stores the entry. Lifecycle state is likewise **derived**, not stored — `state()`
returns `head_snapshot.state()`.

    pub enum StagingSource {
        NewRoot,
        Version { source: FixtureHolonId },
    }

    pub enum SavedIdentity {
        OwnNode,
        AliasOf(FixtureHolonId),
    }

---

### Field Semantics

- `head_snapshot` is the current expected content and lifecycle state, advanced by adders and Commit.
- `last_live_snapshot` supplies the source when the head is `Deleted`.
- `staging_source` records what staging established: `NewRoot` for a create or independent clone,
  or `Version` naming the saved logical holon used as the source. It validates declarations;
  it must never infer an update's disposition from fixture mutations.
- `saved_identity` is initially `None`. Commit records `OwnNode` for a newly persisted node or
  `AliasOf(source)` when an unchanged or graph-only update reuses the source node.

Typical progressions are `Transient` → `Staged` → `Saved`, `Saved` → `Deleted`, and
`Staged` → `Abandoned`. Staging from a saved version creates a separate logical candidate;
a partial lookup source produces a candidate whose committed expectation remains `SavedLookup`.

### Deleted Heads and Source Fallback

A deleted holon remains a legitimate source for later steps, including delete-after-delete.
`FixtureHolon` selects the last live snapshot through `resolve_snapshot_as_source`; adders must
not duplicate this fallback:

    fn resolve_snapshot_as_source(&self) -> SourceSnapshot {
        if self.head_snapshot.state() == TestHolonState::Deleted {
            self.last_live_snapshot.as_source()
        } else {
            self.head_snapshot.as_source()
        }
    }

---

## FixtureHolons — Fixture-Time Registry

`FixtureHolons` is the **sole authority** for logical fixture holons, token minting, head
advancement, and snapshot-to-holon interpretation: no adder or executor mints a token or advances
a head itself. It is neither a runtime registry nor an execution cache and is not exposed to
executors. It validates fixture contracts; runtime semantic validation and execution assertions
belong to the execution phase.

### Rust Structure

    pub struct FixtureHolons {
        fixture_context: Arc<TransactionContext>,
        pub tokens: Vec<TestReference>,
        pub holons: BTreeMap<FixtureHolonId, FixtureHolon>,
        pub snapshot_to_fixture_holon: BTreeMap<SnapshotId, FixtureHolonId>,
    }

`FixtureHolons::new(context)` binds the registry to its fixture transaction.
`copy_fixture_snapshot` clones transient snapshots into that transaction, preserving incomplete
or undescribed content for later validation without weakening saved-holon clone semantics.

### Field Semantics

- `tokens` is the append-only ledger of authored step tokens, used for diagnostics and executor
  coordination. It excludes Commit result tokens (fresh snapshots registered by head advancement)
  and head relabelings (tokens reusing an existing snapshot).
- `holons` maps each logical `FixtureHolonId` to its current fixture representation.
- `snapshot_to_fixture_holon` maps registered historical snapshot identities to their owners,
  keeping older tokens usable after head advancement.

---

## Head Selection — Where It Actually Lives

Fixture-time head selection belongs to `FixtureHolons`:

1. Read the token's **expected** `SnapshotId`.
2. Find its owner through `snapshot_to_fixture_holon`.
3. Select that logical holon's current head.

The expected half identifies the holon produced by the step. For a staged version or clone,
the source half identifies the original holon, so following it would select the wrong owner.

For the next operation's source, `resolve_snapshot_as_source` converts the head, substituting
the last live snapshot if deleted. For a relationship target, the adder embeds the current head
in the new expected graph.

Execution-time resolution instead selects a token half through `ResolveBy` and looks up its
recorded runtime handle in `ExecutionHolons`: ordinary inputs use `Source`; relationship targets,
Commit declarations, and rejected-candidate assertions use `Expected`.

---

## Commit Semantics (Fixture-Time)

Commit expectations declare each candidate's persistence disposition. The harness checks these
against independently observed runtime behavior; neither side may be inferred from the other.

### Declared Dispositions

Each live candidate in an expected `Complete` attempt declares one
`ExpectedDisposition`:

| Disposition | Persistence intent | Resulting identity |
| --- | --- | --- |
| `NewRoot` | A create or an independent clone writes a new node | New, with no inherited lineage |
| `NoAction` | An unchanged update writes nothing | None; after `Complete`, later steps resolve to the saved source |
| `GraphOnly` | Graph changes are anchored to the existing node | The saved source's identity, lineage untouched |
| `NewVersion` | A version-producing update writes a new node version | New, with the staging source as its single predecessor |

Fixture mutations never rewrite declarations. A property write promotes a graph-only candidate
to a new version; a stale `GraphOnly` declaration must fail as a disposition mismatch.

Authors declare successful publication through `ExpectedCommitCandidate`: one live candidate’s
disposition. Failure diagnostics and outcome evidence are asserted separately from disposition.
The former `ExpectedRetryParticipant` model for committed entries with unfinished relationships
is superseded: confirmed rollback leaves no published prefix to resume. These are intended
semantics; historical partial-persistence coverage does not establish conformance to this contract.

The create-only convenience derives `NewRoot` when staging established only new roots.
Any saved-version staging provenance requires explicit declarations and otherwise fails at
authoring time.

### Commit Responsibilities

For an expected `Rejected` Commit — and for an attempt expected to fail at the command level — the
adder takes no declarations, mints no result tokens, and leaves fixture heads unchanged;
`VerifyCommitRejection` checks the retained candidates separately.

Otherwise `commit` validates the whole expectation set **before advancing anything**, so a
rejected expectation leaves fixture state untouched:

1. Every live, non-abandoned `Staged` head is declared exactly once
2. Each declared disposition is compatible with the candidate's `staging_source`
3. Distinct non-abandoned candidates do not share one exact saved staging source; repeated
   staging reuses its candidate, and explicit abandonment releases that source registration

It prepares declarations in **author order** for deterministic results and diagnostics. For each
candidate that advances:

1. Clones the candidate's head snapshot, leaving the original untouched
2. Authors the expected persisted lineage from the declared disposition
3. Mints one result TestReference — **including for `NoAction` under `Complete`**
4. Advances `FixtureHolon.head_snapshot` to the result snapshot and records `saved_identity`

Head advancement and result-token behavior are attempt-specific:

| Candidate/workset | Expected outcome | Head after attempt | Result token |
| --- | --- | --- | --- |
| `NewRoot`, `GraphOnly`, `NewVersion` | `Complete` | Advances to persisted expectation | Minted and bound to saved result |
| `NoAction` | `Complete` | Advances to saved-source expectation | Minted and bound to saved source |
| Any candidate | `Rejected`, known-not-executed or confirmed rollback | Pre-attempt heads unchanged | None |
| Any candidate | Unknown publication | Pre-attempt heads retained as attempted work; transaction becomes `OutcomeUnknown` | None; publication is not inferred |

After confirmed rollback, retry the original host candidates with a fresh attempt expectation set;
no failed-call candidate advances to a saved head. Commit tokens remain internal; authors keep
using prior tokens. Preparation leaves existing tokens/source snapshots untouched. Unknown
publication is non-retryable in that transaction; inspection and explicit disposal remain possible.

The result's state is `Saved`, except that a candidate staged from a partial `SavedLookup` source
remains `SavedLookup`, so a stub never becomes a supposedly complete saved-content snapshot.

### Staged Content and Expected Persisted Content Are Distinct

Staging a new version or an independent clone clears copied predecessor lineage, matching the
runtime staging surface. Commit then authors the difference between staged content and the
expected persisted snapshot:

- `NewRoot` — no inherited lineage; an independent clone has neither predecessor nor successor
- `NewVersion` — exactly the saved source used for staging becomes the predecessor
- `NoAction` and `GraphOnly` — the source version's existing predecessor is retained untouched

For A → B, reusing B preserves its predecessor A; producing C from B gives C predecessor B.
These changes apply to fresh result snapshots, never to the saved source.

### Node Ownership and Aliasing

A `NoAction` or `GraphOnly` result realizes a node another logical holon owns. Several `Saved`
heads may therefore realize one persisted node, and `count_saved()` counts only non-deleted
`OwnNode` heads. Comparing multiple saved snapshots against one reused node is sound only because
graph-only mutations are non-definitional by construction; saved-content comparison ignores
non-definitional edges, so the aliased snapshots cannot disagree about the content it checks.

### Correspondence at Execution

The executor retains staged handles across dispatch and matches saved results by **committed
identity**, never by key: versions may share a key. Each saved result must have exactly one
claimant; unmatched, duplicated, or ambiguous correspondence fails clearly. Observed dispositions
come from staged state, recorded source identity, and saved-result membership.

Declared-versus-observed mismatches precede saved-count and snapshot assertions. A `NoAction`
result consumes no saved entry; under `Complete`, its token binds directly to the recorded saved source.

### Bounded Persisted Verification at Commit

Graph scenarios opt in with `test_case.verify_committed_workset = true` during authoring.
This keeps the additional persistence checks explicit and leaves unrelated structural or
specialized cases unchanged. The setting follows the case into isolated probe segments and
requires no separate verification step.

Commit freezes the saved staging source and the before/after relationship memberships from
fixture snapshots. Successful add/remove/replacement steps also retain their explicit intent:
a removal from a partial SavedLookup stub must not disappear merely because that stub omitted
the original member. Member tokens are frozen at authoring time; runtime correspondence supplies
saved identities, never expected content or a replacement version selected by key.

On Complete, the shared executor verifies fresh persisted memberships for the named fixture
relationships and exact predecessor/successor collections for the declared sources and results.
NewRoot results have no inherited lineage; NewVersion results have exactly the staging source
as predecessor; NoAction and GraphOnly preserve the source lineage. Distinct candidates from
one exact saved source reject before writes, even if their deltas appear compatible. Preserve
existing saved aliases for observation; aliasing is not permission for same-source composition.

Verified membership expectations are retained by exact saved identity within the fixture, including
aliases and historical versions. Later attempts compose declared edits from those expectations;
they do not resnapshot fixture-owned graph contents to reconstruct intent. Unknown named
memberships, including those omitted by SavedLookup snapshots, require a bounded initial preservation observation.
These observations preserve undeclared existing members, never discover expected mutations.
Confirmed rollback retains the original baselines and fixture intentions, including NoAction
candidates, without advancing any persisted expectation. Verify unchanged stored facts through
fresh observers and bounded source-chain probes where needed; do not infer rollback from an
error status alone. Unknown outcomes establish neither publication nor absence of writes.

Inverse checks use exact paired source/target versions and occurrence identities. On shared
external targets, inspect only the fixture's known contributors. Retain exact historical inverse
evidence across commits, then independently test whole-lineage selection and exact-membership
intersection. A successor starts empty for the incoming relationship names known on its source.
Verify that ownership index occurrences are excluded from semantic membership and that a missing
selected occurrence never falls back to an older related version.

Verification observers use RequireFresh through the reference layer and are archived without
changing the active Commit/retry transaction. Repeated reads of a named collection share one
observation within a phase. These checks request neither saved-root nor schema-instance enumeration.
Standalone persisted graph assertions remain available for explicit assertions beyond this scope;
Commit scenarios do not need to repeat these shared guarantees in a separate graph step.

### Operational Errors

Semantic Rejected findings are returned normally with staged work. A persistence abort instead
travels through the actual outer error channel: assert the versioned MAP abort payload, underlying
HolonError and optional candidate temporary identity. Do not require newly appended guest
StagedHolon.errors or guest Committed markers to survive rollback. A diagnostic without a single
candidate is valid for orchestration-level failure. The [classification contract](../transactions/transactions-design-spec.md#confirmed-rollback-and-error-classification)
distinguishes known-not-executed, verified MAP abort and unknown publication; generic conductor
error text is not rollback proof. Final-validation rollback may be independently observed even
when the host cannot classify its wire error as confirmed rollback.

The previous successful Incomplete response, per-candidate appended-error accounting and
relationship-only retry participant rules are superseded target behavior. Historical delivery
reports describe the old implementation, not acceptance for the atomic contract.

#### Worked Retry Example

1. Stage unchanged update U and new create C. Save the pre-attempt fixture expectations.
2. Trigger a relationship failure after provisional node creation. Expect a recognized outer MAP
   abort; bounded fresh observations must prove no node/link/index prefix persisted. U and C
   keep their pre-attempt heads, with no result tokens or provisional guest saved mappings.
3. Correct the triggering condition through the supported host/test setup. Declare U as NoAction
   and C as NewRoot again and expect Complete. U binds to its saved source; C binds to its newly
   published identity. Neither is an ExpectedRetryParticipant from the aborted call.

For LoadHolons, rerun prepared input with the same designated Space after confirmed rollback;
do not require transport of a guest pre-persistence Nursery snapshot. Guest-local temporary IDs
may differ between unpublished attempts.

### Atomic and Unknown Outcomes

A failure during either persistence pass must abort the full local write set. Cover failures
before and after provisional node/link effects, paired forward/inverse work, indexes and final
conductor validation. Do not classify an unfinished candidate as NoAction, mint saved result
tokens for a failed attempt, or claim that status alone proves no writes.

Test loss/unusable responses and Tauri/host panic or cancellation after possible dispatch
separately. A surviving host transaction enters OutcomeUnknown: no retry or durable mutation,
inspection/disposal allowed. Known-not-executed and verified MAP aborts retain their distinct
behavior. Tests must not manufacture confirmed rollback from generic transport errors or assume
that an in-memory state survives process death. Unknown-outcome recovery remains open and
follow-on design is deferred; a passing non-retryability check does not close that concern.

---

## Step Parameters and Expected Outcomes

`DanceTestStep` carries operation parameters and expectations beyond the token's source and
expected snapshot: command errors, Commit status, dispositions, operational errors, and
persisted-graph subjects. Expected failure is a step outcome, not a holon lifecycle state;
a matching failure is a successful test outcome and execution continues.

---

## Saved-Content Comparison Semantics

`MatchSavedContent` compares saved roots by:

1. essential holon content
2. exact definitional relationship presence/member agreement

Implications:

- non-definitional persisted edges, including commit-generated inverse
  SmartLinks, are intentionally ignored by saved-content equality
- definitional relationship members are matched by saved holon identity where
  the harness has recorded the committed realization
- each saved fixture holon is still compared independently as its own root, so
  nested member content is not recursively revalidated from every relationship
  occurrence

Because Commit authors the expected lineage of a version-producing result, saved-content
comparison applies after a version-producing Commit as well as after a create.

Saved-lookup stubs remain a harness-specific special case for holons created
outside the fixture ledger. A stub is matched by key only and is excluded from saved-content
comparison, so a partial snapshot is never treated as complete.

Direct persisted-graph assertions cover materialized inverses, non-definitional changes,
duplicate suppression, and exact target collections for lineage and other named relationships.
Per-target occurrence checks cannot reject undeclared extra targets; exact collections reject
extra or duplicate members. Exact checks require all expected members to be known, so use
partial checks for shared inverse collections unless all contributing sources are known,
as in an isolated runtime. These checks read fresh persisted relationships and remain separate
from saved-content equality, which covers essential content and definitional membership.
