# Original Linux process probe - proposed feasibility contract

Status: PROPOSED_FEASIBILITY_PROBE_ONLY. This is not an accepted production OS observer or a controlled VIDEO implementation. Protocol source and owned Linux kernel experiments must remain separate from actual runtime/provider/Phase30 acceptance. Default flags and ordinary Windows behavior remain unchanged.

## Candidate kernel ownership model

A single-threaded C subreaper owns a closed self-fixture process tree. It sets default SIGCHLD, rejects SA_NOCLDWAIT and has no competing reaper. A direct child is captured with an original pidfd before any reap. A private fd is the only signal target; numeric PID/PGID signaling is forbidden. A child observed after reparenting must still be the broker's own unreaped direct child before pidfd_open. [pidfd_open](https://man7.org/linux/man-pages/man2/pidfd_open.2.html) documents the required unreaped-child conditions; [pidfd_send_signal](https://man7.org/linux/man-pages/man2/pidfd_send_signal.2.html) avoids targeting a reused numeric PID.

The broker uses [PR_SET_CHILD_SUBREAPER](https://man7.org/linux/man-pages/man2/PR_SET_CHILD_SUBREAPER.2const.html) to receive orphaned descendants of its closed fixture. The attribute is not itself containment or a security sandbox. Actual supported syscalls must be exercised; waitid(P_PIDFD) requires Linux5.4, beyond pidfd_open5.3. Unsupported, denied or uncertain observations remain UNKNOWN, never inferred closure.

The direct-child proc list is only a discovery hint: [proc_tid_children](https://man7.org/linux/man-pages/man5/proc_tid_children.5.html) explicitly warns it can omit live children during exits. An empty hint or reaching an iteration/time/32-record bound cannot establish closure. After the original root exits, the sole broker waiter must establish authoritative ECHILD with clone children included (__WALL) and every captured original child reaped. [wait/waitid](https://man7.org/linux/man-pages/man2/waitid.2.html) defines those wait semantics. No global /proc scan, name matching, restarted process, PID liveness probe or replacement observer is allowed.

## Closed fixture and uncertainty behavior

The probe accepts only compiled fixed fixture modes (such as a direct root, fork, double-fork/adoption, late child and injected observation failures). It has no arbitrary executable/argument/path/network bridge. Its terminal output can describe OWNED_FIXTURE_REAPED or UNKNOWN, never processing success or provider authority. Parent control EOF must seal starts and stop/drain only the original fixture tree. Malformed frames, missing terminal data, unexpected broker exit, EINTR exhaustion, pidfd errors and record overflow never become a quiescence assertion.

A possibly future production broker would need authenticated private terminal evidence plus original broker/stdio/task/output/removal closure; child close alone is insufficient. Worker-inherited control/status descriptors must be closed, and parent death must not leave forward dispatch enabled. Existing worker numeric-PID cleanup could not be retained in a controlled path. Broker startup and the broker's later Node fork need distinct fresh gates. These integration requirements are not implemented by the self-fixture probe.

Parent-local performance.now() deadlines must not be compared to another process or C CLOCK_MONOTONIC as if clocks shared an origin. A reviewed conservative common monotonic mapping is mandatory before actual dispatch. A new TTL calculated on receipt would extend the original deadline by IPC transit. This probe does not select or claim such a bridge.

## Actual proof containment and acceptance

Compile under an owned random temporary directory using strict C11 checks. Each actual fixture runs inside a separately created PID namespace with its own Node PID1 supervisor and bounded watchdog. Namespace-init must validate Linux, uid0, PID1, a different PID-namespace identity from the captured host namespace, exact compiled binary realpath/hash and closed fixture mode before starting C. Environment contains only the explicit minimum; NODE_OPTIONS, NODE_PATH and credentials are not inherited.

Failure cleanup terminates only that original namespace. The namespace supervisor must exit with a test failure if containment, compile, syscalls or expected observations fail; do not turn a skipped/unsupported run into Linux PASS. UNKNOWN cases may be safely contained and stopped by namespace teardown, but teardown itself is not proof that the C broker established original closure.

Locally this Windows host has neither installed WSL nor a C compiler. Static/JavaScript syntax checks are useful but actual Linux execution remains NOT_RUN until an independently reviewed CI command runs the owned kernel fixtures. No CI step or production runtime integration is authorized by an unreviewed probe implementation. Successful isolated kernel experiments still do not prove Render deployment resources, real native VIDEO ownership, provider ACL/cleanup or natural seven-day retention. Full Phase30 goal remains active; phases003-006 remain required. STOP before31.
