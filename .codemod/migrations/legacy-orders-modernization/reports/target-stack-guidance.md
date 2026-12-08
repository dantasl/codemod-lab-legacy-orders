# System — Target-stack guidance

**Intent:** [Accepted intent](migration-intent.md). **Owner:** [WORK-019](../work/WORK-019.md).
**Research date:** 2026-12-08. **Status:** Independently reviewed; technical guidance complete under delegated authority. No package install, code, build or tool trial performed by this planning work.

## Applicability and authority

Repository-local Node22/TypeScript POC; C-01–07 and approved BEH-* catalog. Accepted constraints and standing authorization are in intent. Choose **Express 5** within the delegated Fastify-or-Express set: its middleware interface permits a small compatibility dispatcher retaining observable routing/error order, without inheriting default parsing/validation responses. Fastify 5 remains a feasible alternative but would require equivalent customization; no performance superiority is claimed. This is an explicit delegated choice, not an inference that the legacy service already uses Express.

## Requirements and implementation defaults

| Area | Direction / authority | Migration-specific rationale and planned checks |
| --- | --- | --- |
| Runtime | Node 22.x required by requester; npm lockfile | Existing Node22 source run is not target proof. Record actual runtime, compiler and resolved packages during implementation. CI selects 22 explicitly. |
| Compiler | TypeScript 5.9.x, strict, noEmitOnError, target ES2022; CommonJS-compatible output; proposed default | Use type checking plus runtime guards for untrusted input. Module configuration must produce runnable CommonJS for retained .js launchers; verify under Node22, not assumed from configuration. Resolve/pin exact patch in package-lock at implementation. |
| Framework | Express 5.x with matching type definitions; delegated choice | Use application middleware and an explicit compatibility adapter for BEH-http-001–006. Disable identifying framework header; explicitly set JSON/status/error responses. Do not substitute Express defaults for named contracts. |
| Validation | Small typed runtime validator, no additional validation dependency by default | Input is unknown until validated; enforce the precise target changes in the brief without coercion or new invoice rounding. TS alone does not validate runtime JSON. |
| Arithmetic | Retain legacy operation order, Number/Math.round, tax0.08, strict discount >1000 | Required exact invoice outcomes; do not add a decimal library or change serialization. Compare baseline/target before port acceptance. |
| Persistence | Retain synchronous JSON model, configured/default locations and formatting; no data migration | State paths anchored to project data root, not accidental dist-relative location. No broader crash-recovery/transaction/concurrency promise. Only isolated sequential POC writes; external production reliability remains unverified. |
| CLI | Keep root `server.js` and `jobs/invoice.js` entrypoints as thin build launchers | Preserve npm start/invoice and direct node job invocation. Build prerequisite documented; direct compiled entrypoints also runnable for unchanged harness. Verify import does not start a server/job. |
| Configuration | API_KEY required only when starting HTTP service; no key dependency for invoice CLI | Key absent/empty: fail before listening with exit1 and a value-free diagnostic. Port/default and tax remain source-compatible. Never print keys or use a production fallback. |
| Tests | Preserve test/parity.test.js byte-for-byte | Supply API_KEY_UNDER_TEST externally; harness propagates API_KEY to server. Generated ephemeral test keys may live in process environment, never workflow/source literals. Add separate characterization/comparison checks during Transform; no test creation during brief. |
| CI | GitHub Actions build/check, contents:read, no deployment credentials | Official actions pinned to verified full commit SHAs at execution. Disable unused dependency cache. Node22, npm ci, typecheck/build, unchanged parity with explicit target commands, independent comparison/security checks. No `|| true`; secret-free generated test configuration. |
| Privacy | Public artifacts use repository-relative paths and omit local installation/package identifiers | Check diffs and emitted logs before publication. Keep original-to-sanitized map private; never merge pre-cleanup history. |

## Official-source research and limits

- [Express5 migration guide](https://expressjs.com/guide/migrating-5/) and [API](https://expressjs.com/en/5x/api/): Node18+ prerequisite and middleware/router/parsing interfaces. Node22 satisfies the documented minimum, not application compatibility. Read 2026-12-08.
- [Express5 middleware](https://expressjs.com/en/5x/guide/using-middleware/) and [error handling](https://expressjs.com/en/5x/guide/error-handling/): framework defaults need explicit adaptation to approved status/payload contracts. Read 2026-12-08.
- [TypeScript strict](https://www.typescriptlang.org/tsconfig/strict.html), [CLI options](https://www.typescriptlang.org/docs/handbook/compiler-options), [5.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html): relevant compiler controls and release applicability; no compiler executed in this research.
- [actions/setup-node](https://github.com/actions/setup-node): explicit node-version22, lockfile/npm-ci usage; exact action/runner compatibility and SHA must be verified at execution rather than copying a floating example. Current upstream docs showed v7; this plan does not claim an installed action or successful run.
- [GitHub Actions security](https://docs.github.com/en/actions/reference/security/secure-use) and [repository action pinning](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository): minimize token scope, avoid plaintext real credentials, and verify immutable action references.
- [Node environment access](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs): use process.env; no dotenv dependency needed for this POC's externally supplied variables.

## Migration tools

Agent-led port with reviewed diffs is proposed for the five small CommonJS files. Express's official v4→v5 recipes target existing Express constructs; this service uses Node HTTP directly, so they do not translate its dispatch or finance logic. No bespoke codemod/AST tool is justified by observed repetition; no tool was installed or run. The invoice pilot is the technique trial: preserve calculation and JSON serialization, compare exact outputs and paths, then expand only after independent verification. Shared tooling/capability gaps remain execution prerequisites owned by initialize/preflight, not a reason to fabricate a tested target.

## Review and setup implications

Guidance is reusable within the accepted behaviors and brief, not authority to change their meaning. Registry access, exact dependency patches/lockfile, compiler/CommonJS output and Action SHAs require execution evidence later. No production scheduler/secret store is assumed. No reusable implementation lesson exists yet. WORK-019 independent review is recorded on WORK-024 and completion is delegated; final brief/breakdown is subject to the requester's standing in-scope POC authorization after concrete review.
