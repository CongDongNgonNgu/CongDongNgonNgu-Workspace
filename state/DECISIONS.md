# Architecture & Product Decisions

## DEC-038 — Dependency-led post-Phase-19 V2 roadmap (planning only)

**Date:** 2026-10-07. **Status:** ACCEPTED_FOR_PLANNING_ONLY.

**Context:** Phase 19 discovery and the separately authorized bounded vi/en
shell/Library implementation are DONE. Owner authorizes a future V2 roadmap,
explicitly forbids starting any new phase, and retains portfolio deferrals.

**Decision:** [V2 roadmap](../docs/V2-ROADMAP.md) is forward planning authority.
Recommend independent group/retrieval experiments (20/21), gated bounded product
promotions (22/23), then a distinct onboarding/exchange localization journey (24).
Priority order is separate from actual technical dependencies. All are PLANNED;
each execution requires new explicit owner authorization. Do not repeat LNG-19-006.

**Consequences:** Preserve closed discovery/history and current production controls.
No application branch/task, telemetry, data collection, deployment or provider action
is authorized. Speech/economy/native/ML re-entry is conditional on defined evidence
and approvals. Integrate Workspace planning, then STOP awaiting owner selection.

Append durable decisions; do not silently rewrite history.

## DEC-037 — Exact Frontend PR #27 production authorization

Accepted 2026-10-07: the human owner explicitly issued
`AUTHORIZE_MERGE_FRONTEND_PR_27_AND_VERCEL_PRODUCTION_DEPLOYMENT=YES`
after reviewing the prepared [LNG-19-006 initiative](../initiatives/LNG-19-006-MULTILINGUAL-UI/README.md).
This satisfies DEC-036's production gate only for PR #27 and candidate
`ed681f034a925c62e91dfed60ca36571f083adc3`. Merge/deployment observation,
read-only public smoke, existing monitoring verification, evidence and normal
branch cleanup are in scope. It grants no Backend/env/DB/migration/provider,
payment/telemetry, rollback deployment, unrelated initiative or Phase 20 authority.
Actual integration and acceptance are recorded in the initiative evidence.

## DEC-036 — Owner-approved bounded multilingual UI implementation

Accepted 2026-10-06: explicit IMPLEMENT_LNG_19_006=YES authorizes the separate
[implementation initiative](../initiatives/LNG-19-006-MULTILINGUAL-UI/README.md)
with vi/en, browser-only preference and shell/public Library scope. Phase 19
discovery remains DONE; this is not Phase 20. Use typed internal catalogs/context
and native Intl instead of adding a localization dependency for two locales.
Vietnamese is default/fallback; resource content/learning languages/API/routes,
auth and disabled payment are preserved. English human copy review is not yet
performed and is distinct from technical acceptance. Read-only Vercel production
settings confirm main merge triggers deployment: complete safe implementation,
PR/CI/runtime/evidence first, then require exact Frontend production merge
authorization. No production mutation is authorized by this decision.

## DEC-024 - Phase 10E bounded reputation reconciliation

Accepted for Phase 10E / LNG-10-008 on 2026-09-30. Reconciliation is a pure,
bounded, deterministic report over supplied ledger, derived-projection and
rule facts. It verifies idempotency and duplicate source identities,
append-only reversal links, derived XP/reputation balances, expected rewards,
timezone-aware streaks, badge and contributor-level projections, anti-farming
decisions and the owner Passport projection.

The report exposes only bounded issue codes and sanitized entry/source
references. It never repairs, persists, rewrites or deletes data; repair
status is explicitly `NOT_APPLIED` and `mutationApplied` is always false.
Rule versions remain explicit: `learning-xp-v1`, `community-reputation-v1`,
`community-gamification-v1` and `community-antifarming-v1`. The Phase 10A
`0012_phase10_reputation_ledger` migration remains unchanged; no additional
migration, database write, provider call or deployment is authorized by
10E. Full evidence is recorded in the Phase 10 handoff.

## DEC-023 — Phase 10D Passport and profile progress projection

Accepted for Phase 10D on 2026-09-30. The owner Passport may compose the
existing language profile with server projections for Learning XP and
Community Reputation, while public profiles remain identity/language views
without private progress. The backend is the sole authority for XP,
reputation, streaks, levels, thresholds, badge status and reversals.

The owner-only `GET /api/v1/reputation/progress` contract intentionally
projects only presentation-safe reputation data. It excludes ledger rows,
evidence source identifiers, rule versions, source types and internal ledger
summaries. The frontend does not calculate gamification values; it renders
server facts and handles loading, refresh, error, unauthorized, empty/new
learner, reversed badge and offline-adjacent states. Finite badge criteria
remain inspectable without exposing moderation or private audit data.

