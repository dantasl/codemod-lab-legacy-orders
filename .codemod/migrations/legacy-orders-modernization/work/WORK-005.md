# Detect the source stack

| Field | Value |
| --- | --- |
| ID | WORK-005 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/detect-the-stack.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Inventory languages, manifests, frameworks, dependencies, configured versions, build/package tools, CI, deployment and hidden configuration across the full boundary.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Inspect the recorded baseline including supporting code.
2. Identify languages, representative files, dependencies and configured versions from manifests/locks.
3. Record build, generators, Jenkins/CI, deployment and configuration paths without secret values.
4. Count files and approximate language/type shares; exclude Git/caches/build output, distinguish generated/vendor content and note exclusions.

## Required evidence

- Repository-relative inventory with citations.
- Counts/shares, exclusions and coverage; configured versus installed versions separated.

## Result

**Outcome:** passed

**Checked:** 2026-12-08T21:06:37Z (UTC). **Baseline:** `main` at `6068ea38722178b7ddae5ccffa89602c06ec437a`; full tracked boundary; 14 tracked files, excluding Git metadata and the two untracked CodeMod directories.

- Inventory: JavaScript 5 (35.7%); JSON 3 (21.4%); Markdown 3 (21.4%); HTML 1 (7.1%); extensionless 2 (14.3%, `.gitignore` and `Jenkinsfile`). Counts are file-type shares, not LOC.
- Runtime/application: CommonJS JavaScript; Node built-in HTTP server and file-backed JSON stores. Entry points `server.js`, `jobs/invoice.js`; helpers `config.js`, `lib/store.js`; parity harness `test/parity.test.js`; admin page `public/admin.html`; data `data/orders.json`, `data/invoices.json`.
- `package.json` declares no dependencies, scripts `start`, `invoice`, `test`, and engines Node >=6. README says Node 18+. Jenkinsfile selects Node 8.9.4; there is no lockfile or `.github/workflows` tree. This is source evidence only: current runtime and configured requirements differ.
- Jenkinsfile contains install, test (with failures ignored), and deploy over SSH/SCP. No generator or compiled source is declared. Configuration is in `config.js` (port, API key placeholder, tax rate), with JSON storage paths overridable through environment variables.
- **Coverage:** all tracked files in the recorded baseline; no vendored/generated trees identified. File counts come from `git ls-tree`; configured versions are kept distinct from installed local versions.
