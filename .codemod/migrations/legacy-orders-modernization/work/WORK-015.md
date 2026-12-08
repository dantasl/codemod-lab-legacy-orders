# Assess security

| Field | Value |
| --- | --- |
| ID | WORK-015 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/security.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Assess existing and target security implications, including API auth, config/secrets, input, storage, dependencies and CI.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Review applicable existing scans and scope/revision/date.
2. Inspect trust boundaries, auth, inputs/outputs, storage, config and CI; separate existing weaknesses, target risks and gaps.
3. Verify material claims from official sources; redact credential evidence and never inventory raw secrets.
4. Do not launch an unrequested scan or fix source.

## Required evidence

- Source-backed risks with uncertainty and affected boundary.
- Redacted evidence, coverage limits and open decisions.

## Result

**Outcome:** not_run