No schema change, migration, test database mutation, production database
mutation, provider call or deployment is part of Phase 10D. Stitch references
and browser evidence are recorded in
`docs/DEC-023-PHASE-10D-PASSPORT-PROGRESS-UI.md`.

## DEC-022 — Phase 10C badges, contributor levels and anti-farming

Accepted for Phase 10C on 2026-09-30. See
`docs/DEC-022-PHASE-10-BADGES-LEVELS-ANTI-FARMING.md` for the finite badge
criteria, versioned contributor-level thresholds, reversal behavior and the
server-fact-only V1 anti-farming boundary. No Phase 10C migration or mutable
badge/level projection is authorized.

## DEC-001 — Product identity
**Status:** Accepted. CongDongNgonNgu is an independent Global Language Community, not a language-themed EduAI clone.

## DEC-002 — Repository model
**Status:** Accepted. Frontend, Backend and Workspace remain separate repositories; EduAI repos are technical references only.

## DEC-003 — UI design workflow
**Status:** Accepted. Substantial UI work must use Stitch through MCP before implementation and be reviewed for originality, mobile behavior and accessibility.

## DEC-004 — Initial languages
**Status:** Accepted. Launch planning targets Vietnamese, English, Chinese, Japanese, Korean, French, German and Spanish; architecture stays data-driven/extensible.

## DEC-005 — Free/community principle
**Status:** Accepted. Free remains genuinely useful; membership enhances capability rather than walling off basic community value.

## DEC-006 — Contribution economy
**Status:** Accepted. Learning XP and Community Reputation are separate; contribution may earn membership credit through auditable ledger/entitlements.

## DEC-007 — Phase 02 identity and session architecture
**Status:** Accepted for local implementation on 2026-09-09. CongDongNgonNgu-owned
identity, PostgreSQL schema, verification/recovery tokens, server-tracked
refresh rotation, CSRF protection, provider abstraction, and explicit
account-linking rules are recorded in
`docs/DEC-007-PHASE-02-AUTH-IDENTITY.md`. Live Google verification and remote
publication remain external gates.

## DEC-008 - Phase 03 dependency exception
**Status:** Accepted for local Phase 03 backend implementation on 2026-09-10.
Phase 02 remains BLOCKED_EXTERNAL because live Google OAuth verification is
not available. Phase 03 is allowed to proceed because its backend foundation
depends on the committed internal User, session, and authorization contract,
not on a live external identity provider.

**Consequence:** Phase 02 must not be marked DONE, and Phase 03 cannot claim
final integrated acceptance until its own backend, frontend, and verification
gates are complete.

## DEC-009 - Profile privacy and availability representation
**Status:** Accepted for Phase 03A backend implementation on 2026-09-10.
Public profiles expose only explicitly public language relations and
non-sensitive profile content. Email, provider identifiers, roles, timezone,
security metadata, and exact availability remain private by default.

Availability is stored as local wall-clock half-open intervals
[start, end), with adjacent intervals allowed and overlapping intervals
rejected. The end-of-day boundary is represented by 24:00; cross-midnight
windows must be split across days. Changing the IANA timezone does not
silently convert saved local windows. Declared proficiency and future
assessed proficiency are separate fields, and profile edits preserve a future
assessed value rather than fabricating or clearing it.

## DEC-010 — Repository-enforced Codex and frontend architecture conventions
**Status:** Accepted on 2026-09-10.

**Context:** Phase work may run in fresh Codex sessions. Session memory is not a reliable architecture control, and recent frontend refactors established clearer responsibility boundaries for Auth, Onboarding, and Header.

**Decision:** Workspace is the canonical cross-repository source for Codex execution and frontend architecture rules. Every phase task inherits a mandatory preflight from root `AGENTS.md` and `docs/engineering/CODEX-WORKING-RULES.md`. Frontend work additionally inherits `docs/engineering/FRONTEND-ARCHITECTURE.md`, while the Frontend repository keeps a self-contained root `AGENTS.md` with executable local rules. New phase tasks use `templates/PHASE-TASK-TEMPLATE.md`.

**Consequences:** Architecture conformance becomes an acceptance gate alongside tests and CI. Component-specific CSS stays with its owning component; pages remain composition/orchestration boundaries; independent complex behavior moves to focused hooks/services/domain modules; files are split by responsibility rather than arbitrary line count. Target-repository rules may be stricter but cannot silently weaken the Workspace baseline. Future Codex sessions must reconstruct these rules from the repositories instead of relying on remembered instructions.

Template: `DEC-NNN — Title | Date | Status | Context | Decision | Consequences | Supersedes`.

## DEC-011 - Phase 04A language hub contracts
**Status:** Accepted for local Phase 04A backend implementation on 2026-09-11.

