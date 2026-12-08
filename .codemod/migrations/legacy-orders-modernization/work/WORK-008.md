# Check source completeness

| Field | Value |
| --- | --- |
| ID | WORK-008 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/source-completeness.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Check required source/build inputs across the full recorded boundary.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Inspect imports, shared configuration/build inputs, submodules and large-file placeholders.
2. Locate generated source, schemas/data definitions/storage mappings, runtime/deployment descriptors and schedules.
3. Identify private/binary/unavailable inputs, separating intentional external inputs from missing requirements.
4. Record coverage and what each gap blocks; do not generate replacements or widen scope.

## Required evidence

- Available/missing/generated/external inputs with coverage.
- Downstream effects and ownership/boundary gaps routed to initialize.

## Result

**Outcome:** not_run
