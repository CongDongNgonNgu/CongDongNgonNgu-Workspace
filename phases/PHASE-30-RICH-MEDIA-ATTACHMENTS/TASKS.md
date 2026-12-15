# Phase 30 Tasks

## Current development authorization - 2026-12-15

[DEC-050](../../state/DECISIONS.md#dec-050---owner-permits-parallel-phase30-development-and-isolated-test-feasibility-assessment) authorizes003-005 development in parallel with002; no requirement below is removed.001 DONE;002 IN_PROGRESS/REMEDIATE_AND_RETEST;003-005 IN_PROGRESS development/integration, not accepted;006 NOT_STARTED. Integrate compatible shared/backend contracts behind disabled capabilities; all original acceptance and STOP31 remain. Existing-VPS isolated TEST feasibility assessment is authorized, with no automatic runtime-target substitution, deployment, Production or numeric-policy waiver.

## Current acceptance timing - owner override2026-12-04

[DEC-049 owner direct UAT](OWNER-DIRECT-UAT-20261204.md) removes the natural seven-day observation/history prerequisite. Acceptance uses direct tests and real browser UAT performed by Codex after TEST deployment at006; owner extra testing is optional; minimumObservationDays=0. Product retention TTLs remain intact. Older seven-day acceptance requirements are superseded, not reported as passed.

## LNG-30-001 — Architecture & threat model
Freeze attachment entity/storage/access/lifecycle contracts, allowed types/limits, privacy model and abuse controls.

## LNG-30-002 — Shared backend/storage foundation
Implement shared upload/finalize/read/delete authorization, validation, metadata, storage abstraction, safe URLs and cleanup.

## LNG-30-003 — Shared frontend composer/preview
Create reusable attachment picker, preview, progress, retry/remove/reorder patterns and accessible states.

## LNG-30-004 — Community integration
Enable approved media/file attachments in supported Community post flows without weakening post semantics.

## LNG-30-005 — Group/message integration
Enable approved attachments in private groups/messages with fresh authorization checks on access.

## LNG-30-006 — Security/performance/runtime acceptance
Adversarial file validation, private-access checks, rate/size bounds, orphan cleanup, responsive/a11y, exact-owned fixture cleanup and lifecycle closure.
