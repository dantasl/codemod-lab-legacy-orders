# Identify behaviors — Order entry through nightly invoicing

| Field | Value |
| --- | --- |
| ID | WORK-018 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-016](WORK-016.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-011](WORK-011.md), [WORK-017](WORK-017.md) |

**Procedure** — `codemod:behaviors` · `skills/behaviors/references/extraction/inspect-and-verify.md`

[Approved intent](../reports/intent.md) · [Accepted assessment](../reports/assessment.md) · [Source relationships](WORK-010.md) · [Behavior catalog](../reports/behaviors.md)

**Package** — PKG-orders

## Assignment

- **Responsibility** — Trace C1–C4 and F1–F4 from order creation and holds to nightly invoices. For ACT-client, ACT-key, ACT-job and ACT-finance, what inputs, permissions, defaults, calculation order, output and failure effects govern JRN-order, JRN-hold and JRN-night?
- **Primary source** — server.js, jobs/invoice.js, lib/store.js, config.js, data/, public/, package.json, test/parity.test.js and Jenkinsfile. Count each shared interface once.
- **Shared context** — [Local run](WORK-007.md), [direct relationships](WORK-010.md) at cf6efa2ea5bf2ab281c86039e30ae8e4062ba894, README for documented entry points.
- **Exclusions** — Lab instructions, ignore rules and historical results do not implement runtime contracts. External scheduling, hosted CI and downstream systems are outside the snapshot.
- **Input identity** — https://github.com/dantasl/codemod-lab-legacy-orders at `6068ea38722178b7ddae5ccffa89602c06ec437a`, whole repository. Approved intent at e200da243798f66aaad1eb4254c764e1a5a0beb5. Accepted assessment at d8e30593950eb338259d99b800374adee90066ac. Local CodeMod, procedure above.

## Steps

1. Trace calculations, validation, state and errors from triggers through storage and output.
2. Capture independent decisions, including exceptions and consequences, with line references, shared shapes and examples.
3. Verify the descriptions against source and the recorded runs. Keep business decisions separate.
4. Coordinator saves and reads back the catalog, records the exact revision and reconciles coverage.

## Completion criteria

- All assigned crossings and relevant units checked with explicit limitations.
- Findings traceable to a saved version, with any omitted or disputed behavior stated.
- Technical completion leaves human approval with the parent.

## Checkpoint

**Outcome:** extracted

[Catalog](../reports/behaviors.md) at local Git commit `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. Saved and checked at 2026-12-16T02:24:46Z. The revision covers all behavior rows, details, data contracts and evidence references. No prior IDs or unresolved technical disputes.

| Inspection | Evidence and coverage |
| --- | --- |
| F3 · C2/C3 | BEH-INV-01–08. Read jobs/invoice.js 1–37, config.js 1–6, lib/store.js 1–25 and data/*.json. Traced line arithmetic, threshold, tax, filter, append, flags, errors, save order and stdout. |
| F1/F2 · C1/C3 | BEH-API-01–09. Read server.js 1–87 with the shared modules. Reconciled create defaults, lookup, action and key precedence, hold conflict and release with eligibility. |
| Shared persistence | BEH-IO-01–02. One owner for file defaults, missing files, JSON and overlap risk. |
| Static and F4 · C1/C4 | BEH-OPS-01–02. Read public/admin.html 1–2, package.json 1–14, test/parity.test.js 1–95 and Jenkinsfile 1–13. README 17–37 provided command context. |

2026-12-16T02:22:41Z · Codex extracted by direct inspection with git show at the assigned pin. 2026-12-16T02:24:08Z · Independent Codex source verifier checked all entries, details, contract shapes, journeys and existing runs. At 2026-12-16T02:24:28Z the coordinator reconciled missing orderId lookup, path defaults, load and parser order, HEAD qualification and CLI output wording. Checked all 57 source references against Git and the local files. No changed input, unassigned required source, outstanding worker or new execution. Earlier runs in [WORK-007](WORK-007.md) used local Node 22.23.2 and npm 10.9.8. No general claim for untested paths. Ignore rules and lab notes excluded. External schedule, consumers and production failure effects remain unobserved.

## Activity

- 2026-12-15 · Codex · Source review and reconciliation complete. Human approval remains pending on [WORK-016](WORK-016.md).