**Context:** Phase 04 needs one reusable language hub contract without
pretending that later resource, community or learner data already exists.
Filters must be shareable and deterministic before frontend URL integration.

**Decision:** Reuse the Phase 03 active language catalog and add one
parameterized overview route for every active language. Represent metrics with
explicit discriminated states so unavailable data is distinct from a real
zero. Mark future sections NOT_IMPLEMENTED and non-navigable until their
backing feature exists. Normalize optional CEFR levels to deduplicated
A1-to-C2 order and normalize opaque topics to stable hyphenated query values;
valid topics without backing data remain NOT_AVAILABLE_YET.

**Consequences:** Phase 04A adds no Phase 05/08 tables or fake educational
content. Backend contracts can be consumed by future frontend URL/filter
work, while LNG-04-001 and LNG-04-006 remain VERIFYING until that integration
is complete.

## DEC-012 - Phase 05A community backend foundation
Status: Accepted for local Phase 05A implementation on 2026-09-11.

Phase 05A uses one normalized moderation-ready post schema for the eight
launch post types, active language metadata, optional CEFR/topic data, plain
text content, bounded depth-0/1 comments, explicit idempotent reactions,
viewer-private saves, public-only canonical share links and generic reports.
The first feed primitive is deterministic (created_at DESC, id DESC) cursor
pagination with optional active-language filtering; it is not opaque
personalized ranking. Rate controls are process-local until shared
infrastructure is approved for horizontally scaled production. Full context
and the local verification boundary are recorded in
docs/DEC-012-PHASE-05-COMMUNITY-BACKEND.md.

## DEC-013 - Phase 02 Google OAuth production rollout
**Status:** Accepted and verified on 2026-09-17. This supersedes the temporary
live-provider dependency state recorded by DEC-008.

Production Google credentials were already configured in the CongDongNgonNgu
Render service and were not changed or exposed. Verified Backend and Frontend
main preserve subject-first identity, verified-email enforcement, one-time
OAuth state, session/CSRF protections, explicit linking, and collision
protection. The deployed Vercel `/api/v1` rewrite precedes the SPA fallback;
the provider capability endpoint, Google redirect, and real browser callback
were verified in production. No direct/manual production database mutation
was performed.

## DEC-014 - Phase 09A provider-neutral AI usage architecture
**Status:** Accepted for Phase 09A implementation on 2026-09-30.

Phase 09A establishes provider/model adapter contracts, optional streaming
capability metadata, bounded timeout/retry orchestration, fail-closed
disabled/misconfigured behavior, privacy-safe token/cost accounting, and
quota/rate-limit ports. It deliberately selects no provider, stores no
provider credential, creates no user-facing AI route, and creates no usage
schema migration. The detailed rationale and alternatives are recorded in
`docs/DEC-014-PHASE-09A-AI-PROVIDER-USAGE-ARCHITECTURE.md`.

## DEC-015 - Phase 09B learner context and prompt contracts
**Status:** Accepted for Phase 09B implementation on 2026-09-30.

Phase 09B projects only the selected active learning target, explicit
declared/assessed proficiency and normalized learning goals from the Phase 03
profile contract. Versioned prompts keep the system instruction static and
carry learner/profile text plus user input in an explicitly untrusted JSON
user message. Strict versioned validators cover writing corrections, grammar
coaching and quiz material with bounded fields and fail-closed parsing.
No provider, frontend surface, schema migration or live call is introduced.
The rationale and boundaries are recorded in
`docs/DEC-015-PHASE-09B-LEARNER-CONTEXT-PROMPT-CONTRACTS.md`.

## DEC-019 - Phase 09F safety, cost and non-destructive reconciliation
**Status:** Accepted for Phase 09F / LNG-09-008 on 2026-09-30.

Phase 09F keeps one provider-neutral AI path, normalizes runtime failures to
safe codes/messages, treats missing USD pricing as explicit unknown, fails
closed for invalid cost inputs, and audits bounded usage records without
mutating or persisting them. Duplicate request identities, invalid token/cost
facts, non-success charges, missing failure codes and invalid timestamps are
reported as deterministic issue codes. No provider credential, billing system,
database migration, production write or live AI call is introduced. The full
rationale and contract are recorded in
`docs/DEC-019-PHASE-09F-SAFETY-COST-RECONCILIATION.md`.

## DEC-021 - Phase 10B learning XP and timezone-aware streaks
**Status:** Accepted for Phase 10B / LNG-10-003 and LNG-10-004 on 2026-09-30.

