# Check build toolchain

| Field | Value |
| --- | --- |
| ID | WORK-007 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Backlog |
| Assignee | Codex |
| User required | Yes |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/build-toolchain.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Establish Jenkins/build context and source/target toolchain readiness. Mixed source work waits for Source access; target-only probes require authorization.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Inspect Jenkinsfile, package scripts/manifests, dependencies, build entrypoints and accessible CI history.
2. Inventory tests/fixtures and coverage. Record build/test outcomes only when authorized and safely isolated; no source edits or CI triggers.
3. Resolve target capabilities and tool choices; defer validation while choices remain open; use only disposable target scratch space when defined.
4. Report source build/tests, target checks, CI history and browser needs separately; route setup changes to initialize.

## Required evidence

- Build/CI context and coverage limits.
- Source/target outcomes if authorized, or explicit unrun/deferred reason; no source changes.

## Result

**Outcome:** not_run
