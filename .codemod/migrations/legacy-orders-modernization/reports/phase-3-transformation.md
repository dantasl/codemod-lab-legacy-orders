# P3 — GitHub Actions and handover

**Owners:** [WORK-032 implementation](../work/WORK-032.md), [WORK-031 aggregate](../work/WORK-031.md), [WORK-033 independent gate](../work/WORK-033.md).
**Authority:** accepted brief, approved 15 behaviors, standing in-scope POC authorization; no additional human approval requested or claimed.
**Base:** independently verified P2 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c.
**Candidate:**79842b32894a9d66cbabcce49d7524c262acad09. Independent code review/integration and phase verification accepted; Phase3 complete.

## Implementation evidence

Check-only Node22 Actions replaces Jenkins, official actions pinned to full SHAs, contents:read, no persisted checkout credential or cache, no secret/deploy/schedule steps. Locked npm install ignores lifecycle scripts. Fail-closed Node runner executes typecheck/build, bounded tracked-file policy, full compiled-target tests and six executing API/invoice mutation controls. Generated fixture key is not logged; inherited service key is removed from child checks. Four new tests challenge stage failure propagation and policy rules. Existing API test now checks that createdAt falls inside the actual request interval, closing the previously reported normalized-oracle limitation. Production source, lockfile, seed data, static asset, invoice oracles and original harness bytes unchanged in P3.

[Clean install output](p3-install-output.txt):77 installed,78 audited,0 reported vulnerabilities (bounded npm result, not exhaustive audit). [Full development output](p3-development-output.txt):46 tests pass,0 failed/skipped, plus all six expected mutation rejections. Command: Node22 `npm ci --ignore-scripts`, then `npm run ci:check`, which executes `SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test` with an unlogged generated fixture key. Node22.23.2/npm10.9.8.

[Initial development failure](p3-development-initial-output.txt) is preserved: policy rejected a credential-shaped literal in its own new test (`test/ci-policy.test.cjs: literal API credential`). Repaired by generating that synthetic inherited-key value, without weakening scanner rules. This was an author development failure, not an independent verifier finding.

Configuration example contains empty placeholders only and is not auto-loaded. Handover documents ordinary commands versus temporary test data, retained two-file/concurrency limitations, no live scheduler/finance continuity claim and separate final verification. Read-only GitHub inspection: Actions enabled; main branch protection API404 `Branch not protected`. Settings unchanged; workflow success does not enforce merge policy.

## Implementation acceptance history

[Independent code review](p3-code-review.md) found no blocking findings, independently executed46/46 tests and six controls in a disposable archive. Protected-checkout build write denial was resolved in that archive; review reused installed dependencies, distinct from clean install evidence. Direct integration to codemod/modernize verified expected parent and exact remote79842b3. Hosted issue-branch run48178611868 completed success22:38:55Z–22:39:14Z on the same SHA, Node22.23.5/npm10.9.9,46/46 tests and six controls. Implementation accepted 2026-12-08T22:40:15+00:00. Independent phase verification, integration-run capture and cumulative PR handover were pending at implementation acceptance; completed disposition follows. Whole-target verification remains a separate stage.

## Hosted integration and cumulative review

Published integration push [run48178783336](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48178783336) completed success22:39:56Z–22:40:19Z on exact79842b3. [Run identity](p3-integrated-run.json), [complete log with only runner-path redactions](p3-integrated-hosted-output.txt); issue branch [original run identity](p3-issue-run.json) and [log](p3-issue-hosted-output.txt) retained separately. Both execute Node22.23.5/npm10.9.9,46 tests and six mutation controls. Times are GitHub event boundaries, not measured stage effort.

The one cumulative [draft PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) compares codemod/modernize to main. Exact head79842b3. Remains draft pending separate final whole-target verification; no main merge, deployment or schedule change. PR-event workflow may use a synthetic merge commit and is separate from the exact-head push result.

## Phase-exit reconciliation

Phase3 accepted complete 2026-12-08T22:44:23+00:00 under standing POC technical authority after [independent verification](phase-3-verification.md). Verifier was independent of implementation/code review; task-only context, original evidence and exact candidate read directly, no source execution or oracle regeneration. Original output [preserved](p3-independent-output.txt), including corrected setup failures and expected assertion probes.

| Required P3 criterion | Evidence / disposition |
| --- | --- |
| Node22 locked install, typecheck/build | Author clean install and independent clean archive install; hosted installs; all pass |
| Complete compiled target command, unchanged original harness, comparison/config/static checks |46 full tests, original5 unchanged; all6 API/invoice controls; original39 tracked identities match after isolated probes |
| Failures must fail CI | Every stage covered in runner tests; independent real policy failure exits1 before tests; real assertion failure47 tests/46 pass/1 expected fail exits1 before controls; clean restored46/46 |
| Meaningful behavior challenge | Own stale timestamp mutation fails intended request-interval assertion; no candidate change or weakened oracle |
| No secrets/path leaks in checked scope; pinned minimal workflow | Independent inspection/scanner/pin resolution, empty example, generated fixture keys, redacted logs; bounded, not exhaustive audit |
| Actual hosted workflow, not only YAML | Integrated push48178783336 and issue push48178611868 exactSHA success independently fetched/inspected; separate PR48178949449 success recorded |
| Handover and review surface | Code README/HANDOVER and authoritative lab report updated; cumulative PR#1 draft while final whole-target verification pending |
| Required review/acceptance/publication | Independent code review no blockers; independent phase result verified; exact remote readback; standing-authorized acceptance recorded WORK-031/033 |

No target/contract/required harness findings, no unresolved runtime findings; no repair needed. Initial verifier setup errors (unsupported archive keyword, install before correct extraction/missing lockfile, wrong helper-checkout read) were preserved and corrected without candidate edits. Initial author policy finding was repaired before reviewed candidate. Known storage partial-save/concurrency and external operations limits remain. Final verification, main merge, deploy and cutover remain outside this completed phase.

## Later whole-target handoff

2026-12-08T23:04:23+00:00 — Current candidate840ce044c0fda0b171820d13c7c27fa76859158f differs only in reviewed README/handover [WORK-034](../work/WORK-034.md). [Whole-target final report](target-verification.md) independently verifies this actual candidate,58 unique groups and required controls, accepted after independent synthesis review. Original P3 phase execution above remains attributed79842b3. Transform rechecked current head/checks and cumulative PR#1 is now ready for review, not merged. Migration-wide completion remains separately owned.
