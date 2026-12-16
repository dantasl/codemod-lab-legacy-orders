# Workflow access — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-003 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/workflow-access.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-003](WORK-003.md), parent [WORK-002](WORK-002.md).

## Scope

Verify the local CodeMod package and Git records without running the application.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. In dantasl/codemod-lab-legacy-orders, confirm the state branch above with git branch --show-current. From .codemod/migrations/legacy-orders-6068ea3/ read README.md, updates.md, work/WORK-001.md through WORK-010.md including Activity and Blocked by, reports/intent.md and reports/execution-environment.md. Check all dependencies for this issue are Done. Report unresolved decisions or inaccessible Git records without starting dependent work.
2. Edit the State row of work/WORK-003.md to In Progress. Confirm the local task and package identity.
3. Check the exposed codemod, workflow, initialize, status, preflight, assess, behaviors, brief, transform and verify-target SKILL.md files under the local CodeMod installation. Read preflight procedures and templates, Git record guidance, execution safety and CodeGraph instructions. Report unavailable files without installing anything.
4. Compare extra skill references against both reports. None are active for this check.
5. Replace the pending Result here, append dated Activity, read back both, and commit scoped changes locally with git add and git commit. Separate report reads from actual writes. Report unsaved work in chat if blocked.
6. Use In Review and User required set to Yes for unresolved human action, naming the owner and fix. Only Done satisfies dependencies. Stop dependent checks on any required gap.

## Required evidence

- Runtime, package, report and issue access, write evidence and gaps.

## Result

**Outcome:** passed

2026-12-16T02:16:32Z · Local macOS arm64 · from the checkout root unless specified. Duration unmeasured.

Read Git home, updates, both reports and work files 001–010 on the selected state branch. The approved intent is Done. All ten named skills were exposed. From the local plugin cache under `skills`, wc -c read all ten SKILL.md files, and cat read the templates, checks, Git adapter, safety and graph guidance. Version matches. No active extra skills.

The local approval commit and this result write/readback demonstrate scoped Git editing. Indexed reports were readable. Existing reports were created at initialization. No new report or deletion probe for this check. Source and toolchain readiness remain separate.

## Activity

- 2026-12-15 · Codex · Checked package identity, binding, records and write access. Technical prerequisites are being checked in sequence as requested. The requester reviews the resulting assessment.
