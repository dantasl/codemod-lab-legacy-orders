# Boundary crossings — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-009 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md), [WORK-004](WORK-004.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/boundary-crossings.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-009](WORK-009.md), parent [WORK-002](WORK-002.md).

## Scope

Distinguish callers and dependencies from shared internal files.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Trace API, CLI, configuration and CI references.
2. Compare inbound and outbound crossings with intent.

## Required evidence

- Contracts, external dependencies, uninspected callers and conflicts.

## Result

**Outcome:** passed

2026-12-16T02:16:57Z · Local macOS arm64 · git show and inventory from checkout root · duration unmeasured.

| Direction | Crossing and evidence | Scope |
| --- | --- | --- |
| Inbound | [README](../../../../README.md) 20–26 and server.js 27–86 expose HTTP health, orders, hold/release with a key, and static assets. | External client identities unknown. The internal test harness is an example caller. |
| Inbound | package.json 7–9 and jobs/invoice.js 1,36 describe an external job caller and count on stdout. | Finance reliance confirmed in intent. Scheduler and file readers outside the pin unknown. |
| Both | config.js 3–5, lib/store.js 4–19 use port and paths from the environment, read and write order and invoice JSON. | The modules and default files are inside the repository. Configured paths may be external. Tax and key are literals. |
| Outbound | Jenkinsfile 6–10 invokes external build and deployment tools. | CI infrastructure outside scope. No outbound application service calls found in runtime JS. |

The full repository is the boundary. No sibling package in the tree. Outside consumers and infrastructure were not searched. No conflicting contract identified.

## Activity

- 2026-12-15 · Codex · Verified the API and job as the two contract surfaces. Preserved uncertainty about external consumers.
