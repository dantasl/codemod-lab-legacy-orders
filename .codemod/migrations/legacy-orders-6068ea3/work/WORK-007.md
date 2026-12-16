# Build toolchain — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-007 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/build-toolchain.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-007](WORK-007.md), parent [WORK-002](WORK-002.md).

## Scope

Capture the legacy test baseline and check target prerequisites.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Confirm source access, review scripts, Jenkins and test isolation.
2. Run npm test under Node 22 in a clean disposable export with a timeout.
3. Check target package availability and browser relevance.

## Required evidence

- Command, timing, exit, test names and counts, startup coverage and target limits.

## Result

**Outcome:** passed · [P2 refresh](#activity)

**Original preflight, before target setup.** Local macOS arm64, Node v22.23.2 and npm 10.9.8 using the [saved activation](../reports/execution-environment.md). Baseline SHA and boundary above. Repository inspection from checkout root. Execution in disposable `git archive` exports of that SHA with isolated HOME, TMPDIR, offline npm and project-default commands. Only local HTTP during the suite. No application edits.

| Part | Outcome | Evidence |
| --- | --- | --- |
| Restore and build | not_applicable | [package.json](../../../../package.json) has no dependencies or build step. No lockfile, generator, feed, wrapper or service to restore. All five JS files passed node --check. |
| API startup, CLI and suite | passed | `npm test` → `node --test`, 25 s limit. The harness waits for /health, makes HTTP requests and invokes the job twice on isolated JSON. 5 passed, 0 failed, 0 skipped. TAP below. |
| Target | blocked | Node 22 and npm run locally. At 02:16:57Z require.resolve for typescript and express returned MODULE_NOT_FOUND and [tsc was absent](WORK-006.md). The pin has no target manifest. Build settings and validator remain open. No target build/test established. Route setup to Initialize. |
| Browser | not_applicable | No UI automation or visual contract requested. |
| CI | limited | [Jenkinsfile](../../../../Jenkinsfile) lines 2–10 uses Node 8.9.4, npm install, masks test failure and includes deployment. No CI history or hosted jobs inspected under the local-only scope. No deployment. |

### Legacy baseline

Initial 2026-12-16T02:17:07Z sandbox attempt exited 1 in 5.405 s. The shared setup hook timed out on server startup. A separate Node listen probe returned EPERM. No test assertion ran in that attempt. The local retry with permission to listen used the same procedure and a fresh export. Compared all 14 file hashes with Git before running and checked again after. Harness source at [test/parity.test.js](../../../../test/parity.test.js) lines 12–95. Full successful output and final fixture invoices follow. The printed closing bracket ends the JSON without a trailing newline.

```text
14 blobs verified, 5 syntax checks passed 2026-12-16T02:17:23.963809+00:00

> legacy-orders@1.4.2 test
> node --test

TAP version 13
# Subtest: places an order as open, not held, not invoiced
ok 1 - places an order as open, not held, not invoiced
  ---
  duration_ms: 119.083083
  type: 'test'
  ...
# Subtest: hold and release require the API key
ok 2 - hold and release require the API key
  ---
  duration_ms: 3.391583
  type: 'test'
  ...
# Subtest: invoice job skips held orders until released
ok 3 - invoice job skips held orders until released
  ---
  duration_ms: 95.101667
  type: 'test'
  ...
# Subtest: invoice totals match finance rules
ok 4 - invoice totals match finance rules
  ---
  duration_ms: 1.525875
  type: 'test'
  ...
# Subtest: an invoiced order cannot be put on hold
ok 5 - an invoiced order cannot be put on hold
  ---
  duration_ms: 4.493041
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
# duration_ms 299.604833

exit 0 elapsed 0.48
Source files unchanged: True
Invoice bytes 191 SHA256 16a8d6c6f773ddf14ce5565ccc415e50d47c5e3291e48978569e1afb93289ee1
[
  {
    "orderId": "ORD-1001",
    "subtotal": 59.97,
    "tax": 4.8,
    "total": 64.77
  },
  {
    "orderId": "ORD-1002",
    "subtotal": 1140,
    "tax": 91.2,
    "total": 1231.2
  }
]
```

### Extra legacy CLI observation

Separate from the five tests. From another fresh export copy [the two sample orders](../../../../data/orders.json) to a temporary ORDERS_DB. Set both holds false and each quantity to 1. Set prices to 1000 and 1000.01 respectively. Start INVOICES_DB at `[]`. Run `npm run invoice --silent` twice against those files with an 8 s limit per run. [Line 10](../../../../jobs/invoice.js) establishes the strict threshold. No target comparison has run.

```text
2026-12-16T02:17:39.135480+00:00
run 1 exit 0 seconds 0.154 stdout 'invoiced 2 orders\n' stderr ''
invoiced flags [True, True]
invoice SHA256 42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34
[
  {
    "orderId": "ORD-1001",
    "subtotal": 1000,
    "tax": 80,
    "total": 1080
  },
  {
    "orderId": "ORD-1002",
    "subtotal": 950.01,
    "tax": 76,
    "total": 1026.01
  }
]
run 2 exit 0 seconds 0.139 stdout 'invoiced 0 orders\n' stderr ''
invoiced flags [True, True]
invoice SHA256 42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34
```

## Activity

- 2026-12-15 · Codex · Captured an unchanged 5/5 baseline and a separate discount and rerun example. Target tooling is still unavailable locally.

- 2026-12-15 · Codex · Scoped P1 refresh, 2026-12-16T02:32:22Z to 02:32:23Z. Local macOS arm64 with Node 22.23.2 and npm 10.9.8. Initial sandbox metadata lookup returned ENOTCACHED. With local cache access, npm install --offline --ignore-scripts --no-audit --no-fund --save-dev --save-exact typescript@5.9.3 @types/node@22.20.7 installed three packages in disposable scratch space. tsc --strict --module Node16 --target ES2022 --outDir build check.ts succeeded. node --test build/check.js asserted runtime major 22, 1/1 passed, 51.017125 ms, no skips. P1 compiler and test capability verified. Express 5 remains outside P1 and blocked for P2. The approved brief splits the prerequisite by capability. [P1 readiness](WORK-027.md) owns this result.

- 2026-12-15 · Codex · 02:39:34–36 UTC on Dec 16. [Commands and output](../evidence/p2/capability.txt). Disposable offline install, strict TypeScript compile, Express 5 startup, loopback HTTP 200 and JSON assertion passed, exit 0. Node 22.23.2 and npm 10.9.8. Reviewed against P2 entry. Supersedes the earlier target block.
