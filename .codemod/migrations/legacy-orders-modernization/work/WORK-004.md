# Check source access

| Field | Value |
| --- | --- |
| ID | WORK-004 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/source-access.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Verify actual Local task context and access to source main baseline and full boundary without changing source.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Compare actual host, directory and Git root to Local environment.
2. Verify source remote, main, full SHA and boundary in active checkout.
3. Record working-tree changes separately; preserve untracked codemod-package/ and openai-codemod/.
4. Report shallow history and remote reads actually performed; do not fetch or advance baseline.

## Required evidence

- Actual host/path/root, remote/ref/SHA and boundary.
- Working tree versus baseline, plus remote-read limits.

## Result

**Outcome:** passed

**Checked:** 2026-12-08T21:06:37Z (UTC). **Environment:** local macOS host; source checkout `[source checkout]`.

- Git root and `pwd` resolve to the requested `legacy-orders` checkout; active branch is `codemod/modernize`.
- Configured `origin` URL matches the migration record. Local `main`, `origin/main`, and `HEAD` all resolve to `6068ea38722178b7ddae5ccffa89602c06ec437a`; `git cat-file` confirms the commit exists. Boundary is the full repository (`.`). Repository is not shallow.
- Working tree has no tracked changes. It contains the pre-existing untracked `codemod-package/` and `openai-codemod/`; both were preserved.
- No fetch or live remote read was performed. Remote URL evidence is local Git configuration only. Check duration not measured.

**Review:** Access is sufficient for local baseline checks. Live remote state is outside this result.
