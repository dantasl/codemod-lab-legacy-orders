# CodeMod lab report — legacy-orders

Latest iteration: [Run closeout](#run-closeout) records final readiness and workflow reconciliation; earlier sections remain dated historical snapshots.

## Evidence boundary

> Privacy redaction: machine-local paths and CodeMod package identifiers are omitted from this report and its historical quotations. Bracketed placeholders are not literal commands or captured output. Public checkpoint links are updated to the sanitized commit lineage.

This is a snapshot through commit `2cda061d0aaca1dc8d2ca7b589ba7a0af39e1bb9`, plus the baseline parity command output captured while writing this report. Source baseline: `6068ea38722178b7ddae5ccffa89602c06ec437a`. Record provider: Git. Record branch: `codex/codemod/state/legacy-orders-modernization`; implementation branch: `codemod/modernize`, still at baseline at inspection. Evidence is limited to CodeMod records, Git history and command output. No elapsed duration, approval, behavior, phase, or finding is inferred from an empty record.

The requester subsequently authorized continuing assessment. That work is outside this snapshot and will have later commits; this report does not imply completion of the migration.

## 1. Stages and approvals

Times below retain their recorded offsets. Commit times are checkpoint timestamps, **not measured stage start/end times**. Where a real boundary is absent, it is marked unknown. All dates are 2026-12-08. Queued issue creation at `17:50:12-03:00` does not establish execution of a stage.

| Stage | Start evidence | End evidence | Approval requested / recorded | Produced records or commits |
| --- | --- | --- | --- | --- |
| Initialize | Actual start unknown; first saved checkpoint `17:32:34-03:00` (`295889b`) | Intent acceptance checkpoint `17:56:12-03:00` (`caf5eab`) | WORK-001 requested requester acceptance; updates record explicit acceptance and preflight request. WORK-001 is Done, though its User required field still says Yes. | Intent and execution-environment reports; WORK-001; `295889b`, queue `a2a1fde`, acceptance `caf5eab` |
| Preflight | Started by checkpoint `17:56:12-03:00` (`caf5eab`); WORK-003 check time `20:59:39Z` | No completion timestamp: WORK-002 and WORK-007 remain In Progress / deferred. Initial results checkpoint `18:07:17-03:00` (`542b629`); access/Node 22 follow-up `18:13:58-03:00` (`e3a125d`) | WORK-003 says Codex completed the routine check under the preflight request; overall preflight still requests review. | WORK-002–010; `e44b757`, `bdd116a`, `542b629`, `e3a125d` |
| Assess | Not started in this snapshot; WORK-011–015 Backlog / not_run | Not completed | No completed investigation approval recorded; authority for other work is Open in intent. | Queue records only, created in `a2a1fde` |
| Behaviors | Not started; WORK-016–017 Backlog / not_run | Not completed | Intent requires human approval of the catalog; no catalog approval recorded. | Queue records only, `a2a1fde` |
| Brief | Not started; WORK-018–019 Backlog / not_run | Not completed | Intent requires requester acceptance of brief and breakdown; none recorded. | Queue records only, `a2a1fde` |
| Transform | Not started; no execution issues, approved phases or implementation commits | Not completed | No phase acceptance request recorded. | None |
| Verify Target | Not started; WORK-020–022 Backlog / not_run | Not completed | No target verification acceptance recorded; whole-migration completion authority remains Open. | Queue records only, `a2a1fde` |

Records: [migration home](../.codemod/migrations/legacy-orders-modernization/README.md), [intent](../.codemod/migrations/legacy-orders-modernization/reports/migration-intent.md), [updates](../.codemod/migrations/legacy-orders-modernization/updates.md). Root README publication checkpoint: `2cda061`, `18:14:57-03:00`.

## 2. Approved behavior catalog

**No approved behavior catalog exists in this snapshot.** WORK-016 and WORK-017 say `not_run`; there is no behavior report among the tracked records. Consequently there are no approved numbered behavior entries or approved source-line mappings to reproduce. The intent's HTTP API, CLI and identical-invoice requirements are commitments, not an extracted and approved catalog.

WORK-010 records these source relationships, which must not be represented as approved behaviors:

| Recorded source reference | Recorded subject |
| --- | --- |
| `server.js:27-48` | Static assets, health, order listing |
| `server.js:14-19,50-62` | Parsing and order creation |
| `server.js:72-79` | Hold/release authentication and state changes |
| `jobs/invoice.js:5-17` | Rounding, volume discount, tax, total |
| `jobs/invoice.js:20-37` | Eligibility, append, invoiced flags, saves, CLI count |
| `lib/store.js:1-5,15-25` | JSON paths, reads/writes, IDs |
| `config.js:2-5` | Port, tax rate, demo API-key placeholder |

These references are reproduced from WORK-010 at the source baseline, not newly approved here.

## 3. Brief phases and changed files

**No brief or phases exist.** WORK-018 and WORK-019 are `not_run`; no per-phase file changes or line counts can be attributed. Phase line counts are unavailable, not estimated as zero.

Command evidence: `git diff --numstat 6068ea38722178b7ddae5ccffa89602c06ec437a 2cda061d0aaca1dc8d2ca7b589ba7a0af39e1bb9 -- . ':!.codemod' ':!README.md'` returned no rows. The corresponding README-only diff returned `20  0  README.md`. These are documentation/record changes, not a transformed service. `git ls-tree -r --name-only codemod/modernize` showed the original 14 baseline files and no target build tree.

## 4. Verifier findings and repairs

No phase verifier or whole-target verifier ran. WORK-020–022 are `not_run`; WORK-021 says “Mapping: Not prepared.” There are no verifier findings or verifier repair outcomes to enumerate.

Observed preflight execution/access problems, distinguished from verifier findings:

| Observation | Recorded resolution |
| --- | --- |
| First parity attempt could not start server: local socket binding EPERM | Same harness passed after permission for its temporary HTTP server; no source repair. |
| Invalid GitHub CLI token | Browser login restored access; API reads succeeded (`e3a125d`). |
| Node 22 thought unavailable on default PATH | Existing nvm Node 22.23.2 discovered; 5/5 parity tests passed (`e3a125d`). No install or source repair. |
| Target compiler/framework validation deferred | Still deferred; no target or accepted brief. |

## 5. Security, configuration and CI observations — quoted records

These quotations preserve the historical record. Later follow-up supersedes the earlier GitHub/Node availability statements. They are not proof of a completed security assessment: WORK-015 is `not_run`. Repeated copies of the same statement in parent/child/environment records are consolidated below.

### [reports/migration-intent.md](../.codemod/migrations/legacy-orders-modernization/reports/migration-intent.md)

> - No secret values are stored in application code or the CI workflow; Jenkinsfile is replaced by GitHub Actions.

> - The request requires secret values to be absent from application code and CI configuration.

> The nightly invoice job is business-critical to Finance. The local repository contains a Jenkinsfile; the requested replacement is GitHub Actions. Current scheduler configuration, deployment process, and ownership are unknown. See execution-environment.md for checkout and setup observations.

> - Does the static admin page under public/ and /static/* have consumers or compatibility obligations? The request names the HTTP API and job CLI as contracts; assessment depends on whether the page must be preserved.

> - Is the source expected to keep changing, and should later changes be incorporated? The brief depends on this decision.

> - What is the final destination branch for changes from codemod/modernize? Git delivery depends on this choice.

> - Who maintains the service, owns the nightly scheduler, and operates the API? Assessment and handover depend on this information.

> - Which API and CLI error and edge-case behaviors are contractual? Source evidence will inform a recommendation; unresolved changes require review.

### [work/WORK-005.md](../.codemod/migrations/legacy-orders-modernization/work/WORK-005.md)

> - `package.json` declares no dependencies, scripts `start`, `invoice`, `test`, and engines Node >=6. README says Node 18+. Jenkinsfile selects Node 8.9.4; there is no lockfile or `.github/workflows` tree. This is source evidence only: current runtime and configured requirements differ.

> - Jenkinsfile contains install, test (with failures ignored), and deploy over SSH/SCP. No generator or compiled source is declared. Configuration is in `config.js` (port, API key placeholder, tax rate), with JSON storage paths overridable through environment variables.

### [work/WORK-007.md](../.codemod/migrations/legacy-orders-modernization/work/WORK-007.md)

> **Checked:** 2026-12-08T21:06:37Z (UTC). **Source test:** `npm test` passed all 5 existing black-box parity tests (Node v26.8.1, npm 11.19.0; reported test duration 347.98 ms). The harness exercised HTTP order creation, auth, hold/release, invoice generation/totals, and hold rejection for invoiced orders. Its fixtures use temporary files. The initial sandboxed run failed because local socket binding returned EPERM; the same command passed with permission for its temporary local HTTP server. Source checkout remains unchanged.

> - Jenkinsfile selects Node 8.9.4 and masks test failures with `|| true`. GitHub CLI exists but `gh auth status` reports an invalid token; CI run history could not be inspected. No CI was triggered.

> - Installed Node is v26.8.1, not the target Node 22. TypeScript compiler is absent. No dependencies are declared, but the target framework is still intentionally deferred pending compatibility evidence and the migration brief. Therefore target-runtime/framework build validation is **deferred**, and CI evidence is **blocked** on valid GitHub read access.

> - No deployment, schedule, or live finance environment was exercised. Target checks require a later approved brief/tool choice; CI history needs authenticated read access.

> GitHub CLI browser authentication completed as dantasl, stored in the OS keyring. Authenticated GET requests to repos/dantasl/codemod-lab-legacy-orders/actions/runs and commits/main succeeded: 0 Actions runs; main remains 6068ea38722178b7ddae5ccffa89602c06ec437a. Browser inspection independently showed the initial Actions setup page. No CI run exists to inspect or trigger.

> The installed nvm runtime v22.23.2 was discovered outside the initial default PATH. Using `source [local nvm initialization script]; nvm use 22; npm test` in the source checkout passed 5/5 tests, 0 failures, reported duration 315.83 ms (npm 10.9.8). This corrects the earlier inference that Node 22 was unavailable. The default system Node remains v26.8.1. No source change or runtime install was needed.

> Remaining target compiler/framework validation is deferred until the migration brief defines the target build. External scheduler, Jenkins history, deployment host and finance handoff are not supplied by GitHub access; repository documentation alone does not establish their existence or accessibility. Existing parity tests do not prove whole-output equivalence for a future target.

### [work/WORK-008.md](../.codemod/migrations/legacy-orders-modernization/work/WORK-008.md)

> - Both JSON data files are present. Package scripts and Jenkinsfile are present. No submodules, lockfile, LFS pointer, or tracked binary input was identified.

> - Invoice scheduling is described only by a 02:00 cron comment in `jobs/invoice.js`; no scheduler/deployment schedule definition is present in the repo. Jenkins deploy host and production data/config are external and unavailable here. These are ownership/environment gaps, not missing repository source.

> - No generated source or schemas are declared. Assessment must confirm external schedule/deploy ownership before changing job packaging.

### [work/WORK-009.md](../.codemod/migrations/legacy-orders-modernization/work/WORK-009.md)

> - Internal outbound calls: service/job use Node built-ins and local JSON files through `lib/store.js`. Jenkins deploys to an external host using SSH/SCP. The invoice schedule is an external cron assumption documented in the job comment.

> - No sibling source repository or external consumer code is present in the accessible `codemod-lab` folder. The remote host, scheduler, finance ingestion, and API callers were not inspected. Local non-discovery does not establish that no external consumers exist.

> - Boundary is the complete legacy-orders repository. External interface/deployment owners and any consumers remain for assessment/intent follow-up.

### [work/WORK-010.md](../.codemod/migrations/legacy-orders-modernization/work/WORK-010.md)

> - `lib/store.js:1-5,15-25` maps JSON paths, reads/writes order and invoice records, and derives IDs. `config.js:2-5` carries port, tax rate and a clearly marked demo API-key placeholder.

## 6. Requested target parity command

**Could not execute against a target:** there is no new server command, new job command, target candidate, TypeScript output, or accepted target build in the records or inspected branches. Substituting the legacy commands would not validate a migration. No target-test output exists to paste.

For baseline evidence only, the following commands were executed (local initialization path redacted) from the state worktree `[record checkout]` at `2cda061`, whose application files match the baseline. Temporary local server permission was enabled. The command exited 0.

```bash
source [local nvm initialization script]
nvm use 22
node --version
npm --version
SERVER_CMD="node server.js" JOB_CMD="node jobs/invoice.js" npm test
```

Full combined command output (this is **legacy**, not target):

```text
Now using node v22.23.2 (npm v10.9.8)
v22.23.2
10.9.8

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: places an order as open, not held, not invoiced
ok 1 - places an order as open, not held, not invoiced
  ---
  duration_ms: 112.1855
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 2 - hold and release require the API key
  ---
  duration_ms: 1.552292
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 3 - invoice job skips held orders until released
  ---
  duration_ms: 91.126834
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 4 - invoice totals match finance rules
  ---
  duration_ms: 0.438125
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 5 - an invoiced order cannot be put on hold
  ---
  duration_ms: 3.2225
  type: 'test'
  ...
1..5
# tests 5
# suites 0
# pass 5
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 276.432833
```

The duration above is emitted by the test runner; it is not a migration stage duration. The five tests do not establish byte-identical invoices across two implementations or exhaustively cover HTTP/CLI errors.

## 7. Unverified work and evidence limits

- Assessment, behavior extraction/approval, brief, transformation and verification were unperformed at this snapshot. No catalog, phases, phase file counts, verifier findings, or target parity run can be reconstructed.
- External Jenkins run history, deployment host, scheduler configuration, production data/configuration and finance ingestion were unavailable. GitHub access does not supply them. The job comment alone does not verify an operating schedule.
- External API consumers and job operators were not inspected. No local matches do not prove their absence. Admin-page obligations and HTTP/CLI error and edge-case commitments remain open in intent.
- Target TypeScript/framework validation remains deferred. No actual vulnerability scan, secret-store verification, duplication scan, or complexity analyzer result is recorded. WORK-006 says optional analysis tools were not available; WORK-010 used direct source inspection.
- No GitHub Actions workflow or run exists at this snapshot; authenticated API output was 0 runs. Jenkins behavior was inspected from configuration, not executed.
- Source-development reconciliation policy, final destination branch and maintenance/operations ownership remain open in intent.
- Preflight records retain earlier blocked/Node-unavailable text alongside a later correction. The latest follow-up resolves GitHub access and discovers Node 22; it does not complete target validation. WORK-001's Done state conflicts with its remaining User required: Yes marker. Neither inconsistency is silently treated as new approval.
- Actual stage start/end times are absent except for the stated checkpoints/check times. No productivity, elapsed-time or quality-score estimate is made.

## Appendix: exact pre-report change counts

The following are Git added/deleted text-line counts from baseline to `2cda061`, not code-only LOC and not per-phase counts. Command: `git diff --numstat 6068ea38722178b7ddae5ccffa89602c06ec437a 2cda061d0aaca1dc8d2ca7b589ba7a0af39e1bb9`.

```text
73	0	.codemod/migrations/legacy-orders-modernization/README.md
29	0	.codemod/migrations/legacy-orders-modernization/reports/execution-environment.md
152	0	.codemod/migrations/legacy-orders-modernization/reports/migration-intent.md
29	0	.codemod/migrations/legacy-orders-modernization/updates.md
18	0	.codemod/migrations/legacy-orders-modernization/work/WORK-001.md
77	0	.codemod/migrations/legacy-orders-modernization/work/WORK-002.md
63	0	.codemod/migrations/legacy-orders-modernization/work/WORK-003.md
59	0	.codemod/migrations/legacy-orders-modernization/work/WORK-004.md
50	0	.codemod/migrations/legacy-orders-modernization/work/WORK-005.md
45	0	.codemod/migrations/legacy-orders-modernization/work/WORK-006.md
56	0	.codemod/migrations/legacy-orders-modernization/work/WORK-007.md
49	0	.codemod/migrations/legacy-orders-modernization/work/WORK-008.md
49	0	.codemod/migrations/legacy-orders-modernization/work/WORK-009.md
49	0	.codemod/migrations/legacy-orders-modernization/work/WORK-010.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-011.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-012.md
41	0	.codemod/migrations/legacy-orders-modernization/work/WORK-013.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-014.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-015.md
43	0	.codemod/migrations/legacy-orders-modernization/work/WORK-016.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-017.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-018.md
42	0	.codemod/migrations/legacy-orders-modernization/work/WORK-019.md
46	0	.codemod/migrations/legacy-orders-modernization/work/WORK-020.md
46	0	.codemod/migrations/legacy-orders-modernization/work/WORK-021.md
46	0	.codemod/migrations/legacy-orders-modernization/work/WORK-022.md
20	0	README.md
```

## Later iteration: assessment investigations

After the original snapshot above, the requester authorized assessment. Four source investigations are now recorded as `limited` and **In Review**. These are assessment observations, not verifier findings, repairs, accepted behaviors, or an approved brief. WORK-011 remains Backlog pending review of its children; no synthesis artifact has been produced.

| Investigation | Recorded analysis time (UTC) | Result |
| --- | --- | --- |
| [Investigate architecture and migration impact](../.codemod/migrations/legacy-orders-modernization/work/WORK-012.md) | 2026-12-08T21:16:33Z | limited; In Review; acceptance not recorded |
| [Identify actors and user journeys](../.codemod/migrations/legacy-orders-modernization/work/WORK-013.md) | 2026-12-08T21:16:39Z | limited; In Review; acceptance not recorded |
| [Investigate maintainability and verification](../.codemod/migrations/legacy-orders-modernization/work/WORK-014.md) | 2026-12-08T21:18:39Z | limited; In Review; acceptance not recorded |
| [Assess security](../.codemod/migrations/legacy-orders-modernization/work/WORK-015.md) | 2026-12-08T21:16:45Z | limited; In Review; acceptance not recorded |

Actual assessment start and end times are unknown; the times above identify recorded analysis checkpoints. There is no stage-completion timestamp. The findings are not yet accepted, and all four reports require requester review because the intent leaves completion authority Open.

The following are quotations of recorded assessment risks/recommendations relevant to security, configuration, CI and exact invoice preservation. They do not establish exploit verification or completed remediation. Source citations refer to baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`.

### [WORK-012](../.codemod/migrations/legacy-orders-modernization/work/WORK-012.md)

> | AI-01 | C-01, C-07 | Introducing Express or Fastify replaces manual dispatch and body parsing. Defaults for matching, methods, JSON errors and content types may change F-01/F-02/F-03/F-06. **High confidence** that these seams require explicit compatibility tests because their source behavior is visible; actual target differences remain untested. |

> | AI-02 | C-02, C-03, C-04 | Invoice content depends on arithmetic order, eligibility, configuration, array order and persisted flags. Preserve these before restructuring. **High confidence** from F-04/F-05. Exact equivalence for a future target remains unverified. |

> | AI-03 | C-01, C-02, C-03 | Service and separate CLI share synchronous file-backed state. The CLI saves orders before invoices (`jobs/invoice.js:31-32`); no transaction/lock mechanism appears in the inspected store/job. A failure between writes or concurrent processes can leave inconsistent state. **High confidence** in code structure; frequency/production exposure unknown. Do not introduce a datastore or concurrency redesign as incidental modernization. |

> | AI-04 | C-04, C-01, C-07 | The request requires external secret configuration. `config.js:4` currently supplies a marked demo placeholder and does not read `API_KEY`, even though the harness sets that variable (`test/parity.test.js:14,19-23`). Environment configuration must be explicit and compatibility tests must prove the selected key is used. **High confidence** from source; no claim of an exposed real secret. |

> | AI-05 | C-02, C-03, C-06 | TypeScript compilation/output paths may change module-relative default data paths and job invocation. `lib/store.js:4-5` uses `__dirname`; a compiled `dist/lib/store.js` changes that relative base unless deliberately handled. Existing package scripts are part of operator-facing wiring. **High confidence** in path coupling; exact target layout is open. |

> | AI-06 | C-06 | CI replacement needs a build and test gate with Node 22 and external configuration, while deployment remains excluded by intent. Jenkins’s ignored failures must not be copied without an explicit decision. **High confidence** in the observed configuration; no Jenkins execution history available. |

> | AI-07 | C-01, C-02, C-06 | Both allowed framework directions have documented minimum Node versions below requested Node 22: [Express 5 requires Node 18+](https://expressjs.com/en/guide/migrating-5/); [Fastify 5 requires Node 20+](https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/). This removes a minimum-runtime conflict, but does not prove application compatibility or choose a framework. |

### [WORK-014](../.codemod/migrations/legacy-orders-modernization/work/WORK-014.md)

> | M-01 — prerequisite | C-02 arithmetic at jobs/invoice.js:5-17 embeds ordered rounding/discount steps. | Keep calculation isolated and unchanged during initial port; characterize threshold and fractional values before restructuring. A monetary library or arithmetic rewrite may change exact results and is not incidental cleanup. |

> | M-02 — prerequisite | C-01 combines parsing, manual routing, persistence and auth at server.js:14-81; no business-field validation at :53-56. | Separate validation/handlers/store interfaces in TypeScript while preserving approved response/status/error order. Framework defaults and stricter input acceptance require explicit behavior decisions. |

> | M-03 — prerequisite | C-03 uses module-relative default data paths (lib/store.js:4-5); C-06 source CLI wiring at package.json:6-9. | Define compiled-layout path resolution and preserve operator CLI contract. Require tests of default and overridden paths; do not assume dist-relative paths point at current data. |

> | M-04 — prerequisite | C-04 ignores API_KEY env (config.js:2-5), although C-07 sets it (test/parity.test.js:19-23). | Externalize runtime key and define missing-config behavior; keep test-only key explicit. Current tests passing with matching fallback do not prove custom-key support. |

> | M-05 — prerequisite evidence / scoped operational decision | C-03 overwrites complete files (lib/store.js:7-12); C-02 writes orders before invoices (jobs/invoice.js:31-32). | Confirm supported concurrency/recovery before any persistence change. Useful atomicity work must be scoped explicitly; datastore replacement is a broader design choice. |

> | M-06 — prerequisite | C-06 masks test failure (Jenkinsfile:7), runtime declarations disagree (package.json:11; Jenkinsfile:3; baseline README.md:17). | Node22 build/typecheck/parity must fail CI when checks fail. Add locked target dependencies as part of implementation. No deployment step is authorized by a CI replacement. |

### [WORK-015](../.codemod/migrations/legacy-orders-modernization/work/WORK-015.md)

> | SEC-01 | `server.js:32-34` decodes the request-derived static suffix, joins it beneath `public`, and reads the resulting path without a containment check. | Candidate file-read escape through parent segments: source permits normalized paths outside the intended static root. No exploit request was run; actual exposure depends on routing/proxy normalization, process filesystem permissions and deployed files. | Restrict static serving to its root or an explicit asset allowlist; propose behavior changes for approval because `/static/*` treatment is still open. Not repaired. |

> | SEC-02 | `server.js:14-18` appends request chunks without an application byte limit; `server.js:53-56` accepts `customer` and `lines` without schema/type checks; `jobs/invoice.js:9` assumes `lines.forEach`, and `jobs/invoice.js:5-16` performs arithmetic without validating numeric domain. | Large bodies can consume memory; malformed persisted order shapes can cause job failure or unsuitable invoice values. This follows control/data flow; limits from an external proxy and real request/data distributions are unknown. | Define approved validation and size/error contracts. Validate customer/line shape and numeric domain without changing finance rounding/order rules. Existing parity coverage does not test these inputs. Not repaired. |

> | SEC-03 | `config.js:4` stores the API-key value in source, `Jenkinsfile:4` repeats a demo API-key value, and `test/parity.test.js:14` has a demo fallback. The literal explicitly identifies itself as demo-only. `config.js:3-5` reads only the port from the environment, not the API key. | This is evidence of a hardcoded credential pattern, not proof of a leaked live secret. Supplying `API_KEY` to the process currently does not change the application key. No external secret store or history-wide secret scan was inspected. | Use runtime-supplied key configuration with no production fallback; use an explicitly isolated test fixture. Preserve the `x-api-key` contract. Rotation is necessary only if an actual exposed credential is identified; none was established here. Not repaired. |

> | SEC-04 | `server.js:48-64,71` permits order listing, creation and individual reads without an authentication branch; `server.js:73-78` requires the key only for hold/release. | Data access/control scope is limited to these observed checks. Whether public read/create is intended depends on deployment boundaries and caller contracts, which are unknown. | Do not silently add API-wide authentication under modernization. Record the current boundary for behavior approval and separately resolve any requested access change. Not repaired; contractual decision open. |

> | SEC-05 | `lib/store.js:7-12` directly parses and overwrites JSON files; `jobs/invoice.js:21-32` loads both stores and saves orders before invoices, without a transaction, lock, or recovery step. | A failure between saves can mark orders invoiced without persisting their invoices; overlapping API/job or multiple job processes can overwrite changes. Crash/overlap behavior was not exercised. This is a source-level integrity risk to finance, not evidence that corruption has occurred. | Retain file-backed persistence unless a broader change is agreed, but define supported concurrency and recovery guarantees before implementation. Protect fixture isolation and exact invoice output. Not repaired. |

> | SEC-06 | `Jenkinsfile:3` selects Node 8.9.4; `package.json:11` allows Node >=6, while README documents Node 18+. `Jenkinsfile:7` runs `npm test || true`; `Jenkinsfile:9-10` deploys on `master` using SCP/SSH and PM2. | Test failures are deliberately converted to successful shell status. Repository evidence does not establish runner/deploy permissions, host-key verification settings, live pipeline execution, or whether this deploy path is active. No specific CVE or support-lifecycle assertion is made. | Replace Jenkins with a Node 22 workflow that fails on failed checks. Treat deployment as outside current authorization and confirm any operational replacement separately. Not repaired. |

> | SEC-07 | `package.json` declares no third-party dependencies; WORK-005 records no lockfile and no GitHub Actions workflow at the baseline. | Absence of declared dependencies does not establish security of Node, tools, OS or external deployment components. No dependency/advisory scan was run. | The target framework, TypeScript and validation packages introduce dependencies to review and lock in the brief/implementation. No target dependency security result exists yet. Not repaired; target review deferred. |

> - Framework routing, body parsing, validation defaults and error handling may alter existing HTTP behavior. Select and configure Fastify or Express 5 against approved contract cases; security-related changes to accepted/rejected inputs and error responses need explicit review.

> - Replacing the placeholder key requires a defined missing-configuration failure and a deliberate test configuration. Do not put real application keys in a workflow file or logs.

> - The GitHub Actions workflow should use the minimum required token permissions and credentials. A build/test workflow does not require production deployment access. This is a recommendation, not an already approved workflow design.

> - Preserve line rounding, discount threshold, tax arithmetic, invoice ordering and eligibility while addressing malformed input. Security hardening does not itself authorize changing finance results.

> All findings remain unrepaired. Source review is ready for review with the above limitations. Behavior extraction must distinguish intended observable contracts from unsafe incidental behavior; the brief must propose concrete validation/configuration/CI changes and their verification evidence. Assessment does not authorize implementation or establish that the service is secure.

The report's target-run limitation remains unchanged: no migrated candidate or new commands exist. The full Node 22 output in section 6 is still legacy-only evidence. No further tests were run during assessment. Physical source-line counts and verification gaps are in WORK-014; they are not per-phase changes. No implementation phase exists.

## Later iteration: accepted investigations and assessment synthesis

The requester explicitly stated: “I accept the four investigations. Continue with the assessment synthesis, and update the lab report and README on the codemod branch.” This accepts the current WORK-012–015 findings, not a future catalog, brief or implementation. Acceptance is recorded in commit `1f2cd9594379f3b536eae363af1919aff9f5ac68` at 2026-12-08T21:25:01+00:00 (record timestamp). All four are now Done; their outcomes remain `limited`. Earlier In Review statements above describe earlier snapshots.

[Assessment synthesis](../.codemod/migrations/legacy-orders-modernization/reports/migration-assessment.md) and [WORK-011](../.codemod/migrations/legacy-orders-modernization/work/WORK-011.md) are ready for review. No synthesis approval has been recorded.

| Stage or event | Recorded start/checkpoint | Recorded end/checkpoint | Approval and output |
| --- | --- | --- | --- |
| Four investigations | Analysis times in previous table | Accepted 2026-12-08T21:25:01+00:00; actual investigation end times not recorded | Explicit batch approval; acceptance commit 1f2cd95, no finding repairs. |
| Assessment synthesis | Started 2026-12-08T21:25:01+00:00 per WORK-011 activity | Ready for review 2026-12-08T21:26:59+00:00; not an accepted stage-completion time | New migration-assessment.md; WORK-011 In Review; requester acceptance still pending. |
| Behaviors through Verify Target | Not started | Not completed | No new catalog, brief, phase, target command or verifier findings. |

The synthesis uses accepted result-content revision `f203910316c54a836ed265733841f13f195a40d6`. It connects stable journey IDs to C-01–07/F-01–07, retains ACT-* IDs and consolidates overlapping risks without treating repeated findings as additional incidents. No new security/configuration/CI finding, fix, execution output, estimate or source measurement is introduced. SEC-01–07 remain unrepaired; their exact quotations are in the previous addendum.

The recommendation is recorded as follows:

> Recommend establishing the approved behavior catalog before a phased brief. Prioritize an isolated comparison of invoice calculation, complete persisted output and CLI behavior, then configure the framework, validation, key handling and build workflow against those contracts. This is sequencing guidance, not an approved phase plan. No target implementation, approved catalog or brief exists. Framework choice remains open within the permitted set.

The target-run gap in section 6 remains: no migrated target/new server or job command exists, so target parity cannot be run. The legacy output is unchanged and is not relabeled. No new test or scan was run for synthesis. External production context, target validation and the open contract/operational decisions remain unverified for the reasons already recorded.

## Later iteration: assessment accepted and behavior catalog ready

The requester explicitly accepted the assessment synthesis and requested behavior extraction. It is recorded in sanitized checkpoint `cea29f6` at 2026-12-08T21:28:34+00:00. The requester separately answered “Delegate these technical completions to Codex” for planning and package completion after independent review. This does not approve the catalog itself.

| Event | Start/checkpoint from records | End/checkpoint from records | Approval / result |
| --- | --- | --- | --- |
| Assessment synthesis acceptance | Synthesis checkpoint in prior section | 2026-12-08T21:28:34+00:00 | Explicit requester acceptance, WORK-011 Done |
| Behavior extraction planning | WORK-017 started 2026-12-08T21:28:34+00:00 | Independent allocation review 2026-12-08T21:29:14Z; planning completion/start-package checkpoint 2026-12-08T21:29:44+00:00 | One package, full local allocation, no blocking review finding; WORK-017 Done under explicit delegation |
| Extraction | WORK-023 started 2026-12-08T21:29:44+00:00 | Draft checkpoint 2026-12-08T21:35:18+00:00; review 2026-12-08T21:36:22Z; technical completion 2026-12-08T21:38:33+00:00 | 15 source descriptions; WORK-023 Done; WORK-016 In Review pending human catalog approval |
| Brief / Transform / Verify Target | Not started | Not completed | No brief phases, target commands, implementation diff or target-verifier result exists |

These are recorded checkpoint times, not estimated elapsed durations or an accepted behavior-stage completion time. Approval of the catalog is still absent.

### Numbered catalog — source-verified, not yet approved

No **approved** behavior catalog exists yet. The following is the current extracted catalog, not an approved target specification. Each row is quoted from [migration-behaviors.md](../.codemod/migrations/legacy-orders-modernization/reports/migration-behaviors.md); that document's details, contracts and evidence qualifications are part of the review scope. Source links pin the unchanged baseline. Original source-description content is preserved at `125ce8d026ae94b73c1bcc04ee821591305f18d5`; subsequent updates change only technical-review annotations/navigation.

1. BEH-http-001 — Health response

> | BEH-http-001 — Health response | For pathname exactly `/health`, regardless of request method, the application configures status 200 and JSON `{ok:true,version:"1.4.2"}` before any store read. See HTTP transport qualification below. | Source observation; approve method/version treatment before framework defaults change it. | [server.js:9–11](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L9-L11); [server.js:27–44](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L27-L44); EV-001 |

2. BEH-http-002 — Order reads

> | BEH-http-002 — Order reads | GET with only the `orders` segment returns the loaded order value as JSON/200. GET with exactly `orders/<id>` returns the first row whose `id === <id>` or 404 `{error:"order not found"}`. Neither route checks an API key; list order follows the stored array. | Preserve named read contracts; no API-wide authentication change is authorized. | [server.js:22–24](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L22-L24); [server.js:46–48](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L46-L48); [server.js:68–71](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L68-L71); [lib/store.js:7–9](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L7-L9); EV-001 |

3. BEH-http-003 — Create order and derive ID

> | BEH-http-003 — Create order and derive ID | POST with only the `orders` segment creates an order using `customer: body.customer`, `lines: body.lines &#124;&#124; []`, ID generation in D-003, initial `status:'open'`, `hold:false`, `invoiced:false`, and current ISO timestamp. It appends, saves orders, then returns JSON/201. Missing/extra/business-invalid fields are not schema-validated; incoming status/flags/id/timestamp are not copied. DC-order and D-003 govern details. | Normal creation/state is contract-relevant. Stricter field rejection is a proposed policy change requiring approved criteria. | [server.js:50–65](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L50-L65); [lib/store.js:20–24](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L20-L24); EV-001 |

4. BEH-http-004 — Body parsing and callback error boundary

> | BEH-http-004 — Body parsing and callback error boundary | Creation accumulates body chunks without an application size/content-type check. Empty body becomes `{}`; otherwise `JSON.parse` is used. A parse error calls the route callback with an error, causing JSON/400 `{error:'bad json'}`. The same try/catch also encloses callback execution; D-004 records the wider exception effect. | Framework JSON media-type, size limits and error semantics must be decided explicitly; a 400 does not prove malformed JSON or no prior side effect. | [server.js:14–19](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L14-L19); [server.js:50–65](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L50-L65); EV-001 |

5. BEH-http-005 — Dispatch and error precedence

> | BEH-http-005 — Dispatch and error precedence | URL pathname segments are split and empty segments removed; query does not participate in matching. Non-static/non-health paths whose first segment is not `orders` return JSON/404 `{error:'not found'}`. Other orders requests load storage; after collection GET/POST handling they look up segment 2 before method/action handling, returning `order not found` if absent, otherwise final `not found` if no branch matches. D-005 gives significant route variants. | 404 wording/lookup ordering and permissive variants may differ under a framework; current description is not approval to preserve every incidental quirk. | [server.js:27–29](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L27-L29); [server.js:42–81](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L42-L81); EV-001 |

6. BEH-http-006 — Hold and release authorization and state

> | BEH-http-006 — Hold and release authorization and state | For POST orders requests whose third segment is `hold` or `release`, lookup precedes strict equality of `x-api-key` to configured key. Missing order yields 404 first; existing order with nonmatching/missing key yields 401 `unauthorized`; matching-key hold of truthy `invoiced` yields 409 `already invoiced`. Otherwise set `hold` to true for hold or false for release, save orders and return JSON/200. No open-status check; release of invoiced orders is allowed; repeated successful actions still save. Extra trailing segments are accepted. | Preserve intended header/state interaction with invoice eligibility; error order and route-tail treatment need explicit approval. F-03 → F-04. | [server.js:68–81](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L68-L81); [config.js:2–5](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/config.js#L2-L5); [lib/store.js:16–17](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L16-L17); EV-001 |

7. BEH-http-007 — Static asset response

> | BEH-http-007 — Static asset response | Any method with first nonempty segment `static` enters static handling before health/store/auth. The application replaces the first literal `/static/` in pathname, decodes it, joins it under module-relative `public`, and reads that path: filesystem callback error sends plain `not found`/404; success sends file bytes/200, without setting a content type in application code. No containment/auth check or decode-exception handler is present. The tracked admin asset is informational HTML only. | Observed path handling is unsafe candidate SEC-01, not a requirement to retain an escape. Static obligations and approved containment/error treatment remain open. | [server.js:27–39](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L27-L39); [public/admin.html:1–2](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/public/admin.html#L1-L2); EV-001 |

8. BEH-config-001 — Runtime configuration defaults

> | BEH-config-001 — Runtime configuration defaults | `port` is `process.env.PORT &#124;&#124; 3000`; key and tax rate are fixed source configuration (marked demo key, rate 0.08). The application does not read API_KEY from environment, although the harness and Jenkins set it. Tax rate is not environment-overridable. No missing-key failure is implemented. | Externalize the key per accepted intent, with approved missing/config-error behavior. Do not confuse the demo literal with proof of a leaked live secret. | [config.js:1–6](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/config.js#L1-L6); [server.js:74](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L74); [jobs/invoice.js:11](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L11); [test/parity.test.js:19–24](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/test/parity.test.js#L19-L24); [Jenkinsfile:4](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/Jenkinsfile#L4); EV-001 |

9. BEH-store-001 — Store locations and reads

> | BEH-store-001 — Store locations and reads | At store module load, truthy ORDERS_DB/INVOICES_DB override defaults resolved from store module directory to `../data/orders.json` and `../data/invoices.json`. Missing file reads as a new empty array; existing file is synchronously read as UTF-8 and JSON-parsed with no shape validation or local error recovery. A relative override is passed through unchanged to filesystem calls. | Compiled module placement can redirect defaults; preserve agreed data location/override semantics. Missing/corrupt/permission cases differ and need planned validation. | [lib/store.js:1–9](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L1-L9); [lib/store.js:15–19](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L15-L19); EV-001 |

10. BEH-store-002 — Serialization and write effects

> | BEH-store-002 — Serialization and write effects | Each save synchronously overwrites the specified store with `JSON.stringify(rows,null,2)`; no trailing newline, directory creation, transaction or local write-error recovery is added by this code. DC-json records material serialization effects. API creation/actions save only orders; invoice run saves both, per BEH-invoice-003. | Indentation, field/array ordering and omitted/non-finite values affect exact persisted output; approval of observation does not authorize retaining unsafe data. | [lib/store.js:11–19](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L11-L19); [server.js:62–64](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L62-L64); [server.js:76–78](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L76-L78); [jobs/invoice.js:31–32](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L31-L32); EV-001 |

11. BEH-invoice-001 — Invoice arithmetic and record shape

> | BEH-invoice-001 — Invoice arithmetic and record shape | For each visited line, add `Math.round(qty*price*100)/100` to a subtotal starting at 0, in line iteration order. If that sum is strictly >1000, multiply by 0.95. Compute tax `Math.round(discountedSum*0.08*100)/100`; return fields in order `orderId`, `subtotal:Math.round(discountedSum*100)/100`, `tax`, `total:Math.round((discountedSum+tax)*100)/100`. No currency/type/sign/finite checks are performed. D-INV and DC-invoice complete the arithmetic contract. | Exact arithmetic sequence/threshold/field ordering is central to identical invoice results. Current coercions/invalid input are source facts, not approved desired validation. | [jobs/invoice.js:2–17](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L2-L17); [config.js:5](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/config.js#L5); EV-001 |

12. BEH-invoice-002 — Eligibility, append order and successful rerun

> | BEH-invoice-002 — Eligibility, append order and successful rerun | Process orders in array iteration order; an order qualifies only when `status === 'open' && !hold && !invoiced` (truthiness for flags). Append one computed invoice per qualifying order to existing invoices without deduplication by orderId, set `invoiced=true`, and increment count. Others are untouched. After successful persistence, later runs skip truthy-invoiced orders; release enables a held open not-yet-invoiced order on the next run. Empty lines produce zero amounts; preexisting matching invoice rows alone do not prevent another append. | Preserve eligibility, array append order and API→job interaction. Exact state consistency and failure behavior are separately described; no broad idempotency guarantee is claimed. | [jobs/invoice.js:7–33](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L7-L33); [server.js:73–78](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L73-L78); [lib/store.js:16–19](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L16-L19); EV-001 |

13. BEH-invoice-003 — Run sequencing, partial failure and CLI count

> | BEH-invoice-003 — Run sequencing, partial failure and CLI count | Run loads orders then invoices before looping. Only after the entire loop completes does it save orders, then invoices, even for count 0. On success it returns count; direct script execution prints `invoiced <count> orders` plus console.log newline. No run-level catch/rollback/locking exists. A load/calculation exception before saves prevents this run's explicit disk writes; a second-save failure can leave orders marked invoiced without their new invoices, and suppresses the success count. Concurrent read/overwrite processes can lose state; no crash/race was executed. | Preserve agreed CLI output and invoice/state consistency; current failure gap SEC-05 is not a promised recovery guarantee. Any repair/design must be explicitly scoped. | [jobs/invoice.js:20–37](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L20-L37); [lib/store.js:7–19](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L7-L19); EV-001 |

14. BEH-cli-001 — Service/job invocations and startup

> | BEH-cli-001 — Service/job invocations and startup | Package `start` invokes `node server.js`, `invoice` invokes `node jobs/invoice.js`, `test` invokes `node --test`. Direct server execution listens on configured port and logs `orders listening on <port>` when listening; importing server exports the instance without listening. Direct job execution runs and prints count; importing it exports run/invoiceFor without running. Neither script implements an application argument parser. | The named job command line is an accepted contract; TypeScript compilation must retain compatible operator-facing invocation/path behavior. No target command exists yet. | [package.json:5–11](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/package.json#L5-L11); [server.js:84–87](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L84-L87); [jobs/invoice.js:36–37](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L36-L37); [config.js:3](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/config.js#L3); EV-001 |

15. BEH-ci-001 — Configured Jenkins workflow

> | BEH-ci-001 — Configured Jenkins workflow | Jenkins configuration uses its named agent and Node 8.9.4 tool, supplies the demo API_KEY, runs npm install then npm test with `&#124;&#124; true`, and on branch `master` copies the repository over SCP and restarts a PM2 service over SSH. The shell test stage therefore masks a failing npm-test status. Actual Jenkins execution/permissions and deployment are unverified; GitHub API evidence records zero Actions runs. | Source CI behavior is context to replace, not a requirement to preserve ignored failures or deployment. Accepted target is Actions; no production deployment is authorized. | [Jenkinsfile:1–13](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/Jenkinsfile#L1-L13); [package.json:9](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/package.json#L9); EV-001 |

### Every independent behavior-source review note

[Saved review](../.codemod/migrations/legacy-orders-modernization/reports/behavior-source-review.md), 2026-12-08T21:36:22Z, reviewed `125ce8d026ae94b73c1bcc04ee821591305f18d5` against the baseline. Zero material corrections or required local omissions. This is a source-extraction verifier, not Verify Target.

| ID | Finding / note | Disposition / repair |
| --- | --- | --- |
| BV-N01 | Nonblocking wording: “untouched” and “preserved” describe record values; the stores are still serialized/written in full. | No application repair or substantive catalog correction required. Existing BEH-invoice-003/BEH-store-002/DC-json already qualify whole-file effects; original wording retained with review note linked. |
| BV-N02 | Draft review annotations still said independent review pending. | Addressed by recording reviewer/time/exact content and changing pending annotations to completed technical review. No behavior or source change; human approval still pending. |

The review found no new material security/configuration/CI issue requiring correction. The catalog preserves and elaborates existing SEC concerns as current-source observations, including the broad parsing callback catch, absent input limits, ignored API_KEY and nontransactional persistence. All source security findings remain unrepaired. No new test or scan was run, and no target exists to execute the section 6 target command. Full legacy output there remains labeled legacy evidence.

### Public-record privacy correction

The requester identified machine-local paths, internal directory names and package-identification details in public records and explicitly authorized a branch-history rewrite. The cleanup sanitized 16 local CodeMod checkpoints (including unpublished work) and replaced the published CodeMod branch using a lease. Checkpoint IDs and corresponding in-repository references changed; baseline source, historical timestamps, behavior facts and recorded test results were retained. Historical quotations/command initialization paths are redacted as disclosed at the top of this report; no redaction marker is presented as a literal executed command.

Checks on each replacement tree found none of the identified path/package patterns. Remote verification matched the sanitized tip. GitHub API command output showed `forks_count: 0`, zero pull requests; remote refs advertised main and the sanitized CodeMod branch only. These checks do not establish that cached original SHA views or third-party clones are gone. A support-request draft was prepared privately, not submitted or committed. Old-to-new mapping and a safety ref remain local-only. Original identifiers are not repeated in this report.

The privacy issue is remediated in current tracked files and the published branch lineage; removal from GitHub caches and other copies is unverified. Do not merge prior history into the sanitized branch. Future public evidence uses repository-relative paths and omits local installation/version details.

## Later iteration: behaviors approved and migration brief accepted

The requester stated: “I approve all 15 behaviors in the catalog. Continue with the migration brief, and update the lab report and README on the codemod branch.” All15 entries from the previous numbered list, with linked details/data contracts/evidence qualifications, are now **approved** as saved at `1da2364d61554dde426e4868a0cd0b2bc00d5f17`; approval was recorded at 2026-12-08T21:47:48+00:00 in `621c7c42cc826550fb186ee0633cde2b9257e00a`. Earlier pending/no-approved-catalog statements describe historical snapshots. This did not change the source descriptions.

The requester then clarified this is a proof of concept and wanted in-scope work pre-approved without routine input delays, with all technical completions delegated to Codex. They separately chose “Delegate brief technical completions to Codex.” Accepted intent records the standing authority, limits and absence of production/main-merge authorization. Codex completed the concrete reviewed brief/breakdown under that standing instruction; no subsequent personal approval of the saved artifact is claimed or fabricated.

| Stage / event | Recorded start or checkpoint | Recorded end or checkpoint | Approval / artifact |
| --- | --- | --- | --- |
| Behavior approval | Earlier extraction/review checkpoints above | Approval record2026-12-08T21:47:48+00:00 | All15 approved; WORK-016 Done;621c7c4 |
| Target guidance/design | Research/proposal checkpoint2026-12-08T21:49:15+00:00 | Independent review2026-12-08T21:50:14Z; review recorded before synthesis | e6056f7 guidance/proposal; WORK-019/024 Done under delegated technical authority |
| Brief synthesis | WORK-018 synthesis start2026-12-08T21:52:59+00:00 | Prepared/standing-authorized acceptance checkpoint 2026-12-08T21:55:37+00:00 | [Migration brief](../.codemod/migrations/legacy-orders-modernization/reports/migration-brief.md); exact reviewed plan revisiondeb42e5c703f82971dcf7cae308234c31566c677; WORK-018 Done |
| Transform P1/P2/P3 | Not started | Not completed | Nine queued records WORK-025–033; no implementation evidence |
| Verify Target | Not started | Not completed | Existing WORK-020–022; no target candidate/run |

Times are recorded checkpoints, not inferred elapsed durations. No time-to-completion estimate is made. We have reached a prepared implementation plan; actual code migration remains ahead.

### Brief phases and file responsibilities

These are **planned** boundaries, not files already changed. No per-phase actual added/deleted line counts exist because no phase implementation has run. Future reports must use exact phase Git diffs, not estimate LOC from this plan.

| Phase / queued records | Proposed files/responsibility | Actual implementation line counts |
| --- | --- | --- |
| P1 — WORK-025 aggregate /026 pilot /027 independent verify | src/jobs/invoice.ts, src/lib/store.ts, src/config.ts, src/types.ts; jobs/invoice.js launcher; package/lock/tsconfig/.nvmrc; separate invoice comparison checks | Not available; unimplemented. Legacy API remains temporarily unchanged; tracked seed data must stay unchanged. |
| P2 — WORK-028 aggregate /029 slice /030 independent verify | src/server.ts, src/validation.ts, shared types/config; root server.js/config.js/lib/store.js compatibility wrappers; separate API/config/static/CLI checks | Not available; unimplemented. Original parity test and known static HTML retained byte-for-byte. |
| P3 — WORK-031 aggregate /032 slice /033 independent verify | .github/workflows/ci.yml; Jenkinsfile removal; check scripts, README, root .env.example with empty placeholders and handover/evidence | Not available; unimplemented. No deploy/scheduler/production-secret operation. |

Each later phase waits on the prior phase's independent verification. Exact normal HTTP/CLI and invoice obligations remain; target policies V1–V6 explicitly cover new-order validation/body limit, external HTTP key, static allowlist, safe errors and effective CI. Validation is API-only/pure/no-write and must not normalize persisted legacy job inputs. These are standing-authorized POC decisions, not a rewrite of approved source observations. Detailed behavior/criteria/owners are in the brief.

### Every planning-review finding/note and disposition

The independent design and coherence reviews are preserved on [WORK-024](../.codemod/migrations/legacy-orders-modernization/work/WORK-024.md), with exact reviewed revisions/times. No blocking material issue was found. These are planning reviews, not target verifiers or executed security tests.

| ID / note | Observation | Disposition |
| --- | --- | --- |
| BR-N01 | Finite-monetary validation must be pure, preserving values and writing nothing on rejection. | Adopted explicitly in V1, proposal clarification, P2 slice and no-write criteria. No code repair: no target code exists. |
| BR-N02 | New API validation must not retroactively normalize/filter persisted data in the invoice port. | Adopted in design/brief/WORK-029 and source-comparison contract. No source repair. |
| BR-N03 | Dist-only parity misses original launchers, imports and default/override paths. | Required in P1/P2 implementation plus independent checks. No check executed during brief. |
| Coherence editorial note | P3 phrase docs/.env.example conflicted with planned root .env.example. | Corrected to documentation plus root .env.example in deb42e5; independent final review checked the editorial delta. |
| Structural traceability check | Grouped shorthand IDs were semantically mapped but a full-ID substring check reported BEH-http-002 missing. | Expanded all grouped IDs explicitly in3ce0660; rerun passed all15 mappings. No behavior change or target failure. |

All33 work-record prerequisite endpoints resolve and graph is acyclic; nine new execution records are Backlog with direct brief blockers. These are structural/documentation checks, not executable proof. No package installed, source changed, branch created, test/scan run or Actions triggered for the brief. Source capability evidence and unresolved external risks remain as previously recorded. Section6 target command/output is still unavailable because the target is unimplemented; full legacy output remains unchanged and clearly labeled.

## Later iteration: Phase1 invoice/storage pilot complete

**Code candidate:** `d709c019b9d725e0014a6a6bd8f72e8918e06df8`, published on codemod/modernize and codemod/issue-026-invoice-pilot. **Source:**6068ea38722178b7ddae5ccffa89602c06ec437a. Phase1 only: legacy API remains, invoice/storage implementation is TypeScript. Current records WORK-025/026/027 are Done after scoped independent verification and standing-authorized acceptance. Earlier unimplemented/pending statements remain historical snapshots, not current status.

| P1 event | Record/checkpoint time | Evidence / approval |
| --- | --- | --- |
| Pilot start |2026-12-08T21:57:12+00:00 |WORK-026 start record; approved P1/standing authority |
| Initial source characterization |2026-12-08T18:58:02-03:00 commit time |b65d514, nine isolated scenarios before target port |
| Initial target implementation |2026-12-08T19:00:02-03:00 commit time |65b999e; later1000.33 tax-base refinement captured from fixed source, not claimed before port |
| Initial code review |2026-12-08T22:01:21Z |Two required assertion findings on65b999e |
| Corrections |2026-12-08T19:01:27-03:00 and19:02:25-03:00 commit times |af9ddd5 andd709c01; successful stderr and discriminating paths/control fixes |
| Affected independent re-review |2026-12-08T22:02:50Z |Both findings resolved, no production change |
| Integrated implementation acceptance |2026-12-08T22:04:36+00:00 |WORK-026/025; direct fast-forward from6068ea3 and remote d709c01 verified |
| Independent phase execution |See original run times in [phase verification report](../.codemod/migrations/legacy-orders-modernization/reports/phase-1-verification.md) |Non-author execution on exact candidate; no source execution by verifier |
| Phase-exit acceptance |2026-12-08T22:08:13+00:00 |WORK-027 Done, phase report reconciled; P2/P3/final remain unrun |

The start/checkpoint times are actual records/commits; precise active/idle coverage is incomplete, so no active duration or time-to-completion is estimated. Implementation acceptance is distinct from independent verification and full phase exit.

### Actual Phase1 changed files and line counts

Command: `git diff --numstat 6068ea38722178b7ddae5ccffa89602c06ec437a d709c019b9d725e0014a6a6bd8f72e8918e06df8`. Counts are Git added/deleted text lines, including fixtures/docs, not code-only LOC. Scope is the code branch; state-record edits are excluded from this phase-code diff.

| File | Added | Deleted |
| --- | ---: | ---: |
| .nvmrc | 1 | 0 |
| README.md | 22 | 2 |
| jobs/invoice.js | 4 | 37 |
| package-lock.json | 51 | 0 |
| package.json | 13 | 3 |
| scripts/capture-invoice-baseline.cjs | 18 | 0 |
| scripts/probe-invoice-comparison.cjs | 47 | 0 |
| src/config.ts | 3 | 0 |
| src/jobs/invoice.ts | 36 | 0 |
| src/lib/store.ts | 32 | 0 |
| src/types.ts | 23 | 0 |
| support/invoice-scenarios.cjs | 65 | 0 |
| test/fixtures/invoice-baseline.json | 167 | 0 |
| test/fixtures/invoice-cases.json | 220 | 0 |
| test/invoice-pilot.test.cjs | 40 | 0 |
| tsconfig.json | 15 | 0 |

Phase2 andPhase3 have no actual implementation diff/line counts yet. A Git diff check confirmed server.js, legacy config/store, original parity harness, seed data, admin HTML and Jenkinsfile unchanged. Express/validation/key externalization and Actions are not claimed delivered inP1.

### Findings and repair status

| Finding | Class / original candidate | Repair / re-review |
| --- | --- | --- |
| CR-P1-01 |Material test assertion gap at65b999e: successful stderr omitted |Repaired af9ddd5; exact empty successstderr oracle and executable noisy-success control; resolved in independent re-review atd709c01. No production defect/repair. |
| CR-P1-02 |Material test assertion gap at65b999e: override/default/cwd locations coincided |Repaired d709c01: separate app/caller/fixture locations, decoy bytes, default othercwd and override/default executing controls; resolved by re-review. No production defect/repair. |
| Independent runtime-permission attempt |Initial sandbox build TS5033/EPERM could not write ignored dist output |Resolved by authorized build retry on unchanged candidate. Original failed output preserved; not a target code defect. |
| Independent verifier configuration |First mixed run23/26 passed,3 failed with a generated test key that did not match unchanged legacyAPI fixture configuration |Resolved by correcting verifier configuration to the legacy fixture key, without printing it; unchanged candidate/harness then26/26 passed. No expectation or target repair. |

Original [code review](../.codemod/migrations/legacy-orders-modernization/reports/p1-code-review-initial.md) and [affected re-review](../.codemod/migrations/legacy-orders-modernization/reports/p1-code-rereview.md) preserve exact findings, locations and execution limits. Independent phase-verifier findings/control results are authoritative in its linked report below; no missing result is silently treated as a pass.

### Exact executed mixed-phase command and full development output

Environment: Node22.23.2/npm10.9.8; TypeScript5.9.3 and @types/node22.20.7 from package-lock. `npm run typecheck` and `npm run build` exited0. The final command below ran from the pilot code checkout at the tested candidate, with permission for the temporary local HTTP server. Each fixture uses isolated stores. No production job was run.

```bash
SERVER_CMD="node server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

This is **legacy API + target invoice job**, not a full-target API run. `dist/server.js` does not exist inP1, so the original request to run both new commands cannot yet be fulfilled. Existing test/parity.test.js remains byte-for-byte unchanged;21 additional pilot checks plus its5 tests produce26. Runtime-native failing stack paths are normalized only in the source-comparison fixtures (exception class/code retained); successful stdout/stderr and store strings are exact. These are nine scenarios, not nine exhaustive business contracts.

Full actual development command output:

```text

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: money-boundaries via jobs/invoice.js
ok 1 - money-boundaries via jobs/invoice.js
  ---
  duration_ms: 62.914541
  type: 'test'
  ...
# Subtest: money-boundaries via dist/jobs/invoice.js
ok 2 - money-boundaries via dist/jobs/invoice.js
  ---
  duration_ms: 80.001834
  type: 'test'
  ...
# Subtest: eligibility-append via jobs/invoice.js
ok 3 - eligibility-append via jobs/invoice.js
  ---
  duration_ms: 70.789083
  type: 'test'
  ...
# Subtest: eligibility-append via dist/jobs/invoice.js
ok 4 - eligibility-append via dist/jobs/invoice.js
  ---
  duration_ms: 68.296417
  type: 'test'
  ...
# Subtest: missing-stores via jobs/invoice.js
ok 5 - missing-stores via jobs/invoice.js
  ---
  duration_ms: 39.178834
  type: 'test'
  ...
# Subtest: missing-stores via dist/jobs/invoice.js
ok 6 - missing-stores via dist/jobs/invoice.js
  ---
  duration_ms: 34.032667
  type: 'test'
  ...
# Subtest: default-paths via jobs/invoice.js
ok 7 - default-paths via jobs/invoice.js
  ---
  duration_ms: 38.83875
  type: 'test'
  ...
# Subtest: default-paths via dist/jobs/invoice.js
ok 8 - default-paths via dist/jobs/invoice.js
  ---
  duration_ms: 34.852084
  type: 'test'
  ...
# Subtest: relative-overrides via jobs/invoice.js
ok 9 - relative-overrides via jobs/invoice.js
  ---
  duration_ms: 39.385791
  type: 'test'
  ...
# Subtest: relative-overrides via dist/jobs/invoice.js
ok 10 - relative-overrides via dist/jobs/invoice.js
  ---
  duration_ms: 34.619291
  type: 'test'
  ...
# Subtest: corrupt-orders via jobs/invoice.js
ok 11 - corrupt-orders via jobs/invoice.js
  ---
  duration_ms: 38.657791
  type: 'test'
  ...
# Subtest: corrupt-orders via dist/jobs/invoice.js
ok 12 - corrupt-orders via dist/jobs/invoice.js
  ---
  duration_ms: 38.190541
  type: 'test'
  ...
# Subtest: bad-line-before-save via jobs/invoice.js
ok 13 - bad-line-before-save via jobs/invoice.js
  ---
  duration_ms: 39.632125
  type: 'test'
  ...
# Subtest: bad-line-before-save via dist/jobs/invoice.js
ok 14 - bad-line-before-save via dist/jobs/invoice.js
  ---
  duration_ms: 37.790916
  type: 'test'
  ...
# Subtest: second-save-failure via jobs/invoice.js
ok 15 - second-save-failure via jobs/invoice.js
  ---
  duration_ms: 36.700292
  type: 'test'
  ...
# Subtest: second-save-failure via dist/jobs/invoice.js
ok 16 - second-save-failure via dist/jobs/invoice.js
  ---
  duration_ms: 34.443291
  type: 'test'
  ...
# Subtest: non-finite-legacy via jobs/invoice.js
ok 17 - non-finite-legacy via jobs/invoice.js
  ---
  duration_ms: 39.002916
  type: 'test'
  ...
# Subtest: non-finite-legacy via dist/jobs/invoice.js
ok 18 - non-finite-legacy via dist/jobs/invoice.js
  ---
  duration_ms: 38.776166
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: jobs/invoice.js
ok 19 - import has no CLI or storage side effects: jobs/invoice.js
  ---
  duration_ms: 41.246667
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: dist/jobs/invoice.js
ok 20 - import has no CLI or storage side effects: dist/jobs/invoice.js
  ---
  duration_ms: 38.045542
  type: 'test'
  ...
# Subtest: nextId retains source floor and permissive parsing
ok 21 - nextId retains source floor and permissive parsing
  ---
  duration_ms: 0.463041
  type: 'test'
  ...
# Subtest: places an order as open, not held, not invoiced
ok 22 - places an order as open, not held, not invoiced
  ---
  duration_ms: 111.557292
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 23 - hold and release require the API key
  ---
  duration_ms: 1.573958
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 24 - invoice job skips held orders until released
  ---
  duration_ms: 76.160208
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 25 - invoice totals match finance rules
  ---
  duration_ms: 0.436417
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 26 - an invoiced order cannot be put on hold
  ---
  duration_ms: 4.472458
  type: 'test'
  ...
1..26
# tests 26
# suites 0
# pass 26
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 945.251959
```

### Independent phase evidence and remaining limits

[Independent Phase1 verification report](../.codemod/migrations/legacy-orders-modernization/reports/phase-1-verification.md) and [full original independent output](../.codemod/migrations/legacy-orders-modernization/reports/p1-independent-output.txt) bind the exact accepted candidate, run times, actual counts, assertions and meaningful failing controls. The verifier did not author production code or tests and did not execute the source; its oracle is the recorded fixed-source observations plus approved contracts. Implementation-owned source comparison and independent target judgment are distinct evidence.

Known source two-save/concurrency limitations are preserved, not repaired; tests exercise second-save failure on synthetic data rather than promising recovery. API hardcoded demo configuration/Jenkins remain later-phase issues. No external scheduler/Jenkins run, finance delivery, real-secret audit, production deployment, main merge or whole-migration verification is claimed. A full compiled API+job run and actual Actions results remain future work. No P2/P3 code or final verification was started by the P1 request.

## Later iteration: Phase2 Express API, validation and configuration complete

**Candidate:**4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c on published codemod/modernize and issue-029 branch. **Code parent:** independently verified P1 d709c019b9d725e0014a6a6bd8f72e8918e06df8. **Fixed source:**6068ea38722178b7ddae5ccffa89602c06ec437a. Both API and invoice job now run compiled target code; earlier no-dist/server/legacy-only statements are historical snapshots. WORK-028/029/030 are Done after scoped independent checks and standing acceptance. P3 and final verification remain unrun.

| P2 event | Recorded time / evidence | Approval or output |
| --- | --- | --- |
| Implementation start |2026-12-08T22:11:25+00:00, WORK-029 |P2 request and standing technical authority; verified P1 gate |
| Baseline HTTP capture |2026-12-08T19:12:29-03:00 commit time |db9400e,21 source HTTP steps captured before port; only generated timestamps normalized for fixture inputs |
| Initial implementation |2026-12-08T19:16:56-03:00 commit time |79814b5, compiled API/job development run passed before review exposed gaps |
| Independent initial review |2026-12-08T22:19:34Z |Two required security findings, synthetic Node22 probes |
| Repairs |2026-12-08T19:19:28-03:00 and19:20:23-03:00 commit times |c6383a8 and4b921e6; guard all supported bind paths and reject asset symlinks |
| Affected re-review |2026-12-08T22:21:30Z |Both findings resolved,16 startup probes plus static checks |
| Integrated implementation acceptance |2026-12-08T22:23:37+00:00 |WORK-029/028; expected-parent fast-forward and remote sameSHA |
| Independent phase execution |Original exact UTC run times in [P2 verification report](../.codemod/migrations/legacy-orders-modernization/reports/phase-2-verification.md) |Non-author fresh build/full-suite and independent challenges; no source execution |
| Phase exit |2026-12-08T22:29:22+00:00 UTC |WORK-030 verified and standing-authorized acceptance; no new personal approval claimed |

These are observed records/commit checkpoints. Active/idle timing coverage is incomplete; no elapsed-effort or completion-time estimate is inferred.

### Actual Phase2 changed files and line counts

Command: `git diff --numstat d709c019b9d725e0014a6a6bd8f72e8918e06df8 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c`. Git text lines added/deleted include dependency lock metadata, fixtures and docs, not code-only LOC. This is the actual Phase2 code diff, excluding state-record/report edits.

| File | Added | Deleted |
| --- | ---: | ---: |
| README.md | 14 | 8 |
| config.js | 2 | 6 |
| lib/store.js | 2 | 25 |
| package-lock.json | 943 | 0 |
| package.json | 4 | 0 |
| scripts/capture-api-baseline.cjs | 16 | 0 |
| scripts/probe-api-comparison.cjs | 23 | 0 |
| server.js | 3 | 86 |
| src/config.ts | 6 | 2 |
| src/server.ts | 99 | 0 |
| src/validation.ts | 27 | 0 |
| support/api-scenarios.cjs | 77 | 0 |
| test/api-contract.test.cjs | 118 | 0 |
| test/fixtures/api-baseline.json | 116 | 0 |

Invoice calculation/store implementation, job launcher, original test/parity.test.js, public/admin.html, tracked seed data and Jenkinsfile remain byte-identical to the P1 parent. Phase3 has no actual implementation diff/line counts yet.

### Every Phase2 code-review finding and repair

Exact initial [review](../.codemod/migrations/legacy-orders-modernization/reports/p2-code-review-initial.md) and [affected re-review](../.codemod/migrations/legacy-orders-modernization/reports/p2-code-rereview.md) are preserved; these are independent findings, not author claims.

| ID / classification | Quoted original finding | Repair and current disposition |
| --- | --- | --- |
| P2-CR-01 / high, required |“Importing without listening must remain silent and allowed, but starting the exported server is still HTTP startup under V3.” Initial synthetic no-key imported listen served health200. |Central listen guard now rejects missing/empty key before every supported bind with exit1/no callback/value-free diagnostic; start delegates, imports stay silent. Repaired c6383a8/4b921e6; independent16 startup cases and re-review resolved. |
| P2-CR-02 / high, required |“URL allowlisting alone does not establish V4's ‘only this tracked asset within public/’ boundary.” Initial file/directory symlinks served outside synthetic sentinel bytes200. |lstat rejects file/directory symlinks and wrong kinds; realpath identities checked before read; both rejected plain404/noMIME, normal HTML bytes preserved. Repaired c6383a8; independent re-review resolved. No adversarial local-writer race guarantee claimed. |

The first sandboxed initial-review probe could not bind loopback (EPERM); its authorized retry reproduced the findings. This is a resolved reviewer environment attempt, not a third target defect. Public review copy omits an approximate duration; no timing estimate is inferred. The phase verifier found the normalized HTTP oracle alone could accept an old but syntactically valid timestamp. It added an independent current-time/persisted-time assertion and a disposable year2000 timestamp mutation: request201 still succeeded, the intended assertion failed, and restored bytes passed. This is a covered harness limitation/verification-strengthening observation, not a target defect or committed-code repair. All behavioral checks passed. One supplemental process-inventory query was sandbox-denied and preserved in the report/log; required server cleanup independently passed a closed-port ECONNREFUSED assertion. No outstanding required finding; full R1–R4 evidence is linked below.

### Executed full target command and complete development output

Node22.23.2/npm10.9.8; locked TypeScript5.9.3, Express5.3.0 and @types/express5.0.6. Typecheck/build exited0 before the run. Exact command from the candidate code checkout, with temporary-loopback permission:

```bash
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

Unlike P1 this uses **both new commands**, satisfying the requested target invocation for the current candidate. The unchanged harness receives its isolated fixture key through its existing environment setup; runtime application code has no fallback. The suite's42 tests comprise16 API/policy checks,21 retained invoice/storage checks and5 original parity checks. All state is synthetic/temporary; no live finance job or configured repository seed writes.

Full actual final development output:

```text

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: preserved baseline HTTP sequence via server.js
ok 1 - preserved baseline HTTP sequence via server.js
  ---
  duration_ms: 93.610792
  type: 'test'
  ...
# Subtest: preserved baseline HTTP sequence via dist/server.js
ok 2 - preserved baseline HTTP sequence via dist/server.js
  ---
  duration_ms: 80.960208
  type: 'test'
  ...
# Subtest: validation, exact boundary, no-write rejection and extra fields
ok 3 - validation, exact boundary, no-write rejection and extra fields
  ---
  duration_ms: 84.305292
  type: 'test'
  ...
# Subtest: custom-key precedence, repeated actions, invoiced release and response state
ok 4 - custom-key precedence, repeated actions, invoiced release and response state
  ---
  duration_ms: 71.938375
  type: 'test'
  ...
# Subtest: static asset bytes retained; other paths never expose files
ok 5 - static asset bytes retained; other paths never expose files
  ---
  duration_ms: 80.614958
  type: 'test'
  ...
# Subtest: server.js defaultPaths uses isolated configured data
ok 6 - server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 76.203708
  type: 'test'
  ...
# Subtest: server.js relativeOverrides uses isolated configured data
ok 7 - server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 78.3885
  type: 'test'
  ...
# Subtest: server.js missing/empty key exits before listening; import remains silent
ok 8 - server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 388.911
  type: 'test'
  ...
# Subtest: dist/server.js defaultPaths uses isolated configured data
ok 9 - dist/server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 77.367458
  type: 'test'
  ...
# Subtest: dist/server.js relativeOverrides uses isolated configured data
ok 10 - dist/server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 86.073375
  type: 'test'
  ...
# Subtest: dist/server.js missing/empty key exits before listening; import remains silent
ok 11 - dist/server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 402.201041
  type: 'test'
  ...
# Subtest: store failures become bounded JSON500 without a path or accidental write
ok 12 - store failures become bounded JSON500 without a path or accidental write
  ---
  duration_ms: 79.833333
  type: 'test'
  ...
# Subtest: validation is pure on frozen input and rejects finite-value overflow
ok 13 - validation is pure on frozen input and rejects finite-value overflow
  ---
  duration_ms: 0.536958
  type: 'test'
  ...
# Subtest: save error is JSON500, not bad JSON, and performs no write
ok 14 - save error is JSON500, not bad JSON, and performs no write
  ---
  duration_ms: 76.487375
  type: 'test'
  ...
# Subtest: aborted body leaves state unchanged and server responsive
ok 15 - aborted body leaves state unchanged and server responsive
  ---
  duration_ms: 100.829625
  type: 'test'
  ...
# Subtest: static file and directory symlinks cannot expose outside bytes
ok 16 - static file and directory symlinks cannot expose outside bytes
  ---
  duration_ms: 75.924833
  type: 'test'
  ...
# Subtest: money-boundaries via jobs/invoice.js
ok 17 - money-boundaries via jobs/invoice.js
  ---
  duration_ms: 73.201208
  type: 'test'
  ...
# Subtest: money-boundaries via dist/jobs/invoice.js
ok 18 - money-boundaries via dist/jobs/invoice.js
  ---
  duration_ms: 84.121125
  type: 'test'
  ...
# Subtest: eligibility-append via jobs/invoice.js
ok 19 - eligibility-append via jobs/invoice.js
  ---
  duration_ms: 67.340083
  type: 'test'
  ...
# Subtest: eligibility-append via dist/jobs/invoice.js
ok 20 - eligibility-append via dist/jobs/invoice.js
  ---
  duration_ms: 63.314042
  type: 'test'
  ...
# Subtest: missing-stores via jobs/invoice.js
ok 21 - missing-stores via jobs/invoice.js
  ---
  duration_ms: 42.681625
  type: 'test'
  ...
# Subtest: missing-stores via dist/jobs/invoice.js
ok 22 - missing-stores via dist/jobs/invoice.js
  ---
  duration_ms: 33.23875
  type: 'test'
  ...
# Subtest: default-paths via jobs/invoice.js
ok 23 - default-paths via jobs/invoice.js
  ---
  duration_ms: 36.689125
  type: 'test'
  ...
# Subtest: default-paths via dist/jobs/invoice.js
ok 24 - default-paths via dist/jobs/invoice.js
  ---
  duration_ms: 40.446417
  type: 'test'
  ...
# Subtest: relative-overrides via jobs/invoice.js
ok 25 - relative-overrides via jobs/invoice.js
  ---
  duration_ms: 38.327625
  type: 'test'
  ...
# Subtest: relative-overrides via dist/jobs/invoice.js
ok 26 - relative-overrides via dist/jobs/invoice.js
  ---
  duration_ms: 41.198166
  type: 'test'
  ...
# Subtest: corrupt-orders via jobs/invoice.js
ok 27 - corrupt-orders via jobs/invoice.js
  ---
  duration_ms: 36.400542
  type: 'test'
  ...
# Subtest: corrupt-orders via dist/jobs/invoice.js
ok 28 - corrupt-orders via dist/jobs/invoice.js
  ---
  duration_ms: 48.297375
  type: 'test'
  ...
# Subtest: bad-line-before-save via jobs/invoice.js
ok 29 - bad-line-before-save via jobs/invoice.js
  ---
  duration_ms: 35.559583
  type: 'test'
  ...
# Subtest: bad-line-before-save via dist/jobs/invoice.js
ok 30 - bad-line-before-save via dist/jobs/invoice.js
  ---
  duration_ms: 35.775541
  type: 'test'
  ...
# Subtest: second-save-failure via jobs/invoice.js
ok 31 - second-save-failure via jobs/invoice.js
  ---
  duration_ms: 34.062542
  type: 'test'
  ...
# Subtest: second-save-failure via dist/jobs/invoice.js
ok 32 - second-save-failure via dist/jobs/invoice.js
  ---
  duration_ms: 33.950625
  type: 'test'
  ...
# Subtest: non-finite-legacy via jobs/invoice.js
ok 33 - non-finite-legacy via jobs/invoice.js
  ---
  duration_ms: 38.468583
  type: 'test'
  ...
# Subtest: non-finite-legacy via dist/jobs/invoice.js
ok 34 - non-finite-legacy via dist/jobs/invoice.js
  ---
  duration_ms: 32.139916
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: jobs/invoice.js
ok 35 - import has no CLI or storage side effects: jobs/invoice.js
  ---
  duration_ms: 39.23075
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: dist/jobs/invoice.js
ok 36 - import has no CLI or storage side effects: dist/jobs/invoice.js
  ---
  duration_ms: 37.426125
  type: 'test'
  ...
# Subtest: nextId retains source floor and permissive parsing
ok 37 - nextId retains source floor and permissive parsing
  ---
  duration_ms: 0.5915
  type: 'test'
  ...
# Subtest: places an order as open, not held, not invoiced
ok 38 - places an order as open, not held, not invoiced
  ---
  duration_ms: 112.453125
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 39 - hold and release require the API key
  ---
  duration_ms: 1.672625
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 40 - invoice job skips held orders until released
  ---
  duration_ms: 71.808083
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 41 - invoice totals match finance rules
  ---
  duration_ms: 0.3875
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 42 - an invoiced order cannot be put on hold
  ---
  duration_ms: 4.784291
  type: 'test'
  ...
1..42
# tests 42
# suites 0
# pass 42
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1913.539291
```

Six author-owned executing regression controls were rejected in disposable runtime copies: changed health status, weakened whitespace validation and the four retained invoice/stdout/path controls. These are expected assertion failures, not target failures or a substitute for independent verification.

### Independent phase evidence and remaining work

[Independent P2 verification](../.codemod/migrations/legacy-orders-modernization/reports/phase-2-verification.md) and [full original independent log](../.codemod/migrations/legacy-orders-modernization/reports/p2-independent-output.txt) preserve exact input/run identities, original attempts, actual counts and meaningful verifier-owned controls. Verifier did not author production code/tests or execute source. Captured source oracles are attributed historical inputs; current target output is not its own oracle. Coordinator accepts only this bounded phase under standing POC authority.

The approved V1–V5 changes are now implemented; the source behavior catalog itself remains the approved description, not silently rewritten to match target. Existing invoice Number arithmetic, serialization and two-file partial-save/concurrency limitations remain. This phase does not claim production scheduler/finance continuity, exhaustive security, live-secret-store inspection or malicious concurrent filesystem-writer protection. Jenkins/hosted CI replacement and handover belong to P3; whole-target independent verification remains separate. No main merge, deployment or P3 execution occurred.


## Phase3 CI and handover iteration

This iteration follows the explicit Phase3 request and standing in-scope POC technical delegation. Source remains6068ea38722178b7ddae5ccffa89602c06ec437a; code base is independently verified P2 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c. Exact P3 candidate79842b32894a9d66cbabcce49d7524c262acad09 is published on codemod/modernize and issue-032. No new approval requested or inferred from silence. [Accepted implementation checkpoint0c42c09](https://github.com/dantasl/codemod-lab-legacy-orders/commit/0c42c09) records independent review and direct integration. Whole-target verification is still separate; previous snapshots are retained, not current-state claims.

### Stage boundaries and resulting artifacts

These are recorded events or commit times, not estimated durations. Initialize/Preflight/Assess/Behaviors/Brief boundaries and all15 approved source-line-linked behaviors remain in the preceding iterations. No behavior or brief change occurred in P3.

| Stage | Start evidence | End evidence | Approval requested / recorded | Produced record or commit |
| --- | --- | --- | --- | --- |
| Transform — P3 implementation | WORK-032 start2026-12-08T22:32:48+00:00, state426046417742d52626c44bffc1a66c5cc6239d14 | Code commit79842b3 at2026-12-08T19:37:42-03:00; accepted implementation checkpoint0c42c09 at2026-12-08T19:40:15-03:00 | Standing in-scope POC technical delegation; independent non-author code review complete; no extra requester approval | WORK-031/032, [transformation report](../.codemod/migrations/legacy-orders-modernization/reports/phase-3-transformation.md); code79842b3; state0c42c09 |
| Transform — P3 independent verification | WORK-033 started at accepted implementation0c42c09 | Verified completed2026-12-08T22:43Z; coordinator accepted 2026-12-08T22:44:23+00:00 | Independent non-author judgment complete; accepted under standing technical delegation | WORK-033, [independent report](../.codemod/migrations/legacy-orders-modernization/reports/phase-3-verification.md), full original output |
| Verify Target | Not started, WORK-020–022 remain final-stage owners | Not completed | No whole-target acceptance claimed | Cumulative [draft PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) is handover, not verification |

### Accepted brief P3 files and actual line counts

P1/P2 phase file lists and counts above remain unchanged. P3 owns CI/configuration examples/handover and assertion/policy helpers. `git diff --numstat 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c 79842b32894a9d66cbabcce49d7524c262acad09` returned:

| File | Added | Deleted |
| --- | --- | --- |
| `.env.example` | 6 | 0 |
| `.github/workflows/ci.yml` | 26 | 0 |
| `Jenkinsfile` | 0 | 13 |
| `README.md` | 6 | 8 |
| `docs/HANDOVER.md` | 28 | 0 |
| `package.json` | 3 | 1 |
| `scripts/check-repository-policy.cjs` | 44 | 0 |
| `scripts/ci-check.cjs` | 26 | 0 |
| `test/api-contract.test.cjs` | 2 | 2 |
| `test/ci-policy.test.cjs` | 31 | 0 |

Total172 added/24 deleted across10 files, as Git commit output reports. Production TypeScript, runtime launchers, invoice/store arithmetic, lockfile, golden observations, seed files, known HTML and original parity harness did not change. Original harness blob1f4e173783fbf14745723450e2a71a24f48bea95 retained. The timestamp assertion now binds createdAt to the request's actual time interval, supplementing the normalized source oracle weakness observed by the P2 verifier.

### Findings, security/configuration/CI observations

[Independent P3 code review](../.codemod/migrations/legacy-orders-modernization/reports/p3-code-review.md) states:

> No blocking findings; no required repair identified in the reviewed P3 change.

The review independently passed46/46 tests and six executing controls. Its initial protected-checkout build write denial was resolved by executing in a disposable archive, using the already-installed dependency tree; that is not clean-install evidence. Original review output is preserved separately. Every earlier P1/P2 finding and repair remains in its preceding iteration.

[Initial author check output](../.codemod/migrations/legacy-orders-modernization/reports/p3-development-initial-output.txt) records:

> test/ci-policy.test.cjs: literal API credential
> [failed] repository policy

Repaired by generating the synthetic inherited key in the test. Scanner expectations were retained. This author development failure was not an independent verifier finding. [Policy output](../.codemod/migrations/legacy-orders-modernization/reports/p3-development-output.txt) records:

> Bounded tracked-file policy checks passed; not an exhaustive secret/security audit.

[Phase report](../.codemod/migrations/legacy-orders-modernization/reports/phase-3-transformation.md) records:

> Read-only GitHub inspection: Actions enabled; main branch protection API404 `Branch not protected`. Settings unchanged; workflow success does not enforce merge policy.

[Independent code review](../.codemod/migrations/legacy-orders-modernization/reports/p3-code-review.md) records:

> `.github/workflows/ci.yml:7` grants contents:read; unspecified token permissions are absent. Checkout disables persisted credentials, setup-node reads Node22 from `.nvmrc`, package-manager caching is disabled, and installation uses the committed lockfile with lifecycle scripts disabled.

Jenkins is removed. The check-only workflow contains no deployment, schedule or secret-context step; official checkout and setup-node full SHAs match resolved release commits. `.env.example` has empty placeholders and is not auto-loaded. A generated fixture key is not logged and inherited service API_KEY is removed from the check subprocess environment. The unchanged original test harness retains its original demo-only fallback; the CI path supplies an ephemeral test key. No exhaustive secret audit or external-secret-store inspection is claimed. npm clean-install output reported77 packages installed,78 audited and0 vulnerabilities on that run; this is the npm result only.

### Exact commands and full target output

Local runtime Node22.23.2/npm10.9.8. Commands: activate Node22; `npm ci --ignore-scripts`; `npm run ci:check`. The latter executes typecheck, build, tracked-file policy, **`SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test`** with an unlogged generated fixture key, then two API/four invoice executing mutation controls. Full successful author check output follows verbatim (no paths or key values were present):

```text

> legacy-orders@1.4.2 ci:check
> node scripts/ci-check.cjs

[check] typecheck

> legacy-orders@1.4.2 typecheck
> tsc -p tsconfig.json --noEmit

[check] build

> legacy-orders@1.4.2 build
> tsc -p tsconfig.json

[check] repository policy

> legacy-orders@1.4.2 check:policy
> node scripts/check-repository-policy.cjs

Bounded tracked-file policy checks passed; not an exhaustive secret/security audit.
[check] target tests
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test (ephemeral fixture key supplied without logging)

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: preserved baseline HTTP sequence via server.js
ok 1 - preserved baseline HTTP sequence via server.js
  ---
  duration_ms: 92.956584
  type: 'test'
  ...
# Subtest: preserved baseline HTTP sequence via dist/server.js
ok 2 - preserved baseline HTTP sequence via dist/server.js
  ---
  duration_ms: 82.763833
  type: 'test'
  ...
# Subtest: validation, exact boundary, no-write rejection and extra fields
ok 3 - validation, exact boundary, no-write rejection and extra fields
  ---
  duration_ms: 81.953875
  type: 'test'
  ...
# Subtest: custom-key precedence, repeated actions, invoiced release and response state
ok 4 - custom-key precedence, repeated actions, invoiced release and response state
  ---
  duration_ms: 72.318709
  type: 'test'
  ...
# Subtest: static asset bytes retained; other paths never expose files
ok 5 - static asset bytes retained; other paths never expose files
  ---
  duration_ms: 79.9695
  type: 'test'
  ...
# Subtest: server.js defaultPaths uses isolated configured data
ok 6 - server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 78.341791
  type: 'test'
  ...
# Subtest: server.js relativeOverrides uses isolated configured data
ok 7 - server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 80.537292
  type: 'test'
  ...
# Subtest: server.js missing/empty key exits before listening; import remains silent
ok 8 - server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 382.2425
  type: 'test'
  ...
# Subtest: dist/server.js defaultPaths uses isolated configured data
ok 9 - dist/server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 73.546292
  type: 'test'
  ...
# Subtest: dist/server.js relativeOverrides uses isolated configured data
ok 10 - dist/server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 81.083167
  type: 'test'
  ...
# Subtest: dist/server.js missing/empty key exits before listening; import remains silent
ok 11 - dist/server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 368.807917
  type: 'test'
  ...
# Subtest: store failures become bounded JSON500 without a path or accidental write
ok 12 - store failures become bounded JSON500 without a path or accidental write
  ---
  duration_ms: 67.16475
  type: 'test'
  ...
# Subtest: validation is pure on frozen input and rejects finite-value overflow
ok 13 - validation is pure on frozen input and rejects finite-value overflow
  ---
  duration_ms: 0.436917
  type: 'test'
  ...
# Subtest: save error is JSON500, not bad JSON, and performs no write
ok 14 - save error is JSON500, not bad JSON, and performs no write
  ---
  duration_ms: 69.485167
  type: 'test'
  ...
# Subtest: aborted body leaves state unchanged and server responsive
ok 15 - aborted body leaves state unchanged and server responsive
  ---
  duration_ms: 106.202458
  type: 'test'
  ...
# Subtest: static file and directory symlinks cannot expose outside bytes
ok 16 - static file and directory symlinks cannot expose outside bytes
  ---
  duration_ms: 75.762375
  type: 'test'
  ...
# Subtest: CI pipeline stops on each failed stage instead of masking failures
ok 17 - CI pipeline stops on each failed stage instead of masking failures
  ---
  duration_ms: 2.396416
  type: 'test'
  ...
# Subtest: CI pipeline fails closed on spawn error, signal and missing result
ok 18 - CI pipeline fails closed on spawn error, signal and missing result
  ---
  duration_ms: 1.136375
  type: 'test'
  ...
# Subtest: CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key
ok 19 - CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key
  ---
  duration_ms: 0.283375
  type: 'test'
  ...
# Subtest: bounded policy detects injected credential shapes, local paths and tracked env files
ok 20 - bounded policy detects injected credential shapes, local paths and tracked env files
  ---
  duration_ms: 0.760875
  type: 'test'
  ...
# Subtest: money-boundaries via jobs/invoice.js
ok 21 - money-boundaries via jobs/invoice.js
  ---
  duration_ms: 67.242917
  type: 'test'
  ...
# Subtest: money-boundaries via dist/jobs/invoice.js
ok 22 - money-boundaries via dist/jobs/invoice.js
  ---
  duration_ms: 65.975125
  type: 'test'
  ...
# Subtest: eligibility-append via jobs/invoice.js
ok 23 - eligibility-append via jobs/invoice.js
  ---
  duration_ms: 64.108458
  type: 'test'
  ...
# Subtest: eligibility-append via dist/jobs/invoice.js
ok 24 - eligibility-append via dist/jobs/invoice.js
  ---
  duration_ms: 62.717916
  type: 'test'
  ...
# Subtest: missing-stores via jobs/invoice.js
ok 25 - missing-stores via jobs/invoice.js
  ---
  duration_ms: 31.17575
  type: 'test'
  ...
# Subtest: missing-stores via dist/jobs/invoice.js
ok 26 - missing-stores via dist/jobs/invoice.js
  ---
  duration_ms: 34.349083
  type: 'test'
  ...
# Subtest: default-paths via jobs/invoice.js
ok 27 - default-paths via jobs/invoice.js
  ---
  duration_ms: 37.1225
  type: 'test'
  ...
# Subtest: default-paths via dist/jobs/invoice.js
ok 28 - default-paths via dist/jobs/invoice.js
  ---
  duration_ms: 33.014542
  type: 'test'
  ...
# Subtest: relative-overrides via jobs/invoice.js
ok 29 - relative-overrides via jobs/invoice.js
  ---
  duration_ms: 45.890667
  type: 'test'
  ...
# Subtest: relative-overrides via dist/jobs/invoice.js
ok 30 - relative-overrides via dist/jobs/invoice.js
  ---
  duration_ms: 39.097667
  type: 'test'
  ...
# Subtest: corrupt-orders via jobs/invoice.js
ok 31 - corrupt-orders via jobs/invoice.js
  ---
  duration_ms: 46.153084
  type: 'test'
  ...
# Subtest: corrupt-orders via dist/jobs/invoice.js
ok 32 - corrupt-orders via dist/jobs/invoice.js
  ---
  duration_ms: 38.45575
  type: 'test'
  ...
# Subtest: bad-line-before-save via jobs/invoice.js
ok 33 - bad-line-before-save via jobs/invoice.js
  ---
  duration_ms: 39.470042
  type: 'test'
  ...
# Subtest: bad-line-before-save via dist/jobs/invoice.js
ok 34 - bad-line-before-save via dist/jobs/invoice.js
  ---
  duration_ms: 30.9285
  type: 'test'
  ...
# Subtest: second-save-failure via jobs/invoice.js
ok 35 - second-save-failure via jobs/invoice.js
  ---
  duration_ms: 34.408833
  type: 'test'
  ...
# Subtest: second-save-failure via dist/jobs/invoice.js
ok 36 - second-save-failure via dist/jobs/invoice.js
  ---
  duration_ms: 43.209625
  type: 'test'
  ...
# Subtest: non-finite-legacy via jobs/invoice.js
ok 37 - non-finite-legacy via jobs/invoice.js
  ---
  duration_ms: 35.138875
  type: 'test'
  ...
# Subtest: non-finite-legacy via dist/jobs/invoice.js
ok 38 - non-finite-legacy via dist/jobs/invoice.js
  ---
  duration_ms: 35.179375
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: jobs/invoice.js
ok 39 - import has no CLI or storage side effects: jobs/invoice.js
  ---
  duration_ms: 31.083917
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: dist/jobs/invoice.js
ok 40 - import has no CLI or storage side effects: dist/jobs/invoice.js
  ---
  duration_ms: 29.687458
  type: 'test'
  ...
# Subtest: nextId retains source floor and permissive parsing
ok 41 - nextId retains source floor and permissive parsing
  ---
  duration_ms: 0.539167
  type: 'test'
  ...
# Subtest: places an order as open, not held, not invoiced
ok 42 - places an order as open, not held, not invoiced
  ---
  duration_ms: 114.18375
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 43 - hold and release require the API key
  ---
  duration_ms: 1.232083
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 44 - invoice job skips held orders until released
  ---
  duration_ms: 74.120458
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 45 - invoice totals match finance rules
  ---
  duration_ms: 0.472125
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 46 - an invoiced order cannot be put on hold
  ---
  duration_ms: 4.746708
  type: 'test'
  ...
1..46
# tests 46
# suites 0
# pass 46
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1850.037167
[check] API assertion controls
Expected control: executing health-status regression rejected by baseline API comparison.
Expected control: executing whitespace-validation regression rejected by target-policy assertion.
[check] invoice assertion controls
Expected control: executable 9% tax mutation rejected by exact-output comparison.
Expected control: successful CLI stderr mutation rejected by exact-output comparison.
Expected control: ignored ORDERS_DB override rejected by exact-output comparison.
Expected control: cwd-relative default rejected by exact-output comparison.
All required check stages passed. No deployment performed.
```

[Clean-install output](../.codemod/migrations/legacy-orders-modernization/reports/p3-install-output.txt) and [full development log](../.codemod/migrations/legacy-orders-modernization/reports/p3-development-output.txt) are retained alongside the initial failure. The46 tests comprise the previous42 plus four CI-policy/failure-propagation tests; the original five tests are unchanged. Six mutation controls are separate expected assertion failures, not additional passing service tests.

### Actual hosted execution and handover

| Event | Exact API-reported head SHA | GitHub created / updated UTC | Result / artifact |
| --- | --- | --- | --- |
| Issue branch push |79842b32894a9d66cbabcce49d7524c262acad09 |22:38:55Z /22:39:14Z | [48178611868](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48178611868), success |
| Integrated codemod/modernize push |79842b32894a9d66cbabcce49d7524c262acad09 |22:39:56Z /22:40:19Z | [48178783336](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48178783336), success |
| Draft PR event |79842b32894a9d66cbabcce49d7524c262acad09 |22:40:50Z /22:41:08Z | [48178949449](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48178949449), success |

All dates2026-12-08; these event timestamps are not stage effort. Hosted Node22.23.5/npm10.9.9 passed46 tests and six controls. PR checkout may execute a synthetic merge ref; exact-head push evidence remains separate. Complete [integrated log](../.codemod/migrations/legacy-orders-modernization/reports/p3-integrated-hosted-output.txt), [issue log](../.codemod/migrations/legacy-orders-modernization/reports/p3-issue-hosted-output.txt), [PR log](../.codemod/migrations/legacy-orders-modernization/reports/p3-pr-hosted-output.txt) and corresponding run JSON files are preserved. Only hosted runner workspace, home and toolcache paths are replaced with bracketed placeholders; all lines/timestamps retained. No unavailable hosted work is substituted by YAML inspection.

[Draft PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) is the one cumulative migration-to-main review surface, exact head79842b3, deliberately draft pending whole-target verification. [Candidate README](https://github.com/dantasl/codemod-lab-legacy-orders/blob/79842b32894a9d66cbabcce49d7524c262acad09/README.md) and [handover](https://github.com/dantasl/codemod-lab-legacy-orders/blob/79842b32894a9d66cbabcce49d7524c262acad09/docs/HANDOVER.md) describe Node22/build/configuration and fixture-only testing. No merge/main update, deployment, scheduler or finance-data operation occurred.

### Independent phase result and remaining work

Independent P3 verification is **verified**, completed2026-12-08T22:43Z and accepted 2026-12-08T22:44:23+00:00 under standing technical delegation. [Report](../.codemod/migrations/legacy-orders-modernization/reports/phase-3-verification.md) and [complete original sanitized output](../.codemod/migrations/legacy-orders-modernization/reports/p3-independent-output.txt) bind exact candidate79842b3, tests/fixtures/runtime, full local and hosted originals, and all39 restored tracked-file identities. Two independent full CI executions each collected/executed/passed46, failed/errored/cancelled/skipped/pending/unrun/unknown0, plus six existing executing controls per run. Three additional verifier-owned expected controls: epoch timestamp fails intended request-time assertion (1 executed/1 expected fail); real README path-policy failure exits1 before tests; real injected assertion executes47 tests/46 pass/1 expected fail, exits1 before controls. Every probe restored; final clean46/46. No scoped target/contract/required harness findings or unresolved runtime findings; no candidate repair needed. Initial unsupported archive-extraction argument, install without extracted lockfile and helper read in wrong checkout were corrected; originals remain in output, not relabeled as target failures. All required P3 exit criteria reconciled on WORK-031; Phase3 complete. Whole-migration final verification is unrun and required separately. Production finance receipt/scheduler behavior, external secret stores, crash/concurrent-writer guarantees and removal of cached prior-history copies remain unverified for the previously recorded reasons. No duration/effort or percent-complete estimate is made.


## Whole-target verification iteration

Explicit requester scope: whole-target independent checks, repair anything within standing pre-approved scope, update lab report and README. Technical review/acceptance remains delegated; no additional personal approval is requested or inferred. Source remains6068ea38722178b7ddae5ccffa89602c06ec437a. Current accepted integrated candidate840ce044c0fda0b171820d13c7c27fa76859158f is published on codemod/modernize. It differs from accepted P3 runtime candidate79842b3 only in README.md/docs/HANDOVER.md (7 additions/6 deletions); all runtime/check/fixture/dependency/workflow bytes are unchanged. Original phase results retain their actual candidate SHAs and unchanged-implementation compatibility basis; they do not substitute final execution.

### Stage records and approval evidence

| Stage | Start evidence | End evidence | Approval requested / recorded | Produced artifact/checkpoint |
| --- | --- | --- | --- | --- |
| Verify Target — coverage WORK-021 |8e34bc9 checkpoint2026-12-08T19:46:46-03:00 |a5c9934 checkpoint2026-12-08T19:50:23-03:00, map prepared/accepted | Standing POC technical delegation; independent non-author map reviewed by coordinator, G1–G5/S1–S3 explicitly required | [Coverage map](../.codemod/migrations/legacy-orders-modernization/reports/final-behavior-coverage.md), WORK-021 Done |
| Transform — handover-only WORK-034 | WORK-034 recorded2026-12-08T22:48:14+00:00 | Code840ce04 commit2026-12-08T19:48:18-03:00; accepted integration2026-12-08T22:49:56+00:00, documented in a5c9934 | Independent non-author doc review no blockers; accepted under standing authority | README.md6 added/5 deleted; docs/HANDOVER.md1 added/1 deleted; [review](../.codemod/migrations/legacy-orders-modernization/reports/final-handover-doc-review.md) |
| Verify Target — independent WORK-022 |a5c9934 checkpoint2026-12-08T19:50:23-03:00 after map acceptance/all phase gates | Final observations through22:56:54Z; coordinator accepted23:00:59Z | Explicit request/standing technical delegation; independent non-author execution | [Execution child](../.codemod/migrations/legacy-orders-modernization/reports/final-execution.md), WORK-022 Done |
| Verify Target — parent WORK-020 | Substantive synthesis started23:00:59Z after accepted children | Parent accepted 2026-12-08T23:03:23+00:00 after independent synthesis review | Standing technical delegation, independent review no corrections/blockers | [Final report](../.codemod/migrations/legacy-orders-modernization/reports/target-verification.md), WORK-020 Done |

These are recorded events/checkpoint times, not measured effort or estimated stage durations. All15 approved behaviors and their source-line links remain unchanged in earlier catalog section and current approved catalog; no behavior or brief amendment occurred here.

### Required independent execution

[Accepted map](../.codemod/migrations/legacy-orders-modernization/reports/final-behavior-coverage.md) SHA25600f4bb49e723e5cc8c8e14c61756d6bdd538ffaf52636f6b0e0db0c85b73299d binds840ce04, approved catalog bloba18149ff0c1592c93cb514e4ea36c924c934b3c3 and brief blob522efdcdf832c50c977e509a45bf26dc52ac442a. All15 behaviors/fourD/threeDC/V1–V6 map to exact existing assertions plus required verifier-owned G1–G5 integrated journey/dispatch/validation/persistence/CLI probes, and S1–S3 architecture/security/CI/hosted checks. Map acceptance is not target success. Independent whole_target_verifier has task-only context and authored neither implementation nor committed tests. No source execution or golden regeneration is authorized in verification.

Current exact-candidate hosted [push48180485607](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180485607) completed success2026-12-08T22:49:40Z–22:49:55Z; [PR48180495321](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180495321) success22:49:44Z–22:50:02Z, API head840ce04. PR synthetic-merge checkout remains distinct from exact candidate push. These are current hosted executions; original79842b3 runs remain attributed historical evidence. Final local execution, required probes, controls/restoration, findings and synthesis are pending at this intermediate checkpoint. No target pass, repair or migration completion is claimed yet.


### Final execution evidence and exact full output

[Independent execution child](../.codemod/migrations/legacy-orders-modernization/reports/final-execution.md) is now verified/accepted under standing POC technical delegation; [full original sanitized bundle](../.codemod/migrations/legacy-orders-modernization/reports/final-output.txt) preserves all attempts, per-case observations, current hosted original logs, manifests and source code. Exact candidate840ce044c0fda0b171820d13c7c27fa76859158f. Approved catalog and brief unchanged; no source/golden execution.

Node22.23.2/npm10.9.8. Actual commands: `npm ci --ignore-scripts`, `npm run ci:check` (typecheck/build/policy, **`SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test`**, six existing executing controls). Fixture key is generated/unlogged. Supplemental checks use Node's test runner with FINAL_CANDIDATE_ROOT pointing to the isolated exact candidate; independent controls invoke their published source with that disposable root argument. Machine absolute command paths are replaced by declared placeholders in the original bundle. [Supplemental source](../.codemod/migrations/legacy-orders-modernization/reports/final-probes.cjs), [control source](../.codemod/migrations/legacy-orders-modernization/reports/final-controls.cjs), [static source](../.codemod/migrations/legacy-orders-modernization/reports/final-static.py) and [full manifest](../.codemod/migrations/legacy-orders-modernization/reports/final-manifest.json) are reproducible artifacts, not changes to committed target tests.

The complete restored CI output, including the entire requested compiled-target npm-test output, follows verbatim from the original bundle:

```text
CONTROL/RESTORATION UTC 2026-12-08T22:54:14.079392+00:00 COMMAND npm run ci:check

> legacy-orders@1.4.2 ci:check
> node scripts/ci-check.cjs

[check] typecheck

> legacy-orders@1.4.2 typecheck
> tsc -p tsconfig.json --noEmit

[check] build

> legacy-orders@1.4.2 build
> tsc -p tsconfig.json

[check] repository policy

> legacy-orders@1.4.2 check:policy
> node scripts/check-repository-policy.cjs

Bounded tracked-file policy checks passed; not an exhaustive secret/security audit.
[check] target tests
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test (ephemeral fixture key supplied without logging)

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: preserved baseline HTTP sequence via server.js
ok 1 - preserved baseline HTTP sequence via server.js
  ---
  duration_ms: 83.195625
  type: 'test'
  ...
# Subtest: preserved baseline HTTP sequence via dist/server.js
ok 2 - preserved baseline HTTP sequence via dist/server.js
  ---
  duration_ms: 81.865292
  type: 'test'
  ...
# Subtest: validation, exact boundary, no-write rejection and extra fields
ok 3 - validation, exact boundary, no-write rejection and extra fields
  ---
  duration_ms: 86.535416
  type: 'test'
  ...
# Subtest: custom-key precedence, repeated actions, invoiced release and response state
ok 4 - custom-key precedence, repeated actions, invoiced release and response state
  ---
  duration_ms: 70.590375
  type: 'test'
  ...
# Subtest: static asset bytes retained; other paths never expose files
ok 5 - static asset bytes retained; other paths never expose files
  ---
  duration_ms: 74.601125
  type: 'test'
  ...
# Subtest: server.js defaultPaths uses isolated configured data
ok 6 - server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 71.05475
  type: 'test'
  ...
# Subtest: server.js relativeOverrides uses isolated configured data
ok 7 - server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 79.028291
  type: 'test'
  ...
# Subtest: server.js missing/empty key exits before listening; import remains silent
ok 8 - server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 375.726833
  type: 'test'
  ...
# Subtest: dist/server.js defaultPaths uses isolated configured data
ok 9 - dist/server.js defaultPaths uses isolated configured data
  ---
  duration_ms: 73.025084
  type: 'test'
  ...
# Subtest: dist/server.js relativeOverrides uses isolated configured data
ok 10 - dist/server.js relativeOverrides uses isolated configured data
  ---
  duration_ms: 69.075875
  type: 'test'
  ...
# Subtest: dist/server.js missing/empty key exits before listening; import remains silent
ok 11 - dist/server.js missing/empty key exits before listening; import remains silent
  ---
  duration_ms: 359.247459
  type: 'test'
  ...
# Subtest: store failures become bounded JSON500 without a path or accidental write
ok 12 - store failures become bounded JSON500 without a path or accidental write
  ---
  duration_ms: 72.412583
  type: 'test'
  ...
# Subtest: validation is pure on frozen input and rejects finite-value overflow
ok 13 - validation is pure on frozen input and rejects finite-value overflow
  ---
  duration_ms: 0.432959
  type: 'test'
  ...
# Subtest: save error is JSON500, not bad JSON, and performs no write
ok 14 - save error is JSON500, not bad JSON, and performs no write
  ---
  duration_ms: 68.05675
  type: 'test'
  ...
# Subtest: aborted body leaves state unchanged and server responsive
ok 15 - aborted body leaves state unchanged and server responsive
  ---
  duration_ms: 100.119667
  type: 'test'
  ...
# Subtest: static file and directory symlinks cannot expose outside bytes
ok 16 - static file and directory symlinks cannot expose outside bytes
  ---
  duration_ms: 79.776083
  type: 'test'
  ...
# Subtest: CI pipeline stops on each failed stage instead of masking failures
ok 17 - CI pipeline stops on each failed stage instead of masking failures
  ---
  duration_ms: 1.520959
  type: 'test'
  ...
# Subtest: CI pipeline fails closed on spawn error, signal and missing result
ok 18 - CI pipeline fails closed on spawn error, signal and missing result
  ---
  duration_ms: 0.79875
  type: 'test'
  ...
# Subtest: CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key
ok 19 - CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key
  ---
  duration_ms: 0.237417
  type: 'test'
  ...
# Subtest: bounded policy detects injected credential shapes, local paths and tracked env files
ok 20 - bounded policy detects injected credential shapes, local paths and tracked env files
  ---
  duration_ms: 0.674917
  type: 'test'
  ...
# Subtest: money-boundaries via jobs/invoice.js
ok 21 - money-boundaries via jobs/invoice.js
  ---
  duration_ms: 67.39
  type: 'test'
  ...
# Subtest: money-boundaries via dist/jobs/invoice.js
ok 22 - money-boundaries via dist/jobs/invoice.js
  ---
  duration_ms: 71.661666
  type: 'test'
  ...
# Subtest: eligibility-append via jobs/invoice.js
ok 23 - eligibility-append via jobs/invoice.js
  ---
  duration_ms: 63.055292
  type: 'test'
  ...
# Subtest: eligibility-append via dist/jobs/invoice.js
ok 24 - eligibility-append via dist/jobs/invoice.js
  ---
  duration_ms: 61.468708
  type: 'test'
  ...
# Subtest: missing-stores via jobs/invoice.js
ok 25 - missing-stores via jobs/invoice.js
  ---
  duration_ms: 32.94375
  type: 'test'
  ...
# Subtest: missing-stores via dist/jobs/invoice.js
ok 26 - missing-stores via dist/jobs/invoice.js
  ---
  duration_ms: 35.52
  type: 'test'
  ...
# Subtest: default-paths via jobs/invoice.js
ok 27 - default-paths via jobs/invoice.js
  ---
  duration_ms: 37.330625
  type: 'test'
  ...
# Subtest: default-paths via dist/jobs/invoice.js
ok 28 - default-paths via dist/jobs/invoice.js
  ---
  duration_ms: 40.333584
  type: 'test'
  ...
# Subtest: relative-overrides via jobs/invoice.js
ok 29 - relative-overrides via jobs/invoice.js
  ---
  duration_ms: 38.342459
  type: 'test'
  ...
# Subtest: relative-overrides via dist/jobs/invoice.js
ok 30 - relative-overrides via dist/jobs/invoice.js
  ---
  duration_ms: 40.1615
  type: 'test'
  ...
# Subtest: corrupt-orders via jobs/invoice.js
ok 31 - corrupt-orders via jobs/invoice.js
  ---
  duration_ms: 35.814208
  type: 'test'
  ...
# Subtest: corrupt-orders via dist/jobs/invoice.js
ok 32 - corrupt-orders via dist/jobs/invoice.js
  ---
  duration_ms: 37.258625
  type: 'test'
  ...
# Subtest: bad-line-before-save via jobs/invoice.js
ok 33 - bad-line-before-save via jobs/invoice.js
  ---
  duration_ms: 32.998208
  type: 'test'
  ...
# Subtest: bad-line-before-save via dist/jobs/invoice.js
ok 34 - bad-line-before-save via dist/jobs/invoice.js
  ---
  duration_ms: 36.503292
  type: 'test'
  ...
# Subtest: second-save-failure via jobs/invoice.js
ok 35 - second-save-failure via jobs/invoice.js
  ---
  duration_ms: 36.831125
  type: 'test'
  ...
# Subtest: second-save-failure via dist/jobs/invoice.js
ok 36 - second-save-failure via dist/jobs/invoice.js
  ---
  duration_ms: 31.750667
  type: 'test'
  ...
# Subtest: non-finite-legacy via jobs/invoice.js
ok 37 - non-finite-legacy via jobs/invoice.js
  ---
  duration_ms: 36.08875
  type: 'test'
  ...
# Subtest: non-finite-legacy via dist/jobs/invoice.js
ok 38 - non-finite-legacy via dist/jobs/invoice.js
  ---
  duration_ms: 37.5035
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: jobs/invoice.js
ok 39 - import has no CLI or storage side effects: jobs/invoice.js
  ---
  duration_ms: 37.018208
  type: 'test'
  ...
# Subtest: import has no CLI or storage side effects: dist/jobs/invoice.js
ok 40 - import has no CLI or storage side effects: dist/jobs/invoice.js
  ---
  duration_ms: 37.406042
  type: 'test'
  ...
# Subtest: nextId retains source floor and permissive parsing
ok 41 - nextId retains source floor and permissive parsing
  ---
  duration_ms: 0.430292
  type: 'test'
  ...
# Subtest: places an order as open, not held, not invoiced
ok 42 - places an order as open, not held, not invoiced
  ---
  duration_ms: 111.951542
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 43 - hold and release require the API key
  ---
  duration_ms: 2.590666
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 44 - invoice job skips held orders until released
  ---
  duration_ms: 67.284333
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 45 - invoice totals match finance rules
  ---
  duration_ms: 0.448959
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 46 - an invoiced order cannot be put on hold
  ---
  duration_ms: 4.4465
  type: 'test'
  ...
1..46
# tests 46
# suites 0
# pass 46
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1796.465417
[check] API assertion controls
Expected control: executing health-status regression rejected by baseline API comparison.
Expected control: executing whitespace-validation regression rejected by target-policy assertion.
[check] invoice assertion controls
Expected control: executable 9% tax mutation rejected by exact-output comparison.
Expected control: successful CLI stderr mutation rejected by exact-output comparison.
Expected control: ignored ORDERS_DB override rejected by exact-output comparison.
Expected control: cwd-relative default rejected by exact-output comparison.
All required check stages passed. No deployment performed.
EXIT 0 END 2026-12-08T22:54:18.708622+00:00
```

### Final counts, controls, findings and repairs

| Actual run | Collected/executed | Passed | Failed | Disposition |
| --- | --- | --- | --- | --- |
| Initial sandbox committed suite22:50:46–22:50:54Z |46 |28 |18 | EPERM readiness/network attempt preserved; authorized retry below establishes actual target result |
| Initial sandbox supplement22:52:22–22:52:23Z |11 |4 |7 | Network setup failures preserved; no target defect inferred |
| Authorized full target CI22:52:45–22:52:50Z |46 |46 |0 | All six existing controls also pass |
| Restored full target CI22:54:14–22:54:18Z |46 |46 |0 | All six existing controls also pass |
| Final complete supplemental suite22:55:46–22:55:50Z |12 |12 |0 | Exact final source includes repeated-action persistence spy |
| Unique required test groups |58 |58 |0 | Final errored/cancelled/skipped/pending/unknown/required-unrun0; repeated executions not added to unique count |

Supplemental coverage closes G1–G5: exact shared API→hold→job→release→rerun bytes through both root/compiled pairings; duplicate reads/ID scan/error ordering; UTF8 body-byte and finite/pure validation; explicit load/save/failure sequence/serialization; real npm/start/invoice/import/config/shutdown paths; repeated actions each save orders and never invoices. Twelve observed groups and exact assertions appear individually in the execution child. Temporary actual-startup tests constrain native listen host to loopback using a disclosed verifier-only adapter, while candidate port/key/startup behavior is retained; no app file changed. Final serialized39/39 tracked files match accepted Git objects; removed scratch dist and clean rebuild22:56:04–22:56:05Z reproduces all six compiled hashes. Actual final child evidence bundle assembled22:56:54Z; no effort estimate inferred.

All five new verifier-owned controls were effective: strict discount boundary, rounded tax-base regression, old valid timestamp, ignored held eligibility, and actual test-failure propagation. Four execute the app successfully then fail the intended assertion; fifth executes real CI with47 tests/46 pass/1 intended assertion fail and exit1 after passing build/policy, before later control stages. Restored same checks pass. Six existing controls remain distinct author-owned checks executed anew; they are not extra ordinary tests. Full failing-control output retained rather than suppressed.

**Target findings0; unresolved required contract/harness/runtime findings0; application repairs0.** Initial EPERM setup attempts were resolved by authorized sandbox escalation. Early concurrent manifest sampling overlapped deliberate scratch test mutation and correctly found that temporary change; final serialized sampling after mutation restoration passed. Verifier-only documentation check initially required literal `concurrency` while handover says `concurrent-writer`; check corrected for equivalent meaning and passed. These two observations are verifier-harness corrections, not target repairs or approved-expectation changes. Original diagnostics remain in the bundle. No fixture or invoice expectation was weakened. Earlier P1/P2 findings/repairs remain preserved in their historical iterations.

### Security, configuration and CI — final quoted evidence

[Independent execution child](../.codemod/migrations/legacy-orders-modernization/reports/final-execution.md) states:

> No runtime/pipeline key literal/fallback; generated fixture keys are not logged; tracked .env.example empty.

> API500/error/auth/static checks disclose no stack/path/key. Harness/static/seeds exactly equal fixed baseline Git objects.

> Fresh read-only npm audit returned0 vulnerabilities across77 dependencies; bounded registry advisory result, not exhaustive security proof.

> Actual failed-test pipeline control proves failure propagation beyond regex/mock tests.

> A static documentation assertion initially required literal word concurrency although HANDOVER says concurrent-writer; verifier-only check was corrected to accept equivalent documented meaning and passed.

Current hosted push48180485607 exact checkout840ce04 completed46/46 plus6 controls on Node22.23.5/npm10.9.9 with read-only permission; complete original log and metadata retained. PR48180495321 is successful but separately attributed. Branch protection API still returned404 `Branch not protected`; no settings changed. The accepted policy allows the fixed demo literal only inside the byte-unchanged original parity harness, never runtime/pipeline fallback. External secret stores and arbitrary secret formats were not audited.

### Synthesis and separately owned limits

[Parent target verification](../.codemod/migrations/legacy-orders-modernization/reports/target-verification.md) reconciles every one of15 approved behaviors and V1–V6/verification-owned intent/brief criteria to met, precise case/source evidence and acceptance owner. Parent independent synthesis review is accepted 2026-12-08T23:03:23+00:00 after [review](../.codemod/migrations/legacy-orders-modernization/reports/final-synthesis-review.md) found no required corrections or blockers; WORK-020 Done/verified. Reviewed parent SHA256cc4f5d0e4f201e6d00315e701800cd205e0dc84d75c9db74813c2abada20c208, subsequently updated only acceptance/readiness metadata. Child execution and native technical acceptance remain distinct. Historical source description and approvals remain unchanged, no scope change or new approval inferred.

Whole-target conformance is distinct from exhaustive source parity or live finance continuity. External scheduler/finance receipt/consumers, secret-store audit, production crash/concurrent-writer improvement and historical privacy cache removal remain unverified/outside scope on the accepted basis. Earlier preflight WORK-002/007 and migration-wide lifecycle reconciliation remain separately owned; this final-verification stage has not relabeled those records complete. No main merge, production data/schedule change, deployment or broader migration-completion claim. No elapsed-work, cost or percent-complete estimate is made.

### Accepted final result and review handoff

2026-12-08T23:04:23+00:00 — Whole-target verification accepted under standing technical delegation after independent synthesis review with no corrections/blockers. WORK-020/021/022 are Done, candidate840ce044c0fda0b171820d13c7c27fa76859158f, all required58 groups and11 unique controls complete. Transform re-read current head/remote/checks, marked [PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) ready for review and verified isDraft:false; [readiness evidence](../.codemod/migrations/legacy-orders-modernization/reports/final-pr-readiness.json). Main remains6068ea38722178b7ddae5ccffa89602c06ec437a. No merge, deploy or schedule change; migration-wide lifecycle remains separately owned. This final update supersedes this iteration's earlier explicitly intermediate pending status, while preserving original stage events and results.

## Later repository presentation update

2026-12-08T23:28:04+00:00 — Requester asked for updated GitHub descriptions/topics and a main README explaining the preserved unmerged stages, then explicitly confirmed main updates. Main881ab0dad753ff06908f9a5809d7dea991b96d01 changes README only (68 added/23 deleted); target84861e63d7946ecbf3411920c48a148e60bf5f8d changes README only over verified840ce04 (58 added/38 deleted). Both contain identical branch/evidence/quickstart guide. The original source remains6068ea38722178b7ddae5ccffa89602c06ec437a; application migration remains unmerged. No new implementation phase or58-group independent rerun is claimed. Hosted push48186661187 on84861e6 passes46 committed tests and six controls; [run/log evidence](../.codemod/migrations/legacy-orders-modernization/reports/presentation-run.json) recorded separately from final verification. Static validation found23 existing repository ref/file/compare links, no private path identifiers, identical guide bytes, and a clean main/target merge tree equal to target. GitHub description, report homepage and10 topics updated; rendered public page inspected using computer use. Initial direct-publication approval rejection was resolved by requester's explicit main authorization. Current README clarifies phase branches are already incorporated into the cumulative target, and records branch is evidence rather than runnable target. Native migration lifecycle/technical outcomes unchanged.

## Run closeout

2026-12-08T23:35:27+00:00 — Explicit user instruction: reconcile remaining preflight/CodeMod records and close this run, keeping PR#1 unmerged and preserving phase branches. Native migration lifecycle now **Completed**, accepted repository-local POC scope only. Complete inventory34 records:34 Done,0 unfinished,0 pending human action. No new behavior approval, contract change or broader production claim.

| Closeout item | Recorded result/time | Owner/evidence |
| --- | --- | --- |
| Workflow access refresh | passed2026-12-08T23:32:05Z; current skill/provider/store/API access and substantive record write/readback | WORK-003 |
| Deferred toolchain resolution | Node22.23.2/npm10.9.8, fresh exact84861e6 install/typecheck/build/module probe;23:32:09.037–23:32:12.095Z, all commands exit0 | WORK-007 Done; [complete readiness output](../.codemod/migrations/legacy-orders-modernization/reports/closeout-readiness-output.txt) |
| Eight-check parent reconciliation |7 passed/1 not applicable, no required deferred/blocked/unrun part; accepted2026-12-08T23:33:55+00:00 | WORK-002 Done; historical failed/deferred statements retained under historical headings |
| Stale acceptance/status fields | Cleared WORK-001 User required marker, reconciled WORK-016 approval prose and current environment summary with existing saved approvals/results | Existing requester acceptance/standing delegation; catalog/brief bytes unchanged |
| Completion decision | All current accepted intent/brief criteria reconciled;34/34 native Done and dependency endpoints resolved; Completed 2026-12-08T23:35:27+00:00 | [Existing final report — workflow closeout](../.codemod/migrations/legacy-orders-modernization/reports/target-verification.md#workflow-closeout-reconciliation), no separate completion report |
| Preservation | PR#1 state open/merged:false/ready; main881ab0d/target84861e6 and phase d709c01/4b921e6/79842b3 unchanged | [Read-only repository state](../.codemod/migrations/legacy-orders-modernization/reports/closeout-repository-state.json) |

Fresh readiness commands: Node/npm version checks, `npm ci --ignore-scripts`, `npm run typecheck`, `npm run build`, and a direct module probe asserting Node22/TS5.9.3/Express5.3.0, invoiceFor1000.33→950.31/76.03/1026.34 and exported HTTP listen/start functions. No HTTP listener or invoice run started. All writes confined to disposable build scratch and these Git records. Source5/5 execution and final58-group campaign were reused from their actual recorded runs on fixed6068ea3 and verified840ce04, not repeated or relabeled; current84861e6 differs only in README. No CI/security scan or external review was triggered for readiness closeout; prior current-target CI is attributed separately. Event times are recorded boundaries, not an effort/cost estimate.

The original operational limits remain: production scheduler/finance receipt/secret stores and stronger crash/concurrent-writer guarantees are not established; external cached-history removal remains unverified. Those are outside accepted repository-local scope and do not become false passing external checks. Completing the run does not merge PR#1, remove a phase branch, deploy or change a production schedule.
