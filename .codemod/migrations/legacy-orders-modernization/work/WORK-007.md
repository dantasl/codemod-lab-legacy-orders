# Check build toolchain

| Field | Value |
| --- | --- |
| ID | WORK-007 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | In Progress |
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

**Outcome:** deferred

**Checked:** 2026-12-08T21:06:37Z (UTC). **Source test:** `npm test` passed all 5 existing black-box parity tests (Node v26.8.1, npm 11.19.0; reported test duration 347.98 ms). The harness exercised HTTP order creation, auth, hold/release, invoice generation/totals, and hold rejection for invoiced orders. Its fixtures use temporary files. The initial sandboxed run failed because local socket binding returned EPERM; the same command passed with permission for its temporary local HTTP server. Source checkout remains unchanged.

- Jenkinsfile selects Node 8.9.4 and masks test failures with `|| true`. GitHub CLI exists but `gh auth status` reports an invalid token; CI run history could not be inspected. No CI was triggered.
- Installed Node is v26.8.1, not the target Node 22. TypeScript compiler is absent. No dependencies are declared, but the target framework is still intentionally deferred pending compatibility evidence and the migration brief. Therefore target-runtime/framework build validation is **deferred**, and CI evidence is **blocked** on valid GitHub read access.
- No deployment, schedule, or live finance environment was exercised. Target checks require a later approved brief/tool choice; CI history needs authenticated read access.

## 2026-12-08 — Access and Node 22 follow-up

GitHub CLI browser authentication completed as dantasl, stored in the OS keyring. Authenticated GET requests to repos/dantasl/codemod-lab-legacy-orders/actions/runs and commits/main succeeded: 0 Actions runs; main remains 6068ea38722178b7ddae5ccffa89602c06ec437a. Browser inspection independently showed the initial Actions setup page. No CI run exists to inspect or trigger.

The installed nvm runtime v22.23.2 was discovered outside the initial default PATH. Using `source [local nvm initialization script]; nvm use 22; npm test` in the source checkout passed 5/5 tests, 0 failures, reported duration 315.83 ms (npm 10.9.8). This corrects the earlier inference that Node 22 was unavailable. The default system Node remains v26.8.1. No source change or runtime install was needed.

Remaining target compiler/framework validation is deferred until the migration brief defines the target build. External scheduler, Jenkins history, deployment host and finance handoff are not supplied by GitHub access; repository documentation alone does not establish their existence or accessibility. Existing parity tests do not prove whole-output equivalence for a future target.
