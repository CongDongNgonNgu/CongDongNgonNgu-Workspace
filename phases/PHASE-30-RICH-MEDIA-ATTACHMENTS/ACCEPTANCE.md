# Phase 30 Acceptance

## Current acceptance timing - owner override2026-12-04

[DEC-049 owner direct UAT](OWNER-DIRECT-UAT-20261204.md) removes the natural seven-day observation/history prerequisite. Acceptance uses direct tests and real browser UAT performed by Codex after TEST deployment at006; owner extra testing is optional; minimumObservationDays=0. Product retention TTLs remain intact. Older seven-day acceptance requirements are superseded, not reported as passed.

- One shared attachment contract is used across supported surfaces.
- Image/short-video/approved-file validation uses MIME and content-signature checks where applicable.
- Private attachments cannot be opened by unauthorized users or by possession of a UI reference alone.
- Size/count/rate limits and deletion/orphan cleanup are defined and tested.
- Upload progress/retry/remove states are clear and accessible.
- Unsupported/corrupt files fail safely.
- Community/Group/Message integrations preserve their existing authorization and semantic contracts.
- Full automated, security, responsive, cleanup and PR/main lifecycle gates pass.
