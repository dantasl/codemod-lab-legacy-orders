# Source completeness — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-008 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md), [WORK-004](WORK-004.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/source-completeness.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-008](WORK-008.md), parent [WORK-002](WORK-002.md).

## Scope

Check required code, data, configuration and operational inputs.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Resolve imports and scripts and inspect tracked data definitions.
2. Check external infrastructure, generated files, LFS and submodules.

## Required evidence

- Required inputs and impact of missing or external artifacts.

## Result

**Outcome:** passed

2026-12-16T02:16:57Z · Local macOS arm64 · checkout root · git ls-tree, git show and git grep for LFS pointers at the pin, unmeasured.

All 14 blobs present. [server.js](../../../../server.js) lines 2–7 and [jobs/invoice.js](../../../../jobs/invoice.js) lines 2–3 resolve built-ins and both shared modules. Test imports at lines 4–9 are built-ins. No private packages, binary-only inputs, symlinks, missing includes, submodules, LFS stubs, generated dependencies or parent build files detected. Data layouts live in server.js 53–61 and jobs/invoice.js 12–17 with sample JSON in data/. No schema or database service required. Routes, static asset, runtime defaults and scripts present. Scheduler installation, deployment credentials and Jenkins infrastructure are external. Job line 1 mentions 02:00, with no schedule definition or timezone to verify. None prevents local source execution.

## Activity

- 2026-12-15 · Codex · Reconciled all local modules and fixtures. Scheduling remains unverified.
