# Verify target behavior — Whole migration — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-020 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Final verification |
| Parent | None |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md); [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md); [WORK-021 — Map final behavior and scenario coverage](WORK-021.md); [WORK-022 — Run integrated target verification](WORK-022.md) |

**Procedure:** codemod:verify-target — skills/verify-target/SKILL.md and skills/verify-target/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Coordinate independent whole-migration verification for one integrated candidate against accepted intent, behaviors and brief; candidate remains open.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Reconcile accepted inputs, implementation/phase issues, candidate and evidence; add direct blockers when actual issues exist.
2. Coordinate children; do not execute with unresolved gates or candidate.
3. Synthesize accepted child evidence for same candidate and map criteria to owner/result/resolution.
4. Route defects to Transform; save report only with substantive synthesis and obtain review.

## Required evidence

- Accepted child evidence for one candidate.
- Criteria/candidate/runtime/outcomes, cross-phase coverage, gaps/repairs and review.

## Result

**Outcome:** not_run

**Role:** Whole-migration verification parent in Final verification.

**Migration brief:** Open; pending accepted brief.
