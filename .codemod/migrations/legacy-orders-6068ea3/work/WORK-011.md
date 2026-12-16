# Assess migration — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-011 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-012](WORK-012.md), [WORK-013](WORK-013.md), [WORK-014](WORK-014.md), [WORK-015](WORK-015.md) |

**Procedure** — `codemod:assess`, `skills/assess/references/reporting.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-011](WORK-011.md), parent None.

**Assessment** — [Legacy Orders — Migration assessment](../reports/assessment.md)

## Scope

Reconcile the four investigations and present a source assessment for the requester.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Verify revisions, scopes, evidence and limitations.
2. Join actor journeys to components and flows.
3. Synthesize findings, tradeoffs, scale, target risks and open decisions.
4. Save the assessment and stop for review.

## Required evidence

- Linked assessment, coverage and review handoff.

## Result

**Outcome:** limited

[Assessment](../reports/assessment.md) reconciles all four source investigations at b10c9fb5bad7bc62f0736a9c51d8efac1b4d1ce2. All conclusions concern the pinned sample. [Preflight](WORK-002.md) supports source execution and direct analysis. Automated tools and the target build remain unavailable. The proposed discount check is grounded in the [actual CLI run](WORK-007.md).

## Activity

- 2026-12-15 · Codex · The requester should review the assessment and proposed invoice comparison or request revisions. Stop here. No implementation or behavior approval is implied.
- 2026-12-15 · Codex recorded the requester’s decision on the assessment at d8e30593950eb338259d99b800374adee90066ac. “I accept the assessment.” The preflight limits still apply.
