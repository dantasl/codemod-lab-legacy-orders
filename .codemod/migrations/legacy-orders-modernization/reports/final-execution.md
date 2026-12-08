# Independent integrated target execution — WORK-022

Outcome: **verified** for the required accepted-map scope on exact candidate `840ce044c0fda0b171820d13c7c27fa76859158f`, `codemod/modernize`. All required target checks, supplemental gaps, specialist checks and intended-assertion controls completed. Required failures0, blocked0, unrun0, pending0, unknown0. This is execution-child evidence, not the parent final report or native acceptance. Coordinator retains publication, acceptance and synthesis ownership.

## Bound contract and independence

Independent verifier authored neither implementation nor committed tests. Accepted WORK-021 map SHA256 `00f4bb49e723e5cc8c8e14c61756d6bdd538ffaf52636f6b0e0db0c85b73299d` was explicitly accepted and execution authorized by coordinator at state `a5c99341db5783a643fc3c0927febe21fe2fe4cc`. Its conditional candidate requirement was resolved by accepted WORK-034 documentation review and exact published integration840ce044. All six phase implementation/verification aggregates were accepted. The approved behavior catalog is all15 entries plus four D-details and three DC contracts; source-description125ce8d/explicit approval621c7c4. Brief blob `522efdcdf832c50c977e509a45bf26dc52ac442a`, catalog `a18149ff0c1592c93cb514e4ea36c924c934b3c3`, guidance `5e0e19c5a101f3c2b9c3ecbf51a3f3b00fbff7af`. No contract/expected outcome was weakened.

Candidate was freshly extracted from exact Git archive to isolated scratch, with a scratch-only Git index for tracked-file policy. All39 tracked files were serialized and independently byte-compared against accepted candidate Git objects after mutations stopped. Original clean checkout HEAD/status/diff remained exact and clean. Untracked source packages were not touched. README/HANDOVER are the sole changes after accepted runtime79842b3; their prior bounded review was independently performed. Final local checks execute840ce044 itself. No source runtime or baseline-capture script was executed and no golden generated. Committed source-captured fixtures remained unchanged.

Actual local execution runtime: Node22.23.2/npm10.9.8, explicitly selected instead of inherited Node26.8.1. Fresh locked install77 packages succeeded with lifecycle scripts disabled. Resolved TypeScript5.9.3, Express5.3.0, Node types22.20.7, Express types5.0.6; strict ES2022/Node16 CommonJS compilation and typecheck passed. All writes were scratch application copies, synthetic fixtures and verification artifacts. HTTP was local test traffic; actual successful npm/direct startup tests use an explicitly documented temporary native listen-host adapter limiting binding to127.0.0.1 while keeping candidate port/key/startup behavior. Process groups stopped and ports returned ECONNREFUSED.

## Original evidence, commands and run identities

[Complete original output, identities and executable sources](final-output.txt); [final supplemental source](final-probes.cjs); [independent controls](final-controls.cjs); [static/manifest source](final-static.py); [complete39-file and compiled manifest](final-manifest.json). All dates UTC,2026-12-08; static preparation began earlier without an exact start timestamp, so no active-work-duration inference.

- `22:50:46.076406`–`22:50:54.662738`: runtime version queries, fresh `npm ci --ignore-scripts`, first `npm run ci:check`. Install/typecheck/build/policy passed; sandbox denied local socket binding. Runner collected46,28 passed/18 failed readiness/network. This is preserved as an environment attempt, not a target regression. Initial supplemental `22:52:22.080809`–`22:52:23.654419`:11 groups,4 passed/7 failed network setup; minimal loopback capability probe confirmed EPERM. No application defect inferred.
- `22:52:45.442740`–`22:52:50.154420`: authorized loopback runtime retry, actual full `npm run ci:check` passed46/46 and all6 committed mutation controls. Full runner explicitly printed/executed `SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test`, generated unlogged fixture key supplied by runner.
- `22:52:50.154487`–`22:52:54.127751`: original11-group independent G1–G5 suite passed11/11.
- `22:54:09.249209`–`22:54:14.079325`: four independent executable application mutations plus actual failing-test CI propagation control, all intended failures observed and restored. Complete actual failing CI output retained47 collected/46 passed/1 intended assertion failure.
- `22:54:14.079392`–`22:54:18.708622`: restored complete CI passed46/46 and all6 committed controls. `22:54:18.708672`–`22:54:22.648770`: restored11-group supplement passed11/11.
- `22:55:46.770136`–`22:55:50.764281`: final exact12-group supplemental source executed together,12/12 passed. The added repeated-action persistence spy closes the accepted map's explicit repeated-save obligation; its focused preliminary pass is not counted as a new unique group.
- `22:56:03.607376`–`22:56:04.432079`: corrected serialized static/manifest check passed all39 exact candidate files, baseline-retained files, architecture/config/CI/docs and resolved packages. `22:56:04.489057`–`22:56:05.499124`: removed only scratch generated dist, clean rebuild succeeded and reproduced all six previously tested compiled module hashes exactly. No further behavior rerun needed after identical-byte rebuild; final complete CI had already passed after restoration.

