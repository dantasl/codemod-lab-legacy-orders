# Run integrated target verification

| Field | Value |
| --- | --- |
| ID | WORK-022 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Final verification |
| Parent | [WORK-020 — Verify target behavior — Whole migration — System — Migration](WORK-020.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md); [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md); [WORK-021 — Map final behavior and scenario coverage](WORK-021.md) |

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

**Outcome:** not_run

**Parent:** [Whole-migration verification](WORK-020.md).

**Coverage map:** [WORK-021](WORK-021.md); required prerequisite.
