# Native source and worker verification checkpoint - 2026-12-02

Phase30-002 remains IN_PROGRESS/REMEDIATE_AND_RETEST;003-006 NOT_STARTED. Backend PR130 is fully integrated at TEST dev a3868b8e71bbefaa663506b0b3da73050a861a9e, with matching reviewed tree, successful final/postmerge CI and reproduction, and verified remote/local temporary-branch/worktree cleanup. PR131 worker custody and PR132 source checks remain draft and unaccepted pending final combined CI and shorter worker-window review. Two source deadline regressions are fixed with genuine RED/GREEN evidence. Production and runtime flags unchanged; whole VIDEO/resource/SQL/private TEST/provider/retention/physical-cleanup gates remain open. STOP before31.

## PR130: verified integration and cleanup

Reviewed head81526e7b8de49e479070a0c747794313b6eeab76/treee339729f492408607a900245a050b47421173eff. Final CI46682750557 and reproduction46682750559 SUCCESS. Actual Linux FD compatibility4/4 PASS,0skip,639.475397ms. Both SEI/AAC seven-command pipelines prove literal FD seeks/reopens, explicit MP4/image2 formats, faststart, current output validators and seven positive GNUtime RSS records each. These individual peaks do not prove aggregate192MiB usage.

Merged TEST dev a3868b8e71bbefaa663506b0b3da73050a861a9e has exactly the reviewed tree. Postmerge CI46787843563 and reproduction46787843482 SUCCESS. Verified clean expected source head, ancestry and remote ref before deleting feature/phase30-native-fd-compat remotely and locally, removing its clean worktree and pruning. Only its exact dependency junction was unlinked; primary dependencies remain present. Earlier3/4 Linux failure and its exact-pin executable staging correction remain recorded in [the preceding checkpoint](NATIVE-SEQUENCE-LIFECYCLE-20261201.md).

## PR131: worker step success is separate from full CI

Corrected60eacd5 actual Linux worker13/13 PASS,0skip. Full CI46684881624/job142776002967 nevertheless FAILED later at Build: the privileged test harness had created root-owned dist/attachments/processors/worker and ordinary Nest build could not unlink it. The same ownership failure affected PR132 full CI46686161631/job142780583607 after source11/11 PASS3541.513535ms and worker13/13 PASS10203.760939ms, both0skip.

Worker correction c53b45190350dc9cbd65b8ae1b550c47be266cd4/tree705f3379da9e750d06aa47bdbc7c0950bc5e4fd4 packages as the ordinary runner, logs actual source/compiler/ABI observations and exports its observed binary SHA. The sudo harness only verifies the prebuilt read-only package against that required independent pin; it neither compiles nor publishes into dist. No sudo ordinary build, checkout-wide permission change or bypass. New package13+prior14 guards PASS195.359ms; worker17 PASS10.992s, typecheck and actual Nest build PASS. Final CI46788881215 is still running; reproduction46788881080 SUCCESS. Additional review of the shorter worker gate lifetime through validation/cleanup remains open; do not merge before resolving it.

## PR132: source deadline fixes and combined verification

The same original ten-command protocol reaches fixed SOURCE_PROBE3 and SOURCE_DECODE4 after the three versions. Captured source/native/GNUtime images are bounded, sealed, audited with actual EOF, and independently gated. Genuine original child/subtree/stdio/metric/file/gate closure is required; a successful command alone is insufficient.

c37afe617dcc1f468f84ddd104194836fed913c2 rejects Infinity and numeric-string raw global deadlines before factory creation or Math.min clamping. Regression2RED preceded74tests/6suites PASS6.577s and typecheck.

Independent review found source finalization checked time before synchronous JSON/probe validation, allowing nativeLimit expiry while the event loop could not deliver the timer. Read-only exact-built-body reproduction returned success at clock201 with nativeLimit200. Commit09da1af0769cba6e8592f72c4a37fe4d7b43bbc1 rechecks original deadline/nativeLimit/seal/abort after validation, preserving genuine COMMAND_CLOSED custody. Real observer API regression:2fail/2pass RED5.514s, then76tests/6suites GREEN8.727s; nonincremental typecheck PASS. No exported test seam or synthetic closure authority was added.

Combined c4b9dcec3050c96f85ab2a06daa905f59319d009/tree36479852e74662f523994e025e3c67d9a0dbe2cb includes both deadline fixes and worker packaging repair. Workflow source/time/FD/worker/package steps occur exactly once; parsed workflow,13 package guards266.8613ms and typecheck PASS after merge. Final Linux/full CI46789556265 and reproduction46789556177 are running. Neither earlier step successes nor these pending runs establish final acceptance. Merge order remains131 before132, followed by exact merged-tree/postmerge CI/cleanup verification.

## Next eligible work and unchanged full acceptance

NORMALIZE5/OUTPUT_PROBE6/OUTPUT_DECODE7 is being implemented in an isolated worktree based on the same original protocol. It must keep actual normalized bytes private, C-owned output identity/seals/audit/EOF, the original15s lifetime, shortest command limits and original pending output/read/close tasks. THUMBNAIL8/THUMBNAIL_DECODE9 follow only from the genuine normalized result, with metadata-stripped JPEG bytes revalidated and decoded. None of this is yet accepted or runtime-enabled.

Whole-worker/native composition, aggregate192MiB/64MiB heap/one-thread/temp64MiB resource verification, exact SQL/profile/full-tuple publication/recovery, actual TEST boot/deployment/private R2/raw HTTP/cancellation/recovery, natural seven-day history and independent exact-owned physical absence remain mandatory. Follow [the original completion path](COMPLETION-PLAN-20261126.md).003 requires accepted002; no downstream bypass or Phase31 work.

The old approval-quota incident is superseded by actual successful escalated writes/pushes/cleanup. Available plan usage and the separate command-review quota must not be conflated; an old rejection is not evidence of a current block.
