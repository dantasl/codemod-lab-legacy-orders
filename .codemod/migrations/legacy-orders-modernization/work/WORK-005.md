# Detect the source stack

| Field | Value |
| --- | --- |
| ID | WORK-005 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/detect-the-stack.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Inventory languages, manifests, frameworks, dependencies, configured versions, build/package tools, CI, deployment and hidden configuration across the full boundary.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Inspect the recorded baseline including supporting code.
2. Identify languages, representative files, dependencies and configured versions from manifests/locks.
3. Record build, generators, Jenkins/CI, deployment and configuration paths without secret values.
4. Count files and approximate language/type shares; exclude Git/caches/build output, distinguish generated/vendor content and note exclusions.

## Required evidence

- Repository-relative inventory with citations.
- Counts/shares, exclusions and coverage; configured versus installed versions separated.

## Result

**Outcome:** not_run
