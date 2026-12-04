# Direct browser UAT replaces seven-day observation

Status: ACCEPTED_OWNER_SCOPE_OVERRIDE, 2026-12-04 (DEC-049).

The owner explicitly instructed: "bỏ cái yêu cầu theo dõi tự nhiên 7 ngày đi. Tôi có thể test trực tiếp được"

Phase30 no longer requires a natural seven-day observation/history window. This supersedes that acceptance timing requirement in every earlier plan, contract, receipt checklist and handoff. It does not claim that seven-day evidence was collected. Historical observations and failure receipts remain unchanged. The machine-readable profile is [ACCEPTANCE-PROFILE.json](ACCEPTANCE-PROFILE.json): DIRECT_BROWSER_UAT, minimumObservationDays=0.

002 proceeds through its backend/runtime/security/CI and cleanup checks without a calendar wait.003-005 build the supported user-facing flows after their existing dependencies.The owner subsequently explicitly requested Codex to test directly through browsers after deployment.006 includes real browser UAT performed by Codex once the TEST application is usable. The owner may additionally test; no new mandatory human confirmation gate is introduced. browserUatStatus remains PENDING_TEST_DEPLOYMENT until actual browser execution is observed. Record the tested build/URL, date, flows, console/network observations and actual failures. Fix and retest defects; do not substitute build/CI or fixtures for browser results or add another waiting period.

Product retention/purge TTLs are unchanged. Do not backdate real rows, alter clocks, disable guards or purge metadata early to manufacture absence. Verify physical object cleanup and absence of live/orphan SQL resources directly. Legitimately retained terminal metadata may remain until its normal product TTL; list its exact ownership, terminal state and purge eligibility instead of treating the unelapsed TTL as a Phase30 blocker. Uncertain writes, active claims, held capacity or real orphan objects still require resolution. Automated boundary tests cover retention eligibility; natural elapsed time is not an acceptance prerequisite.

All other applicable privacy, authorization, limits, supported-format, functional, responsive/accessibility, CI and source lifecycle gates remain. Focus the next deliverable on a working TEST media flow for owner use. STOP before31.
