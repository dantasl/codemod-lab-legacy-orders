# Preflight — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-002 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/SKILL.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-002](WORK-002.md), parent None.

## Scope

Verify workflow, source coverage, executable legacy baseline and target capabilities independently.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Checks

| Check | Issue | Result | Summary |
| --- | --- | --- | --- |
| Workflow access | [WORK-003](WORK-003.md) | passed | Package, Git reads and local record writes verified. |
| Source access | [WORK-004](WORK-004.md) | passed | Pinned origin and 14 original files confirmed. |
| Detect the stack | [WORK-005](WORK-005.md) | passed | Node CommonJS and built-ins, no package dependencies. |
| Analysis tooling | [WORK-006](WORK-006.md) | passed | Direct review and target type checks available. Optional scanners unavailable. |
| Build toolchain | [WORK-007](WORK-007.md) | passed | Legacy 5/5 and both target capabilities verified. |
| Source completeness | [WORK-008](WORK-008.md) | passed | Local inputs complete. External scheduling unverified. |
| Boundary crossings | [WORK-009](WORK-009.md) | passed | HTTP and CLI confirmed. External callers unknown. |
| Build source graph | [WORK-010](WORK-010.md) | passed | Direct source and configuration map covers in-tree relationships. |

P1 TypeScript readiness was refreshed separately in [WORK-027](WORK-027.md). Express passed in a subsequent refresh.

## Result

**Outcome:** passed for agreed scope with optional analysis limits

**Initial check** — 2026-12-16T02:18:10Z. All eight checks inspected the agreed context. Two have setup gaps.

| Capability | Readiness | Coverage and limits |
| --- | --- | --- |
| Workflow execution | ready | Local CodeMod and Git records verified. |
| Source analysis | limited | Direct tracing covers the full local source. Automated metrics, indexing and structural rewrite tools absent. |
| Source execution | ready | Node 22, unchanged npm test 5/5 and a separate CLI boundary check. HTTP listener permission required. No hosted CI or deployment evidence. |
| Target execution | ready | Node 22, TypeScript and Express verified offline. |

Source assessment can proceed. Return tooling gaps to Initialize and refresh affected checks before relying on those capabilities. Optional analyzers remain unavailable. Implementation can proceed using direct review.

## Activity

- 2026-12-15 · Codex · Reviewed all checks. Source evidence supports assessment despite the open target and analyzer setup gaps.

- 2026-12-15 · Build prerequisite resolved. Only the unrelated automated analysis tooling remains unavailable.

- 2026-12-15 · Codex · Final local capability reconciliation after the integrated check. [TypeScript project analysis](WORK-006.md) is available. All required local modes have evidence, using accepted direct inspection for the pin. Missing optional source analyzers remain a limit. No hosted or production capability was requested or inferred.
