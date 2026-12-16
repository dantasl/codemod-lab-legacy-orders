# Legacy Orders — Migration execution environment

**Tracking context** — [Git migration home](../README.md) in `dantasl/codemod-lab-legacy-orders`, branch `codex/codemod/state/legacy-orders-6068ea3`. Reports are local Markdown in `.codemod/migrations/legacy-orders-6068ea3/reports/`. The requester is the approver.

**Execution mode** — Local only. **Codex cloud environment** — Not applicable.

**Execution repository** — [dantasl/codemod-lab-legacy-orders](https://github.com/dantasl/codemod-lab-legacy-orders). A fresh, single-commit fetch from the HTTPS origin supplied the source and execution checkout. The local repository has `push.default=nothing` and a disabled push URL for origin. No remote write, PR, hosted run or deployment is in scope.

**Local runtime** — macOS on Apple silicon (Darwin arm64). The checkout is `legacy-orders-6068ea3/` under the current workspace. Separate registration of the checkout and association with a dedicated project are unverified. Work only in this checkout.

From the workspace, activate the existing runtime for each new shell.

```sh
cd legacy-orders-6068ea3
export PATH="<node-22-bin>:$PATH"
node --version
npm --version
```

**CodeMod plugin** — CodeMod available here. Loaded the entry point, Initialize and Git adapter. Git 2.54.0, commit identity and local record reads and writes are available. Formal workflow checks remain pending.

**Selected skill setup** — CodeMod only for this request. No additional guidance, implementations or prior migration outputs imported. No optional skills installed.

**Setup scope** — On 2026-12-15, two local shells reported Node.js v22.23.2 and npm 10.9.8 after activation. The default Node.js is v26.8.1. The legacy service declares no package dependencies. TypeScript, Express 5 and a target build remain unconfigured. No standalone tsc, CodeGraph, ast-grep, jscpd, scc, cloc or Lizard executable resolved on the activated PATH. Analysis tool setup remains open for later work. No external packages were acquired for this source-only review. No browser journey was requested.

**Operational setup** — Verified the requested Git object with `git fsck --full --no-reflogs` scoped to the pin and compared FETCH_HEAD and detached HEAD to `6068ea38722178b7ddae5ccffa89602c06ec437a`. Both matched. The starting tree was clean with 14 files, tree `436ea818de211b88bf840af647201d1f5c028f54`. The [invoice job](../../../../jobs/invoice.js) matched blob `a1f0fc8cf94891df19f39b4fde1fb62eaf4a09e7`. Only local Git records follow that baseline on the state branch.

- [Package scripts](../../../../package.json) provide `npm start`, `npm run invoice` and `npm test`. The job writes both JSON stores. Use disposable `ORDERS_DB` and `INVOICES_DB` paths for future comparisons.
- [The five legacy tests](../../../../test/parity.test.js) use temporary data and loopback HTTP, with `SERVER_CMD`, `JOB_CMD` and `API_KEY_UNDER_TEST` overrides. No tests, invoices or application builds ran during initialization.
- The [Jenkinsfile](../../../../Jenkinsfile) specifies Node 8.9.4, masks test failures and contains a deployment stage. The [README](../../../../README.md) specifies Node 18 or later. No pipeline was invoked. Other operational steps, services and private dependencies are unknown.

## P1 local setup · 2026-12-15

Node 22.23.2 and npm 10.9.8 with offline TypeScript 5.9.3, @types/node 22.20.7. [Pilot capability check](../work/WORK-007.md#activity) exercised a disposable strict build and Node test. Express remains unconfigured and outside this request. The approved P1 proposal uses a separate local candidate branch from the original pin. State records stay here. A destination merge and PRs are excluded.

## Local P2 setup · 2026-12-15

Offline Express 5.3.0 and @types/express 5.0.6 added in disposable preflight with the same P1 versions. [Runtime evidence](../work/WORK-007.md#activity). Reuse the attached worktree. Fast-forward the local migration branch only. Keep state and target histories separate.

The final [analysis capability check](../work/WORK-006.md) confirmed project-local TypeScript 5.9.3 and direct review. No optional source scanner was installed. The attached implementation checkout is [the public target](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md). The Node activation above applies there too.