Final unique runner coverage: **58 groups** (46 committed +12 verifier), all collected/executed/passed; failed0, errored0, cancelled0, skipped0, pending/todo0, unknown0, required unrun0. This includes54 behavioral groups and4 committed CI/policy groups. Repeated successful runs are identified above, not added to unique coverage. Controls are separate:6 unique committed controls plus5 independent controls; their expected assertion failures are sensitivity evidence, not candidate failures. Static checks/build/install/hosted execution are separate evidence, not inflated test counts.

## Per-case committed suite outcomes

Each case below passed in both clean authorized full CI runs. Expected outcomes are the approved contracts/source-captured fixture bytes and V1–V6 targets mapped at WORK-021. Complete assertion diagnostics/timing appear under the same exact names in original output. The invoice cases each compare the whole observation arrays: exact orders/invoice bytes, exit/stdout/newline, successful empty stderr and app/caller decoys. Runtime-native failure paths compare class/code and effects, not platform-specific stack strings.

| Case | Observed outcome | Assertion source |
| --- | --- | --- |
| 1. preserved baseline HTTP sequence via server.js | passed | `test/api-contract.test.cjs:11` |
| 2. preserved baseline HTTP sequence via dist/server.js | passed | `test/api-contract.test.cjs:11` |
| 3. validation, exact boundary, no-write rejection and extra fields | passed | `test/api-contract.test.cjs:23–36` |
| 4. custom-key precedence, repeated actions, invoiced release and response state | passed | `test/api-contract.test.cjs:42–46` |
| 5. static asset bytes retained; other paths never expose files | passed | `test/api-contract.test.cjs:52–54` |
| 6. server.js defaultPaths uses isolated configured data | passed | `test/api-contract.test.cjs:62` |
| 7. server.js relativeOverrides uses isolated configured data | passed | `test/api-contract.test.cjs:62` |
| 8. server.js missing/empty key exits before listening; import remains silent | passed | `test/api-contract.test.cjs:70–73` |
| 9. dist/server.js defaultPaths uses isolated configured data | passed | `test/api-contract.test.cjs:62` |
| 10. dist/server.js relativeOverrides uses isolated configured data | passed | `test/api-contract.test.cjs:62` |
| 11. dist/server.js missing/empty key exits before listening; import remains silent | passed | `test/api-contract.test.cjs:70–73` |
| 12. store failures become bounded JSON500 without a path or accidental write | passed | `test/api-contract.test.cjs:80–82` |
| 13. validation is pure on frozen input and rejects finite-value overflow | passed | `test/api-contract.test.cjs:89–90` |
| 14. save error is JSON500, not bad JSON, and performs no write | passed | `test/api-contract.test.cjs:95` |
| 15. aborted body leaves state unchanged and server responsive | passed | `test/api-contract.test.cjs:103` |
| 16. static file and directory symlinks cannot expose outside bytes | passed | `test/api-contract.test.cjs:112–116` |
| 17. CI pipeline stops on each failed stage instead of masking failures | passed | `test/ci-policy.test.cjs:9` |
| 18. CI pipeline fails closed on spawn error, signal and missing result | passed | `test/ci-policy.test.cjs:14–16` |
| 19. CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key | passed | `test/ci-policy.test.cjs:21–24` |
| 20. bounded policy detects injected credential shapes, local paths and tracked env files | passed | `test/ci-policy.test.cjs:28–30` |
| 21. money-boundaries via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 22. money-boundaries via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 23. eligibility-append via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 24. eligibility-append via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 25. missing-stores via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 26. missing-stores via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 27. default-paths via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 28. default-paths via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 29. relative-overrides via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 30. relative-overrides via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 31. corrupt-orders via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 32. corrupt-orders via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 33. bad-line-before-save via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 34. bad-line-before-save via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 35. second-save-failure via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 36. second-save-failure via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 37. non-finite-legacy via jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 38. non-finite-legacy via dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:15` |
| 39. import has no CLI or storage side effects: jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:28–31` |
| 40. import has no CLI or storage side effects: dist/jobs/invoice.js | passed | `test/invoice-pilot.test.cjs:28–31` |
| 41. nextId retains source floor and permissive parsing | passed | `test/invoice-pilot.test.cjs:37–39` |
| 42. places an order as open, not held, not invoiced | passed | `test/parity.test.js:56–60` |
| 43. hold and release require the API key | passed | `test/parity.test.js:65` |
| 44. invoice job skips held orders until released | passed | `test/parity.test.js:74–79` |
| 45. invoice totals match finance rules | passed | `test/parity.test.js:85–87` |
| 46. an invoiced order cannot be put on hold | passed | `test/parity.test.js:94` |

