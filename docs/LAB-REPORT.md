# CodeMod lab report — legacy-orders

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
