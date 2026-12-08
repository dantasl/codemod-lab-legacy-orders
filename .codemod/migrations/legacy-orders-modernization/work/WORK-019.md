# Define target-stack guidance

| Field | Value |
| --- | --- |
| ID | WORK-019 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md) |
| State | In Progress |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md) |

**Procedure:** codemod:brief — skills/brief/references/planning/target-stack-guidance.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Research reusable conventions for Node.js 22, TypeScript, allowed framework, validation, security and CI; research only.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read accepted choices, repo guidance, assessment/preflight evidence and environment.
2. Research current official docs for allowed targets; label requirements/defaults/proposals/unknowns.
3. Consider migration tools only when justified; record applicability without installation or execution.
4. Create guidance only with substantive evidence; read back and hand off.

## Required evidence

- Conventions, authority and rationale.
- Current sources/date/version and research-vs-tested status; resource only when substantive.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T21:47:48+00:00 — Codex: Started official-source research; brief technical completions explicitly delegated after independent review. No environment setup or implementation.
