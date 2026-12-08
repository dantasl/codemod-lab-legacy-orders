# Prepare migration brief — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-018 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | In Progress |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-019 — Define target-stack guidance](WORK-019.md); [WORK-024 — Review target design](WORK-024.md); [WORK-011 — Assess migration — System — Migration](WORK-011.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md) |

**Procedure:** codemod:brief — skills/brief/SKILL.md and skills/brief/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Synthesize accepted intent, reviewed assessment and approved behaviors into phased plan and queued implementation breakdown.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Reconcile accepted inputs, relationships, guidance and open decisions.
2. Plan phases, criteria, dependencies, validation/recovery, risks and handover; do not adopt the lab's two-phase suggestion without evidence.
3. Prepare Migration and phase-check issues with direct acyclic blockers.
4. Save/read back plan/queue, submit for requester acceptance, stop before implementation.

## Required evidence

- Accepted behaviors mapped to target/criteria.
- Phased plan and verified queued work; human acceptance remains required.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T21:52:59+00:00 — Codex: Guidance and independent design review complete; catalog explicitly approved. Started synthesis and full implementation backlog under standing POC authorization.
