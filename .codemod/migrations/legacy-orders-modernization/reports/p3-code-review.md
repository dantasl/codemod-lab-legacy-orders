# P3 independent code review

## Decision and identity

No blocking findings; no required repair identified in the reviewed P3 change.

Reviewed candidate `79842b32894a9d66cbabcce49d7524c262acad09` against base `4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c`. This reviewer did not author the candidate and made no candidate changes or publication. The accepted migration brief and approved behavior catalog were read, with particular attention to V6, BEH-ci-001, P3 exit criteria, invoice exactness and unchanged API/CLI contracts. This is a bounded code review, not independent phase acceptance or whole-migration verification.

## CI safety and failure propagation

- `.github/workflows/ci.yml:3` scopes execution to pushes on main/codemod branches and pull requests into main. It uses no privileged pull-request trigger, schedule, secret context or deployment command. Its sole job has a ten-minute timeout.
- `.github/workflows/ci.yml:7` grants contents:read; unspecified token permissions are absent. Checkout disables persisted credentials, setup-node reads Node22 from `.nvmrc`, package-manager caching is disabled, and installation uses the committed lockfile with lifecycle scripts disabled.
- `.github/workflows/ci.yml:15` and `:19` pin official actions to full commit SHAs. The exact commits match the linked official release references: [checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1), [checkout commit](https://github.com/actions/checkout/commit/3d3c42e5aac5ba805825da76410c181273ba90b1), [setup-node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0), [setup-node commit](https://github.com/actions/setup-node/commit/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce).
- `scripts/ci-check.cjs:4` executes typecheck, build, repository policy, complete tests and both comparison-control scripts in sequence. `:13` rejects another Node major; `:20`–`:21` return failure for thrown spawn errors, error results, signals, absent results and every nonzero status. There is no failure-masking shell expression. The CLI exports the failure as its process exit code.
- `scripts/ci-check.cjs:14` selects compiled API/job commands and an unlogged random fixture key while removing the inherited API_KEY. The original harness consumes API_KEY_UNDER_TEST, so CI does not use its retained demo fallback. Additional API fixtures generate separate random keys; invoice scenarios remove API_KEY and use temporary stores.

## Controls, compatibility and documentation

`test/ci-policy.test.cjs` exercises failure and short-circuit behavior at every stage, abnormal spawn results and exceptions, environment isolation, unlogged generated keys, and synthetic policy violations. The policy scanner is explicitly bounded in code output and `docs/HANDOVER.md:16`; it is not presented as a complete secret or YAML-security audit.

Executed comparison controls reject meaningful successful-runtime mutations: health status, whitespace validation, invoice tax, successful CLI stderr, ignored ORDERS_DB override and incorrect default-path resolution. These exercise comparisons and assertions rather than accepting import/build failure as control success. Their disposable runtime mutations do not touch the reviewed candidate.

The base-to-candidate diff contains no changes to production TypeScript, root runtime launchers, configuration/store wrappers, seed data, public asset, baseline fixtures or package lockfile. The original parity harness blob remains exactly `1f4e173783fbf14745723450e2a71a24f48bea95`. The new timestamp check supplements normalized legacy comparison with an actual request-time bound. `.env.example` contains only comments and empty placeholders. Jenkins is removed without adding a deployment replacement.

`README.md` and `docs/HANDOVER.md` correctly describe the build prerequisite, configuration, exact fixture comparisons, storage limits, lack of production/scheduling guarantees and separate final-verification gate. Handover explicitly distinguishes workflow inspection from hosted execution and notes branch protection requires separate owner configuration.

## Executed evidence

Node v22.23.2, npm v10.9.8:

- Focused `node --test test/ci-policy.test.cjs`: 4/4 passed; no skips.
- Candidate policy scan and typecheck passed.
- An initial build in the protected review checkout was denied permission to write ignored build output; this was an environment restriction, not a compiler defect. It was rerun in a disposable archive of the exact candidate.
- Disposable-copy `npm run ci:check`: exit 0; typecheck, build and policy passed; full suite 46/46 passed, zero failures/skips/cancellations; both API and all four invoice controls passed.
- Candidate HEAD, clean tracked status and original parity hash were reconfirmed after checks.

The disposable archive used the candidate's already-installed dependency tree; this review did not independently repeat clean network installation. The temporary repository index matched the candidate tracked file set; build products remained ignored. Full local pipeline output was retained separately as review execution evidence.

## Limits and next gate

Hosted Actions execution, clean installation on the hosted runner and repository protection settings were not established by this review. The separate phase verifier must assess the exact integrated candidate and observe its hosted run when available. This review does not establish exhaustive security coverage, external secret-store hygiene, live finance continuity, production readiness, deployment approval or whole-target verification.
