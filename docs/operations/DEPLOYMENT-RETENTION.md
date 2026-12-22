# Deployment retention and operator acceptance (2026-12-18)

## Actual deployment mechanism

Application repositories currently deploy into fixed app roots under
`/var/www/congdongngonngu/{backend,frontend}`. Their active `dist` is a real directory.
Transport stages a SHA/run/attempt source archive in `.releases`. Release scripts build,
validate, record activation intent, and use Linux atomic directory exchange. The exact
old dist becomes `.cdnn-next-<SHA>-<run>-<attempt>`. Frontend creates an independent
`.cdnn-rollback-*` copy with the old/new hashed-asset union; Backend links the active
dist/node_modules into the source release, captures runtime identity, stops/restarts only
the existing named process, and checks the runtime and health. The bootstrap mechanism
is separate: it creates `.releases/baseline-<SHA>`, `.bootstrap-original-<SHA>` and
`.bootstrap-state.json`, then atomically exchanges the original with a baseline symlink.
Its independent recovery journal and safety gates remain in effect.

## Retention policy

The same per-app `.deploy.lock` covers upload, extraction, build, activation, rollback,
dry-run and cleanup. A terminal ledger record contains the backup inode and observed live
inode. A successful release retains the two newest verified previous dist directories,
plus dependency releases required by them and active dist. An unresolved intent, failed
rollback, bootstrap journal, missing live target, unknown legacy artifact, symlink
reference or process reference takes precedence over the limit. Cleanup evaluates
the live tree and old frontend asset bytes and never removes files from live dist.
The old hashed assets in live dist intentionally accumulate to support older browser tabs.
Ledger records and archived source SHA, activation intent and runtime snapshots remain.

Run from a reviewed copy of the matching repository (not from the artifact being removed):

```bash
python3 scripts/deploy/retention.py --dry-run
python3 scripts/deploy/retention.py --apply
```

If the deployment account cannot inspect relevant processes (such as Nginx workers with a
different UID), cleanup defers. A privileged operator may run the same commands from an
independently reviewed, root-owned copy of the scripts, after confirming process visibility
and the exact deployment root; do not run deploy-user-writable code with privileges.
No privileged cron job or sudo rule is installed by this maintenance task. Apply requires
a reviewed dry-run and resolved recovery state for the first VPS use.

## Manual deletion impact and readiness gate

The operator reported deleting rollback, next and release directories. Removing only
obsolete copies may leave live dist intact. Removing the active Backend dependency
release leaves a dangling dist/node_modules even if the currently loaded process is
still responding. Removing the active bootstrap release can leave dist itself dangling.
The Frontend real-directory asset union remains available if live dist was left intact.
Prior rollback capability is lost for any missing original. No restart or redeploy is
safe to authorize solely from an HTTP health response.

Read-only host verification must inspect both app roots, dist inode/type/target,
Backend dist/node_modules target, ledger, bootstrap journal, PM2 runtime identity and
public health/Frontend marker and asset availability. A missing dependency or journal
endpoint requires a separately reviewed recovery plan before restart or mutation.
Do not restore or inspect .env contents, run migrations, delete user data, or touch
other VPS projects as part of this check.

Local source inspection confirms the dependency and rollback risks. An attempted
strict-host-key, batch-mode read-only SSH connection to the deployment account was
rejected by authentication. Current VPS filesystem and process state remain unverified.

The two application repositories follow feature branch -> dev PR -> Linux CI -> reviewed
dev-to-main release. Main pushes automatically activate Production, including the Backend
restart path. The first main release and actual VPS cleanup require the completed safety
review and operator authorization; no Production mutation was performed in this task.

## Source and verification tracking