Learning XP is awarded only by a trusted, bounded completion contract for
practice, focused sessions, vocabulary milestones and passing quiz
milestones. Events are versioned and idempotent by source identity; failed,
abandoned, future, empty and insufficiently evidenced events fail closed.
Streak days and milestone history are derived from positive, unreversed
Phase 10A `learning_xp` ledger entries, so no additional schema migration is
needed for 10B. The validated profile IANA timezone controls local calendar
projection, with explicit UTC default only when the profile has no timezone;
the pure calculator rejects timezone-less input. Timezone changes do not
create, rewrite or backfill ledger events and are never qualifying activity.
The full policy and alternatives are recorded in
`docs/DEC-021-PHASE-10-LEARNING-XP-STREAKS.md`.

## DEC-031 - Standing owner authorization for routine orchestration

**Status:** Accepted by the human project owner on 2026-10-01 and active
for all current and future project phases/subphases until explicitly revoked
or changed.

The owner directly authorizes Codex to perform routine source-control and
same-phase orchestration lifecycle actions without repeated permission
prompts: create and clean short-lived branches, commit, push, create or
update pull requests, observe and remediate ordinary CI failures, merge only
after required gates and branch protection pass, publish Workspace
evidence/state, verify remote `main`, synchronize local branches, and use
the established browser relay. Same-phase subphase chaining is authorized;
the next major phase remains a mandatory stop.

This standing authorization does not permit production deployment or
restart, production database writes/migrations, destructive schema/data or
infrastructure changes, real-money or live-provider activation, external
account/credential creation, secret rotation, production environment
mutation, security weakening, bypassing tests/CI/branch protection,
force-push/history rewrite, or mutation of authoritative financial facts.
Tool- or runtime-level safety requirements remain binding, including any
mandatory action-time confirmation for an external UI submission.

The canonical operational block is maintained in
`docs/engineering/CODEX-WORKING-RULES.md` under “Standing global
orchestration authorization”.

## DEC-033 - Phase 19 pre-launch scope and dependency amendment
Accepted by explicit owner Scope Correction on 2026-10-06. [Amendment](../phases/PHASE-19-GROWTH-V2/SCOPE-AMENDMENT.md) defines PRE_LAUNCH_FEATURE_EXPANSION / PRE_LAUNCH_DEMO. No known real users; seed/demo/UAT technical evidence not demand. 001 cancelled as inapplicable; all002 through 008 design eligible;009 compares. PRs#108-111 post-launch gates superseded for current profile; artifacts/results preserved. No artificial wait or production/activation/next-phase permission. Existing009 separate future-epic implementation boundary retained.

## DEC-034 - PWA-first client decision
[Accepted discovery ADR](../docs/DEC-034-PHASE-19-PWA-FIRST-CLIENT-DECISION.md) retains PWA before a separately approved physical-device gap comparison. No client fork/store/provider activation or next-phase authorization. DEC-033 renumbers the scope amendment to avoid collision with the existing DEC-032 Phase18 payment boundary; no decision substance changed.

## DEC-035 - Pre-launch Growth V2 portfolio recommendation
[Phase19 portfolio](../phases/PHASE-19-GROWTH-V2/PORTFOLIO.md) proposes006 bounded multilingual journey next,004 scoped-membership experiment,008 relational/lexical experiment; defers002 scoring,003 marketplace,005 native and007 ML. Based on owner global-community direction plus inspected technical evidence, not proven demand. Future implementation/experiments require separately approved epic; no Phase20 created or started. Portfolio PR114 integrated with PR/post-merge qualityCI and cleanup verified. Phase19 closes discovery/portfolio only; next major phase needs new owner authorization.

## DEC-036 - Bounded Phase21 contextual retrieval GO

2026-10-07. [Reviewed verdict](../phases/PHASE-21-RELATIONAL-RETRIEVAL-EXPERIMENT/VERDICT.md)
accepts the deterministic test-only anchor/relation technique against the prospectively
frozen synthetic contract: recall gain0.25, all quality gates and zero known
accepted-case safety/provenance violations. Phase23 becomes technically eligible,
not authorized or started. [Inheritance](../phases/PHASE-21-RELATIONAL-RETRIEVAL-EXPERIMENT/HANDOFF.md)
requires separate persisted-domain/HTTP/SQL/projection/cache/UI/runtime and corpus
validation. Curated edge-label coupling and extra anchor context limit conclusions;
no free-text superiority, human linguistic certification or user value claim.
No provider/index/migration/UI or production mutation; payment disabled.

## DEC-037 - Bounded Phase22 SQL group authority

