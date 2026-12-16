# Architecture and migration impact — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-012 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-004](WORK-004.md), [WORK-005](WORK-005.md), [WORK-008](WORK-008.md), [WORK-009](WORK-009.md), [WORK-010](WORK-010.md) |

**Procedure** — `codemod:assess`, `skills/assess/references/investigations/architecture-and-impact.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-012](WORK-012.md), parent [WORK-011](WORK-011.md).

## Scope

Assess runtime boundaries, shared state and contract risks.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Reconcile the source graph and implementation.
2. Trace HTTP, CLI and CI flows, ordering, failures and likely migration impact.

## Required evidence

- Stable components, flows, edges, source locations, coverage and gaps.

## Result

**Outcome:** limited

2026-12-16T02:18:40Z · Local macOS arm64 · checkout root · Git 2.54.0. Reviewed the pin and boundary above via git show against [source relationships](WORK-010.md) and [execution evidence](WORK-007.md). Application diff empty. Direct inspection, no index.

## Architecture and migration impact

### Components

| ID | Responsibility | Source boundary | Dependencies and migration relevance | Evidence |
| --- | --- | --- | --- | --- |
| C1 | HTTP service | server.js, public/ | C3 and Node HTTP. Express candidate. Static asset is context. | [server](../../../../server.js) 27–87 |
| C2 | Nightly job and invoice math | jobs/invoice.js | C3. CLI and money outputs must survive translation. | [invoice](../../../../jobs/invoice.js) 5–37 |
| C3 | Shared configuration, IDs and persistence | config.js, lib/store.js, data/ | Node filesystem and process settings. Shared by both processes, counted once. | [store](../../../../lib/store.js) 4–24, [config](../../../../config.js) 3–5 |
| C4 | Commands, CI and verification | package.json, Jenkinsfile, test/ | Starts both programs. Preserve harness, replace CI definition locally. | [scripts](../../../../package.json) 6–11, [tests](../../../../test/parity.test.js) 12–52 |

### Connections

| From → To | Kind | Evidence and uncertainty |
| --- | --- | --- |
| Client → C1 → C3 → orders | HTTP dispatch, load/save | server.js 44–79, store 16–17. External caller identity open. |
| Job caller → C2 → C3 → orders and invoices | CLI, reads and sequential writes | package.json 8, invoice 20–36, store 16–19. Scheduler inferred from invoice line 1. |
| C4 → C1 and C2 | Spawn and assert | tests 12–52, Jenkinsfile 6–10. External infrastructure unverified. |

### Important flows

- **F1 · HTTP** — C1 dispatches static reads or health before C3. Order creation loads the array before body collection, parses JSON, defaults missing lines to [], takes the next ORD ID, persists and returns 201. Bad JSON yields 400. List or exact ID GET reads with 200, absent IDs yield 404. Source lines 14–20 and 27–71. Health readiness and create/list exercised. Other branches inspected.
- **F2 · Hold/release** — C1 resolves an order before checking the key. Missing order gives 404, missing or wrong key on an existing one gives 401. Hold after invoice gives 409. Release has no equivalent guard. C3 persists the flag before 200. Source lines 68–78. Existing tests cover only a subset.
- **F3 · Invoice** — C2 reads both C3 arrays, visits orders in file order and appends for open, unheld, uninvoiced rows. Round lines, sum, apply 5% above 1000, tax at 8% before rounding the returned subtotal, then round total using rounded tax. Set flags, save orders then invoices, report count. See job 5–36. Rerun observed. A second-write failure could leave flagged orders without corresponding invoices. No recovery test.
- **F4 · Test and delivery** — C4 invokes both entry points with isolated stores. Jenkins masks a failed test command and contains a branch-specific deploy path. Inspected only, deployment excluded.

### Coverage and gaps

| Area | Coverage | Gaps and consequences |
| --- | --- | --- |
| C1–C3 | All four runtime modules and data examples inspected | No production concurrency evidence. Static asset and storage failures untested. |
| C4 | Harness executed, scripts and CI reviewed | No live schedule, CI history or external clients. Documentation is context only. |

### Migration impact

High confidence in shared storage and calculation order. Keep C1 and C2 on the same configurable data paths when compiled. Recheck C1 method dispatch, body parsing, JSON error shapes and authorization order under Express 5. Compare C2 output bytes and state transitions under Node 22. C4 must exercise both built entry points and propagate test failures. These are compatibility questions derived from the source. No external documentation, target runtime compatibility claims or architecture commitments.

## Activity

- 2026-12-15 · Codex · Cross-checked F1–F4 with package scripts, shared store and direct source map. Preserve the sequence of invoice operations.
