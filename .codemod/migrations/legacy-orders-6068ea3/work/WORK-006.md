# Analysis tooling — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-006 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/analysis-tooling.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-006](WORK-006.md), parent [WORK-002](WORK-002.md).

## Scope

Check local JavaScript and TypeScript analysis capabilities.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Activate Node 22 and locate saved tools.
2. Inspect version and help where present. Distinguish manual coverage and missing modes.

## Required evidence

- Versions, paths, coverage and setup gaps.

## Result

**Outcome:** passed for agreed coverage · optional analysis modes unavailable

**Initial observation before the local compiler was installed**

2026-12-16T02:16:46Z · Local macOS arm64 · checkout root · timings unmeasured.

Activated the [saved Node 22 path](../reports/execution-environment.md). command -v found no CodeGraph (index), ast-grep (structural search), jscpd (clone analysis), scc or cloc (language-aware counts), Lizard (complexity) or tsc. Paths, versions and help unavailable for each. Automated analysis unavailable. Refer missing tools to Initialize before relying on their results.

Git 2.54.0 at /usr/bin/git supports grep and ls-tree per git help -a. /usr/bin/wc is available for physical lines. Node v22.23.2 from the configured bin directory exposes --check and --test. Direct source and configuration review covers the small JavaScript sample. No scanner or TypeScript analysis claims.

## Activity

- 2026-12-15 · Codex · Continue with direct inspection. Automated modes await tooling setup.

- 2026-12-15 · Codex · Refreshed 02:46:06–07Z Dec 16 on 5092765 in the implementation worktree. Node 22.23.2. ./node_modules/.bin/tsc --version reported 5.9.3. Its help lists project and noEmit. ./node_modules/.bin/tsc --noEmit --project tsconfig.json passed with exit 0. command -v for codegraph, ast-grep, jscpd, scc, cloc and lizard still found none. The [approved brief](../reports/migration-brief.md#open-decisions-and-prerequisites) identifies these modes as optional. The [accepted direct analysis](WORK-011.md) and [source map](WORK-010.md) cover the pinned sample. No metric or automated scan result claimed.
