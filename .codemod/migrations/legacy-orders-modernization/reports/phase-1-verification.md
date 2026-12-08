# P1 independent target verification — WORK-027

Outcome: **verified** for the bounded P1 invoice/storage pilot on `d709c019b9d725e0014a6a6bd8f72e8918e06df8`. No required target defect or outstanding P1 verification gap found. This is independent technical judgment by a verifier who authored neither the implementation nor its tests; it does not establish P2/P3, whole-migration verification, live operational continuity, deployment or cutover. Coordinator retains acceptance, record and publication ownership.

## Bound inputs and original execution identity

Repository: https://github.com/dantasl/codemod-lab-legacy-orders.git. Accepted candidate on `codemod/modernize` supplied by coordinator; local HEAD verified identical and tracked worktree clean before/after execution. Published-ref verification belongs to coordinator; this verifier made no branch updates or network/source requests.

Authoritative records read at `ce4156ccc472f204ccd001526094049463d498c6`: WORK-025/026 implementation acceptance and WORK-027 boundary, accepted brief content from checkpoint `7219095`, approved catalog source description `125ce8d026ae94b73c1bcc04ee821591305f18d5`, target guidance, original/affected code-review records. Current record Git blob identities: brief `522efdcdf832c50c977e509a45bf26dc52ac442a`, catalog `a18149ff0c1592c93cb514e4ea36c924c934b3c3`, guidance `5e0e19c5a101f3c2b9c3ecbf51a3f3b00fbff7af`.

Actual runtime Node `v22.23.2`, npm `10.9.8`, locked TypeScript `5.9.3`, Node types `22.20.7`; activated Node22 before every execution. Existing locked dependencies were available; no install or dependency changes performed. Strict typecheck passed; clean compiler output successfully rebuilt after sandbox authorization. Build configuration is strict/noEmitOnError/ES2022/Node16 CommonJS-compatible output.

First timestamp captured: `2026-12-08T22:05:28Z`; build-only attempt ended `22:05:30Z`. Authorized build/test/control run `22:05:43Z`–`22:05:45Z`; corrected mixed run `22:06:04Z`–`22:06:05Z`; extra independent controls `22:06:26.532Z`–`22:06:26.814Z`. Initial final candidate/state check `22:06:40Z`; separately requested isolated npm script check `22:07:47.113Z`–`22:07:47.378Z`, with final state confirmation after it. All dates UTC, 2026-12-08. Static inspection began before first recorded execution timestamp; its exact start was not captured. No active-work duration inferred.

Original full output: `reports/p1-independent-output.txt` (coordinator publication destination). Explicit privacy redaction replaces the local checkout prefix with `<candidate-root>` and the temporary-root prefix in reproduced control source with `<temporary-root>`; all command output, including unsuccessful attempts and original runner timing, retained. Verifier control and npm CLI check implementations are included in that log for reproducibility. Original command metadata: Node22 activation, `npm run typecheck`, `npm run build`; mixed run `API_KEY_UNDER_TEST=<legacy-demo-fixture-from-config> SERVER_CMD="node server.js" JOB_CMD="node dist/jobs/invoice.js" npm test`; `node scripts/probe-invoice-comparison.cjs`; verifier-owned scripts with candidate root argument. The first log command label abbreviated spaces using underscores; actual process commands are the quoted commands here.

## Oracle and mechanism inspection

Read the actual target modules, launcher, compiler/package settings, test definitions, scenario helper, fixture bytes, capture/control scripts and unchanged harness. Expected results come from committed `test/fixtures/invoice-baseline.json`, not observed target output. Captured identity is fixed source `6068ea38722178b7ddae5ccffa89602c06ec437a` on the same Node22 patch. Git history places initial nine captured scenario observations in `b65d5148adac6e21a0b8b44671c9dfe9999ded51`, before target port `65b999e2f5e1f02c557cd59663fbc0ae275535eb`. Later money1000.33 and observation refinements are attributed by implementation/review records to pinned source recapture; independent projection check confirms d709c01 observations minus only five added stderr/path fields equal the complete 65b999e oracle. Capture code extracts only pinned source config/store/job into a disposable directory. This verifier did not execute source or regenerate goldens. Historical capture timing beyond saved Git/provenance records was not independently observed.

