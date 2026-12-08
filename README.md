# legacy-orders: a CodeMod modernization lab

A deliberately old-fashioned Node.js order service, used to demonstrate an evidence-led
code modernization with OpenAI Codex and the CodeMod plugin. It is a demo app: do not deploy it.

## Migration progress

The modernization is tracked on [`codex/codemod/state/legacy-orders-modernization`](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-modernization). Each checkpoint is a separate commit so earlier iterations remain reviewable. The implementation branch is `codemod/modernize`; all phases, final verification and requested administrative reconciliation are complete. The accepted repository-local run is closed; PR#1 stays unmerged and phase branches are preserved.

**Goal:** Node.js 22, TypeScript, Fastify or Express 5, input validation, secrets supplied outside code and CI, and GitHub Actions replacing Jenkins. Preserve the HTTP API and invoice-job CLI contracts and produce identical invoices.

**Current status (2026-12-08):** **Run Completed** after explicit closeout:34/34 work records Done, preflight7 passed/1 not applicable, no pending human action.  Whole-target independent verification is **verified and accepted** on exact snapshot840ce044c0fda0b171820d13c7c27fa76859158f. Current `codemod/modernize` head84861e63d7946ecbf3411920c48a148e60bf5f8d adds only the repository-guide README; runtime/tests/fixtures/dependencies/workflow are unchanged and current hosted CI passes. All58 unique required groups passed:46 committed tests and12 independent supplemental checks. Six existing and five independent controls proved assertion sensitivity/failure propagation; all required coverage and S1–S3 checks are met, with no target defects or required application repair. Current GitHub Actions push/PR runs pass. [PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) is ready for review and remains unmerged. README/handover navigation is updated on the code branch; this state branch owns the complete report/logs. Preflight/lifecycle reconciliation is now accepted in the [workflow closeout](.codemod/migrations/legacy-orders-modernization/reports/target-verification.md#workflow-closeout-reconciliation). Completion covers the accepted repository-local POC, not production continuity/deployment, merging PR#1 or deleting phase branches.

- [Public repository guide and branch map](https://github.com/dantasl/codemod-lab-legacy-orders#branch-guide) — updated default-branch landing page
- [Evidence-only lab report](docs/LAB-REPORT.md) — stage snapshots, behavior catalog, independent review and privacy correction
- [Migration home](.codemod/migrations/legacy-orders-modernization/README.md)
- [Target quickstart and branch guide](https://github.com/dantasl/codemod-lab-legacy-orders/blob/84861e63d7946ecbf3411920c48a148e60bf5f8d/README.md#try-the-modernized-target)
- [Final whole-target report](.codemod/migrations/legacy-orders-modernization/reports/target-verification.md)
- [Independent execution and all per-case results](.codemod/migrations/legacy-orders-modernization/reports/final-execution.md)
- [Independent synthesis review](.codemod/migrations/legacy-orders-modernization/reports/final-synthesis-review.md)
- [Accepted whole-target coverage map](.codemod/migrations/legacy-orders-modernization/reports/final-behavior-coverage.md)
- [Integrated final execution](.codemod/migrations/legacy-orders-modernization/work/WORK-022.md)
- [Phase3 CI/handover report](.codemod/migrations/legacy-orders-modernization/reports/phase-3-transformation.md)
- [Independent Phase3 verification](.codemod/migrations/legacy-orders-modernization/reports/phase-3-verification.md)
- [Integrated hosted Actions success](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48178783336)
- [Candidate handover](https://github.com/dantasl/codemod-lab-legacy-orders/blob/79842b32894a9d66cbabcce49d7524c262acad09/docs/HANDOVER.md)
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

## Legacy source snapshot

The code on this record-provider branch remains the legacy snapshot. Use the implementation link above for the migrated target and commands. The following description and commands belong to that legacy source.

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
