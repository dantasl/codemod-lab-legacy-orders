# Build source relationship evidence

| Field | Value |
| --- | --- |
| ID | WORK-010 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/source-graph.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Establish relationships across the full baseline using direct evidence or a verified CodeGraph index when needed.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read accepted source/stack/completeness/crossing results; reconcile exact revision and boundary.
2. Inspect entrypoints, callers, imports, config and crossings; cite direct evidence and skip indexing if it establishes required relationships.
3. If uncertainty remains, verify CodeGraph/language and task-local cache, index the actual baseline with a bound, check root/commit/counts/exclusions/freshness, and query representative relationships.
4. Save exact source/index/query evidence and gaps; do not use target graph as source proof.

## Required evidence

- Relationships with source citations and exact index/query identity if used.
- Coverage/gaps for assessment; required unresolved coverage stays open.

## Result

**Outcome:** passed

**Checked:** 2026-12-08T21:06:37Z (UTC). **Source:** `main` at `6068ea38722178b7ddae5ccffa89602c06ec437a`, boundary `.`. Direct source inspection was sufficient; no index was needed.

- `server.js:2-7` imports Node HTTP/filesystem/path/URL plus `config.js` and `lib/store.js`; `server.js:27-48` implements static assets, health and order listing. Request parsing and order creation are at `server.js:14-19,50-62`; hold/release auth and state changes at `server.js:72-79`.
- `jobs/invoice.js:2-3` shares config/store; `jobs/invoice.js:5-17` calculates rounded line/subtotal, volume discount, tax and total; `jobs/invoice.js:20-37` selects eligible orders, appends invoice rows, marks orders invoiced, saves both stores and prints the CLI count.
- `lib/store.js:1-5,15-25` maps JSON paths, reads/writes order and invoice records, and derives IDs. `config.js:2-5` carries port, tax rate and a clearly marked demo API-key placeholder.
- Relationship coverage: both runtime entrypoints, local persistence/config, static route and test/README contracts. Dynamic/production callers, scheduler and finance handoff are outside the repository; see WORK-009. No CodeGraph cache or index was used.