`deepStrictEqual` compares complete observation arrays, including exact order/invoice strings, exit/stdout, successful stderr and default/caller decoys. Thus indentation, no trailing newline, object/array ordering, extra preserved fields, flags and successful rerun bytes are asserted. Exception-native stacks are deliberately not exact oracles: failures compare class/code, exit, stdout and complete state. This is adequate to the approved observable behavior; no native-stack compatibility claim.

## Required scenario results

Each fixture scenario runs through both `jobs/invoice.js` and `dist/jobs/invoice.js`; cases requiring reruns compare both observations. Every child CLI scenario clears API_KEY and uses separate copied app/caller directories and isolated sequential stores.

| Scenario / obligations | Actual target result and meaningful assertions | Status |
| --- | --- | --- |
| money-boundaries — BEH-invoice-001/002/003, D-INV, DC-invoice/json | 2 tests passed; 7 eligible then0, full bytes/stdout/empty stderr; normal59.97, exactly1000 no discount,1000.01 discount, per-line0.335 rounding, fractional1.5 quantity, empty lines and1000.33 unrounded tax base. Flags/order/rerun bytes exact. | passed |
| eligibility-append — BEH-invoice-002, DC-order/invoice/json | 2 passed; strict open versus closed/OPEN, truthy hold/invoiced skipped, falsey flags eligible, legacy numeric strings/negative values retained; preexisting matching invoice plus extra field preserved and new rows appended in order;2 then0. | passed |
| missing-stores — BEH-store-001/002, BEH-invoice-003 | 2 passed; missing files read as[], both created as exact[]; zero count/empty stderr, existing parent required. | passed |
| default-paths — BEH-store-001 | 2 passed; project data root independent of caller cwd, caller decoys unchanged;1 invoice. | passed |
| relative-overrides — BEH-store-001 | 2 passed; cwd-relative overrides under caller/fixtures, distinct app/caller data decoys preserved;1 invoice. Absolute nondefault overrides also exercised by other scenarios. | passed |
| corrupt-orders — BEH-store-001, BEH-invoice-003 | 2 passed; exit1/SyntaxError, no success stdout, corrupted order bytes and invoice bytes unchanged. | passed |
| bad-line-before-save — BEH-invoice-001/003 | 2 passed; first eligible in-memory work followed by null lines raises TypeError/exit1; no disk writes, no success stdout. | passed |
| second-save-failure — BEH-store-002, BEH-invoice-003 | 2 passed; missing invoice parent raises ENOENT/exit1 after order flags persisted; invoice absent, no success stdout. Existing partial-save behavior preserved. | passed |
| non-finite-legacy — DC-json, BEH-invoice-001 | 2 passed; no new persisted-data validation; nonnumeric legacy input serializes nonfinite amounts as null, flags/count exact. | passed |
| Root and compiled imports — CLI guidance | 2 passed; exports exactly invoiceFor/run, exit0, no stdout except explicit export projection, empty stderr, no data directory created, no API key. | passed |
| npm run invoice — retained npm CLI contract | 2 isolated executions passed; separate copy of package/runtime and synthetic money fixtures, API_KEY absent; npm wrapper prefix asserted separately, exact job stdout7 then0 plus complete orders/invoice bytes match captured oracle. | passed |
| nextId — shared typed store contract | 1 passed;1000 floor, permissive numeric suffix parse, null-id TypeError; target implementation also inspected. | passed |
| Unchanged mixed harness — JRN-place-order/hold-release/run-nightly-invoice, BEH-http-003/006 and invoice001/002 | 5 passed with legacyAPI `server.js` + compiled target job, shared isolated stores sequentially; creates flags, missing key401, held skipped/released processed, finance values and invoiced-hold409. | passed |

Correctly configured final Node runner: collected26, executed26, passed26, failed0, errored0, skipped0, cancelled0, todo/pending0, required unrun0, unknown0. Separate clean post-control scenario comparisons:2 passed. Separately requested npm CLI scenarios:2 executed/2 passed/0 failed/0 skipped. Typecheck/build are successful commands, not included as test counts.

## Controls and clean restoration

