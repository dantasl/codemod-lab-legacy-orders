# Legacy Orders · CodeMod migration lab

Two experiments modernized the same [orders API and nightly invoice job](https://github.com/dantasl/codemod-lab-legacy-orders/tree/6068ea38722178b7ddae5ccffa89602c06ec437a) to **Node.js 22, TypeScript and Express 5**. Both passed the original five tests unchanged. The legacy runtime stays on `main` so you can inspect either implementation independently.

**[Compare both runs](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/COMPARISON.md)** · [Token breakdown](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/usage.csv) · [Run 1 report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1/docs/LAB-REPORT.md#run-closeout) · [Run 2 report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/LAB-REPORT.md)

## Experiment index

Internal lab, sample app. Times and tokens cover each migration through the response reporting whole-target verification, including additional agents.

| | Run 1 · Dec 8, 2026 | Run 2 · Dec 15, 2026 |
| --- | --- | --- |
| Recorded model and effort | `gpt-6-luna` → `gpt-6.1-sol` · medium | `gpt-6.3-astra` · high |
| Workflow | 3 phases · 12 additional agents · hosted CI | 2 phases · 5 additional agents · local CI checks |
| Distinct checks passed | 58 (46 committed + 12 supplemental) | 27 (21 committed + 6 supplemental) |
| Wall time | 2h 45m 26s | 36m 50s |
| Processed tokens | 101,519,078 | 22,697,358 |
| Uncached input | 1,349,039 | 505,890 |
| Output | 492,087 | 100,258 |
| Explore | [Target](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/modernize) · [Evidence](https://github.com/dantasl/codemod-lab-legacy-orders/tree/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1) · [PR #1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) | [Target](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/target) · [Evidence](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-run-2) · [Verification](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/.codemod/migrations/legacy-orders-6068ea3/reports/target-verification.md) |

Run 2 processed **77.6% fewer tokens**, mostly from less cached input. The runs differed in validation policy, test scope, publication work, model settings and number of agents. The [comparison](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/COMPARISON.md) separates cached input, uncached input, output and later closeout work. Token counts alone cannot establish a cost saving or isolate the model’s effect.

## Run 2 · Compatibility and invoice precision

At exactly 1,000.00, the invoice totaled **1,080.00**. At 1,000.01, the 5% discount applied and the invoice totaled **1,026.01**. In a disposable copy, changing `>` to `>=` reduced the first total by 54.00. The [amount assertion](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/.codemod/migrations/legacy-orders-6068ea3/evidence/final/control.txt) caught the regression. All 21 committed tests passed again after restoration.

| Run 2 branch | What to inspect |
| --- | --- |
| [`codemod/run-2/invoice-pilot`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/invoice-pilot) | TypeScript invoice job, shared JSON storage and threshold checks |
| [`codemod/run-2/express-api`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/express-api) | Express 5 API, compatible input handling and external configuration |
| [`codemod/run-2/target`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/run-2/target) | Cumulative application and workflow · [Build and run](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md) |
| [`codex/codemod/state/legacy-orders-run-2`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-run-2) | [Lab report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/LAB-REPORT.md) · [Results](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/docs/RESULTS.md) · [30 completed records](https://github.com/dantasl/codemod-lab-legacy-orders/blob/ab081b9988638e3c1a16d4c01d1163b50cf799ce/.codemod/migrations/legacy-orders-6068ea3/README.md) |

Run 2 was accepted locally at `5092765`. Its [public counterpart](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5) has the same Git tree. Publication followed closeout. [The subsequent GitHub Actions run passed](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/49705919692) and is excluded from the experiment timings. The first run’s branches, original report and PR remain separate.

## Run 1 · Original migration

The guide below covers the first experiment, including its compatibility launchers, stricter request validation and hosted checks.

[Read the lab report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/codex/codemod/state/legacy-orders-modernization/docs/LAB-REPORT.md#whole-target-verification-iteration) · [Explore the target](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/modernize) · [Review the migration PR](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) · [Browse the evidence](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-modernization)

[![Target checks](https://github.com/dantasl/codemod-lab-legacy-orders/actions/workflows/ci.yml/badge.svg?branch=codemod%2Fmodernize)](https://github.com/dantasl/codemod-lab-legacy-orders/actions/workflows/ci.yml?query=branch%3Acodemod%2Fmodernize)

### Start here

**The migration is deliberately unmerged into `main`.** This default branch keeps the legacy runtime alongside this repository guide. Run the modernized service from `codemod/modernize`; use the phase branches to inspect earlier checkpoints and the separate records branch to read decisions, approvals and original outputs.

The phase checkpoints are already incorporated into the cumulative target branch. They are preserved as historical snapshots, rather than outstanding features that need individual merges. [PR #1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) is the single cumulative review into `main`, ready for review and still unmerged.

### Before and after

| Area | Legacy baseline | Modernized target |
| --- | --- | --- |
| Runtime and language | JavaScript/CommonJS; historical Node declarations and Jenkins toolchain | Node.js 22; strict TypeScript; thin compatibility launchers |
| HTTP | Built-in Node HTTP dispatch | Express 5 with explicit compatibility handling |
| Input and errors | No business-input validation or body limit | Typed runtime validation, 1 MiB body cap and bounded error responses |
| Configuration | Demo API-key literal in runtime source | External HTTP `API_KEY`; no HTTP-key dependency for the invoice job |
| Invoice processing | Ordered JavaScript `Number`/`Math.round` arithmetic and JSON stores | Same arithmetic, eligibility, serialization and operator-facing job commands |
| CI | Jenkins, ignored test failures and deployment commands | Pinned GitHub Actions, Node 22, read-only permissions, failing checks stop the pipeline; no deployment |

The fixed source is [`6068ea3`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/6068ea38722178b7ddae5ccffa89602c06ec437a). Later presentation edits to `main` do not change that migration baseline.

### Branch guide

| Branch | What to inspect | Checkpoint / relationship |
| --- | --- | --- |
| [`main`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/main) | Repository landing page and original service runtime | Source runtime from `6068ea3`; documentation may advance |
| [`codemod/issue-026-invoice-pilot`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/issue-026-invoice-pilot) | **Phase 1:** typed invoice/storage pilot, source-captured invoice fixtures and exact-output checks | [`d709c01`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/d709c019b9d725e0014a6a6bd8f72e8918e06df8); included in target |
| [`codemod/issue-029-api`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/issue-029-api) | **Phase 2:** Express API, input validation, external configuration and repaired security findings | [`4b921e6`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c); included in target |
| [`codemod/issue-032-ci-handover`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/issue-032-ci-handover) | **Phase 3:** GitHub Actions, repository policy checks and handover | [`79842b3`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/79842b32894a9d66cbabcce49d7524c262acad09); included in target |
| [`codemod/modernize`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codemod/modernize) | **Cumulative target:** all three phases and handover follow-ups | [Open PR #1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1); independently verified snapshot [`840ce04`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/840ce044c0fda0b171820d13c7c27fa76859158f), followed by presentation-only documentation |
| [`codex/codemod/state/legacy-orders-modernization`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-modernization) | **Evidence and decisions:** intent, assessment, approved behaviors, brief, work records, reviews and complete outputs | Authoritative migration records and `docs/LAB-REPORT.md`; separate from application delivery |

Compare the implementation steps: [baseline → P1](https://github.com/dantasl/codemod-lab-legacy-orders/compare/6068ea38722178b7ddae5ccffa89602c06ec437a...d709c019b9d725e0014a6a6bd8f72e8918e06df8) · [P1 → P2](https://github.com/dantasl/codemod-lab-legacy-orders/compare/d709c019b9d725e0014a6a6bd8f72e8918e06df8...4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c) · [P2 → P3](https://github.com/dantasl/codemod-lab-legacy-orders/compare/4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c...79842b32894a9d66cbabcce49d7524c262acad09).

### Verification and evidence

Whole-target verification was independently run and accepted on **`840ce044c0fda0b171820d13c7c27fa76859158f`**:

- **58 unique required test groups passed:** 46 committed tests and 12 independent supplemental checks.
- **15 approved behaviors**, their linked data contracts and the six explicit target changes were reconciled to evidence.
- **Six existing and five independent regression controls** proved that meaningful defects and a real failing test are rejected, then restored cleanly.
- Exact invoice/state bytes, hold/release/rerun journeys, HTTP/configuration/static/error boundaries and actual npm/direct CLI paths were checked.
- Hosted GitHub Actions passed on the exact candidate. The badge above follows the current target branch; later documentation-only commits are distinct from the independently verified snapshot.

| Read | What it contains |
| --- | --- |
| [Lab report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/codex/codemod/state/legacy-orders-modernization/docs/LAB-REPORT.md) | Recorded stage times, approvals, numbered behaviors, per-phase file counts, findings and full command output |
| [Final verification report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/78faa60944f6bb58f5f12961efaf60af03a5400b/.codemod/migrations/legacy-orders-modernization/reports/target-verification.md) | Exact candidate, scope, criterion-by-criterion reconciliation, acceptance and limits |
| [Independent execution](https://github.com/dantasl/codemod-lab-legacy-orders/blob/78faa60944f6bb58f5f12961efaf60af03a5400b/.codemod/migrations/legacy-orders-modernization/reports/final-execution.md) | Every committed/supplemental case, controls, original attempts and restoration |
| [Original output and probe sources](https://github.com/dantasl/codemod-lab-legacy-orders/tree/78faa60944f6bb58f5f12961efaf60af03a5400b/.codemod/migrations/legacy-orders-modernization/reports) | Complete privacy-redacted logs, executable verifier probes and artifact identities |
| [Migration home](https://github.com/dantasl/codemod-lab-legacy-orders/blob/codex/codemod/state/legacy-orders-modernization/.codemod/migrations/legacy-orders-modernization/README.md) | Accepted intent, assessment, approved catalog, phased brief and work index |
| [Target handover](https://github.com/dantasl/codemod-lab-legacy-orders/blob/codemod/modernize/docs/HANDOVER.md) | Build/configuration instructions, CI controls and operational boundaries |

This is a repository-local proof of concept. Verification does not establish production scheduler/finance delivery, stronger two-file transaction or concurrent-writer guarantees, or deployment readiness. The [Run 1 closeout](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1/docs/LAB-REPORT.md#run-closeout) records administrative completion. The Run 1 application has not been merged into `main` or deployed.

### Try the modernized target

Use **Node.js 22**, then check out the target branch:

```bash
git clone --branch codemod/modernize https://github.com/dantasl/codemod-lab-legacy-orders.git
cd codemod-lab-legacy-orders
npm ci --ignore-scripts
npm run ci:check
```

The check command typechecks, builds, runs the tracked-file policy, executes the full compiled-target suite and runs the six committed regression controls. Tests use isolated temporary stores and generated fixture keys; a service API key is not required for the check command.

After a build, the original `npm start`, `node server.js`, `npm run invoice` and `node jobs/invoice.js` entrypoints remain available. The HTTP service requires a nonempty `API_KEY` supplied in its environment; the invoice job does not. `.env.example` contains empty placeholders and is not automatically loaded. Ordinary service/job commands write configured JSON stores, so use isolated copies for experiments. See [handover](https://github.com/dantasl/codemod-lab-legacy-orders/blob/codemod/modernize/docs/HANDOVER.md) for configuration and storage limits.

The original five-test black-box harness is byte-for-byte unchanged. After building, run all 46 committed tests with the explicit target commands:

```bash
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

API: `GET /health`, `GET /orders`, `POST /orders`, `GET /orders/:id`, `POST /orders/:id/hold`, `POST /orders/:id/release`. Hold/release requires `x-api-key`; read/create behavior is preserved.

### About the lab materials

[Original runbook](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/docs/RUNBOOK.md) and [results worksheet](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/docs/RESULTS.md) are the starting lab materials. The completed run evidence lives in the linked lab report and records branch. Worksheet blanks and suggested timings are not measured results from this run.
