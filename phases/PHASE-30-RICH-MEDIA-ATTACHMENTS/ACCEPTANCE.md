# Phase 30 Acceptance

## Current video acceptance environment - DEC-053 / 2026-12-17

[DEC-053](../../state/DECISIONS.md#dec-053---owner-selects-isolated-vps-test-for-phase30-video-acceptance) selects isolated TEST on the existing project VPS for VIDEO and its integrated runtime/API/resource/lifecycle/browser gates. This replaces Render Free as the mandatory pass environment for those gates only. Keep Render failures and all previous evidence; a VPS pass never proves Render Free passed. Initial envelope1CPU/512MiB, swap0/tasks64, loopback-only listener pending collision/access checks; verify actual enforced isolation and exact TEST SQL/R2 targets before activation. All10 checks, processing15s (separate from video duration15s), integrity, worker/scratch/size/rate/quota/cleanup/CI and full real-browser acceptance remain unchanged. Necessary reversible isolated TEST deployment is owner-authorized; no spending, secret rotation, other-app mutation or production media enablement. Current offline4554.799375ms result is feasibility only; full VPS API/browser acceptance remains NOT_RUN. DEC-049/050 and STOP31 remain.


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