- Backend [PR #240](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/pull/240) merged to dev at 96d7417476a108f5196bd183283c724e87ff86bf. [PR CI](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/actions/runs/50232504723) passed. [Promotion PR #242](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/pull/242) later merged independently. See the production follow-up below.
- Frontend [PR #95](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/pull/95) merged to dev at 108172fd86f13080a13e7270ce0d674f9f1d86df. [Post-merge CI](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/actions/runs/50232901333) passed. [Draft promotion PR #96](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/pull/96) is held pending VPS verification and authorization.
- Windows local deployment suites: Backend 109 pass / 86 Linux-only skips; Frontend 21 pass / 57 Linux-only skips (before adding the transport fixture). Bash parsing and Python AST validation passed. Linux integration and required CI must pass before integration.
- Initial Linux CI stopped on ShellCheck SC2029 at the intentional local expansion of the fixed SSH program. The revised command has an explicitly scoped explanation; all other shell checks remain enabled.
- Actual VPS filesystem, process and service checks are still pending. The maintenance task has no permission to infer a Production-safe restart from source or CI evidence.

If old Backend dependencies are missing, recover the exact active SHA and lockfile in an isolated build and validate the dependency resolution of the exact intended target before restoring it under an approved recovery procedure. An arbitrary dependency install or blind symlink repair cannot establish the original runtime identity.

Manual historical rollback must be reviewed against the retained backup inode, matching source and dependency release, migration compatibility and current runtime snapshot. For Frontend, ensure the candidate rollback contains the current live hashed-asset union before any atomic exchange. Reuse the existing release verification and runtime checks for any authorized rollback or redeploy. A storage cleanup is never a database rollback.
## Public read-only observation (2026-12-18 UTC)

- Backend public /api/v1/health returned HTTP 200 with success:true, status:ok, service:congdongngonngu-backend and environment:production.
- Frontend public cdnn-release.json returned HTTP 200, SHA c18c7d419d312d027d845f2ff92910ef53bf8450, profile production. Current entry files index-CL0GuC96.js and index-Bff2J55J.css each returned HTTP 200.
- Two historical frontend entry hashes found in the Phase30 continuity evidence, index-Bx-vIbsd.js and index-BDZ2AARZ.js, also returned HTTP 200. This verifies those public resources remain available, with the broader live filesystem and all old assets still pending host inspection.
- Linux CI exercised the real exchange and transport tests. Initial process-fixture failure showed that a same-UID runner process denied /proc/PID/cwd. The guard correctly deferred. The corrected fixture tests an actual child process and denied access. Linux deployment safety passed in the Backend and Frontend PRs, including a SIGKILL immediately after exchange, verified rollback paths and the streamed transport lock.

## Scheduled cleanup when the deployment account lacks process visibility

The recorded Nginx worker account is www-data. If the current host still uses that
account and blocks the deployment user's /proc inspection, post-deploy cleanup
can defer on every Frontend run. Preserve the process check. An operator can
schedule a separate reviewed root-owned copy with the same lock, so a busy
deployment is left alone and cleanup can retry later.

This example is a proposed operator configuration. First confirm that each app
root and its process references are visible within the service, both script
copies and their parent directories are root-owned and immutable to the deploy
account, and the adjacent bootstrap-config.json files match the fixed app paths.
Keep the two files for each app under /usr/local/lib/cdnn-retention/{backend,frontend}
and record the reviewed source SHA. Confirm no .env reads, unrelated writes,
or restart commands in the reviewed scripts. Validate the units with
systemd-analyze verify on the host. Initially run the service with --dry-run
instead of --apply and without enabling the timer. Review journal output and
the active artifacts before enabling apply or routine scheduling.

Example cdnn-retention@.service:

    [Unit]
    Description=CongDongNgonNgu release retention for %i

    [Service]
    Type=oneshot
    ExecStart=/usr/bin/python3 -I /usr/local/lib/cdnn-retention/%i/retention.py --apply
    TimeoutStartSec=15min
    UMask=0077
    NoNewPrivileges=yes
    PrivateNetwork=yes
    PrivateDevices=yes
    ProtectKernelTunables=yes
    ProtectKernelModules=yes
    ProtectControlGroups=yes
    ProtectHome=read-only
    ProtectSystem=strict
    ReadWritePaths=/var/www/congdongngonngu
    ReadOnlyPaths=-/var/www/congdongngonngu/backend/.env -/var/www/congdongngonngu/frontend/.env
    CapabilityBoundingSet=CAP_CHOWN CAP_DAC_OVERRIDE CAP_FOWNER CAP_SYS_PTRACE

The release scan rejects mount points inside the app roots, so the example
uses the common parent as the writable mount and relies on the script's fixed
app path and deletion allowlist within it.

Example cdnn-retention@.timer:

    [Unit]
    Description=Schedule CongDongNgonNgu release retention for %i

    [Timer]
    OnCalendar=daily
    Persistent=true

    [Install]
    WantedBy=timers.target

Instantiate only cdnn-retention@backend.timer or cdnn-retention@frontend.timer.
Review each matching service journal after its first run. To suspend periodic
cleanup, disable the matching timer; this has no application lifecycle action.
Do not grant sudo or process-inspection capabilities to the deployment account.
See [systemd.exec](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html)
and [systemd.timer](https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html).

## First VPS dry-run and reference scan correction

The operator verified that both live dist paths were real directories and that
@nestjs/core, pg and sharp resolved through the restored active Backend release
c8c6c98c5b116140a4c1c6f85ee7e15c7e61f349-50221128251-1. The initial retention
dry-run verified the SHA-256 checksums of the scripts and app configurations,
then deferred at backend/docs/deployment and frontend/docs. No deletion was
reported. This path error is emitted when a traversed directory differs in
ownership or filesystem, or fails the directory type check.

The follow-up permits mixed ownership when scanning readable app-local
references and continues to protect the release targets of links in those
directories. Deletion candidates still require the correct owner and filesystem.
The scan still defers on mount boundaries and unreadable references. Do not
change the ownership of live or unrelated files to bypass a dry-run refusal.
Rerun both dry-runs with the reviewed correction, record the exit codes and
proposed actions, and reconcile any remaining deferrals before scheduling apply.

- [Backend correction PR #243](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/pull/243)
- [Frontend correction PR #97](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/pull/97)

## Backend Production follow-up (2026-12-18 UTC)

Backend PR #242 merged at 07:47 UTC before the reference scan correction. The
[main CI and deploy run](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/actions/runs/50251037867)
verified SHA 669e51889b49078acd11f4a4a0cab5f77a6c6012 at 08:07 UTC. Its automatic
retention deferred because an application process could not be inspected. The
operator's earlier c8c6c98 dependency results precede this deployment and do not
identify the current active dependency path.

Both reference scan corrections passed post-merge dev CI.
[Backend promotion #244](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/pull/244)
and [Frontend promotion #96](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/pull/96)
were held in draft until the corrected host dry-runs and owner release approval. See the approved release record below.
The revised dry-run must establish process visibility under the operator account.
If automatic retention still defers under the deploy account, evaluate the
reviewed scheduled operator configuration before authorizing its first apply.

## Approved release and host verification

The operator ran the checksum-verified correction as root for both applications.
Both dry-runs returned 0 with no proposed deletions. The owner then explicitly
approved the two dev-to-main promotions.

- Backend #244 merged as 86e2c67b0f6fafd28de9f6a6761658c60b6054b9.
  [Main CI/deploy](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Back-End/actions/runs/50263989947)
  succeeded and the deploy log verified that exact SHA. Public health returned
  success:true, status:ok and environment:production.
- Frontend #96 merged as 03987b618cc492e1e436b430c6378cd384838b2a.
  [Main CI/deploy](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/actions/runs/50264010883)
  succeeded and the public Production marker confirmed the exact SHA. The current
  entry JavaScript/CSS and two previously confirmed historical entry hashes each
  returned HTTP 200.

Both deployment jobs emitted a retention deferral because the deployment account
could not inspect a process. Automatic removal on the VPS is still pending.
The follow-up was a checksum-pinned root dry-run in a transient systemd service
using the same filesystem and capability settings as the proposed timer service.
Review the new snapshot and its exact proposed paths before authorizing an apply
or enabling the timer. No scheduled service or timer was installed by the release.

## Earlier systemd dry-run and seven-path approval

The operator verified the source checksums and the active Backend dependency
target for Production SHA 86e2c67. Both transient services returned 0 under
the proposed timer settings. Backend reported no proposed deletions.

The first Frontend list contained two paths for run 50264010883. An intervening
[Phase30 TEST deployment](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/actions/runs/50288475844)
changed the list, so the guarded apply stopped before deletion and the timer
installer did not enable the units. The subsequent
[production restore](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/actions/runs/50292050651)
verified the same SHA with the production profile.

The renewed systemd dry-run returned 0 for each app. Backend still proposed no
deletions. The owner approved the following exact Frontend plan and both daily
timers at 03:30 UTC.

| Run | Approved paths under the Frontend app root |
| --- | --- |
| 50264010883 | .cdnn-next, .cdnn-rollback and .releases entry for the run |
| 50288475844 | .cdnn-rollback and .releases entry for the run |
| 50292050651 | .cdnn-rollback and .releases entry for the run |

Each run path includes SHA 03987b618cc492e1e436b430c6378cd384838b2a and attempt 1.
The verified original directories associated with runs 50288475844 and
50292050651 are retained. The approved seven-path plan is checked both in
dry-run and in the apply implementation under one shared lock. Local fixture
verification accepts the exact set regardless of order and rejects a list
with an extra or missing path before any deletion.

Enable the timers only after the first apply is verified. The first apply checks
the live and retained backup inodes, archive metadata for all three runs, and
absence of all seven paths. The timer installer verifies the unit syntax,
exact source digests, root ownership and first-apply evidence. It reports both
timers' enabled, active and next-trigger state. Actual VPS apply and timer
results remain pending operator output.

## Current cleanup review and timer activation

The seven-path approval above applied to an earlier snapshot. A subsequent
Frontend deploy changed the marker. Apply and timer installation stopped before
mutation. The later [Production profile restore](https://github.com/CongDongNgonNgu/CongDongNgonNgu-Front-End-Web/actions/runs/50759742303)
verified Frontend SHA 1fa7cd0e2e87195aa95f546eac48226b5b5a367f.

The operator's latest transient systemd dry-run returned 0 for both applications.
It proposed three Backend paths and 46 Frontend paths. These counts are
observations for that snapshot. Review the exact live list at the terminal.

- Run the checksum-pinned review for both applications. It prints the active
  identities, verified backups and candidate paths. Type the displayed
  confirmation only after reviewing that snapshot. Pressing Enter stops.
- Both application locks are acquired in a fixed order. Before removal, both
  plans are rechecked. Each apply rechecks the exact candidate paths and
  inodes. After removal, the scripts check live and retained backup identities,
  archived activation metadata and the absence of approved paths.
- After RETENTION_APPLY_OK, use the printed RETENTION_RECEIPT value in the
  timer installer. It verifies a root-owned receipt and rechecks live,
  dependency, backup and archive identities before enabling the two timers.
  Each timer is scheduled for 03:30 UTC daily.

Local synthetic tests verified rejection of changed plans, live inodes, backup
inodes and Backend dependency inodes, and refusal to enable cleanup if a retired
path still exists. The operator later verified the apply receipt and enabled both timers. See the runtime record below.

## VPS apply receipt and timer activation

On 2026-12-22 the VPS operator reported RETENTION_RECEIPT_OK. The installer
revalidated the successful two-application apply receipt against both live
directory inodes, the Backend dependency target, retained backups, archived
metadata and absence of the approved candidates before enabling timers.

Both cdnn-retention@backend.timer and cdnn-retention@frontend.timer were
enabled and active, with the next trigger shown as 2026-12-22 10:30:00 +07.
The first scheduled service execution had no LAST value at that check and
remains to be verified from the two service results.

Post-apply HTTPS verification returned Backend Production health ok and
Frontend Production marker 1fa7cd0e2e87195aa95f546eac48226b5b5a367f. Current
Frontend JS/CSS and three historical entry JS paths returned HTTP 200:
index-CL0GuC96.js, index-Bx-vIbsd.js and index-BDZ2AARZ.js.
