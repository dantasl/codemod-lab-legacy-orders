# Check boundary crossings

| Field | Value |
| --- | --- |
| ID | WORK-009 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md); [WORK-008 — Check source completeness](WORK-008.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/boundary-crossings.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Verify immediate inbound/outbound relationships across the repository boundary and compare with API, CLI and Finance contracts.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Compare recorded boundary with containing workspace/repository.
2. Inspect outbound shared libraries/config/schemas/services and inbound consumers in accessible sibling manifests/direct references.
3. Name path/contract, direction and component; distinguish external crossings from internal dependencies.
4. Record inspected/uninspected areas; no matches do not prove no consumers. Route conflicts to initialize; deeper mapping belongs to assessment.

## Required evidence

- Inbound/outbound crossings and affected components with evidence.
- Coverage limits, new consumers and intent decisions.

## Result

**Outcome:** not_run
