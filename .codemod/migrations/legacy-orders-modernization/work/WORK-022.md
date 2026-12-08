# Run integrated target verification

| Field | Value |
| --- | --- |
| ID | WORK-022 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Final verification |
| Parent | [WORK-020 — Verify target behavior — Whole migration — System — Migration](WORK-020.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md); [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md); [WORK-021 — Map final behavior and scenario coverage](WORK-021.md); [WORK-025](WORK-025.md); [WORK-027](WORK-027.md); [WORK-028](WORK-028.md); [WORK-030](WORK-030.md); [WORK-031](WORK-031.md); [WORK-033](WORK-033.md); [WORK-034](WORK-034.md) |

**Procedure:** codemod:verify-target — skills/verify-target/references/execution.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Independently execute accepted coverage against one integrated candidate after authorization and prerequisites.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Resolve coverage/upstream blockers; identify candidate, runtime, fixtures, commands and independent verifier.
2. Execute mapped behavior/quality and cross-phase cases; challenge assertions and demonstrate failing canary, restoration and clean rerun.
3. Record per-case results/raw evidence; keep source parity separate.
4. Route defects to Transform repair; rerun only when authorized; submit coverage reconciliation for review.

## Required evidence

- Exact candidate/input/runtime and independent reviewer.
- Per-case outcomes, canary, gaps, durable evidence and review.

## Result

**Outcome:** verified

**Parent:** [Whole-migration verification](WORK-020.md).

**Coverage map:** [WORK-021](WORK-021.md); required prerequisite.

## Current authorization and candidate

2026-12-08T22:46:46+00:00 — Codex: Requester explicitly authorized whole-target independent checks, in-scope repairs and report/README updates. Prior standing POC technical delegation supplies routine review/acceptance authority; no main merge, deploy or schedule change. Exact integrated/published candidate79842b32894a9d66cbabcce49d7524c262acad09; state baseline96eefc1. Independent non-author whole_target_verifier assigned task-only context. Coverage WORK-021 must be saved/reviewed/accepted before WORK-022 execution; parent synthesis waits on accepted children. Existing phase/hosted evidence is input, not final verification. Estimate Unknown; no elapsed effort inferred.

2026-12-08T22:49:56+00:00 — Codex: Candidate rebound to accepted doc-only840ce044c0fda0b171820d13c7c27fa76859158f, published codemod/modernize; WORK-034 Done. All executable/test/fixture/dependency/workflow bytes match accepted79842b3. Coverage identities refreshed before acceptance/execution; original phase evidence preserved with unchanged-runtime compatibility basis. Final execution still pending.

2026-12-08T22:50:23+00:00 — Codex: All native prerequisites read/Done, including accepted WORK-021 and doc-only WORK-034. Explicitly started independent whole-target execution of accepted map on exact840ce04; original outputs and independent probes required. No broader completion/merge/deploy authorized.

## Accepted execution

2026-12-08T23:00:59+00:00 — Codex: Read original independent [execution evidence](../reports/final-execution.md), [complete output](../reports/final-output.txt), probe/control sources and manifests. Accepted under standing POC technical delegation. Exact published840ce044c0fda0b171820d13c7c27fa76859158f:46 committed +12 independent groups passed (58 unique), no required failed/errored/skipped/cancelled/pending/unrun/unknown groups. Six existing and five new controls proved sensitivity/failure propagation, restored fullCI46/46 and final supplement12/12. S1–S3 passed, all39 tracked and six compiled identities restored. No target defects or required repair. Original EPERM attempts and corrected verifier sampling/wording observations retained, not relabeled as target passes. Runtime22.23.2/npm10.9.8; current exact hosted push48180485607 independently inspected. No source/golden execution. Parent may synthesize accepted children on sameSHA now.
