# Identify and approve source behaviors — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-016 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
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

**Outcome:** limited

**Catalog:** [System — Migration behaviors](../reports/migration-behaviors.md).
**Technical completion time:** 2026-12-08T21:38:33+00:00 (UTC).

15 stable behavior entries plus four details and three data contracts cover C-01–07/F-01–07 and the local portions of known journeys. [WORK-017](WORK-017.md) planning and [WORK-023](WORK-023.md) extraction are Done after independent review under explicit delegation. [Independent source review](../reports/behavior-source-review.md) verified exact source-description snapshot `125ce8d026ae94b73c1bcc04ee821591305f18d5`; zero material findings or required local omissions. Two nonblocking notes and their dispositions are recorded. Current behavioral substance is unchanged from the reviewed snapshot; only review annotations/navigation were updated.

**Awaiting human approval:** Every current behavior and its linked details/contracts/evidence qualifies as a current-source description, including defects and incidental behavior. The requester may approve all 15 as a catalog, correct specific IDs, propose changes, or request discussion. Approval describes the source accurately; it does not authorize unsafe preservation or implementation. No catalog approval is inferred from accepting the assessment or delegating technical completion.

**Limits:** No new tests/scans/target execution; source-derived exceptions remain static. External finance delivery/scheduler/Jenkins/API callers remain unverified. No approved brief or target exists. Mandatory catalog review blocks downstream brief work.

## Activity

- 2026-12-08T21:28:34+00:00 — Codex: Assessment accepted; started requested behavior work. Planning/package technical completion explicitly delegated after independent review; catalog approval remains requester-only.

- 2026-12-08T21:38:33+00:00 — Codex: Catalog saved and source-verified; package/review evidence linked. Submitted all 15 source descriptions and shared details/contracts for requester approval.

- 2026-12-08T21:47:48+00:00 — Requester (recorded by Codex): “I approve all 15 behaviors in the catalog. Continue with the migration brief, and update the lab report and README on the codemod branch.” Approval covers saved catalog at 1da2364d61554dde426e4868a0cd0b2bc00d5f17, including linked details, contracts and qualifications. Source descriptions unchanged.
