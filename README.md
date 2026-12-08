# legacy-orders: a CodeMod modernization lab

A deliberately old-fashioned Node.js order service, used to demonstrate an evidence-led
code modernization with OpenAI Codex and the CodeMod plugin. It is a demo app: do not deploy it.

## Migration progress

The modernization is tracked on [`codex/codemod/state/legacy-orders-modernization`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-modernization). Each checkpoint is a separate commit so earlier iterations remain reviewable. The implementation branch is `codemod/modernize`; Phases1–2 code is published; Phase3 and final verification remain queued.

**Goal:** Node.js 22, TypeScript, Fastify or Express 5, input validation, secrets supplied outside code and CI, and GitHub Actions replacing Jenkins. Preserve the HTTP API and invoice-job CLI contracts and produce identical invoices.

**Current status (2026-12-08):** Phases1 and2 are implemented and independently verified. Current code `4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c` on `codemod/modernize` includes Express5/TypeScript, approved input/body limits, external HTTP key configuration, safe errors and known-static-asset containment. All42 full compiled API+job checks pass, including the unchanged original five tests and invoice byte comparisons. Two Phase2 security findings were repaired/re-reviewed. Phase3 GitHub Actions/handover and whole-target verification remain; Jenkins is not yet replaced. No production continuity/deployment or whole-migration completion is claimed.

- [Evidence-only lab report](docs/LAB-REPORT.md) — stage snapshots, behavior catalog, independent review and privacy correction
- [Migration home](.codemod/migrations/legacy-orders-modernization/README.md)
- [Current API/job code and run instructions](https://github.com/dantasl/codemod-lab-legacy-orders/blob/4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c/README.md#phase-2-api-and-invoice-service)
- [Phase2 transformation report](.codemod/migrations/legacy-orders-modernization/reports/phase-2-transformation.md)
- [Independent Phase2 verification](.codemod/migrations/legacy-orders-modernization/reports/phase-2-verification.md)
- [Phase1 code and run instructions](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d709c019b9d725e0014a6a6bd8f72e8918e06df8/README.md#phase-1-pilot)
- [Phase1 transformation report](.codemod/migrations/legacy-orders-modernization/reports/phase-1-transformation.md)
- [Independent Phase1 verification](.codemod/migrations/legacy-orders-modernization/reports/phase-1-verification.md)
- [Accepted migration brief and phase breakdown](.codemod/migrations/legacy-orders-modernization/reports/migration-brief.md)
- [Reviewed target-stack guidance](.codemod/migrations/legacy-orders-modernization/reports/target-stack-guidance.md)
- [Source behavior catalog](.codemod/migrations/legacy-orders-modernization/reports/migration-behaviors.md) — approved
- [Independent behavior review](.codemod/migrations/legacy-orders-modernization/reports/behavior-source-review.md)
- [Assessment synthesis](.codemod/migrations/legacy-orders-modernization/reports/migration-assessment.md) — accepted
- [Accepted intent](.codemod/migrations/legacy-orders-modernization/reports/migration-intent.md)
- [Preflight results and remaining gaps](.codemod/migrations/legacy-orders-modernization/work/WORK-002.md)
- [Dated migration updates](.codemod/migrations/legacy-orders-modernization/updates.md)
- [Checkpoint history](https://github.com/dantasl/codemod-lab-legacy-orders/commits/codex/codemod/state/legacy-orders-modernization)

| Iteration | Checkpoint |
| --- | --- |
| Intent accepted; preflight started | [`caf5eab`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/caf5eab8379a86e7f9389cd0390d3a3bdd7f02f9) |
| Initial preflight results | [`542b629`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/542b629) |
| Accepted investigation results | [`f203910`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/f203910316c54a836ed265733841f13f195a40d6) |
| Investigations accepted; synthesis started | [`1f2cd95`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/1f2cd9594379f3b536eae363af1919aff9f5ac68) |
| GitHub restored; Node 22 parity passed | [`e3a125d`](https://github.com/dantasl/codemod-lab-legacy-orders/commit/e3a125d) |

History privacy correction: published CodeMod checkpoints were rewritten to remove identifying local paths and package details. Links here use the sanitized lineage; do not merge the previous history back. Removal from third-party clones or GitHub cached views is not verified.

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
