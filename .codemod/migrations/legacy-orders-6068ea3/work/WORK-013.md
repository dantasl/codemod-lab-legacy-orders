# Identify actors and user journeys — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-013 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-004](WORK-004.md), [WORK-008](WORK-008.md), [WORK-009](WORK-009.md) |

**Procedure** — `codemod:assess`, `skills/assess/references/investigations/actors-and-journeys.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-013](WORK-013.md), parent [WORK-011](WORK-011.md).

## Scope

Connect finance and caller goals to the API and CLI.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Distinguish documented roles from inferred callers.
2. Trace preconditions, permissions, outcomes and gaps.

## Required evidence

- Stable actor and journey IDs, evidence and links to affected flows.

## Result

**Outcome:** limited

2026-12-16T02:18:40Z · Local macOS arm64 · checkout root · Git 2.54.0. Reviewed the pin and boundary above via git show against [source relationships](WORK-010.md) and [execution evidence](WORK-007.md). Application diff empty. Direct inspection, no index.

## Actors and journeys

| Actor ID | Role and kind | Goal / responsibility | Evidence and open questions |
| --- | --- | --- | --- |
| ACT-finance | Simulated human team | Receive identical invoices nightly | [Requester](../reports/intent.md) confirms this outcome. Downstream reading process unknown. |
| ACT-client | External HTTP caller | Enter and retrieve orders | [README](../../../../README.md) 8,25–26. Human owner unknown. |
| ACT-key | Key-bearing caller, possibly ACT-client | Control eligibility | [Server](../../../../server.js) 73–78. No specific human role established. |
| ACT-job | Scheduled or manual CLI caller | Generate invoices | [Job](../../../../jobs/invoice.js) 1,36 and package.json 8. Schedule owner and timezone unverified. |

- **JRN-order** · ACT-client submits JSON and gets an open order for later lookup (F1, C1/C3). Starts unheld and uninvoiced. Creation and listing observed. Individual retrieval and invalid input traced only. Incorrect defaults could change eligibility.
- **JRN-hold** · ACT-key starts with an existing order and valid key. Hold excludes the order on the next run. Release allows later billing if otherwise eligible (F2 → F3, C1/C3/C2). Tests 63–80 and 90–95 exercise missing hold credentials, deferral, release and post-invoice hold conflict. Missing release credentials untested.
- **JRN-night** · ACT-job invokes the CLI with accessible arrays. ACT-finance relies on one invoice for each eligible order at the same amount. F3 reads, computes and persists invoices, then reports a count (C2/C3). The CLI example confirms a zero-count repeat. External finance consumption, scheduling, partial writes and recovery unobserved. No assumption of a deployed scheduler.
- F4 is verification context. No separate admin journey is asserted by the static page or intent.

## Activity

- 2026-12-15 · Codex · Reconciled the three journeys with [architecture](WORK-012.md) and recorded unknown callers separately from the finance requirement.