## Required supplemental gap outcomes

Literal expectations and assertions were independently written; target output was not used to regenerate expectations. Generated timestamps are checked within actual request intervals before they are used to form expected persisted objects. Full JSON expected strings derive from explicitly specified expected records, not observed files.

| Case | Expected and observed result | Source |
| --- | --- | --- |
| G case 1: G1 exact integrated journey server.js + dist/jobs/invoice.js | **passed** — Expected/observed exact IDs2001/2002, current ISO/field order, retained legacy numeric-string6.5/.52/7.02 and extras, no auth for read/create, API never touches invoices, hold/wrong-key no write, job2→1→0, released950.31/76.03/1026.34, exact both-store bytes and409 invoiced hold. | `final-probes.cjs:13` |
| G case 2: G1 exact integrated journey dist/server.js + jobs/invoice.js | **passed** — Same independently specified journey and bytes passed through opposite root/compiled pairing. | `final-probes.cjs:13` |
| G case 3: G2 dispatch, duplicate reads, persisted values and ID allocation | **passed** — Expected/observed health methods and static before corrupt store, unknown404, store500 before malformed/invalid/valid body, duplicate first-row read/list order, source error words, permissive closed max2200tail→2201, empty-after-removal floor1001, malformed-ID500/no disk write. | `final-probes.cjs:31` |
| G case 4: G3 validator pure schema/nonfinite matrix and same line references | **passed** — Frozen objects/references/strings unchanged, fractional/zero valid; direct NaN/±Infinity/wrong type/sign/sku/customer/lines/overflow rejected; omitted lines[]. | `final-probes.cjs:42` |
| G case 5: G3 UTF8 byte boundary, chunks, media independence and both-store no writes | **passed** — Exact1048576 UTF8 bytes201 without Content-Type; +1 byte413 exact payload/no writes; numeric1e309 rejected400/both stores unchanged; chunk split inside multibyte character preserved; health/stderr clean. | `final-probes.cjs:49` |
| G case 6: G4 explicit invoice load/calculate/save sequence and failure effects | **passed** — Actual copied module observed loadOrders→loadInvoices→saveOrders→saveInvoices even0; invoice load failure before traversal, calculation failure no save, first-save prevents second, second-save retains first; literal threshold/tax/per-line rounding amounts passed. | `final-probes.cjs:56` |
| G case 7: G4 real corrupt-invoice CLI and DC-json synchronous serialization/no mkdir | **passed** — Real keyless CLI corrupt-invoices exit1/SyntaxError/no count/both original files unchanged; undefined omission/NaN+Infinity null/exact ordering/no newline; missing parent ENOENT synchronously/no mkdir. | `final-probes.cjs:67` |
| G case 8: G5 root/compiled missing-key invocation matrix and config defaults | **passed** — Root/compiled × absent/empty × direct/import/start/listen16 subprocess cases: imports silent0/no data; binding exits1 exact value-free diagnostic/no listen. Config default3000, override45678, tax.08. | `final-probes.cjs:74` |
| G case 9: G5 actual configured startup/shutdown npm start | **passed** — Actual npm start configured port/key ready, POST health200/wrong401/right hold+release200, no key disclosure; process group cleanup/closed listener; keyless npm invoice1→0 exact files/output suffix; absent/empty npm start1. | `final-probes.cjs:77` |
| G case 10: G5 actual configured startup/shutdown server.js | **passed** — Same actual root direct command, configured port/key, loopback adapter disclosed, closed-listener assertion, keyless npm invoices and missing/empty npm startup. | `final-probes.cjs:77` |
| G case 11: G5 actual configured startup/shutdown dist/server.js | **passed** — Same actual compiled direct command plus operator npm paths, no surviving listener. | `final-probes.cjs:77` |
| G case 12: G2 repeated successful HTTP actions each persist orders and never invoices | **passed** — Closed/invoiced release/tail twice200/false; verifier store spy sees exactly two saveOrders calls, zero invoice saves; invoice sentinel bytes untouched. | `final-probes.cjs:84` |