2026-10-07. Accepted implementation contract; final runtime acceptance pending. [Frozen contract](../phases/PHASE-22-BOUNDED-TEXT-STUDY-GROUPS/POLICY-CONTRACT.md) separates group text/history from existing author-private community records. PostgreSQL READ COMMITTED operations lock sorted affected accounts before group rows and derive fresh membership inside each transaction. A deferred group-owner composite FK plus partial unique ACTIVE/OWNER index enforces exactly one valid owner at commit; transfer demotes/promotes and changes pointer atomically. Invitation capability is256-bit opaque with SHA256-only persistence, conditional consume and shared post-lock DB instant; failures roll back membership and consume together. Durable independent rate counters count authenticated attempts without retaining request metadata.

Existing exchange blocks have no global policy and are not reinterpreted. All affected accounts must be ACTIVE; disabled membership capacity and owner-recovery limitations are disclosed. No application hard delete, group cache/notifications/realtime or platform-role override. Synthetic TEST validation does not authorize real private-data rollout; global-block, backup/deletion/retention and abuse ownership require separate review. Phase23/24 remain unauthorized.

## DEC-039 - Phase27 bounded interaction freeze

2026-10-13. Owner27 authorization/current001-only boundary. [Contract](../phases/PHASE-27-COMMUNITY-COLLABORATIVE-LEARNING/CONTRACT.md) freezes eight existing types, separate post/response helpful and requester acceptance, option A (no response-specific replies, existing comments collapsed secondary), database-backed literal search with real topic/save domains and no tag/activity fabrication. Reuse existing private Phase22 groups for later text/unread/SSE/reference adaptation; public/request visibility/join and group replies/reactions deferred. Old private groups stay private. Inherited acceptance/cursor/notice/English limitations are explicit later gates, not fixed by documentation. Independent24-point contract review APPROVE after factual corrections; source/schema unchanged.001 completion requires normal Workspace lifecycle. Stop before002; no28/29/provider/production scope.

## DEC-040 - Controlled INITIATE source continuation lock exception

Accepted2026-11-26 for reversible Phase30 source only after independent architecture review. [Decision](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/CONTROLLED-INITIATION-LOCK-DECISION-20261126.md) narrowly supersedes the historical Phase2 release-before-domain clause for explicitly injected controlled INITIATE continuation only. Binding ownership still commits separately; both RATE and DOMAIN independently reacquire exact ledger locks before existing SQL work and recheck original lifetime/cancellation. No runtime/provider/Production authorization or acceptance is implied.003+ remain unstarted.

## DEC-041 - Controlled source upload and internal cleanup allocation

Accepted2026-11-27 for reversible Phase30 source only, following independent architecture review. [Decision](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/CONTROLLED-SOURCE-CLEANUP-DECISION-20261127.md) extends DEC040's controlled SQL continuation to single CREATE_SOURCE upload and permits one separately sealed internal CLEANUP_JOB entry outside HTTP coverage. Original context, exact five source identities, authentic supervision/local closure and immutable creator correlation are mandatory. Original proof-backed cleanup may continue after expiry; expiry itself grants nothing, and recovery never authorizes producer restart or diagnostic refunds. Implementation/proof/runtime gates remain open; no Production/provider/activation grant.003+ remain unstarted.

## DEC-042 - Original source quiescence and PENDING custody

Accepted2026-11-27 for reversible Phase30 source only after independent transition/interface review. [Contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/SOURCE-CUSTODY-CONTRACT-20261127.md) captures original SETTLED source quiescence after actual local closure and preserves one original retry owner across uncertain PENDING acknowledgement. Specialized publication checks exact SQL predicates in the same transaction; acknowledged cleanup-only inspection may disarm obsolete upload failure without another job or success DTO. The fact grants no freshness, ACL, FINALIZE, restart or runtime authority. Implementation and all remaining Phase30 gates stay open.

## DEC-043 - Controlled TEXT finalization ownership and observations

Accepted2026-11-28 as reversible source architecture after independent declaration/custody and observer interface review. [Contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/CONTROLLED-TEXT-FINALIZE-CONTRACT-20261128.md) separates SOURCE/NORMALIZED planned cleanup purposes, private processing custody and original read/body/moderation observations. Source ORPHAN and READY commit atomically; unfinalized closed-run retirement needs original pending custody and actual quiescence, never expiry alone. Fixed observations exist before processing COMMIT but cannot dispatch before its known ACK; every actual read/moderation invocation preserves fresh native/SQL admission and the original deadline. Implementation/proofs and full Phase30 acceptance remain pending; no runtime/provider/worker/Production authority or Phase31 entry.

## DEC-044 - Explicit same-run FINALIZE producer and status attempts

