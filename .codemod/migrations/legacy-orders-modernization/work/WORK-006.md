# Check analysis tooling

| Field | Value |
| --- | --- |
| ID | WORK-006 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/analysis-tooling.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Check only tools required by accepted environment guidance or verified source stack; graph work is WORK-010.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read environment and intent; identify applicable tools without inventing requirements.
2. For each applicable CLI, record path, version and help/documentation coverage for intended mode.
3. If none applies, state not_applicable and why; route missing required tools to initialize.

## Required evidence

- Tool availability/language-mode evidence or justified not_applicable.
- Required gaps and affected work; no source measurement or graph indexing.

## Result

**Outcome:** not_run
