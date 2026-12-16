# Legacy Orders — Migration assessment

[Approved intent](intent.md) · [Preflight](../work/WORK-002.md) · [Legacy test output and invoice files](../work/WORK-007.md) · [Review item](../work/WORK-011.md)

## Executive summary

**Preserve the exact discount comparison.** The original job grants 5% off only when the sum of rounded lines exceeds 1,000. Changing one character from `>` to `>=` would lower the invoice at exactly 1,000 by **54.00** including tax. All five current tests could still pass.

[Original job, line 10](../../../../jobs/invoice.js) at the pinned revision

```js
if (sub > 1000) sub = sub * 0.95; // volume discount agreed with finance, 2017
```

### One check that catches the difference

I ran the original CLI against two single-line orders in one temporary file. Both were open, unheld and uninvoiced, with quantity one. The results below came from the output file.

| Line amount | Invoice subtotal | Tax | Total |
| ---: | ---: | ---: | ---: |
| 1,000.00 | 1,000.00 | 80.00 | **1,080.00** |
| 1,000.01 | 950.01 | 76.00 | **1,026.01** |

The first run printed `invoiced 2 orders`. The repeat printed `invoiced 0 orders` and left invoice bytes unchanged. Both exited 0. An inclusive threshold would yield **1,026.00** on the first order.

