# Check source completeness

| Field | Value |
| --- | --- |
| ID | WORK-008 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/source-completeness.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Check required source/build inputs across the full recorded boundary.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Inspect imports, shared configuration/build inputs, submodules and large-file placeholders.
2. Locate generated source, schemas/data definitions/storage mappings, runtime/deployment descriptors and schedules.
3. Identify private/binary/unavailable inputs, separating intentional external inputs from missing requirements.
4. Record coverage and what each gap blocks; do not generate replacements or widen scope.

## Required evidence

- Available/missing/generated/external inputs with coverage.
- Downstream effects and ownership/boundary gaps routed to initialize.

## Result

**Outcome:** passed

**Checked:** 2026-12-08T21:06:37Z (UTC). Inspected the full tracked baseline at `6068ea38722178b7ddae5ccffa89602c06ec437a` and all 14 tracked paths.

- The runtime imports (`server.js` → `config.js`, `lib/store.js`; `jobs/invoice.js` → `config.js`, `lib/store.js`; store → Node `fs`/`path`) resolve within tracked files or Node built-ins.
- Both JSON data files are present. Package scripts and Jenkinsfile are present. No submodules, lockfile, LFS pointer, or tracked binary input was identified.
- Invoice scheduling is described only by a 02:00 cron comment in `jobs/invoice.js`; no scheduler/deployment schedule definition is present in the repo. Jenkins deploy host and production data/config are external and unavailable here. These are ownership/environment gaps, not missing repository source.
- No generated source or schemas are declared. Assessment must confirm external schedule/deploy ownership before changing job packaging.
