# P3 — GitHub Actions and handover

**Owners:** [WORK-032 implementation](../work/WORK-032.md), [WORK-031 aggregate](../work/WORK-031.md), [WORK-033 independent gate](../work/WORK-033.md).
**Authority:** accepted brief, approved 15 behaviors, standing in-scope POC authorization; no additional human approval requested or claimed.
**Base:** independently verified P2 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c.
**Initial candidate:**79842b32894a9d66cbabcce49d7524c262acad09. Independent code review and integration accepted; independent phase acceptance pending at this snapshot.

## Implementation evidence

Check-only Node22 Actions replaces Jenkins, official actions pinned to full SHAs, contents:read, no persisted checkout credential or cache, no secret/deploy/schedule steps. Locked npm install ignores lifecycle scripts. Fail-closed Node runner executes typecheck/build, bounded tracked-file policy, full compiled-target tests and six executing API/invoice mutation controls. Generated fixture key is not logged; inherited service key is removed from child checks. Four new tests challenge stage failure propagation and policy rules. Existing API test now checks that createdAt falls inside the actual request interval, closing the previously reported normalized-oracle limitation. Production source, lockfile, seed data, static asset, invoice oracles and original harness bytes unchanged in P3.

[Clean install output](p3-install-output.txt):77 installed,78 audited,0 reported vulnerabilities (bounded npm result, not exhaustive audit). [Full development output](p3-development-output.txt):46 tests pass,0 failed/skipped, plus all six expected mutation rejections. Command: Node22 `npm ci --ignore-scripts`, then `npm run ci:check`, which executes `SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test` with an unlogged generated fixture key. Node22.23.2/npm10.9.8.

[Initial development failure](p3-development-initial-output.txt) is preserved: policy rejected a credential-shaped literal in its own new test (`test/ci-policy.test.cjs: literal API credential`). Repaired by generating that synthetic inherited-key value, without weakening scanner rules. This was an author development failure, not an independent verifier finding.

Configuration example contains empty placeholders only and is not auto-loaded. Handover documents ordinary commands versus temporary test data, retained two-file/concurrency limitations, no live scheduler/finance continuity claim and separate final verification. Read-only GitHub inspection: Actions enabled; main branch protection API404 `Branch not protected`. Settings unchanged; workflow success does not enforce merge policy.

## Remaining acceptance work

[Independent code review](p3-code-review.md) found no blocking findings, independently executed46/46 tests and six controls in a disposable archive. Protected-checkout build write denial was resolved in that archive; review reused installed dependencies, distinct from clean install evidence. Direct integration to codemod/modernize verified expected parent and exact remote79842b3. Hosted issue-branch run48178611868 completed success22:38:55Z–22:39:14Z on the same SHA, Node22.23.5/npm10.9.9,46/46 tests and six controls. Implementation accepted 2026-12-08T22:40:15+00:00. Separate phase verification, integration-branch hosted run and draft cumulative PR remain pending. Whole-target verification remains a separate stage.
