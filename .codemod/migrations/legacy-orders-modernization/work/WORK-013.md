# Identify actors and user journeys

| Field | Value |
| --- | --- |
| ID | WORK-013 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/actors-and-journeys.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Ground actors and API/order/invoice journeys in user answers and source without inventing motivations.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Start with Finance and named API/CLI contracts; inspect entrypoints/permissions, separating technical roles from human goals.
2. Record stable actor/journey IDs, evidence and uncertainty.
3. Map to technical flow IDs when available; mark traced/partial/untraced/excluded and route material scope/permission ambiguity to initialize.

## Required evidence

- Grounded actors/goals/journeys and linked flows.
- Source-supported/inferred/executed evidence and unknown roles/permissions.

## Result

**Outcome:** not_run
