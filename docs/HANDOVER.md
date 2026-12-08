# Migration handover candidate

Node22, strict TypeScript and Express5 are implemented. Root HTTP and invoice launchers remain; build before running either. The invoice arithmetic, ordered serialization and job CLI are retained. The original five-test harness is byte-for-byte unchanged; additional fixtures capture the fixed legacy baseline before migration. Source capture scripts are research tools, not CI oracle generators.

## CI and local checks

```sh
npm ci --ignore-scripts
npm run ci:check
```

The same pipeline requires Node22, typechecks, builds, checks tracked-file policy, runs the full suite with `SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test`, then executes API and invoice mutation controls in disposable copies. Every failed command, spawn failure or signal stops the pipeline with failure. Tests use temporary data and a generated fixture key; no production key is needed or logged. A current-time assertion supplements the normalized legacy HTTP oracle.

`.github/workflows/ci.yml` runs on pushes to main or codemod branches and pull requests into main. Official checkout v7.0.1 and setup-node v7.2.0 are pinned to full commit SHAs; setup-node selects `.nvmrc` Node22. Token permissions are contents:read, checkout credentials are not persisted, package-manager caching is disabled, and dependency lifecycle scripts are disabled. There is no deployment, schedule, secret context or credential-bearing step. All package versions and the npm lockfile are committed. Hosted runs and exact candidate identities belong in the authoritative records linked below; YAML inspection alone does not prove hosted execution.

The bounded tracked-file policy rejects several credential shapes, local-user/tool paths, populated environment files, demo-key reuse outside the unchanged harness, changed harness bytes, and specified unsafe CI patterns. It is not an exhaustive secret scanner, external secret-store audit or general YAML security proof. Required branch protection must be configured separately by the repository owner; CI success alone does not enforce merge policy. No repository settings were changed.

## Configuration and operation boundary

`.env.example` has empty placeholders only. The app does not load dotenv files; supply environment variables through your shell or environment manager. HTTP startup requires nonempty API_KEY. PORT defaults3000; ORDERS_DB and INVOICES_DB default to the project data files. Relative overrides resolve from the process working directory. Never commit a populated .env or a real key. The invoice job does not require API_KEY.

After build, API: `npm start` or `node dist/server.js`. Job: `npm run invoice` or `node dist/jobs/invoice.js`. These ordinary commands write configured stores; use isolated copies for experiments. The nightly production schedule and downstream finance delivery have not been inspected or changed. Exact fixture invoices do not prove live operational continuity.

Storage retains synchronous two-file writes, partial-save risk and no transaction/concurrent-writer protection. This demonstration does not establish production readiness. Recovery in this POC means reverting an unmerged code candidate and discarding temporary fixtures; it is not an invoice-data rollback plan. No deployment or main merge is included.

## Review and remaining gate

The authoritative [CodeMod records and lab report](https://github.com/dantasl/codemod-lab-legacy-orders/tree/codex/codemod/state/legacy-orders-modernization) record phase checks, findings, actual command output and candidate commits. Whole-migration independent verification is recorded for one exact integrated candidate in the authoritative records. The final report identifies its covered contract, outcomes and remaining limits; PR readiness follows current accepted verification and repository checks. A phase result alone does not close the migration.
