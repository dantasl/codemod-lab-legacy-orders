# Legacy Orders — Migration behaviors

[Accepted intent](intent.md) · [Accepted assessment](assessment.md) · [Review item](../work/WORK-016.md) · [Recorded runs](../work/WORK-007.md)

## Summary

**Approved by the requester on 2026-12-15.** This catalog describes the pinned application's current behavior. The nightly job rounds each line before adding it, discounts only above 1,000 and calculates tax before rounding the displayed subtotal. It relies on order flags to prevent repeat billing. The two files can get out of sync if a write fails.

All source locations below refer to `dantasl/codemod-lab-legacy-orders` at `6068ea38722178b7ddae5ccffa89602c06ec437a`. The tables describe observed code paths. Only the cases listed under EV-run and EV-edge were exercised. Approving a description does not decide how future validation or recovery should work.

## Source-verified behaviors

### Nightly invoice rules

| Behavior ID and name | Observed behavior and exceptions | Migration consequence | Evidence |
| --- | --- | --- | --- |
| BEH-INV-01 · Eligibility | Visit orders in file order. Include a row only if `status === 'open'` and both `hold` and `invoiced` are falsy. Missing flags count as falsy. A release restores eligibility only if the other checks pass. | A held, closed or previously billed order must not slip into the batch. | EV-src, EV-run, EV-edge · [jobs/invoice.js 20–30](../../../../jobs/invoice.js#L20), [server.js 73–78](../../../../server.js#L73) |
| BEH-INV-02 · Line amounts | For each line, multiply quantity by unit price, round that product to cents, then add it to the running sum. An empty line array contributes zero and does not disqualify the order. | Rounding just once at the end can change both the amount and discount eligibility. | EV-src, EV-run · [jobs/invoice.js 5–10,25–26](../../../../jobs/invoice.js#L5), [server.js 53–60](../../../../server.js#L53) |
| BEH-INV-03 · Volume discount | When the accumulated sum is strictly greater than 1,000, multiply the whole sum by 0.95. At exactly 1,000 there is no discount. No intermediate rounding follows the multiplication. | Using an inclusive threshold reduces the 1,000 invoice by 54 including tax. | EV-src, EV-edge · [jobs/invoice.js 8–11](../../../../jobs/invoice.js#L8) |
| BEH-INV-04 · Tax | Apply 8% to the running amount after any discount, before rounding it to the displayed subtotal. Round tax to cents. The rate is a literal in the pinned configuration. | Using the displayed subtotal as the tax base can change cents. | EV-src, EV-run · [jobs/invoice.js 3,10–15](../../../../jobs/invoice.js#L3), [config.js 5](../../../../config.js#L5) |
| BEH-INV-05 · Invoice total | Emit DC-invoice. Round the displayed subtotal separately. Add the rounded tax to the **unrounded** post-discount amount, then round that sum to cents for the total. | Recomputing from displayed fields can give a different result. | EV-src, EV-run, EV-edge · [jobs/invoice.js 11–17](../../../../jobs/invoice.js#L11) |
| BEH-INV-06 · Append and mark | Keep existing invoices. Append one per eligible order row, set that row’s `invoiced` flag to true and increment the count. Leave status and hold alone. The job never checks existing invoices for a matching `orderId`. | A clean rerun skips flagged orders. An existing invoice alone does not prevent a duplicate. | EV-src, EV-edge · [jobs/invoice.js 20–33](../../../../jobs/invoice.js#L20), [lib/store.js 15–19](../../../../lib/store.js#L15) |
| BEH-INV-07 · Save sequence | Read orders then invoices. After the entire loop, save orders first and invoices second, even for zero new invoices. There is no rollback across files. | A failed second write can leave a flagged order without its invoice. Zero new invoices does not guarantee no file writes. | EV-src · [jobs/invoice.js 20–33](../../../../jobs/invoice.js#L20), [lib/store.js 7–19](../../../../lib/store.js#L7) |
| BEH-INV-08 · CLI result | `npm run invoice` starts the job. On success the job itself prints `invoiced N orders` with a newline, always using “orders”. N counts new invoices only. npm can add its own script banner unless silenced. Uncaught load, computation or save errors prevent this success line. | Schedulers can distinguish successful empty batches from errors. | EV-src, EV-edge · [package.json 6–9](../../../../package.json#L6), [jobs/invoice.js 20–37](../../../../jobs/invoice.js#L20) |

### Order API and holds

| Behavior ID and name | Observed behavior and exceptions | Migration consequence | Evidence |
| --- | --- | --- | --- |
| BEH-API-01 · Health and startup | `npm start` runs the service with `PORT` or 3000. The exact pathname `/health` returns 200 JSON `{"ok":true,"version":"1.4.2"}` without checking the method or reading orders. This describes the handler, with no response body promised for HEAD. | A health response does not establish storage readiness. | EV-src, EV-run · [package.json 7](../../../../package.json#L7), [config.js 3](../../../../config.js#L3), [server.js 27–46,84–87](../../../../server.js#L27) |
| BEH-API-02 · Read orders | GET `/orders` returns the stored array in its current order. GET `/orders/:id` returns the first exact ID match. Both return 200 JSON without a key. No match gives 404 `order not found`. | Sorting, filtering, type coercion or adding an access check changes the contract. | EV-src, EV-run · [server.js 9–12,22–25,44–48,68–71](../../../../server.js#L9), [lib/store.js 7–10,16](../../../../lib/store.js#L7) |
| BEH-API-03 · Create | POST `/orders` accepts an order without a key. Copy customer and lines as in DC-order, generate ID and UTC timestamp, force `open` and both flags false, append, save, then return the order with 201. | Caller-supplied state must not override billing eligibility. | EV-src, EV-run · [server.js 46–65](../../../../server.js#L46), [lib/store.js 16–24](../../../../lib/store.js#L16) |
| BEH-API-04 · Body handling | The server loads orders first and parses the body regardless of Content-Type. An empty body becomes an empty object. Invalid JSON returns 400 `bad json` without creating an order. Missing or falsy lines default to an empty array. Truthy lines pass through without shape or price checks. See details below. | Introducing validation can reject previously stored orders. | EV-src · [server.js 14–20,46–65](../../../../server.js#L14), [jobs/invoice.js 5–11](../../../../jobs/invoice.js#L5) |
| BEH-API-05 · Identifiers | Start at 1,000, inspect the second hyphen-separated part of each existing ID with decimal parseInt, retain larger numbers and emit `ORD-` plus one above the maximum. The first ID is `ORD-1001`. | Counting rows could reuse IDs across gaps. | EV-src, EV-run · [lib/store.js 20–24](../../../../lib/store.js#L20), [server.js 53–54](../../../../server.js#L53) |
| BEH-API-06 · Authorization order | For POST hold/release, resolve the order first. Unknown ID gives 404. Otherwise require `x-api-key` equal to the configured literal. Missing or wrong key gives 401 `unauthorized` before the invoiced check. Neither rejection writes state. The service does not read `API_KEY`. | Moving authentication earlier changes visible errors. An environment value alone cannot change the legacy key. | EV-src, EV-run · [server.js 68–78](../../../../server.js#L68), [config.js 4](../../../../config.js#L4) |
| BEH-API-07 · Hold | Authorized POST `/orders/:id/hold` on a truthy invoiced flag returns 409 `already invoiced` with no save. Otherwise set hold true, save and return 200 with the order, even if already held. | Controls exclusion from subsequent batches. | EV-src, EV-run · [server.js 73–78](../../../../server.js#L73), [jobs/invoice.js 24–29](../../../../jobs/invoice.js#L24) |
| BEH-API-08 · Release | Authorized POST `/orders/:id/release` clears hold, saves and returns 200 even for an invoiced or already released order. It never clears the invoiced flag or changes status. | Applying the hold conflict to release changes behavior. Clearing the invoice flag risks rebilling. | EV-src, EV-run · [server.js 73–78](../../../../server.js#L73), [jobs/invoice.js 24–29](../../../../jobs/invoice.js#L24) |
| BEH-API-09 · Routing and errors | Order routes discard empty path segments and ignore the query string. Hold and release dispatch by the third segment even with later segments. For unmatched actions the order lookup can produce 404 `order not found` first. Other unmatched routes return 404 `not found`. JSON errors use DC-error. | Framework route matching can change accepted paths and error precedence. | EV-src · [server.js 9–12,27–29,42–50,68–81](../../../../server.js#L9) |

### Shared files and supporting interfaces

| Behavior ID and name | Observed behavior and exceptions | Migration consequence | Evidence |
| --- | --- | --- | --- |
| BEH-IO-01 · File selection | Nonempty `ORDERS_DB` and `INVOICES_DB` select the respective stores. Defaults resolve relative to lib/store.js as `../data/orders.json` and `../data/invoices.json`. A missing file loads as an empty array. Existing files are parsed as UTF-8 JSON. Invalid JSON throws. | Wrong paths can look like a successful empty batch. | EV-src, EV-run · [lib/store.js 4–19](../../../../lib/store.js#L4), [server.js 46](../../../../server.js#L46), [jobs/invoice.js 21–22](../../../../jobs/invoice.js#L21) |
| BEH-IO-02 · Serialization | Save the complete array as two-space-indented JSON with no added final newline. Each write replaces the previous contents. Neither process coordinates its snapshot with other writers. | Formatting affects byte comparisons. Overlapping updates can be lost. | EV-src, EV-edge · [lib/store.js 11–19](../../../../lib/store.js#L11), [server.js 46–64,76–77](../../../../server.js#L46), [jobs/invoice.js 21–32](../../../../jobs/invoice.js#L21) |
| BEH-OPS-01 · Static response | Static requests are handled before JSON routing. A successful file read returns 200 and raw bytes. A read error returns 404 plain `not found`. The bundled admin page only describes the API. | Static consumers receive a different response format. No admin workflow is assumed. | EV-src · [server.js 31–40](../../../../server.js#L31), [public/admin.html 1–2](../../../../public/admin.html#L1) |
| BEH-OPS-02 · Test gate | The npm script runs Node’s test runner. The Jenkins test step masks a failing exit and its deployment stage is restricted to master. | A successful pipeline alone cannot establish parity. This describes the legacy pipeline only. | EV-src, EV-run · [package.json 9](../../../../package.json#L9), [Jenkinsfile 6–10](../../../../Jenkinsfile#L6), [test/parity.test.js 12–32](../../../../test/parity.test.js#L12) |

## Behavior details

### BEH-INV-02 through BEH-INV-05 · Numeric order

For numeric inputs let `R(x) = Math.round(x * 100) / 100`. The implementation uses JavaScript numbers. It never rounds the running sum again before checking the threshold.

1. Start with zero and accumulate `R(qty * price)` in line order.
2. Let `base` equal that sum, multiplied by 0.95 only if the sum exceeds 1,000.
3. Compute `tax = R(base * 0.08)`, `subtotal = R(base)` and `total = R(base + tax)`.

[Job 5–17](../../../../jobs/invoice.js#L5) · [Configuration 5](../../../../config.js#L5). Displayed amounts below use two decimals for readability. The stored values are JSON numbers.

| Executed case | Quantity × price | Subtotal | Tax | Total |
| --- | ---: | ---: | ---: | ---: |
| EV-run · ordinary | 3 × 19.99 | 59.97 | 4.80 | 64.77 |
| EV-run · released | 2 × 600.00 | 1,140.00 | 91.20 | 1,231.20 |
| EV-edge · at threshold | 1 × 1,000.00 | 1,000.00 | 80.00 | 1,080.00 |
| EV-edge · just above | 1 × 1,000.01 | 950.01 | 76.00 | 1,026.01 |

### BEH-API-04 and BEH-INV-02 · Exceptional inputs

The body parser wraps parsing and the synchronous creation callback in one try block. A JSON `null` body fails on property access and reaches the same 400 path. A synchronous callback error can also appear as `bad json`, so that response alone does not establish whether a save was attempted. A truthy non-array `lines` value may survive creation but fail at invoice iteration. An eligible order with `[]` produces a zero invoice. Missing numeric fields on an otherwise ordinary line can propagate NaN and serialize as null amounts. A thrown calculation error interrupts the loop before either batch save. These are source deductions, untested in the recorded runs. [Server 14–20,50–65](../../../../server.js#L14) · [Job 5–17,20–33](../../../../jobs/invoice.js#L5) · [Store 11–13](../../../../lib/store.js#L11).

## Evidence base

Each source link resolves inside the local checkout. The immutable locator is the repository and full commit above plus the path and lines in the link text. [Package checkpoint](../work/WORK-018.md) · [Source map](../work/WORK-010.md).

| Evidence ID | Source and scope | Verification |
| --- | --- | --- |
| EV-src | Whole pinned tree, C1–C4. Static claims include the data contracts and details. | Codex read the original modules, configuration, scripts, tests, assets and data directly at 2026-12-16T02:22:41Z. A second Codex reviewer independently checked all 21 entries and the shared contracts against the pin and run log at 2026-12-16T02:24:08Z. The coordinator reconciled the clarifications in the package checkpoint. |
| EV-run | [Five tests](../../../../test/parity.test.js#L43) · [Recorded baseline](../work/WORK-007.md#legacy-baseline) | 2026-12-16T02:17:23Z, local Node 22.23.2, npm 10.9.8, unchanged `npm test`, 5/5. Health readiness, creation, missing key on hold, holding, release and billing, two amounts, listing and the invoiced hold conflict. No missing-key release assertion. |
| EV-edge | [Two-order CLI run](../work/WORK-007.md#extra-legacy-cli-observation) | 2026-12-16T02:17:39Z, same runtime. Two `npm run invoice --silent` calls exited 0. First printed `invoiced 2 orders`, then `invoiced 0 orders`. Both flags were true and invoice hashes matched after the repeat. |

EV-run and EV-edge indicate supporting examples only. No new application tests ran during extraction.

## Data contracts

| Contract | Fields and semantics | Used by behaviors | Source evidence |
| --- | --- | --- | --- |
| DC-order | JSON array of orders. Generated string `id`, caller-supplied `customer` (omitted in JSON when absent), `lines` defaulting to [], string `status`, boolean `hold` and `invoiced`, ISO UTC string `createdAt`. Sample lines contain string `sku` and numeric `qty` and `price`. Only quantity and price enter pricing. No currency or numeric schema is enforced. | BEH-API-02–08, BEH-INV-01–02, BEH-INV-06–07, BEH-IO-01–02 | [server.js 53–64](../../../../server.js#L53), [data/orders.json 1–4](../../../../data/orders.json#L1), [jobs/invoice.js 5–9,24–28](../../../../jobs/invoice.js#L5) |
| DC-invoice | JSON array. Newly appended objects use field order `orderId` from the order ID, then `subtotal`, `tax`, `total`. Amounts for ordinary finite inputs are numeric currency units rounded to hundredths. No currency code, invoice ID or timestamp is added. | BEH-INV-02–07, BEH-IO-01–02 | [jobs/invoice.js 12–17,24–32](../../../../jobs/invoice.js#L12), [lib/store.js 11–19](../../../../lib/store.js#L11), [data/invoices.json 1](../../../../data/invoices.json#L1) |
| DC-error | API responses use `application/json`. The error object has one string field, `error`, with the exact lower-case message in the corresponding row. Static errors are separate. | BEH-API-02, BEH-API-04, BEH-API-06–07, BEH-API-09 | [server.js 9–12,44,52,68–81](../../../../server.js#L9) |

## Human review

| Behaviors / reviewed version | Disposition | Decision and caveats | Feedback source |
| --- | --- | --- | --- |
| All 21 entries, details, contracts and evidence at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0` | Approved | 2026-12-15. Requester accepted the current descriptions without exceptions. | [Requester’s decision recorded by Codex](../work/WORK-016.md#activity) |

## Coverage and gaps

| Package / components / journeys | Behaviors and inspected scope | Gaps and consequences |
| --- | --- | --- |
| [PKG-orders](../work/WORK-018.md) · C2/C3 · F3 · ACT-job, ACT-finance · JRN-night | BEH-INV-01–08, BEH-IO-01–02. Job, amounts, flags, repeat runs, files and CLI. | No live scheduler or finance reader. The 02:00 comment at [jobs/invoice.js 1](../../../../jobs/invoice.js#L1) does not verify scheduling. Fractional-cent combinations, interruptions and concurrency lack runtime evidence. |
| PKG-orders · C1/C3 · F1/F2 → F3 · ACT-client, ACT-key · JRN-order, JRN-hold | BEH-API-01–09 and BEH-OPS-01. Request routing, reads, state, key checks and holds through billing. | No external caller inventory. Malformed inputs, variant paths and several failure responses are source-only. The requester retains decisions on stricter validation. |
| PKG-orders · C4 · F4 · verification context for all journeys | BEH-OPS-02 and CLI/startup entries. Local scripts, assertions and Jenkins definition. | No hosted CI, deployment, target runtime or analysis scanner evidence. No unassigned required source units. Lab instructions, ignore rules and historical results are outside the runtime contract. |
