# Proxy Holons — Design Baseline

**Status:** Target design for a future external-reference capability. Runtime representation,
schema declarations, persistence integration and protocol details remain open. This document
does not claim that external resolution or proxy persistence is implemented.

## 1. Purpose and authority

A **Proxy Holon** is a locally stewarded representation of a holon whose authoritative Home
Space is elsewhere. The remote referent retains its Home Space and stewardship. Fetching,
caching, recognizing or persistently referencing it does not transfer that stewardship.

The local representation provides a place to retain the external identity and its access
context, and, when needed, a locally saved endpoint for the local graph. This design applies
to HolonSpaces generally; sovereign acquisition is not a prerequisite for the reference model.

The [shared-objects architecture](../architecture/holons-shared-objects-layer-design-spec.md)
and [layered representation design](../architecture/holon-layered-representation-design-spec.md)
own reference ergonomics and lifecycle boundaries.
[Holon Evolution](../architecture/holon-evolution-design-spec.md) owns exact-version versus
explicit lineage selection. [Transactions](../transactions/transactions-design-spec.md) and
[relationship persistence](../transactions/relationship-persistence-design-spec.md) own
staging, local publication, rollback and interruption behavior. The
[TrustChannel specification](../agent-spaces/trust-channel-design-spec.md) and
[Agent Spaces disclosure contract](../agent-spaces/agent-spaces-design-spec.md#73-disclosure-and-trustchannels)
own authorized exchange. Those scoped contracts govern their respective concerns here.

## 2. Separate the referent, cached state and durable endpoint

Three roles must remain distinct:

| Role | Identity and responsibility |
| --- | --- |
| External referent | Authoritative holon in its Home Space, addressed through an external access context. |
| Cached representation | Disposable local runtime state obtained under a particular TrustChannel and authorization context. Its existence does not imply local persistence. |
| Persisted Proxy Holon | Locally stewarded holon with its own local persistent identity, used as an endpoint for persistent local relationships. It retains the binding to the external referent. |

A remote referent can already be saved while its local representation has never been
persisted. A local proxy identity and the external identity identify different things.

A persistent endpoint may be called a *Space Mirror* in other design material. That term
denotes the durable local role; it does not decide whether a cache entry and the persisted
endpoint share a runtime type. Their concrete type and naming reconciliation remains open.

## 3. Identity is contextual to the access route

The same remote holon reached through different TrustChannels has distinct local access
contexts. Those contexts may expose different properties, relationship targets and permissions.
The reference layer must preserve that provenance rather than deduplicate across channels merely
because two remote identifiers appear equal.

Within a channel context, the remote identifier is interpreted by the external steward. It
need not be a globally meaningful identifier or a copy of the remote store's internal ID.
A channel that exposes several remote stewards must retain enough routing context to distinguish
them. The exact external-ID encoding and canonical deduplication key remain open.

A partitioned cache may express the context structurally:

    Channel A / remote context:
        remote identifier -> authorized cached representation

    Channel B / remote context:
        remote identifier -> independently authorized cached representation

This is an illustrative namespace model, not a prescribed cache topology or serialization shape.
A resolvable identifier does not grant permission to read or disclose its target.

### 3.1 Durable binding and reuse across Modules

A durable proxy retains a local path to its TrustChannel/access context and an opaque
identifier meaningful to the remote steward. That local path is a holonic access relationship,
not an embedded network endpoint. The proxy's own local identity remains separate from both
parts of the external binding.

The remote identifier is passed unchanged to the receiving resolver. The receiver decides its
meaning; it may be an internal identifier or an alias scoped to the Agreement. Using a remote
`LocalId` is a possible initial resolver choice, not a selected wire contract or a guarantee
that all channels expose native IDs. An identifier alone need not communicate exact-version
selection; the complete reference contract must preserve it.

Canonical reuse is scoped to the referencing Space and complete access binding, rather than
to each Module that happens to use the proxy. For example, sources in two Modules may share a
saved proxy when they use the same admitted binding. A pair of channel and opaque identifier
is sufficient only if that namespace also unambiguously determines the remote steward and
selected referent. Its exact encoding and concurrent uniqueness protocol remain open.

A separate Module-local Mirror is not required as an intermediate hop for the reference model.
Whether packaging needs an additional dependency or release representation remains a
[Module-design question](../../not-yet-integrated/modules-architecture-reconciliation.md#7-design-tensions-requiring-explicit-decisions).
That exploratory concept does not add a runtime Module type or replace the accepted
EvolutionaryUnit and reference contracts.

## 4. Resolution stays in the Reference Layer

Callers use bound references and the established readable-reference operations. They do not
perform remote storage reads or implement a parallel external-only access API.

Transient, staged and saved reference phases retain their existing lifecycle responsibilities.
An access handle to an externally saved referent does not require the local proxy endpoint to
have been saved already. Conversely, a disposable cache entry does not become a
`TransientReference` merely because it is not persisted locally. Exact handle and identity
representations must be reconciled with the current Reference Layer before implementation.

When permitted state is available in the appropriate cache or projection, reads may use it.
A cache miss requiring remote materialization goes through the applicable external context and
TrustChannel. Properties and relationships exposed to the caller remain limited by that
context's authorization and disclosure rules. The concrete resolution and capsule APIs remain
with their owning designs.

A remote query may return access to already saved external holons without persisting local
proxies. This does not restrict all MAP queries to saved inputs or replace the query engine's
existing transient and staged result contracts.

### 4.1 TrustChannel-mediated remote retrieval

For a permitted operation that needs remote state, the reference layer retains the external
binding, requested operation, exact-reference information and any explicit selection context.
It submits the request through the applicable TrustChannel using the owning Dance Capsule
contract. The proxy does not supply a second transport stack or bypass that boundary.

The receiving Space interprets the opaque identifier in the authorized context, performs the
permitted operation, and returns only the allowed result. The local Reference Layer exposes
that result through its established readable-reference and projection operations.

This path must also support a non-persistent read: resolving external state does not first
require saving a local proxy endpoint. A persisted endpoint is needed for durable local graph
use under §6, not as a prerequisite for discovery or query. Exact Dance names, capsule fields,
dispatch APIs, error outcomes and transport mechanisms remain integration decisions.

## 5. Materialization and authorization

Remote state may be materialized lazily. Encountering an identifier need not fetch the entire
remote holon, and a successful read need not create a durable local proxy.

Content for one exact immutable remote version does not change when a successor is published.
That permits reuse of cached content under its applicable access context; it does not make
authorization permanent. Reusing cached bytes must not bypass current permission, revocation,
recognition or outbound-disclosure requirements.

The TrustChannel owns the exchange boundary. The proxy must not implement a competing
recognition or authorization policy. The durable binding, fetched state and any recognition
evidence need separate lifetime and provenance rules. Their exact fields and reuse policy
remain open, including behavior after authorization changes.

### 5.1 Agreement context and authorized projections

The Agreement and its referenced TypeDescriptors define the semantic contract for the
authorized exchange. A receiver does not infer permission to fetch every native property or
inspect the remote steward's private ontology. Normal reference-layer projection behavior
also applies to remotely obtained state; no external-only property API is required.

A response may materialize the complete authorized projection when the operation requests it.
This does not require every dereference to eagerly fetch all authorized properties. Fetch
granularity, partial-state completion and reuse remain subject to the lazy materialization
and projection contracts.

An Agreement successor is a different immutable Agreement version. State fetched under one
Agreement context must not be silently reused as though it were authorized by another.
Cache provenance must preserve the governing context and prevent cross-channel or
cross-Agreement disclosure. Separate physical caches are one possible implementation, not a
settled topology. Publication of a successor, revocation and retained access still need the
explicit authorization/reuse rules listed in §9.

Negotiating shared vocabulary through Promise Weave and implementing ontology mappings belong
to their owning future capabilities. A proxy neither negotiates a new ontology nor performs
an implicit mapping merely because it can resolve a reference.

## 6. Persistent local relationships

A persistent local relationship to an external referent uses a locally saved proxy endpoint.
The external referent remains remote; the local endpoint carries the external binding.

Conceptually:

    Before durable use:
        external access context + remote identifier
            -> cached representation, if materialized

    On durable use:
        local source -> local Proxy Holon
                            -> external binding -> remote referent

The first persistent relationship and any newly required proxy must be staged and published
through the ordinary TransactionContext, Reference Layer and Commit path. The local publication
must not leave a saved relationship whose required local endpoint was never saved. This consumes
the existing local atomic-publication and rollback contract; it promises no distributed
transaction with the remote Home Space.

Several relationships in one transaction using the same canonical external binding should reuse
one staged proxy. An existing saved proxy for that binding should be reusable. Different
TrustChannels must not be silently coalesced. Concurrent creation, uniqueness and retry behavior
require a concrete protocol before implementation.

The required preparation is to express the durable relationship using an admitted local staged
or saved endpoint before publication. The exact normalization point, identity substitution and
deduplication mechanism are unresolved. They must integrate with the existing publication
workset and validation path rather than assume a separate "save nodes, then links" algorithm,
perform hidden remote writes, or add a second Commit surface.

## 7. Versions and source semantics

Local and external relationships follow the same exact-reference and source-version semantics.
Publishing a remote successor must not silently retarget a local relationship or overwrite the
cached content of its selected immutable version.

When a caller needs lineage selection, it uses the established explicit lineage-resolution
contract. A proxy does not invent a second latest-version policy or reintroduce retired
Lineage-bound authored relationships. The external binding must preserve enough information
to distinguish the selected exact referent from its lineage and access route; its encoding
remains open.

Adopting another exact remote version requires an explicit local operation. If that changes a
definitional relationship, the ordinary source-version rule applies: publish a source successor
where permitted. Non-definitional changes remain subject to ordinary relationship constraints,
lifecycle admission and authority. Non-versionable source types receive no proxy-specific
exception.

## 8. Inverses stop at the Space boundary

The local Space may maintain the descriptor-defined inverse between a local source and its
locally persisted proxy through its ordinary relationship machinery.

That local relationship does not implicitly author an inverse on the authoritative remote
referent. Any remote relationship change requires a separately authorized remote operation
accepted by the remote Space. The local Commit does not promise that such an operation has
happened or participate in distributed atomic publication.

The request, acceptance, rejection, retry and evidence model for an explicitly requested remote
relationship remains open. Access through one TrustChannel must not confer another channel's
permissions or reveal downstream identifiers and topology beyond applicable disclosure rules.

### 8.1 Chained references and disclosure

If Space S1 accesses S2 while S2 accesses S3, the two relationships retain their own authority.
S2 may disclose information derived from S3 only when the S2–S3 Agreement allows that onward
use and the S1–S2 Agreement allows the response. Permission to invoke a Dance does not
automatically authorize disclosure of every datum used in its result.

Receiving information from S3 through S2 does not establish a directly usable S1–S3 reference,
create a TrustChannel, or grant S1 S2's access rights. Direct S1–S3 access requires its own
admitted route and authorization. Mediated and direct access can coexist under their respective
contracts; the proxy model prescribes neither a mandatory relay nor automatic direct access.

Forwarded identifiers, reference provenance, relay mechanics and evidence of authorized
disclosure remain open protocol questions. They must preserve Agreement boundaries and avoid
revealing private native identifiers or relationship topology without authorization.

## 9. Remaining design decisions

| Decision | Required boundary |
| --- | --- |
| Runtime state and type names | Define the cache representation versus persisted endpoint, and reconcile Proxy Holon/Space Mirror terminology without conflating local and external identities. |
| External identity and deduplication | Specify channel/steward/remote-object identity, exact-version addressing, opaque aliases and Space-scoped reuse across Modules, including concurrent transactions. A remote LocalId is only a candidate initial resolver input. |
| Durable state versus runtime metadata | Decide where the external binding, materialized state, retrieval status and recognition evidence live. |
| Recognition lifecycle | Specify unresolved, fetched, accepted/rejected and expired evidence behavior through the owning recognition/TrustChannel design. |
| Authorization and cached content | Define use, traversal, revalidation and disclosure after permission changes or revocation. Immutable content alone grants no continuing access. |
| Publication preparation | Define how external targets obtain local staged/saved endpoints, when identities are substituted, and how ordinary validation, atomic Commit and retries consume that work. |
| Version adoption | Define how a different exact remote version is represented locally while retaining historical references and explicit lineage selection. |
| Explicit remote inverse operations | Define separately authorized requests, outcomes and retained evidence; no automatic cross-Space inverse publication. |
| Cache ownership and topology | Decide context ownership, routing, retention, eviction, partial-state completion and authorized projection reuse without cross-channel or cross-Agreement data leakage. |
| Forwarded references | Define identifier/provenance representation, admitted direct or mediated routes, and onward-disclosure evidence without inheriting another Space's authority. |
| Module packaging | Decide any additional Module-local Mirror, export/dependency representation and release binding in the owning exploratory design; shared Space-scoped proxy reuse is independent of that packaging. |
| Vocabulary negotiation and mapping | Preserve the Agreement's shared TypeDescriptor contract; Promise Weave negotiation and ontology-mapping mechanisms remain separate future work. |
| Persistence visibility | Specify the proxy's storage, validation, replication and privacy surface; do not infer a source-chain-only, DHT-shared or agent-private placement. |
| Retention and deletion | Define reclamation, deletion constraints, reconstruction and any retained evidence when the last local relationship disappears. |
| Descriptor references | Reuse descriptor identity and conformance contracts; content equivalence must not erase access provenance or authorize sharing. No new descriptor artifact or descriptor-dependent PVL rule is introduced here. |

These decisions are prerequisites for concrete schema and runtime contracts. They do not relax
the one-Home-Space invariant, authorize copying remote stewardship, or expand the initial local
Agent Spaces deployment into a claim of implemented cross-Space resolution.