Accepted2026-11-30 for source design after independent accounting/binding/continuation review. [Contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/FINALIZE-STATUS-CONTRACT-20261130.md) adds an explicit paired producer/status charge schedule and disjoint opaque status continuation. Existing single-producer semantics and conservative coarse processing bounds remain intact. STATUS has no producer, SDK or cleanup authority and uses separate native/SQL-gated rate and projection transactions. Declaration/accounting, opaque STATUS continuation and binder/service source now exist with unit evidence. Explicit admission-mode amendment validation and its actual SQL/native/source lifecycle remain in progress. No runtime/provider/Production acceptance or003-006 progress is implied. Full Phase30 scope and STOP31 remain.

## DEC-045 - Original completed-UPLOAD replay intake ownership

Accepted2026-11-30 for source design after independent allocation/lease/history/closure review. [Contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/COMPLETED-UPLOAD-REPLAY-CONTRACT-20261130.md) preserves ordinary replay leases/capacity with one prelisted REPLAY_OWNER per finite retry, full diagnostic charges, monotonic acknowledged source history and original body/spool closure. Replay has no source-custody, SDK or cleanup-job authority; uncertain intake/settlement retains its last original owner. Explicit tooling source-upload mode preserves legacy rules. Replay declaration/history/owner/local-closure source and tests are in progress; executor and complete HTTP/SQL/source lifecycle remain unfinished. No live schema, runtime/provider/Production or Phase30 acceptance is implied.

## DEC-046 - Original native-process observation foundation

**Date:** 2026-11-30. **Status:** IMAGE_SOURCE_API_ACCEPTED; VIDEO_OS_IDENTITY_AND_INNER_COMMAND_GATES_UNRESOLVED.

Use [native observation foundation](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/NATIVE-PROCESS-OBSERVATION-CONTRACT-20261130.md) before controlled IMAGE then VIDEO. Original child/stdio/output/directory facts must survive foreground failure; SUCCESS requires an actual original started invocation and validated original output, while never-dispatched quiescence grants retirement only. Numeric PID/PGID reuse cannot mint delayed ownership. VIDEO additionally needs closed finite per-inner-command admission rather than inheritance of an outer worker gate. Preserve ordinary APIs/resource caps; no runtime activation or complete-format claim. Independent review accepted the bounded IMAGE executable API with immutable deadlines, one prepared-custody guard and separate SUCCESS/RETIREMENT verification. Implementation proceeds separately; VIDEO durable Linux descendant identity/inner-command API and real runtime proof remain required.

## DEC-047 - Controlled IMAGE finalization and original observations

**Date:** 2026-11-30. **Status:** ACCEPTED_SOURCE_DESIGN; IMPLEMENTATION_IN_PROGRESS.

Use [IMAGE contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/CONTROLLED-IMAGE-FINALIZE-CONTRACT-20261130.md). Full configured IMAGE must preserve TEXT while matching eight producer roles, two original derivative tuples and three separately prelisted cleanup kinds. A scope-owned original native ticket exists before processing-claim COMMIT; never-prepared retirement permanently closes future dispatch, and no absent object/claim/job is fabricated after rollback. SUCCESS preserves original native success, while failure closes starts and observes original late closure. First source cut PR116 implements IMAGE processing observations only; full IMAGE manager/service/canonical SQL graph and runtime acceptance remain open.

## DEC-048 - Closed VIDEO inner-command admission protocol

**Date:** 2026-12-01. **Status:** ACCEPTED_PROTOCOL_SOURCE_DESIGN; ORIGINAL_OS_OBSERVATION_NOT_IMPLEMENTED.

Use [closed VIDEO command contract](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/VIDEO-COMMAND-ADMISSION-CONTRACT-20261201.md). Parent-selected finite ten-command offers include GNU time version verification. Synchronously consume original-channel requests before admission, latch MAYBE_SENT before transport, never retry an uncertain permit, and advance only after the captured original command-close observer. Seal blocks all late grants permanently. Protocol bookkeeping is not native STARTED/quiet/SUCCESS or an OS/process/provider grant. Actual Linux descendant identity, worker integration and runtime acceptance remain separate mandatory work.


## DEC-049 - Owner direct UAT replaces natural seven-day acceptance

Accepted2026-12-04 by explicit owner instruction in the current conversation: "bỏ cái yêu cầu theo dõi tự nhiên 7 ngày đi. Tôi có thể test trực tiếp được". Remove the natural seven-day observation/history completion gate across Phase30. Use direct checks and actual real-browser UAT by Codex after TEST deployment at006, with no elapsed-day minimum. The owner explicitly requested agent browser testing afterward; owner additional manual testing is optional, not a new human stop. Current browser result is PENDING_TEST_DEPLOYMENT, not PASS. Product purge TTLs/integrity stay unchanged; inventory legitimately retained terminal metadata instead of demanding premature SQL purge. Resolve actual live/orphan resources and uncertain writes; retain all other applicable engineering gates. [Scope and evidence rules](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/OWNER-DIRECT-UAT-20261204.md). STOP before31.

