# CodeMod lab report — Legacy Orders, Run 2

**Completed · December 15, 2026 · Internal lab, sample app**

[Compare the two runs](COMPARISON.md) · [Results worksheet](RESULTS.md) · [Run 1 report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1/docs/LAB-REPORT.md) · [Run 2 application](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5) · [Final verification](../.codemod/migrations/legacy-orders-6068ea3/reports/target-verification.md)

Both invoice fixtures matched their recorded bytes. All **27 distinct checks** passed. The most consequential regression test changed just one operator. The build still succeeded, but an order at the exact discount threshold lost **54.00**. The assertion caught it.

## Evidence boundary

Run 2 used a fresh checkout of [the original commit](https://github.com/dantasl/codemod-lab-legacy-orders/tree/6068ea38722178b7ddae5ccffa89602c06ec437a). The migration finished locally before either run was compared. The [30 work records](../.codemod/migrations/legacy-orders-6068ea3/work/) and [reports](../.codemod/migrations/legacy-orders-6068ea3/reports/) preserve the decision trail. Local Node 22.23.2, npm 10.9.8, TypeScript 5.9.3, Express 5.3.0 and cached dependencies were used on macOS arm64. The recorded model was `gpt-6.3-astra` at high reasoning effort.

The public records are a sanitized snapshot of the completed experiment. The original state history, personal paths, raw archive, plugin installation details and session transcripts stay private. Local record SHAs in historical notes identify original checkpoints. Application commits have public equivalents below. Placeholders in transcripts stand for private paths. The published pilot helper selects the public tree and uses Node on PATH. The final verifier checks the same file identities. [Checksums](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/SHA256SUMS) apply to the public evidence files.

## 1. Stages and approvals

Times are local on December 15 (UTC−03:00). Each interval covers one full coordinator turn. Adjacent stages sharing a turn have one measured total. Git checkpoints identify saved work within the interval. Approval can arrive in a subsequent turn.

| Work | Start–finish | Processed tokens | Decision and evidence |
| --- | --- | ---: | --- |
| Initialize | 23:11:13–23:14:00 | 832,658 | [Intent accepted](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-001.md) |
| Preflight and assessment | 23:15:23–23:20:41 | 2,518,374 | [Preflight recorded and assessment accepted](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-011.md) |
| Behaviors | 23:22:00–23:24:58 | 2,858,360 | [All 21 entries approved](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-016.md) |
| Brief | 23:27:04–23:30:25 | 2,839,255 | [Two-phase plan approved](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-019.md) |
| Invoice and storage | 23:31:44–23:37:12 | 7,157,318 | [Pilot integration and independent results accepted separately](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-023.md) |
| API, CI and whole-target verification | 23:37:53–23:48:03 | 6,491,393 | [Reviewed integrations authorized. Verification submitted for acceptance](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-030.md) |
| Closeout | 23:50:23–23:51:22 | 1,070,556 | [Final approval recorded](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-028.md) |

Through the verification response the run consumed **22,697,358** tokens in **36m 50s** wall time. With final approval and closeout it reached **23,767,914** in **40m 09s**. [Detailed accounting](COMPARISON.md#consumption-through-whole-target-verification) includes five additional agent threads. No human time or billing charge was measured.

## 2. Approved behavior catalog

The requester [approved the complete catalog](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-016.md). The [full entries](../.codemod/migrations/legacy-orders-6068ea3/reports/behaviors.md) include exceptions, data contracts and original source lines. These are source observations. The key’s source and the Jenkins behavior changed under the brief.

| ID | Rule | Original reference |
| --- | --- | --- |
| BEH-INV-01 · Eligibility | Visit orders in file order. Include a row only if `status === 'open'` and both `hold` and `invoiced` are falsy. Missing flags count as falsy. A release restores eligibility only if the other checks pass. | [jobs/invoice.js 20–30](../jobs/invoice.js#L20) · [server.js 73–78](../server.js#L73) |
| BEH-INV-02 · Line amounts | For each line, multiply quantity by unit price, round that product to cents, then add it to the running sum. An empty line array contributes zero and does not disqualify the order. | [jobs/invoice.js 5–10,25–26](../jobs/invoice.js#L5) · [server.js 53–60](../server.js#L53) |
| BEH-INV-03 · Volume discount | When the accumulated sum is strictly greater than 1,000, multiply the whole sum by 0.95. At exactly 1,000 there is no discount. No intermediate rounding follows the multiplication. | [jobs/invoice.js 8–11](../jobs/invoice.js#L8) |
| BEH-INV-04 · Tax | Apply 8% to the running amount after any discount, before rounding it to the displayed subtotal. Round tax to cents. The rate is a literal in the pinned configuration. | [jobs/invoice.js 3,10–15](../jobs/invoice.js#L3) · [config.js 5](../config.js#L5) |
| BEH-INV-05 · Invoice total | Emit DC-invoice. Round the displayed subtotal separately. Add the rounded tax to the **unrounded** post-discount amount, then round that sum to cents for the total. | [jobs/invoice.js 11–17](../jobs/invoice.js#L11) |
| BEH-INV-06 · Append and mark | Keep existing invoices. Append one per eligible order row, set that row’s `invoiced` flag to true and increment the count. Leave status and hold alone. The job never checks existing invoices for a matching `orderId`. | [jobs/invoice.js 20–33](../jobs/invoice.js#L20) · [lib/store.js 15–19](../lib/store.js#L15) |
| BEH-INV-07 · Save sequence | Read orders then invoices. After the entire loop, save orders first and invoices second, even for zero new invoices. There is no rollback across files. | [jobs/invoice.js 20–33](../jobs/invoice.js#L20) · [lib/store.js 7–19](../lib/store.js#L7) |
| BEH-INV-08 · CLI result | `npm run invoice` starts the job. On success the job itself prints `invoiced N orders` with a newline, always using “orders”. N counts new invoices only. npm can add its own script banner unless silenced. Uncaught load, computation or save errors prevent this success line. | [package.json 6–9](../package.json#L6) · [jobs/invoice.js 20–37](../jobs/invoice.js#L20) |
| BEH-API-01 · Health and startup | `npm start` runs the service with `PORT` or 3000. The exact pathname `/health` returns 200 JSON `{"ok":true,"version":"1.4.2"}` without checking the method or reading orders. This describes the handler, with no response body promised for HEAD. | [package.json 7](../package.json#L7) · [config.js 3](../config.js#L3) · [server.js 27–46,84–87](../server.js#L27) |
| BEH-API-02 · Read orders | GET `/orders` returns the stored array in its current order. GET `/orders/:id` returns the first exact ID match. Both return 200 JSON without a key. No match gives 404 `order not found`. | [server.js 9–12,22–25,44–48,68–71](../server.js#L9) · [lib/store.js 7–10,16](../lib/store.js#L7) |
| BEH-API-03 · Create | POST `/orders` accepts an order without a key. Copy customer and lines as in DC-order, generate ID and UTC timestamp, force `open` and both flags false, append, save, then return the order with 201. | [server.js 46–65](../server.js#L46) · [lib/store.js 16–24](../lib/store.js#L16) |
| BEH-API-04 · Body handling | The server loads orders first and parses the body regardless of Content-Type. An empty body becomes an empty object. Invalid JSON returns 400 `bad json` without creating an order. Missing or falsy lines default to an empty array. Truthy lines pass through without shape or price checks. See details below. | [server.js 14–20,46–65](../server.js#L14) · [jobs/invoice.js 5–11](../jobs/invoice.js#L5) |
| BEH-API-05 · Identifiers | Start at 1,000, inspect the second hyphen-separated part of each existing ID with decimal parseInt, retain larger numbers and emit `ORD-` plus one above the maximum. The first ID is `ORD-1001`. | [lib/store.js 20–24](../lib/store.js#L20) · [server.js 53–54](../server.js#L53) |
| BEH-API-06 · Authorization order | For POST hold/release, resolve the order first. Unknown ID gives 404. Otherwise require `x-api-key` equal to the configured literal. Missing or wrong key gives 401 `unauthorized` before the invoiced check. Neither rejection writes state. The service does not read `API_KEY`. | [server.js 68–78](../server.js#L68) · [config.js 4](../config.js#L4) |
| BEH-API-07 · Hold | Authorized POST `/orders/:id/hold` on a truthy invoiced flag returns 409 `already invoiced` with no save. Otherwise set hold true, save and return 200 with the order, even if already held. | [server.js 73–78](../server.js#L73) · [jobs/invoice.js 24–29](../jobs/invoice.js#L24) |
| BEH-API-08 · Release | Authorized POST `/orders/:id/release` clears hold, saves and returns 200 even for an invoiced or already released order. It never clears the invoiced flag or changes status. | [server.js 73–78](../server.js#L73) · [jobs/invoice.js 24–29](../jobs/invoice.js#L24) |
| BEH-API-09 · Routing and errors | Order routes discard empty path segments and ignore the query string. Hold and release dispatch by the third segment even with later segments. For unmatched actions the order lookup can produce 404 `order not found` first. Other unmatched routes return 404 `not found`. JSON errors use DC-error. | [server.js 9–12,27–29,42–50,68–81](../server.js#L9) |
| BEH-IO-01 · File selection | Nonempty `ORDERS_DB` and `INVOICES_DB` select the respective stores. Defaults resolve relative to lib/store.js as `../data/orders.json` and `../data/invoices.json`. A missing file loads as an empty array. Existing files are parsed as UTF-8 JSON. Invalid JSON throws. | [lib/store.js 4–19](../lib/store.js#L4) · [server.js 46](../server.js#L46) · [jobs/invoice.js 21–22](../jobs/invoice.js#L21) |
| BEH-IO-02 · Serialization | Save the complete array as two-space-indented JSON with no added final newline. Each write replaces the previous contents. Neither process coordinates its snapshot with other writers. | [lib/store.js 11–19](../lib/store.js#L11) · [server.js 46–64,76–77](../server.js#L46) · [jobs/invoice.js 21–32](../jobs/invoice.js#L21) |
| BEH-OPS-01 · Static response | Static requests are handled before JSON routing. A successful file read returns 200 and raw bytes. A read error returns 404 plain `not found`. The bundled admin page only describes the API. | [server.js 31–40](../server.js#L31) · [public/admin.html 1–2](../public/admin.html#L1) |
| BEH-OPS-02 · Test gate | The npm script runs Node’s test runner. The Jenkins test step masks a failing exit and its deployment stage is restricted to master. | [package.json 9](../package.json#L9) · [Jenkinsfile 6–10](../Jenkinsfile#L6) · [test/parity.test.js 12–32](../test/parity.test.js#L12) |

## 3. Brief phases and changed files

[Approved brief](../.codemod/migrations/legacy-orders-6068ea3/reports/migration-brief.md) · [Implementation report](../.codemod/migrations/legacy-orders-6068ea3/reports/transformation.md)

### Public checkpoints

The public branches start at the same baseline. Author and committer metadata were sanitized. Each application tree was compared with its local counterpart before publication. Original approval applies to the local SHA. The public counterpart has identical tracked paths, modes and bytes.

| Work | Local SHA | Public commit | Branch |
| --- | --- | --- | --- |
| Pilot tests | `6aafd78` | [`944c636`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/944c636b906473dc83140f5ba5529eca5330ee69) | Included in next checkpoint |
| Pilot | `4b4a955` | [`ae88f97`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/ae88f977c8b50df9c477cf66af3ff9047189caae) | [`codemod/run-2/invoice-pilot`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/invoice-pilot) |
| API tests | `a1e6755` | [`5f45f62`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/5f45f620c29dce47eea28ecf538aa67bc1c12a66) | Included in next checkpoint |
| API | `269acf9` | [`f17afae`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d) | [`codemod/run-2/express-api`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/express-api) |
| CI and integrated target | `5092765` | [`b056cf2`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5) | [`codemod/run-2/target`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/target) |

The accepted application tree is `407793e9a0a5c98b14b52b912753c71d3412d942`. The complete baseline-to-target diff spans **17 files, 1,648 insertions and 200 deletions** including the dependency lockfile. Each section below compares adjacent checkpoints, so a shared file may appear more than once.

### P1 · Invoice and storage

[Compare files](https://github.com/dantasl/codemod-lab-legacy-orders/compare/6068ea38722178b7ddae5ccffa89602c06ec437a...ae88f977c8b50df9c477cf66af3ff9047189caae) · 8 files changed, 387 insertions(+), 4 deletions(-)

| File | Added | Removed |
| --- | ---: | ---: |
| [`package-lock.json`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/package-lock.json) | 51 | 0 |
| [`package.json`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/package.json) | 12 | 4 |
| [`pilot/README.md`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/pilot/README.md) | 34 | 0 |
| [`pilot/checks.cjs`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/pilot/checks.cjs) | 173 | 0 |
| [`src/config.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/src/config.ts) | 18 | 0 |
| [`src/jobs/invoice.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/src/jobs/invoice.ts) | 43 | 0 |
| [`src/lib/store.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/src/lib/store.ts) | 44 | 0 |
| [`tsconfig.json`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/tsconfig.json) | 12 | 0 |

### P2 · API and configuration

[Compare files](https://github.com/dantasl/codemod-lab-legacy-orders/compare/ae88f977c8b50df9c477cf66af3ff9047189caae...f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d) · 12 files changed, 1237 insertions(+), 190 deletions(-)

| File | Added | Removed |
| --- | ---: | ---: |
| [`README.md`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/README.md) | 31 | 27 |
| [`checks/api.cjs`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/checks/api.cjs) | 132 | 0 |
| [`config.js`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/config.js) | 0 | 6 |
| [`jobs/invoice.js`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/jobs/invoice.js) | 0 | 37 |
| [`lib/store.js`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/lib/store.js) | 0 | 25 |
| [`package-lock.json`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/package-lock.json) | 943 | 0 |
| [`package.json`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/package.json) | 8 | 3 |
| [`pilot/README.md`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/pilot/README.md) | 2 | 2 |
| [`server.js`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ae88f977c8b50df9c477cf66af3ff9047189caae/server.js) | 0 | 87 |
| [`src/config.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/src/config.ts) | 11 | 0 |
| [`src/lib/store.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/src/lib/store.ts) | 6 | 3 |
| [`src/server.ts`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/src/server.ts) | 104 | 0 |

### P2 · CI and instructions

[Compare files](https://github.com/dantasl/codemod-lab-legacy-orders/compare/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d...b056cf2d0dbb54db023a79642130f85281bb36f5) · 3 files changed, 31 insertions(+), 13 deletions(-)

| File | Added | Removed |
| --- | ---: | ---: |
| [`.github/workflows/orders.yml`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/.github/workflows/orders.yml) | 27 | 0 |
| [`Jenkinsfile`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/f17afaeefad2a38d7d004c2b2fc4915b7c7daf1d/Jenkinsfile) | 0 | 13 |
| [`README.md`](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md) | 4 | 0 |

## 4. Verifier findings and repairs

| Check | What happened | Evidence |
| --- | --- | --- |
| Pilot | Nine checks passed. The original HTTP server and compiled job also passed the five unchanged tests. A non-author reproduced the threshold failure and verified restoration. | [Pilot results](../.codemod/migrations/legacy-orders-6068ea3/reports/p1-verification.md) |
| API | Six cases characterized on the pin passed. The API suite added startup checks. Suppressing the invoiced-order conflict produced 200 instead of 409 and failed two checks. Both passed after restoration. | [Characterization](../.codemod/migrations/legacy-orders-6068ea3/evidence/p2/characterization.txt) · [API run](../.codemod/migrations/legacy-orders-6068ea3/evidence/p2/api.txt) |
| CI | Expecting 64.78 in place of 64.77 failed finance case 4 and propagated exit 1. Restoring the unchanged test file returned all 21 tests to green. | [Workflow execution](../.codemod/migrations/legacy-orders-6068ea3/evidence/p2/ci.txt) |
| Independent review | Reviewers requested stronger evidence for atypical fields, previously invoiced releases, timestamps, response bytes, 404s and save failures. Six supplemental cases covered these boundaries. | [Map](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-029.md) · [Supplement](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/supplement.txt) |

No unresolved implementation defect or accepted exception remained in the agreed scope. Deliberate mutations were confined to disposable copies. No repair to the accepted target was needed during final verification.

## 5. Security, configuration and CI observations

> A failed invoice write after saving order flags could cause a later run to skip an unbilled order.

[Source assessment](../.codemod/migrations/legacy-orders-6068ea3/reports/assessment.md#security-and-operational-risks) · [Security review](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-015.md)

The server now requires an external API key. Port, tax rate and both paths are configurable. The job runs without the key. Hold and release still check existence before authorization. Logging warns on unusual input without recording the payload. A missing price still leads to null invoice amounts. The two separate writes preserve the documented partial-failure risk.

[GitHub Actions](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/.github/workflows/orders.yml) replaced Jenkins. Node 22 runs a locked install, build and three mandatory test commands with read-only repository permissions. No deployment step exists. During the experiment the definition was parsed and commands were tested locally. Post-publication activity is outside these measurements.

## 6. Requested target parity command

Run from the [published target](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5) with Node 22 and local HTTP access.

```sh
npm ci --ignore-scripts
npm run build
npm run test:pilot
npm run test:api
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

The final command passed all five original tests. [Legacy output](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-007.md#legacy-baseline) · [Mixed phase](../.codemod/migrations/legacy-orders-6068ea3/evidence/p1/clean-build.txt) · [Integrated output](../.codemod/migrations/legacy-orders-6068ea3/evidence/p2/integration.txt) · [Clean independent output](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/clean.txt)

## 7. Unverified work and evidence limits

The checks cover the approved fixtures, local endpoints and CLI. Live scheduler execution, financial delivery, production data, concurrency, transactional recovery and deployment were outside scope. No external answer key was used for scoring. The count of catalog entries depends on how behaviors were grouped.

## Whole-target verification iteration

An independent verifier checked a disposable archive of the accepted application. [All observations, scripts and reproduction steps](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-030.md) · [Raw test output with paths removed](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/)

| Run | Passed | Outcome |
| --- | ---: | --- |
| Initial committed suites | 21/21 | 9 invoice and storage, 7 API, 5 unchanged |
| Disposable inclusive threshold | 8/9 | Expected failure at [the exact-threshold assertion](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/pilot/checks.cjs#L58), exit 1 |
| Restored committed suites | 21/21 | All 19 tracked files and four compiled hashes matched |
| Independent supplemental checks | 6/6 | Keyless CLI, write failures, port, static bytes, release, error and validation details |

The clean runs represent 27 distinct tests and 48 successful executions including the restored rerun. Zero skipped, pending or unrun tests. The isolated negative control is counted separately.

| Input at 8% tax | Subtotal | Tax | Total | Total with inclusive comparison |
| --- | ---: | ---: | ---: | ---: |
| 1,000.00 | 1,000.00 | 80.00 | **1,080.00** | **1,026.00** |
| 1,000.01 | 950.01 | 76.00 | **1,026.01** | **1,026.01** |

[Threshold output](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/supplement.txt) matched the 189-byte baseline on both runs, with two invoices then zero new ones. The [unchanged harness](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/clean.txt) matched its 191-byte baseline. [Failure and restoration](../.codemod/migrations/legacy-orders-6068ea3/evidence/final/control.txt) show the exact assertion and exit codes.

## Run closeout

The requester [accepted the local proof of concept](../.codemod/migrations/legacy-orders-6068ea3/work/WORK-028.md#final-approval) at `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`. All 30 work items closed at local records revision `739899e529219b49db53d3ea964c92d17e4ff9af`. [Migration home](../.codemod/migrations/legacy-orders-6068ea3/README.md#completion) · [Updates](../.codemod/migrations/legacy-orders-6068ea3/updates.md)

Publication was separately authorized after closure. This repository keeps the two implementations, reports and phase checkpoints separate. The default branch retains the original runtime.

## Publication follow-up

The authorized publication triggered [GitHub Actions run 49705919692](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/49705919692) on [the sanitized target](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5). The hosted job passed checkout, Node setup, locked installation, build, invoice and storage checks, API checks and the five original tests. The six supplemental cases remain independent local evidence. This later run is outside both usage cutoffs and adds no distinct cases to the original count.

The records snapshot descends directly from the fixed baseline. Only the repository guide changed on `main`. The Run 1 branches and [PR #1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) were preserved.