**Proposed target check** — Replay the same starting files and 8% rate in a separate directory. Compare invoice bytes, both flags, stdout and exit status after each run against the [recorded CLI example](../work/WORK-007.md#extra-legacy-cli-observation). No target comparison has run.

## Source and execution baseline

The fixed source uses Node.js CommonJS, built-in HTTP, synchronous JSON storage and npm scripts. On local macOS arm64 with Node 22.23.2 and npm 10.9.8, the unchanged `npm test` passed **5 of 5** with no skips. The first sandbox attempt could not listen. A fresh, verified export passed with local listener permission. Temporary files kept the checked-in orders untouched.

The accepted target is Node.js 22, TypeScript, Express 5, validation, external configuration and a local GitHub Actions definition. Source execution is ready. Target compilation and execution remain unverified because TypeScript and Express were unavailable. The source-only scope excludes external framework research, other implementations and hosted CI. Target compatibility questions below need verification.

## Evidence and coverage

| Repository / revision | Boundary and coverage | Investigation evidence |
| --- | --- | --- |
| dantasl/codemod-lab-legacy-orders · `6068ea38722178b7ddae5ccffa89602c06ec437a` | Entire repository (`.`). All 14 files inventoried. Direct review of the application, configuration, fixtures, test and pipeline. | [Architecture](../work/WORK-012.md), [journeys](../work/WORK-013.md), [maintainability](../work/WORK-014.md), [security](../work/WORK-015.md). All analyzed 2026-12-16T02:18:40Z. Local findings commit `b10c9fb5bad7bc62f0736a9c51d8efac1b4d1ce2`. |

## Architecture and migration impact

### Components

| ID | Responsibility | Source boundary | Dependencies and migration relevance | Evidence |
| --- | --- | --- | --- | --- |
| C1 | HTTP and static delivery | server.js, public/ | Express must preserve response semantics and C3 access. | [Server](../../../../server.js) 27–87 |
| C2 | Batch and pricing | jobs/invoice.js | C3 supplies rate and files. Keep CLI and computation order. | [Job](../../../../jobs/invoice.js) 5–37 |
| C3 | Shared data, IDs and settings | lib/store.js, data/, config.js | Both processes must resolve the same files. | [Store](../../../../lib/store.js) 4–24, [config](../../../../config.js) 3–5 |
| C4 | Commands, CI and tests | package.json, Jenkinsfile, test/ | Starts both executables. | [Scripts](../../../../package.json) 6–9, [Jenkins](../../../../Jenkinsfile) 3–10 |

### Connections

| From → To | Kind | Evidence and uncertainty |
| --- | --- | --- |
| Client → C1 → C3 → orders | HTTP and file updates | Server 44–79. External identities unknown. |
| Job caller → C2 → C3 → orders and invoices | CLI and sequential file updates | Job 20–36. Scheduler configuration absent. |
| C4 → C1 and C2 | Child processes | [Harness](../../../../test/parity.test.js) 12–52. Local run observed. |

### Important flows

- **F1 · HTTP** — C1 serves health and static content directly. For orders C1 reads C3, creates an open order with a generated ID and flags, saves it before 201, or returns list/detail JSON. Malformed JSON maps to 400. Individual reads and error variants need comparison.
- **F2 · Hold and release** — C1 looks up the order before checking the API key. Only hold has the already-invoiced conflict. C3 persists the flag. Check 404, 401 and 409 precedence after changing dispatch.
- **F3 · Nightly invoice** — C2 reads both arrays via C3. In file order it skips non-open, held or invoiced rows. It rounds each line, sums, applies the threshold, rounds tax on the unrounded discounted amount and rounds the total separately. It writes order flags before invoices and then prints the count. The example above confirms the boundary and repeat behavior.
- **F4 · Verification** — C4 starts C1 and runs C2 with temporary data. Jenkins masks test failures with `|| true`. No pipeline or deployment ran.

### Coverage and gaps

| Area | Coverage | Gaps and consequences |
| --- | --- | --- |
| C1–C3 | [Direct relationship map](../work/WORK-010.md), suite and a separate CLI observation | No index, external caller inventory, live scheduling or concurrent-write evidence. Exact behavior outside the exercised cases remains unproven. |
| C4 | Scripts reviewed and suite executed | No hosted history or target result. |

### Migration impact

The API and job communicate through files. A changed data path after compilation could leave the job looking at an empty store because missing files load as empty arrays. Check defaults and overrides from both entry points. The API also defaults absent lines to an empty array. Stricter input validation needs an explicit decision about currently accepted orders.

## Actors and journeys

| Actor ID | Role and kind | Goal / responsibility | Evidence and open questions |
| --- | --- | --- | --- |
| ACT-finance | Simulated finance team | Receive identical nightly invoices | User requirement. Downstream reader unknown. |
| ACT-client | HTTP caller | Enter and retrieve orders | [README](../../../../README.md) 25–26. Identity open. |
| ACT-key | Authorized caller | Control holds | Server 73–78. May be the same client. |
| ACT-job | CLI caller | Run billing | Job 1,36. Schedule ownership unknown. |

- **JRN-order** — ACT-client submits JSON and retrieves the resulting open order (F1, C1/C3). Creation and listing exercised. Incorrect initial flags affect billing.
- **JRN-hold** — ACT-key places an existing order on hold, then releases it (F2 → F3, C1/C3/C2). Deferral and later billing observed. Unauthorized release remains untested.
- **JRN-night** — ACT-job calls C2 with accessible C3 files. ACT-finance depends on one correct invoice per eligible order (F3). The legacy run confirms the sample. Receipt by a downstream system remains outside the repository.

## Maintainability and verification

[Physical counts and coverage](../work/WORK-014.md) show 155 runtime JavaScript lines and 95 test lines including comments and blanks. Direct inspection covered all four runtime files. Automated complexity and duplication analysis was unavailable. The manifest, README and Jenkins specify different runtime expectations. Pin the comparison runtime explicitly.

### Behavioral evidence and verification

| Contract | Existing evidence | Remaining checks |
| --- | --- | --- |
| F3 finance | Two suite totals and the separate threshold example | Compare by ID, sequence, fractional-cent rounding, output bytes and repeat counts. |
| F1 and F2 API | Creation, list, hold denial, release, deferral and invoiced conflict exercised | Detail reads, wrong keys on both operations, error bodies, omitted lines and unchanged state after rejection. |
| F4 CI | Local 5/5 | Confirm a failed test fails the future workflow. |

### Structural improvement opportunities

| Evidence | Components | Proposal | Preserve | Tradeoff |
| --- | --- | --- | --- | --- |
| Job 5–17 | C2 | Keep pricing explicit and isolated. | Rounding and threshold order | A different arithmetic model could shift pennies. |
| Server 46–79 | C1, C3 | Separate parsing, validation and state updates. | Error order and defaults | Narrowing accepted inputs can affect callers. |
| Store 4–19 | C2, C3 | Retain a shared path resolver. | Both environment overrides and two-space JSON | Compiled directory layout may change defaults. |

## Security and operational risks

[Source review](../work/WORK-015.md) found a demo key embedded in configuration and Jenkins. Externalize it and check missing configuration and authorization separately. Keep public assets separate from data. Review request limits alongside validation. A failed invoice write after saving order flags could cause a later run to skip an unbilled order. Concurrency and interrupted writes were not tested. No security scan or deployment was performed.

## Recommended approach

Keep the unchanged harness as a local comparison and pair it with the narrow CLI case above. The principal uncertainty is observable parity at pricing boundaries and across the shared files. A broader storage redesign would complicate that comparison.

## Decisions and follow-ups

Review how validation should treat inputs accepted today, especially missing lines. Confirm the proposed byte-level comparison and whether interrupted-write recovery belongs in this proof of concept. Target tooling and automated analysis remain open in [preflight](../work/WORK-002.md). This assessment stops before behavior extraction, planning or implementation.
