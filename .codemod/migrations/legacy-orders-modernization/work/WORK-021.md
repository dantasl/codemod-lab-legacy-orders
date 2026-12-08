# Map final behavior and scenario coverage

| Field | Value |
| --- | --- |
| ID | WORK-021 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Final verification |
| Parent | [WORK-020 — Verify target behavior — Whole migration — System — Migration](WORK-020.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md); [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md) |

**Procedure:** codemod:verify-target — skills/verify-target/references/records.md#final-verification-placeholders

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Map approved behaviors, journeys and criteria to whole-migration scenarios, assertions, evidence and gaps.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read approved catalog and brief.
2. Map each obligation to scenario/assertion/evidence or gap, including cross-phase cases.
3. Inspect candidate dependencies and cite evidence or leave pending.
4. Create specialist work only when warranted; save and review map.

## Required evidence

- Traceable coverage map, exact input IDs, evidence and gaps.
- Review-ready mapping; missing implementation stays explicit.

## Result

**Outcome:** not_run

**Mapping:** Not prepared.

**Parent:** [Whole-migration verification](WORK-020.md).
