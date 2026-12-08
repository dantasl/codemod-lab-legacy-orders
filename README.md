# legacy-orders: a CodeMod modernization lab

A deliberately old-fashioned Node.js order service, used to demonstrate an evidence-led
code modernization with OpenAI Codex and the CodeMod plugin. It is a demo app: do not deploy it.

## What the service does

- An HTTP API to place orders and to put them on hold or release them.
- A nightly invoice job that invoices open orders that are not on hold, applying finance's tax and discount rules.
- A Jenkins pipeline that builds, tests and deploys it.

The code is written the way many 2016-era services were: callbacks, synchronous file storage,
configuration in code and an aging CI setup.

## Run it

Requires Node.js 18 or later. There are no dependencies to install.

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

If the legacy and modernized versions both pass, the agreed behaviors have carried over.

## The lab

See [docs/RUNBOOK.md](docs/RUNBOOK.md) for the 30-minute CodeMod walk-through and
[docs/RESULTS.md](docs/RESULTS.md) for what was measured.
