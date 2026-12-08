# Assess security

| Field | Value |
| --- | --- |
| ID | WORK-015 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/security.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Assess existing and target security implications, including API auth, config/secrets, input, storage, dependencies and CI.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Review applicable existing scans and scope/revision/date.
2. Inspect trust boundaries, auth, inputs/outputs, storage, config and CI; separate existing weaknesses, target risks and gaps.
3. Verify material claims from official sources; redact credential evidence and never inventory raw secrets.
4. Do not launch an unrequested scan or fix source.

## Required evidence

- Source-backed risks with uncertainty and affected boundary.
- Redacted evidence, coverage limits and open decisions.

## Result

**Outcome:** limited

**Analysis time:** 2026-12-08T21:16:45Z (UTC; source inspection checkpoint).
**Source:** https://github.com/dantasl/codemod-lab-legacy-orders.git, `main` baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, boundary `.`.
**Method:** bounded source review of server, configuration, persistence, invoice job, package manifest, Jenkins pipeline and parity harness; reviewed accepted intent and WORK-004/005/006/007/008/009. Source checkout HEAD matches the baseline; `git diff <baseline> -- server.js config.js lib/store.js jobs/invoice.js Jenkinsfile package.json test/parity.test.js` returned no changes. No analysis/scanning CLI was used. Discovery found no connected security scanner tool. No matching scan report was supplied.

### Existing weaknesses and configuration observations

| ID | Evidence and observation | Risk or uncertainty | Migration implication; repair status |
| --- | --- | --- | --- |
| SEC-01 | `server.js:32-34` decodes the request-derived static suffix, joins it beneath `public`, and reads the resulting path without a containment check. | Candidate file-read escape through parent segments: source permits normalized paths outside the intended static root. No exploit request was run; actual exposure depends on routing/proxy normalization, process filesystem permissions and deployed files. | Restrict static serving to its root or an explicit asset allowlist; propose behavior changes for approval because `/static/*` treatment is still open. Not repaired. |
| SEC-02 | `server.js:14-18` appends request chunks without an application byte limit; `server.js:53-56` accepts `customer` and `lines` without schema/type checks; `jobs/invoice.js:9` assumes `lines.forEach`, and `jobs/invoice.js:5-16` performs arithmetic without validating numeric domain. | Large bodies can consume memory; malformed persisted order shapes can cause job failure or unsuitable invoice values. This follows control/data flow; limits from an external proxy and real request/data distributions are unknown. | Define approved validation and size/error contracts. Validate customer/line shape and numeric domain without changing finance rounding/order rules. Existing parity coverage does not test these inputs. Not repaired. |
| SEC-03 | `config.js:4` stores the API-key value in source, `Jenkinsfile:4` repeats a demo API-key value, and `test/parity.test.js:14` has a demo fallback. The literal explicitly identifies itself as demo-only. `config.js:3-5` reads only the port from the environment, not the API key. | This is evidence of a hardcoded credential pattern, not proof of a leaked live secret. Supplying `API_KEY` to the process currently does not change the application key. No external secret store or history-wide secret scan was inspected. | Use runtime-supplied key configuration with no production fallback; use an explicitly isolated test fixture. Preserve the `x-api-key` contract. Rotation is necessary only if an actual exposed credential is identified; none was established here. Not repaired. |
| SEC-04 | `server.js:48-64,71` permits order listing, creation and individual reads without an authentication branch; `server.js:73-78` requires the key only for hold/release. | Data access/control scope is limited to these observed checks. Whether public read/create is intended depends on deployment boundaries and caller contracts, which are unknown. | Do not silently add API-wide authentication under modernization. Record the current boundary for behavior approval and separately resolve any requested access change. Not repaired; contractual decision open. |
| SEC-05 | `lib/store.js:7-12` directly parses and overwrites JSON files; `jobs/invoice.js:21-32` loads both stores and saves orders before invoices, without a transaction, lock, or recovery step. | A failure between saves can mark orders invoiced without persisting their invoices; overlapping API/job or multiple job processes can overwrite changes. Crash/overlap behavior was not exercised. This is a source-level integrity risk to finance, not evidence that corruption has occurred. | Retain file-backed persistence unless a broader change is agreed, but define supported concurrency and recovery guarantees before implementation. Protect fixture isolation and exact invoice output. Not repaired. |
| SEC-06 | `Jenkinsfile:3` selects Node 8.9.4; `package.json:11` allows Node >=6, while README documents Node 18+. `Jenkinsfile:7` runs `npm test || true`; `Jenkinsfile:9-10` deploys on `master` using SCP/SSH and PM2. | Test failures are deliberately converted to successful shell status. Repository evidence does not establish runner/deploy permissions, host-key verification settings, live pipeline execution, or whether this deploy path is active. No specific CVE or support-lifecycle assertion is made. | Replace Jenkins with a Node 22 workflow that fails on failed checks. Treat deployment as outside current authorization and confirm any operational replacement separately. Not repaired. |
| SEC-07 | `package.json` declares no third-party dependencies; WORK-005 records no lockfile and no GitHub Actions workflow at the baseline. | Absence of declared dependencies does not establish security of Node, tools, OS or external deployment components. No dependency/advisory scan was run. | The target framework, TypeScript and validation packages introduce dependencies to review and lock in the brief/implementation. No target dependency security result exists yet. Not repaired; target review deferred. |

