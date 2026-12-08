# P2 — Express API, validation and configuration

**Brief:** [Accepted brief](migration-brief.md), P2 at72190959ead133d561f417446c445a1ea0efc9ab. **Slice:** [WORK-029](../work/WORK-029.md). **Aggregate:** [WORK-028](../work/WORK-028.md). **Independent gate:** [WORK-030](../work/WORK-030.md).
**Candidate:**4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c, published codemod/modernize and issue-029 branch; parent verified P1 d709c01. **Implementation:** accepted/transformed. **Phase exit:** complete after independent verification and standing-authorized acceptance.

## Scope and implementation evidence

C-01/C-03/C-04/C-05/C-07: Express5.3.0 compatibility adapter, strict TS validator, one shared typed JSON store/config behind original launchers, no runtime-key fallback. Approved V1–V5 are explicit: new-order validation/finite guards,1MiB cap, key-required HTTP binds, known staticasset containment and safe errors. Invoice algorithm/storage behavior and original parity/static/seed bytes unchanged. No retroactive persisted-data validation or job API-key requirement.

21 source HTTP steps captured pre-port atdb9400e from6068ea3 with only generated timestamps normalized. [Original development output](p2-development-output.txt):42/42 full-target checks, no failures/skips, Node22.23.2/npm10.9.8, TS5.9.3, Express5.3.0/@types-express5.0.6. Both SERVER_CMD=node dist/server.js and JOB_CMD=node dist/jobs/invoice.js now exist and run. Six executing disposable regression controls rejected. No active-duration estimate; command timestamps not fully recorded.

[Initial independent code review](p2-code-review-initial.md) reproduced P2-CR-01 exported-listen missing-key bypass andP2-CR-02 symlinked admin/public escape. Fixed inc6383a8 and4b921e6; [affected re-review](p2-code-rereview.md) resolved both on Node22 with16 startup cases plus normal/symlink asset probes. Normal asset bytes/noMIME preserved; missing/empty startup across supported paths exits1/no callback with value-free diagnostic; silent imports stay silent. No adversarial filesystem-writer race guarantee.

## Phase-exit reconciliation

All implementation-owned criteria accepted; [independent WORK-030](../work/WORK-030.md) is now [verified](phase-2-verification.md) on the same published candidate. Phase exit accepted at 2026-12-08T22:29:22+00:00 UTC. Whole-migration final verification remains separate.

| Required P2 criterion | Current evidence / disposition |
| --- | --- |
| Express5/TS API with one shared store |Strict target build and candidate inspection; wrappers preserve public module/CLI paths |
| Preserved HTTP and intentional V1–V5 |21 source-observed steps per root/compiled comparison plus explicit policy assertions; source descriptions remain unchanged |
| Pure/no-write validation, finite guard,1MiB/abort handling |Target negative/boundary/purity/state assertions and independent challenge |
| Required key on supported binds and silent imports |Missing/empty direct/start/listen cases repaired/re-reviewed, custom-key normal operation and independent execution |
| Static known bytes/no symlink escape |Original HTML unchanged; positive/error/traversal/file+directory symlink checks; repaired independent finding |
| Full target API→job and invoice regression |Original5-test parity bytes unchanged; all42 target checks pass, including21 invoice/store checks |
| Independent review/verification |P2-CR-01/02 fixed and re-reviewed; independent phase report records current execution, meaningful controls and limits |
| Integration/publication/fixtures |Expected-parent direct integration to4b921e6; seed/oracle/invoice arithmetic unchanged; only isolated synthetic runs |

P3 CI/handover and final verification remain queued. Known concurrency/partial-save and external operations limits persist; no production readiness inferred.

## Try the migrated API and job

[Candidate README](https://github.com/dantasl/codemod-lab-legacy-orders/blob/4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c/README.md#phase-2-api-and-invoice-service): Node22, npm ci --ignore-scripts, typecheck/build, full compiled-server/job npm test command. HTTP start requires externally supplied API_KEY; job does not. Tests use isolated stores; ordinary commands use configured/default files. No deployment, scheduler/finance delivery, hosted Actions or main merge is included.
