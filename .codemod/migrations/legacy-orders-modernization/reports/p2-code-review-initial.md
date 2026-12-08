# P2 independent code review — initial candidate

Outcome: **changes required**. Two required findings, no other required defect found in this bounded code review. This is implementation review, not phase verification or source-execution proof.

Reviewed candidate: `79814b521889727e4fd3f29be1e3ff123aee9891`; parent: `d709c019b9d725e0014a6a6bd8f72e8918e06df8`; source baseline: `6068ea38722178b7ddae5ccffa89602c06ec437a`. Review completed 2026-12-08T22:19:34Z (UTC); static inspection began before the first recorded timestamp, 22:17:34Z. Reviewer authored neither this implementation nor its tests. Coordinator owns record changes and technical acceptance; independent integrated-candidate verification remains required.

Read WORK-029, the accepted brief including P2/V1–V5, approved behavior catalog, target guidance, WORK-010 source relationships and P1 verification. Reviewed the full parent-to-candidate change, including all runtime/wrapper/test/helper/capture/fixture/documentation changes and the complete lockfile package delta. Reviewed unchanged typed invoice/store consumers and compiler settings for shared effects. Standing POC authority does not permit changes to fixed HTTP/CLI or identical-invoice constraints.

## Required findings

### P2-CR-01 — High — enforce V3 before exported listen paths

`src/server.ts:80–88` attaches the missing/empty API_KEY guard only to the new `start()` method and exports the underlying Node server. `require('./server').listen(...)` and the equivalent compiled import can bind directly without that guard. Importing without listening must remain silent and allowed, but starting the exported server is still HTTP startup under V3.

A bounded disposable-copy probe on Node `v22.23.2` removed API_KEY, called imported `listen(0, '127.0.0.1')`, and received health200 with `{"ok":true,"version":"1.4.2"}`. No diagnostic was emitted. The current helper itself starts servers through this bypass; missing/empty-key tests cover executable startup and silent import, not imported listen.

Required correction: place the missing/empty-key check before every supported actual bind, preserving silent module imports and configured-port/direct/start behavior. Add isolated root/compiled imported-listen missing/empty-key assertions for exit1, no callback/listening and the value-free diagnostic; retain successful configured-key listen/start coverage and invoice-key independence. Re-review the repaired candidate.

### P2-CR-02 — High — constrain filesystem static target as well as URL

`src/server.ts:37–44` permits only a decoded admin URL, then follows filesystem symlinks through `fs.promises.readFile`. A symlinked `public/admin.html` or `public` directory can therefore serve bytes outside the allowed public asset. URL allowlisting alone does not establish V4's “only this tracked asset within public/” boundary.

The same disposable probe used synthetic sentinel files only: a symlinked admin file returned200 `SYNTHETIC_REVIEW_SENTINEL`, and a symlinked public directory returned200 `SYNTHETIC_DIRECTORY_SENTINEL`. No real external file was read.

Required correction: reject the demonstrated file and directory symlink escapes before reading, with plain404/no explicit MIME. Add separate assertions for both symlink cases alongside ordinary tracked-asset success and malformed/encoded/traversal rejection. An adversarial local-writer race guarantee is outside this bounded POC; do not claim one from ordinary filesystem checks.

## Other reviewed behavior and assertion quality

- The compatibility dispatcher retains health-before-store behavior, filtered raw path segments, strict undecoded order IDs, collection dispatch before lookup, lookup before action authorization, invoiced-hold409, release semantics and accepted action tails. Explicit JSON helpers avoid Express default status/body/MIME changes. Unexpected store/nextId/save errors reach bounded JSON500 rather than the JSON syntax400 branch. The existing source partial-save/concurrency model is not repaired or recharacterized here.
- V1 validator is API-only and pure for ordinary parsed JSON: it retains submitted strings/line objects/extra line fields, ignores top-level extras on creation, defaults omitted lines, rejects coercion and validates positive finite quantity/nonnegative finite price. Its arithmetic follows existing per-line rounding, accumulation, discount and tax/total order, rejecting nonfinite intermediate/result cases without writes. Typed invoice/store code is unchanged; wrappers now consume that one implementation. This static assessment is not a new invoice-execution result.
- V2 counts Buffer bytes, limits retained chunks to1MiB, resolves oversized requests before parse/write, and uses settled/error/abort guards to prevent duplicate resolution/response. Aborted/destroyed requests are checked before writes; JSON syntax400 is separate from business400. Exact-limit and no-write tests are meaningful. No unbounded request-time or concurrency guarantee is claimed.
- Root and compiled direct commands call start; imports do not auto-run. Port retains the source environment-or3000 expression. Key access remains independent of invoice startup. The exported-listen hole is P2-CR-01.
- `public/admin.html` and `test/parity.test.js` are byte-identical to the fixed source according to Git comparison. Package changes pin Express5.3.0 and matching types; added lock entries use npm registry URLs and integrity metadata, without install-script flags. No install or vulnerability scan was performed.
- The source HTTP oracle appears first in pre-port commit `db9400efd1d1755df8eba73c7191946fcc41319c`. Capture code extracts only five named source files from the fixed baseline; the21-step scenario records status, content type, payload, full stored bytes and stderr. Only generated timestamps are normalized in these particular inputs. The fixture is unchanged by the port. This independently establishes historical file attribution and capture mechanism, not that this reviewer executed source or witnessed the historical run.
- The baseline deep comparison is materially stronger than status-only assertions; it detects stored/order/field/serialization changes. Policy tests independently assert invalid input, exact body limit/no-write, content-type independence, key/error precedence, static bytes, storage500, frozen-input purity and abort responsiveness. Existing controls exercise successful changed behavior followed by intended assertion failure. Author-reported41/41 tests and six controls were treated as leads; this reviewer did not rerun them. Missing symlink/listen coverage allowed the two required findings.

## Probe execution and limits

Only the two necessary bounded review probes above were executed against a disposable copy of existing compiled runtime and dependency link, with synthetic files and loopback HTTP. No production/runtime-source/record edit, install, build, full suite, source execution, fixture regeneration, deployment or branch update occurred. Copied compiled `dist/server.js` SHA256 was `9fe0e5969c1a4ab869126dffc743014df1e004a779ab0da3245ba84970af44b9`. Existing compiled output was used as a diagnostic aid; this is not an independently rebuilt candidate attestation. The same defects are visible directly in the reviewed TypeScript source.

Actual probe runtime: Node `v22.23.2`. Default shell Node was `v26.8.1` and was not used for application probes. Initial sandboxed attempts failed before readiness with loopback `listen EPERM`; an authorized retry succeeded with the200 results above and empty application stderr. Disposable app copies and sentinel files were removed. Tracked worktree status was clean at the last captured initial-candidate inspection, 22:18:49Z; subsequent coordinator repairs are outside this initial review. The probe driver remained temporary supporting material only.

Optional finding: none. Required findings remain open until repaired and re-reviewed. The separate phase verifier must execute accepted integrated bytes and required checks; this report does not establish P2 exit.