## DEC-050 - Owner permits parallel Phase30 development and isolated TEST feasibility assessment

**Date:** 2026-12-15. **Status:** ACCEPTED_OWNER_EXECUTION_SEQUENCING_OVERRIDE.

The owner explicitly authorizes development of LNG-30-003,004 and005 in parallel with the unfinished LNG-30-002 backend/runtime work. This supersedes accepted002 as a prerequisite to starting substantive003-005 development; it does not mark any subphase accepted or remove technical integration dependencies. Reuse the frozen shared contract and existing architecture. Integrate compatible components incrementally behind disabled capabilities; runtime enablement and integrated acceptance still require the applicable backend, authorization, validation, privacy, resource and lifecycle evidence.

001 remains DONE;002 remains IN_PROGRESS/REMEDIATE_AND_RETEST;003-005 are DEVELOPMENT_AUTHORIZED, not accepted or reported implemented merely by this decision;006 remains NOT_STARTED. Full original001-006 scope, final real-browser UAT, independent review/CI/cleanup and STOP before31 remain. DEC-049/no natural seven-day acceptance wait remains effective; product retention TTLs remain unchanged.

The owner also authorizes assessment of an isolated Phase30 TEST environment on the existing VPS. This permits the bounded read-only feasibility/inventory work, not Production/media enablement, disruption of other applications, secret disclosure, new spending or an automatic change of accepted runtime environment. Any TEST provisioning/deployment or substitution for the current Render acceptance target must follow the owner's actual explicit authorization and retain isolation, evidence and rollback controls. The original15s processing policy, all10 native checks, full hashes/custody and other numeric/security requirements are unchanged by this sequencing/assessment decision.

Authority: the owner's explicit current-conversation instruction, recorded here as a scoped paraphrase. Development start, integration readiness and acceptance are separate states. Historical snapshots and earlier sequential plans remain evidence of their cutoffs, with this decision authoritative for current execution order.


## DEC-051 - Owner selects public read-only Swagger on API root

**Date:** 2026-12-15. **Status:** ACCEPTED_OWNER_DOCUMENTATION_ACCESS_CHOICE.

The owner clarified that opening the API hostname must display Swagger rather than health JSON, and explicitly selected immediate access without a separate documentation password. Publish the existing Swagger/OpenAPI implementation from dev through reviewed dev/main changes. Root redirects to /docs; public read-only UI/spec/local assets require no documentation credentials. Preserve API JWT/session/role/CSRF boundaries, no credential persistence, no Production browser execution, and docs-only CSP/no-store/noindex. Explicit documentation disable and optional authenticated mode remain operator choices. No application secrets, Production schema, media capabilities, processing budget or Phase30 acceptance/runtime target is changed by this decision. Real Chrome Work verification after automatic main deployment remains required.


## DEC-052 - Owner authorizes testing on existing project environments

**Date:** 2026-12-17. **Status:** ACCEPTED_OWNER_TEST_EXECUTION_AUTHORIZATION.

The owner clarified that the dev frontend on Vercel and the VPS deployment are separate, and explicitly permits testing on both: the existing VPS deployment also currently serves a testing purpose despite its production configuration/name. Existing project TEST/dev execution no longer requires another general testing-permission prompt. Verify the actual API/database/storage mapping before each environment-specific operation; a frontend hostname alone does not prove isolation. Vercel dev currently proxies to Render TEST, not to the VPS API.

Permit reversible Phase30 test configuration, deployment and synthetic functional/browser tests on these existing project environments, with exact-owned fixture cleanup and rollback. This permits temporary format-specific functional test activation to collect missing evidence; it is not a declaration that runtime enablement or final acceptance gates have passed. Keep failed Render video results, all ten checks, the original 15-second processing limit, authorization/validation/integrity controls, resource caps, retention and CI requirements. Do not bypass a technical fail-closed guard. Begin with independently testable formats and report incomplete video/resource coverage explicitly.

This supersedes the previous lack of general owner authorization to test the existing VPS deployment. It does not authorize spending, unrelated application changes, secret rotation/disclosure, destructive shared-data/schema changes, broad cleanup, new privileged infrastructure, removal of the backend's approved-database guard, or automatic substitution of the accepted performance runtime. Any production-named target remains recorded by its actual identity; the owner's TEST-use classification does not turn it into the already approved Render/Neon target. No Task acceptance or Phase30 completion follows. DEC-049, full Tasks001-006 and STOP before31 remain.


## DEC-053 - Owner selects isolated VPS TEST for Phase30 video acceptance

**Date:** 2026-12-17. **Status:** ACCEPTED_OWNER_RUNTIME_TARGET_SUBSTITUTION.

