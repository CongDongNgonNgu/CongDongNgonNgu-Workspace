# Same-run FINALIZE producer and STATUS contract - 2026-11-30

ACCEPTED_SOURCE_DESIGN after independent review of declaration/accounting, original binding and status continuation boundaries. Implementation NOT_STARTED. This follows controlled TEXT PR112; it does not complete002 or waive IMAGE/VIDEO, cross-run/restart recovery, actual runtime/provider/resource/retention or003-006 gates. STOP before31.

## Behavior

A finite declared FINALIZE family contains exactly one original producer attempt and one or more explicitly read-only STATUS attempts for the same actor/session, attachment and literal POST finalize route. Server-side atomic binding selects the producer first, then status attempts. HTTP payloads/headers and unlocked product state never choose a mode. A STATUS request may observe PENDING while the already-bound producer has not started; that is a point-in-time observation, not proof of quiescence. Failed, rolled-back or acknowledgement-uncertain production never causes status-to-producer fallback or a new allocation.

The producer retains the current genuine TEXT flow and original custody. STATUS runs no source transfer, processing claim, processor, SDK read/write, moderation, PUT supervision or cleanup allocation. It returns the existing projection only for fresh authorized PENDING/READY/REJECTED drafts. TEMPORARY/UPLOADING remain finalize-state conflicts; expired/deleted/bound/foreign drafts and revoked access retain normal opaque denials. A lost READY acknowledgement can be followed by STATUS READY without another processing attempt or source job.

## Closed declarations and accounting

Add a paired optional own enumerable DATA producerAttemptKey and statusCharges to FINALIZE only. Both omitted preserve the existing single-producer contract. Present undefined/null/getters/partial pairs/unknown fields reject. New families require an ACTOR, exactly one producer key contained in attemptKeys and at least one other status key. Existing charges applies to that producer only for this explicit new family: authenticatedRequests1, processingAttempts1, anonymousRequests0 and all byte charges0. Closed statusCharges uses the same complete counter keys with authenticatedRequests1, processingAttempts0 and every other charge0. Do not silently reinterpret legacy totals.

Declared totals sum one producer schedule plus statusCharges times the remaining attempts. Catalogue byte ceilings remain maxima over the declared schedules; every finite attempt still consumes its coarse request charge. Preserve current compatibility-edge ceiling140 and the conservative maximum-processing charge per coarse request during preparation. New families exceeding the existing4 processing envelope may therefore reject even though only one producer exists. This conservative preparation bound is not a reason to charge a bound STATUS as processing1 or to weaken the envelope. A cardinality-aware budget would need separate review.

Mode-only fields do not distinguish observable request signatures. Reject indistinguishable competing families using existing policy-signature rules. No mode query/header/body selector or SQL-state-based dispatch is added.

## Lowering and original binding

Order the explicit producer key first even when it sorts last lexically, then sort remaining original status attempt keys deterministically. Preserve original policy/attempt provenance beside generated instance keys. Producer instance has the existing exact five TEXT roles and processing1; each STATUS instance has zero roles and processing0. Source retirement and normalized creator references resolve only to that producer instance. Internal jobs remain outside HTTP role coverage. Do not allocate a duplicate source/normalized job, role or UUID for status attempts.

Reuse original run locks and atomic available-instance selection; do not add an unlocked check-then-bind path or infer mode from zero slots. Concurrent requests bind unique declared instances once. Binding, coarse charges and burned producer identities remain durable on later denial or failure. No generic METADATA/READ/legacy zero-slot handle gains STATUS authority.

Freeze and verify the complete trusted per-attempt mode map at the native binder. Exact native guard/query/CSRF/bodyless route, original receipt, actor/session and policy provenance remain mandatory. Issue disjoint opaque producer/status contexts from the actual bound mode. Consume either context synchronously before its first await, retain original finish/abort revocation and forbid copied, foreign or replayed contexts. STATUS does not reserve original source custody or create an observation scope.

## Fresh status continuation

Native session refresh stays outside SQL. Independently gate normal read-rate consumption under exact original ACTIVE run/boot, reciprocal BOUND request/operation and immutable attempt/mode checks; commit the rate transaction. Refresh native identity again after that await, then run a separate original-ledger-gated status transaction using normal current account/scope/uploader/TTL/unbound authorization and finalize-state checks before existing readDraftStatus/projectDraft. Final DB clock must be sampled after lock waits and checked with original signal/deadline before COMMIT. Unknown COMMIT, closed/expired run or cancellation yields no DTO. Keep durable burns/rate charges; do not reconstruct or renew the context for a retry.

The ordinary four-false runtime continues rejecting any controlled context. This contract grants no diagnostic bootstrap, worker, provider or Production activation.

## Implementation and verification

Use operation-declarations, request-catalogue, request-plan-lowering, source/normalized cleanup validation, finalize-policy-binding and the existing controlled finalizer/service seam; a focused status continuation module is acceptable. Existing ledger metadata already represents zero-processing, zero-role instances; no product/admission DDL change is expected. Reuse normal domain SQL and error types.

Required meaningful tests: omitted legacy family unchanged; malformed/partial pairs and charges rejected; lexically-last producer lowers first; totals and conservative/edge budgets; exact producer-only cleanup links; concurrent producer/status binds once; copied/foreign/generic zero-slot contexts reject; busy PENDING, READY and REJECTED projection uses rate only with zero extra product identities/jobs/SDK/moderation; failed/unknown producer then STATUS cannot allocate; READY ACK loss then STATUS reports exact READY; native/ACL revocation, original expiry during locks and closed run between rate/projection deny DTO; unknown status COMMIT denies DTO; exhausted family retains burns. Native guard/query/CSRF failures charge only their original coarse admission and never bind a producer/status context.

Run targeted unit/type/build checks and actual owned PostgreSQL/native HTTP proofs, independently review the final diff, complete PR/dev CI/reproduction/tree/temporary-branch cleanup, and update evidence. Full Phase30 remains the unchanged goal.
