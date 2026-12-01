# Closed VIDEO inner-command admission

Accepted source design after independent adversarial review. Protocol-only implementation may proceed in isolation while the corrected IMAGE PR completes verification. No VIDEO execution, actual-process ownership, resource isolation or FINALIZE activation follows from this protocol.

## Fixed original invocation and sequence

A future original VIDEO invocation creates exactly one parent-owned manager before outer worker dispatch. Capture the original owner, original IPC channel object, original AbortSignal, one finite absolute monotonic deadline and trusted admission/send/original-close callbacks as closed own-DATA fields. Reject getters and identity substitution. Never serialize SQL, credentials, executable names, arguments, arbitrary paths or environment on the admission channel.

The finite ordered sequence is TIME_VERSION, FFMPEG_VERSION, FFPROBE_VERSION, SOURCE_PROBE, SOURCE_DECODE, NORMALIZE, OUTPUT_PROBE, OUTPUT_DECODE, THUMBNAIL, THUMBNAIL_DECODE. Outer Node dispatch remains a separate required original gate. TIME_VERSION explicitly covers verifyBundledNativeTime's present synchronous --version invocation; it cannot remain outside the eventual observed path.

Each offer contains the parent-selected kind, sequence and freshly generated bounded nonce plus an opaque parent-only ticket. Admit requests only from the exact original configured channel and an exact own-DATA echo. Consume the offer synchronously before awaiting admission. Capture the original command-observer promise before the first asynchronous gate. At most one offer/gate/permit/command observer is outstanding. Wrong channel, malformed, duplicate, replayed or out-of-order requests permanently stop forward dispatch rather than selecting another command or nonce.

The original admission callback must yield a strict finite absolute deadline no later than the original limit. Recheck signal, seal and deadline synchronously immediately before the captured permit-send hook. Mark permit MAYBE_SENT before that hook. A throw or lost delivery acknowledgement retains the original ticket and blocks advancement; do not reissue a permit or replacement nonce. Protocol delivery is not proof of STARTED or closure.

## Original closure and sealing

Only the captured parent-side original command observer can allow the next offer after the current command has actually closed. A child completion message never advances the state. A closure arriving before the expected permit is fail-closed. Synchronous seal permanently stops all future offers and permits. Late original admission/closure may settle bookkeeping but cannot reopen dispatch. Unknown original observation remains retained; no scan, replacement observer, automatic retry or timer-created grant.

Use labels such as PROTOCOL_COMPLETE and SEALED_PENDING. Do not expose SUCCESS, QUIET, OS-UNSENT or provider authority. Completing ten protocol steps is insufficient for VIDEO success: actual original native descendants, outer child, stdio, output validation and owned-directory closure remain independently required. The callback boundary is trusted future integration, not a fabricated proof API for HTTP or worker-controlled input.

## Required proofs and unresolved OS integration

Test closed inputs/accessors, original owner/channel/ticket identity, finite ordering, duplicate before/after await, seal during blocked admission, strict deadlines, late fulfilled gates, unknown send acknowledgement, forged completion, late original closure and complete ordered ten-command bookkeeping. Unit-controlled promises attest protocol transitions only.

A numeric PID or PGID cannot be upgraded into delayed original ownership. Linux pidfds identify tasks, but obtaining one after fork safely requires preserving the unreaped original child under the documented conditions; clone with CLONE_PIDFD is the alternative when those conditions do not hold. See the [Linux pidfd_open manual](https://man7.org/linux/man-pages/man2/pidfd_open.2.html) and [wait/waitid manual](https://man7.org/linux/man-pages/man2/waitid.2.html). A delegated cgroup is another candidate requiring actual host support and ownership verification; cgroups inherit membership on fork, while migration leaves pre-existing descendants unaffected. See [Linux cgroup v2 documentation](https://www.kernel.org/doc/html/latest/admin-guide/cgroup-v2.html).

No OS ownership mechanism is selected by this protocol increment. Resolve and prove it before integrating controlled VIDEO. Preserve ordinary APIs/caps and Windows behavior; a new Linux-only observed path must fail closed on unsupported hosts. Real TEST deployment, physical cleanup, natural seven-day history and phases003-006 remain required. STOP before31.

Subsequent feasibility review clarified that waitid(P_PIDFD) needs Linux5.4, beyond pidfd_open5.3. [The direct-child proc list](https://man7.org/linux/man-pages/man5/proc_tid_children.5.html) may omit live children while other children exit; it is only a discovery hint. A possible subreaper broker must be the sole waiter and use authoritative ECHILD including clone children (__WALL), not list emptiness, as part of eventual closure. Unexpected broker exit or an unauthenticated/missing terminal record remains UNKNOWN. Parent-local performance.now() values are not cross-process/C clock timestamps; resolve conservative shared monotonic mapping before actual dispatch. An isolated owned-kernel feasibility probe is being authored; no production OS design has been accepted.