The owner explicitly selected: "Dùng VPS TEST cô lập, giữ đủ các điều kiện còn lại" after reviewing the same original video completing all10 native checks in4554.799375ms on the existing VPS under1CPU/512MiB, while Render Free still exceeded15s. The offline result is feasibility evidence only, not full API, browser or resource acceptance.

Use an isolated TEST deployment on the existing project VPS as the accepted environment for VIDEO and its integrated API/resource/interference/lifecycle/browser gates. This supersedes Render Free as a mandatory pass target for those gates; Render failures remain recorded as failures and are never relabelled by a VPS result. Existing Render IMAGE/TXT evidence remains scoped to its actual runtime. Record exact source/build, isolation identity, enforced CPU/RAM limits, database/storage target, deployment and configuration with every VPS result.

Proceed with the necessary reversible project TEST preparation/deployment and verification within that isolation scope. Initial resource envelope: CPUQuota100%, MemoryMax512MiB, MemorySwapMax0, TasksMax64; loopback listener127.0.0.1:4321 only after collision check, with a controlled authenticated/TLS test access path if required for browser testing. This does not authorize privileged changes to other applications, new spending, new services, secret rotation/disclosure or enabling media in the existing production-named app. If current operator privileges cannot enforce isolation, record the exact provisioning dependency rather than running the API without containment.

Keep all10 native video checks, integrity/hashes/custody, original15s processing deadline, separate15s video-duration limit, 192MiB observed worker RSS, 64MiB scratch, original size/rate/quota/lease/TTL limits, authorization and cleanup gates. Preserve DEC-049 direct browser acceptance with no natural seven-day wait, DEC-050 parallel development and STOP before31. Full Tasks001-006 acceptance and real-browser API integration remain required. Async processing may reuse existing PENDING/lease/Worker/recovery architecture; no Redis/BullMQ, numerical waiver or rewrite is granted.

Authority: the owner's explicit answer in this conversation. [Current acceptance profile](../phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/ACCEPTANCE-PROFILE.json). Earlier assessment-only limits in DEC-050/052 and dated plans are superseded only for the VPS TEST runtime work explicitly selected here.

## DEC-054 - Owner permits existing VPS backend configuration and TEST database reuse

**Date:** 2026-12-18. **Status:** ACCEPTED_OWNER_CONFIGURATION_AND_TARGET_REUSE.

The owner added ATTACHMENTS_ENABLED, ATTACHMENTS_IMAGE_ENABLED, ATTACHMENTS_VIDEO_ENABLED and ATTACHMENTS_TEXT_ENABLED to the existing VPS backend .env and requested adapting deployment to it. After an explicit question about reusing the existing congdongngonngu-production database and JWT/R2 values for the isolated TEST instance, the owner answered "Toi cho phep" (permission granted). This decision records that specific approval; no credential values are recorded.

The isolated VPS TEST launcher may select only the required database, JWT, R2 and attachment settings from /var/www/congdongngonngu/backend/.env. No separate test.env or new key is required. Parse the source as data, never source/execute it; do not forward unrelated integrations or startup hooks. Keep the source file and its secret values unchanged. Fixed TEST identity, loopback port4321, actual cgroup/resource enforcement and the reviewed HTTPS access path remain required. The existing production-named application's media is not enabled by this decision.

The additional closed VPS TEST target is project aged-star-64533756, branch production/br-broad-cloud-ao1rbmbp, database neondb, endpoint ep-summer-bread-aoiy2u7t, AWS Singapore/c-2. Its canonical host mapping is ep-summer-bread-aoiy2u7t.c-2.ap-southeast-1.aws.neon.tech and pooled equivalent ep-summer-bread-aoiy2u7t-pooler.c-2.ap-southeast-1.aws.neon.tech. Confirm the actual VPS connection matches before activation. Permit this mapping only through the isolated VPS runtime profile; do not broaden the default Render/CI epCrimson guard or accept arbitrary production hosts, connection overrides or non-TLS transport. Reuse only this project's existing JWT/R2 values, never another application's credentials.

This supersedes the separate-private-test.env prerequisite and epCrimson-only target condition only for this explicit isolated VPS profile. Existing schema42/catalog evidence and all earlier runtime failures remain historical evidence. Current implementation, deployment, target verification and real API/browser UAT still require execution; approval is not a PASS. Preserve DEC-049/050/053, all10 native checks, processing15s versus duration15s, worker192MiB/scratch64MiB,1CPU/512MiB/swap0/tasks64, authorization/integrity/quota/lease/TTL/recovery/cleanup/CI gates and STOP31. No spending, new services/keys, secret rotation/disclosure or other-application mutation is authorized.
