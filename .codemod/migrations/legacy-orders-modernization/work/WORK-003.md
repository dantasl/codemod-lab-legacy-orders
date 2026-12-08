# Check workflow access

| Field | Value |
| --- | --- |
| ID | WORK-003 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | In Progress |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/workflow-access.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Verify this task can load CodeMod skills and read/write the bound Git records and report store; no source checkout is needed.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read this issue, comments, blockers, home/binding, full intent and Execution environment, parent and requested checks. Use only bound Git and saved report path; blockers or inaccessible records keep it unstarted. If provider access fails, report and stop other checks.
2. When eligible, set In Progress and record this task's actual local context.
3. Verify codemod, workflow, initialize, status, preflight, assess, behaviors, brief, transform and verify-target are exposed/readable from one package; record plugin ID/version/location and compare [CodeMod version redacted]. Read preflight/check instructions, templates, shared record/execution guidance, Git adapter and CodeGraph guidance. Do not install/copy files to bypass gaps.
4. Read extra skills and setup; Open/None enables none. Inspect later-stage instructions without activating them.
5. Record runtime, plugin/skills, provider/report read and write evidence, gaps and affected checks in this Result; save/read it back. Do not make dummy records, probe unused capabilities, expose credentials, change siblings or source.
6. Apply mapped review/acceptance. Missing required files, version or records keeps work unfinished and names a fix. If requested standalone, stop; otherwise continue only after this check is accepted.

## Required evidence

- Actual host/plugin/skill evidence; readback of home, intent, environment and report-store access.
- Write access evidenced by this substantive record only; gaps and affected work named.

## Result

**Outcome:** not_run
