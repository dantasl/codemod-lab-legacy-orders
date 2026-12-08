# Investigate architecture and migration impact

| Field | Value |
| --- | --- |
| ID | WORK-012 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md); [WORK-010 — Build source relationship evidence](WORK-010.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/architecture-and-impact.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Map components, connections, API/order/invoice flows, contracts, coupling and target impact.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read accepted source/stack/completeness/crossing/graph results; confirm baseline and coverage.
2. Assign stable component/flow IDs and trace entrypoints, stores and integrations with citations.
3. Assess target impacts and verify material support claims from current official sources; do not select architecture or expand scope.
4. Account for inspected/partial/uninspected/excluded areas.

## Required evidence

- Components, connections and flows with citations.
- Compatibility impact/confidence, coverage gaps and graph evidence.

## Result

**Outcome:** not_run