Four existing disposable controls independently executed successfully:9%tax, added successful stderr, ignored ORDERS_DB and cwd-relative default. Each job exits0 and triggers the exact-output AssertionError. These are expected control failures, counted separately from target tests.

Two additional verifier-owned compiled-copy mutations challenge consequential boundaries, each freshly derived from clean compiled text and compared with the committed money oracle:

- `sub > 1000` → `sub >= 1000`: job exit0/empty stderr; intended deepStrictEqual throws ERR_ASSERTION. ORD-1002 expected subtotal1000/tax80/total1080, mutated950/76/1026.
- Tax base `sub * config.taxRate` → `(Math.round(sub * 100) / 100) * config.taxRate`: job exit0/empty stderr; intended comparison throws ERR_ASSERTION. ORD-1007 expected950.31/76.03/1026.34, mutated950.31/76.02/1026.33.

Both disposable copies removed even on error; original compiled SHA256 unchanged; clean root and compiled money scenarios reran and passed after controls. No candidate production/test/fixture file edited. Six intended assertion failures are successful mechanism checks, not target regressions.

## Original unsuccessful attempts and findings classification

- **Runtime permission, resolved:** first sandboxed `npm run build` could not write ignored dist files (TS5033/EPERM). Strict typecheck had passed. Authorized build then succeeded. This is preserved as a real failed build attempt, not a target compiler defect or omitted evidence.
- **Verifier configuration, resolved:** first mixed run passed23/26 and failed3/26 because verifier supplied a generated API_KEY_UNDER_TEST while the intentionally unchanged P1 legacyAPI still uses its fixed demo configuration. First failing assertion was held.body.hold undefined rather than true; later invoice/id errors were consequential. Catalog explicitly records that source API ignores API_KEY; V3 HTTP changes belong to P2. Corrected runner reads the existing demo fixture setting without printing it; unchanged candidate/harness then passed26/26. No expectation weakened or application edit made.
- **Target:** no required finding.
- **Contract/oracle:** no required gap found within assigned P1 cases. Saved provenance accepted as historical input, not newly certified source execution.
- **Harness:** no outstanding required finding. Independent regression probes demonstrate intended assertion failures; success stderr and separated path decoys materially asserted.

No blanket skip, zero-test success or unresolved required observation supports this judgment. Arbitrary malformed persisted structures, permission/concurrency/crash matrices and external scheduler/Finance delivery remain outside the agreed bounded local pilot. HTTP key externalization, Express/validation/static/error hardening and CI are later phase owners.

## Exact executed bytes and scope closure

All tests/fixtures/helper/lock inputs belong to exact candidate d709c01. Git blobs: pilot test `ceae0fc744135335b3a7e80a5c2a562a12bf0bde`; unchanged harness `1f4e173783fbf14745723450e2a71a24f48bea95`; scenario cases `91bd4d92acc4b6346edb3cd07cb899582612d2ac`; baseline oracle `340cb18e630ca0a957380a133ce6dde6614b8be7`; helper `59c03c29bbb676364913415cdd6aac4419e21420`; lock `2c9b4fae2cbfb13ef6cd2304fc7e4b59b9d02726`.

Compiled SHA256: invoice `6fba84b664ffc41535a80cfea9a28704c355c7daa3c5e595f1e02cf21b84e22d`; store `198d6ece8289edf98f8c87df531ff64aa3d6738805f6414d00b4d11abe61b717`; config `7a7193fa408d7bf16d88ac0bb3f2fc28379f7815d53a4404504726f15936304c`; types `d43aa81f5bc89faa359e0f97c814ba25155591ff078fbb9bfd40f8c7c9683230`. Full SHA256 identities for test/fixture/helper/harness/lock are in original output.

Final tracked worktree clean; original and final HEAD identical; read-only boundary diff against baseline for server.js, lib/store.js, config.js, unchanged harness and data empty. This boundary diff checks unchanged files only and is not behavioral source execution/comparison. No source checkout scan, golden regeneration, production data, deployment, record write or Git update occurred. P1 independent execution/judgment is complete; coordinator must publish byte-matching artifacts, record delegated technical acceptance and reconcile phase exit before P2.
