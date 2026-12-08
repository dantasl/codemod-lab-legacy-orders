# Identify and approve source behaviors — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-016 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | In Progress |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-011 — Assess migration — System — Migration](WORK-011.md) |

**Procedure:** codemod:behaviors — skills/behaviors/SKILL.md and skills/behaviors/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Coordinate source behavior extraction and requester approval of the current catalog before implementation planning.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Reconcile accepted intent, baseline, reviewed assessment and relationship evidence.
2. Plan bounded packages in WORK-017 before creating package issues.
3. Extract factual behavior with conditions/exceptions/citations; separate source evidence from desired behavior.
4. Reconcile coverage and save catalog only with substantive findings.
5. Submit every current behavior for requester approval; stop before implementation planning.

## Required evidence

- Source-verified behavior claims with citations and conditions.
- Coverage/gaps, checkpoints and human approval; child completion is not catalog approval.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T21:28:34+00:00 — Codex: Assessment accepted; started requested behavior work. Planning/package technical completion explicitly delegated after independent review; catalog approval remains requester-only.
