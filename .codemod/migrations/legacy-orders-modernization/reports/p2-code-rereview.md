# P2 independent code re-review — startup and static repairs

Outcome: **no remaining required code-review finding** on candidate `4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c`. Both initial findings are resolved for the bounded accepted POC contract. Review checkpoint: `2026-12-08T22:21:30Z` UTC; affected inspection began at `2026-12-08T22:20:50Z`. This is independent implementation re-review, not integrated phase verification or acceptance. The coordinator owns acceptance and records; the separate phase verifier must execute the integrated candidate.

Initial reviewed candidate: `79814b521889727e4fd3f29be1e3ff123aee9891`. Original P2 parent: `d709c019b9d725e0014a6a6bd8f72e8918e06df8`; fixed source baseline: `6068ea38722178b7ddae5ccffa89602c06ec437a`. Same independent reviewer as the initial report; authored neither repair nor regression tests. Initial report remains preserved.

## P2-CR-01 — Resolved

`src/server.ts` now overrides the exported instance's `listen` method and checks API_KEY before forwarding any supported arguments to the original Node method. The `start` method delegates through this guard, so root/compiled direct startup, explicit start and imported listen share the failure behavior. Missing/empty key writes the value-free diagnostic and sets exitCode1 without binding or throwing an uncaught stack; module import alone remains silent and successful. Configured-port behavior and the original Node listen argument forwarding are retained. This does not purport to prevent a caller deliberately invoking a superclass method outside the supported exported entrypoints.

New regressions in `test/api-contract.test.cjs` cover root and compiled imported listen for both missing and empty keys. They assert exact exit1, empty stdout/no callback output and exact diagnostic; existing direct-start/import checks remain. Independent disposable-copy probes additionally exercised16 combinations: root/compiled × missing/empty × silent import/imported listen/explicit start/direct executable. All assertions passed. Silent imports exited0 with empty stdout/stderr; every startup attempt exited1 with empty stdout and exactly `configuration error: API_KEY is required\n` on stderr. A configured ephemeral key successfully bound through imported compiled listen for the static probes below.

## P2-CR-02 — Resolved

The static handler now checks both `public` and `public/admin.html` with lstat, rejects directory/file symlinks and wrong filesystem kinds, then verifies realpath identities before reading. The existing URL decode/allowlist and plain404 branch remain. Both demonstrated escapes are covered; byte-preserving ordinary serving remains possible. These checks establish the accepted bounded filesystem conditions; they do not establish protection against an adversarial local writer racing checks and reads.

New regressions separately replace the file and directory with symlinks and assert the complete404/no-MIME/plain `not found` response. Independent disposable-copy probes observed:

- Normal admin asset:200, no Content-Type, exact bytes equal to the retained tracked asset.
- Admin symlink to an external synthetic sentinel:404, no Content-Type, plain `not found`.
- Public directory symlink containing an external synthetic admin asset:404, no Content-Type, plain `not found`.

Application stderr remained empty during the configured-key HTTP probes.

## Scope, evidence and remaining gate

The full affected delta from the initial candidate changes only `src/server.ts` and `test/api-contract.test.cjs`, with28 insertions and2 deletions. Re-read all affected code and assertions, including compatibility with the existing scenario helper, which supplies a key when invoking imported listen. No validator, storage, invoice, oracle, fixture, package or unchanged-harness change is included. Initial review conclusions for those unchanged bytes remain applicable; no new source-execution or full-target verification claim is made.

Actual probe runtime: Node `v22.23.2`; existing compiled `dist/server.js` SHA256 `10eae857ce8ff0e4b7080686d7e24d1d9b65f2572d4091db7d2273ddb86d74b7`. The probes copied existing compiled runtime/root launcher into a disposable app, linked existing dependencies, used generated ephemeral configuration and synthetic sentinel files, and removed that app afterward. They performed no build, install, full suite, source execution, fixture regeneration, production write, branch update or authoritative-record edit. The TypeScript source independently corroborates the exercised repairs; this existing-output diagnostic does not replace a clean integrated build. The authorized probe command completed successfully; no estimated duration is offered. Candidate HEAD remained exact and tracked worktree clean at the22:21:30Z checkpoint.

The author's reported42 passing tests and typecheck/build were not independently rerun in this code-review task. No optional finding was identified. Independent integrated-candidate verification remains required before P2 exit.