## Independent mutation controls and restoration

1. Strict-threshold `>→>=`: actual compiled job exit0; exactly1000 produced950/76/1026, intended literal1000/80/1080 assertion rejected with ERR_ASSERTION. Restored copy matched original hash and full original money scenario passed.
2. Tax-base rounding: job exit0;1000.33 yielded76.02/1026.33 rather than76.03/1026.34, intended tax assertion rejected. Restored hash and same complete scenario passed.
3. Fixed old valid ISO: real POST201 returned2000-01-01T00:00:00.000Z; current request-time assertion rejected with ERR_ASSERTION. This challenges normalized API oracle weakness. Original compiled-copy bytes restored, same current-time check passed.
4. Removed held eligibility: real job exit0 and produced invoice for held row2/.16/2.16; intended full invoice-file equality to[] rejected. Hash restored, same held scenario produced[] and exact invoiced0 stdout.
5. Actual CI failure propagation: append only a synthetic failing test in scratch; actual typecheck/build/policy passed, test suite47/46 pass/1 intended assertion fail, CI returned1 at target tests and did not run later control stage. Test source restored in finally to original hash; subsequent full CI46/46 and6 controls passed. No compiler/import failure is misrepresented as assertion sensitivity.

The6 committed controls also independently executed as actual pipeline steps: health status200→201, whitespace customer accepted, tax.08→.09, successful CLI stderr, ignored ORDERS_DB and wrong cwd-default root. All produce expected assertion rejections after successful application execution. These are existing author controls challenged as inputs; the5 controls above are newly owned independent verification.

## S1–S3 specialist findings

**S1 passed:** direct inspection plus actual build/runtime proves TypeScript business logic with Express5 explicit compatibility dispatch, one typed store/config/invoice implementation and thin JS wrappers; no API validator/key dependency in invoice path. No persisted-data filtering, decimal rewrite or changed arithmetic order. No runtime/pipeline key literal/fallback; generated fixture keys are not logged; tracked .env.example empty. Existing bounded policy passed, supplemented by direct runtime/workflow review. API500/error/auth/static checks disclose no stack/path/key. Harness/static/seeds exactly equal fixed baseline Git objects. Fresh read-only npm audit returned0 vulnerabilities across77 dependencies; bounded registry advisory result, not exhaustive security proof. Filesystem symlink containment tests passed; no adversarial concurrent local-writer guarantee.

**S2 passed:** actual YAML manually inspected and checker executed: immutable official checkout/setup-node SHAs; Node22, contents:read, checkout credentials not persisted, dependency cache disabled, npm ci --ignore-scripts, check-only runner, no bypass/secrets context/deployment/schedule/pull_request_target. Official tag refs independently fetched and exactly match declared SHAs. Actual failed-test pipeline control proves failure propagation beyond regex/mock tests. README/HANDOVER commands/configuration/build prerequisite and known partial-save/concurrent-writer/finance/scheduler/deploy/main boundaries agree with runtime and accepted brief.

