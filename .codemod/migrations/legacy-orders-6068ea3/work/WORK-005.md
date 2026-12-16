# Detect the stack — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-005 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md), [WORK-004](WORK-004.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/detect-the-stack.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-005](WORK-005.md), parent [WORK-002](WORK-002.md).

## Scope

Inventory all tracked baseline files.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Group files by type including hidden files.
2. Read manifests, pipeline, configuration and entry points.

## Required evidence

- Counts, shares, dependencies, configured versions and exclusions.

## Result

**Outcome:** passed

2026-12-16T02:17:28Z · Local macOS arm64 · checkout root. git ls-tree -r --name-only at the pin, grouped by extension, and git show for entry points, config, README and CI. Durations unmeasured.

14 regular files. JavaScript 5 (35.7%, four runtime plus one test), JSON 3 (21.4%, package and two stores), Markdown 3 (21.4%), HTML, Jenkinsfile and .gitignore one each (7.1% each). No vendor, generated tree, submodules or unreadable files. Git metadata and subsequent migration records excluded.

[package.json](../../../../package.json) lines 5–13 defines private CommonJS legacy-orders 1.4.2 with npm scripts and Node >=6. Built-in http, fs, url and path. No framework, package dependencies, build or lockfile. README line 17 requests Node 18+, Jenkinsfile line 3 selects 8.9.4, [local test](WORK-007.md) used 22.23.2. Configuration in config.js and lib/store.js. Static HTML in public. No target code in pin.

## Activity

- 2026-12-15 · Codex · Confirmed the runtime split and dependency-free scope against the manifest.
