# P2 — Express API, validation and configuration

**Brief:** [Accepted brief](migration-brief.md), P2 at72190959ead133d561f417446c445a1ea0efc9ab. **Slice:** [WORK-029](../work/WORK-029.md). **Aggregate:** [WORK-028](../work/WORK-028.md). **Independent gate:** [WORK-030](../work/WORK-030.md).
**Candidate:**4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c, published codemod/modernize and issue-029 branch; parent verified P1 d709c01. **Implementation:** accepted/transformed. **Phase exit:** pending independent verification.

## Scope and implementation evidence

C-01/C-03/C-04/C-05/C-07: Express5.3.0 compatibility adapter, strict TS validator, one shared typed JSON store/config behind original launchers, no runtime-key fallback. Approved V1–V5 are explicit: new-order validation/finite guards,1MiB cap, key-required HTTP binds, known staticasset containment and safe errors. Invoice algorithm/storage behavior and original parity/static/seed bytes unchanged. No retroactive persisted-data validation or job API-key requirement.

21 source HTTP steps captured pre-port atdb9400e from6068ea3 with only generated timestamps normalized. [Original development output](p2-development-output.txt):42/42 full-target checks, no failures/skips, Node22.23.2/npm10.9.8, TS5.9.3, Express5.3.0/@types-express5.0.6. Both SERVER_CMD=node dist/server.js and JOB_CMD=node dist/jobs/invoice.js now exist and run. Six executing disposable regression controls rejected. No active-duration estimate; command timestamps not fully recorded.

[Initial independent code review](p2-code-review-initial.md) reproduced P2-CR-01 exported-listen missing-key bypass andP2-CR-02 symlinked admin/public escape. Fixed inc6383a8 and4b921e6; [affected re-review](p2-code-rereview.md) resolved both on Node22 with16 startup cases plus normal/symlink asset probes. Normal asset bytes/noMIME preserved; missing/empty startup across supported paths exits1/no callback with value-free diagnostic; silent imports stay silent. No adversarial filesystem-writer race guarantee.

## Phase-exit reconciliation

All implementation-owned criteria accepted. Independent WORK-030 must execute/judge exact integrated candidate, strengthen meaningful assertions and reconcile any required finding before phase exit. P3 remains blocked on that gate. Whole-migration final verification remains separate.

## Try the migrated API and job

[Candidate README](https://github.com/dantasl/codemod-lab-legacy-orders/blob/4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c/README.md#phase-2-api-and-invoice-service): Node22, npm ci --ignore-scripts, typecheck/build, full compiled-server/job npm test command. HTTP start requires externally supplied API_KEY; job does not. Tests use isolated stores; ordinary commands use configured/default files. No deployment, scheduler/finance delivery, hosted Actions or main merge is included.