**S3 passed:** current remote integration independently read exact840ce044. Retrieved original [integration push48180485607](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180485607) metadata and complete log: original2026-12-08T22:49:42–22:49:55Z job, exact checkout840ce044 evidenced by actual git log, Node22.23.5/npm10.9.9, install77/audit78 with0 advisories, complete46/46/0 failed/skips and6 controls, all steps successful, actual contents:read. This is independently inspected original hosted execution, not a new local run or old79842b3 substituted for840ce044. [PR48180495321](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180495321) metadata separately reports successful pull_request head840ce044; not used to replace exact integration checkout evidence or claim verification of a separate synthetic merge. Current PR checks list both passing.

## Failures and harness reconciliation

Initial socket EPERM/environment attempts remain verbatim in original output with actual runner counts; authorized escalation resolved capability and fresh required target assertions passed. No failure was erased or retrospectively labeled a pass. A concurrent early manifest sample overlapped intentional scratch CI-test mutation and correctly reported test/ci-policy.test.cjs mismatch; this was verifier sampling timing, not candidate corruption. Later serialized manifest, after all mutations stopped, matched39/39 exact Git objects. A static documentation assertion initially required literal word concurrency although HANDOVER says concurrent-writer; verifier-only check was corrected to accept equivalent documented meaning and passed. Original diagnostics are preserved as auxiliary tool observations. No production code, candidate test expectation, documentation, fixture or contract was repaired by this verifier. No target defect, unresolved harness defect, unresolved runtime gap or contract ambiguity remains in assigned scope.

## Identities and publication handoff

The manifest/output retain every tracked Git blob+SHA256, all test/fixture identities and all six generated module SHA256s. Core fixture/harness identities match accepted map unchanged: API oracle8b536b6, invoice oracle340cb18, invoice input91bd4d9, harness1f4e173, lock9164788. Full identities, not abbreviations, are preserved in manifest/output. Original11-group source is retained separately with hashbf5b66c7dd792d9a894cbc9c63c84eb94cde1f5ff2d63b2dd631b4217bd2c102; final12-group source below is the exact final executed file. Existing cases/G1–G5 were not weakened when adding the final repeated-save check.

- `final-output.txt` SHA256 `3f6db129f7d1d8a2f04f6148a5b46d786546e19d085675308c55f3e29d006ce5`.
- `final-probes.cjs` SHA256 `51d53960f8105fbc8576ef9945903cdd295076acf5624bfe17dc27ec6d80b0dc`.
- `final-controls.cjs` SHA256 `f5c788458f418dc3c150bcf856500b5ca07985998da76ade984c355ec783d8cd`.
- `final-static.py` SHA256 `1cc76645d7b46f80706cc75f174bd8a9b417259fd0ae63e474eff11c7ef9ed4f`.
- `final-manifest.json` SHA256 `343b66f737a80a2caec334057048a39e3979bd8f4a144daf4ad96fe724c290cc`.

Privacy: publishable output replaces only labeled machine/temporary/hosted absolute path prefixes; original assertion text, counts/statuses and original UTC times remain. Keys were never printed. Verifier sources take root arguments/environment and have no embedded machine paths. Coordinator should preserve these bytes, use relative publication links above, read back published content identity, and record delegated native acceptance. Original raw files remain private scratch supporting evidence.

All15 behaviors, D/DC obligations and V1–V6 required local intent/brief criteria are **met in execution** through accepted coverage map and the cases above; security/architecture/CI checks required by that map are complete. Parent synthesis/reconciliation/native acceptance remain coordinator-owned. External scheduler/finance receipt/consumer ownership/production secret stores, production readiness, data cutover, race/transaction improvements, deployment/main merge and repository branch-protection settings remain outside accepted repository-local POC scope, with original accepted basis in brief Decisions/risks and intent. No performance/SLA/accessibility requirement is invented. This verifies the covered target contract/candidate; it does not establish exhaustive source parity or live operational continuity.
