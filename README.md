# legacy-orders: a CodeMod modernization lab

A deliberately old-fashioned Node.js order service, used to demonstrate an evidence-led
code modernization with OpenAI Codex and the CodeMod plugin. It is a demo app: do not deploy it.

## Phase 1 pilot

The invoice job and JSON storage implementation are now TypeScript. The HTTP API remains the legacy service until Phase 2. Invoice arithmetic, persisted JSON format, default data locations and the `node jobs/invoice.js` / `npm run invoice` commands are preserved after building.

Use Node.js 22, then:

```bash
npm ci --ignore-scripts
npm run typecheck
npm run build
npm run test:invoice
SERVER_CMD="node server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

The last command deliberately combines the legacy API with the compiled invoice job. All comparison scenarios use temporary stores; no production scheduler or finance handoff is exercised. The ordinary invoice command uses the configured files (project `data/` by default). For manual experiments set `ORDERS_DB` and `INVOICES_DB` to isolated copies.

`test/fixtures/invoice-baseline.json` records output from the fixed legacy commit, not target-generated expectations. `scripts/capture-invoice-baseline.cjs` regenerates those observations from that pinned Git source. Successful stderr is empty; failure diagnostics compare exception class/code rather than machine-specific stack paths. The negative-control script mutates only a disposable compiled copy and proves the exact-output assertion rejects changed tax results.

API validation/key externalization and GitHub Actions are later phases. Existing demo-only legacy API configuration remains during this mixed pilot; Phase 1 does not claim whole-migration security or API modernization.

## What the service does

- An HTTP API to place orders and to put them on hold or release them.
- A nightly invoice job that invoices open orders that are not on hold, applying finance's tax and discount rules.
- A Jenkins pipeline that builds, tests and deploys it.

The code is written the way many 2016-era services were: callbacks, synchronous file storage,
configuration in code and an aging CI setup.

## Run it

Requires Node.js 22. Install locked development tooling and build as shown above before invoking the invoice job.

```bash
npm start            # API on http://localhost:3000
npm run invoice      # nightly invoice job
npm test             # black-box parity tests (5)
```

Endpoints: `GET /health`, `GET /orders`, `POST /orders`, `GET /orders/:id`,
`POST /orders/:id/hold`, `POST /orders/:id/release` (hold and release need the `x-api-key` header).

## The parity harness

`test/parity.test.js` exercises the service only from the outside: HTTP calls and the job's command line.
The same tests can run against the modernized version without changes:

```bash
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

Passing these five tests establishes their assertions only; the pilot adds exact persisted-output comparisons, and later phases require independent verification.

## The lab

See [docs/RUNBOOK.md](docs/RUNBOOK.md) for the 30-minute CodeMod walk-through and
[docs/RESULTS.md](docs/RESULTS.md) for what was measured.