### Target-direction risks and recommendations

- Framework routing, body parsing, validation defaults and error handling may alter existing HTTP behavior. Select and configure Fastify or Express 5 against approved contract cases; security-related changes to accepted/rejected inputs and error responses need explicit review.
- Replacing the placeholder key requires a defined missing-configuration failure and a deliberate test configuration. Do not put real application keys in a workflow file or logs.
- The GitHub Actions workflow should use the minimum required token permissions and credentials. A build/test workflow does not require production deployment access. This is a recommendation, not an already approved workflow design.
- Preserve line rounding, discount threshold, tax arithmetic, invoice ordering and eligibility while addressing malformed input. Security hardening does not itself authorize changing finance results.

### Official documentation checks

- Node documents that `path.join()` normalizes the joined path and normalization resolves parent segments. That supports SEC-01's source-level containment concern; it is not exploit verification. [Node path documentation](https://nodejs.org/api/path.html#pathjoinpaths)
- Node 22 documents `writeFileSync`'s default write flag and that the write flag truncates an existing file. Combined with the application's two separate writes, this supports the persistence analysis; it does not demonstrate a real crash or race. [Node 22 filesystem documentation](https://nodejs.org/docs/latest-v22.x/api/fs.html#fswritefilesyncfile-data-options)
- GitHub recommends minimum token permissions and keeping sensitive values outside plaintext workflow files. These support the proposed target workflow practices. [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use)

No severity, CWE, CVE or affected-version claim is assigned. The official Node path page returned v26 documentation; a direct Node 22 path-page request was unavailable, so it is cited only for documented path semantics rather than target-version execution proof.

### Coverage limits and next actions

No scanner coverage, real-secret inventory, production attack surface test, proxy configuration, filesystem permission audit, external CI runner review, scheduler inspection, deployment-host review or finance ingestion review is claimed. The authenticated GitHub evidence in WORK-007 establishes zero Actions runs and restored access, not production security.

The existing five parity tests passed on Node 22.23.2 per WORK-007, but do not cover static path handling, request size/type rejection, missing key configuration, malformed persisted data, crash recovery, or concurrency. This review did not rerun them.

All findings remain unrepaired. Source review is ready for review with the above limitations. Behavior extraction must distinguish intended observable contracts from unsafe incidental behavior; the brief must propose concrete validation/configuration/CI changes and their verification evidence. Assessment does not authorize implementation or establish that the service is secure.


## Activity

- 2026-12-08 — Codex: Investigation saved for requester review. Completion authority for assessment work is Open in accepted intent. Accept or request corrections to this result before Done. No behavior or brief approval is implied.

- 2026-12-08T21:25:01+00:00 — Requester (recorded by Codex): “I accept the four investigations. Continue with the assessment synthesis, and update the lab report and README on the codemod branch.” Accepted current WORK-012–015 results as saved in f203910; findings remain limited and unrepaired. This acceptance does not approve a behavior catalog or brief.
