# Build source graph — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-010 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md), [WORK-004](WORK-004.md), [WORK-005](WORK-005.md), [WORK-008](WORK-008.md), [WORK-009](WORK-009.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/source-graph.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-010](WORK-010.md), parent [WORK-002](WORK-002.md).

## Scope

Confirm the service and batch relationships across the full snapshot.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Reconcile all source inputs and baseline.
2. Trace scripts, routes, imports, reads and writes directly. Identify gaps requiring indexing.

## Required evidence

- Source locations, edge directions, coverage and uncertainty.

## Result

**Outcome:** passed

2026-12-16T02:18:10Z · Local macOS arm64 · checkout root · Git 2.54.0. Direct source/configuration inspection, no index or CodeGraph queries. Reconciled the four source checks with the pinned tree (14 files). git diff outside records was empty. git grep -n for imports, scripts, listeners, child processes, store functions and file operations across all JavaScript and package.json, verified against git show. Timings unmeasured.

| Trigger | Direct links and effects |
| --- | --- |
| npm start | package.json 7 → server.js 27–46,84–86 → config.js 3 for the port, fs for public/admin.html, direct JSON health response, or lib/store.js 16 to read orders. |
| HTTP orders | server.js 48–78 → lib/store.js 20–24 for IDs, config.js 4 for hold/release access, lib/store.js 17 to write orders. |
| npm run invoice | package.json 8 → jobs/invoice.js 36 → run 20–34 → store 16–19. Reads orders and invoices, selects eligible rows, calls invoiceFor 7–18 → lineTotal 5 and config.js 5. Writes orders then invoices, prints count. |
| Persistence | lib/store.js 4–12 maps overrides or data/*.json to synchronous read/parse and two-space JSON writes. |
| Verification | Jenkinsfile 6–7 and package.json 9 → test/parity.test.js 12–52, which spawns HTTP and invoice processes with temporary stores. Assertions 54–95. |

All in-tree modules, scripts, fixture layouts, public asset and immediate integration boundaries accounted for. Documentation and ignore rules supply context only. Deployment hosts, actual environment paths, callers and cron are unresolved external endpoints. Static links do not prove production usage, failure handling or concurrency. Direct evidence suffices for these relationships.

## Activity

- 2026-12-15 · Codex · Checked call and storage edges against the pinned source. No index needed for this sample.
