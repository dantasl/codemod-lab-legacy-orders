# Target design proposal — repository-local POC

**Status:** Independently reviewed target approach; its in-scope decisions are incorporated in the brief. No implementation has run. Owner WORK-024; inputs accepted intent/assessment/catalog and target guidance. Source baseline unchanged.

## Boundaries and delivery

Retain one HTTP process, one separate invoice CLI, shared JSON files and fixed tax/rounding. Compile TypeScript from src/ to dist/ and retain existing root JS entrypoints as launchers. Use Express5 with a small compatibility middleware adapter. No microservices/database replacement, production deployment or source-baseline advance. Implementation integration branch codemod/modernize; separate isolated issue branches, direct integration; intended cumulative review destination main, no merge. State history stays on the CodeMod branch and is not inherited by code branches.

## Intentional in-scope target changes

These are concrete target policy choices under the requester's standing POC authorization, not corrections to the approved source catalog:

- V1: POST creation requires a non-null JSON object; customer is a non-whitespace string, retained exactly without trimming; lines omitted defaults to []; an explicitly present lines must be an array. Each line is a non-null object with non-whitespace string sku, finite numeric qty >0 (fractional permitted), finite numeric price >=0. Extra fields remain ignored/preserved as in source: top-level extras are not copied, line extras are retained. No string-to-number coercion. Require the preserved calculation's intermediate/final monetary values to be finite; otherwise reject. Invalid business input returns JSON400 `{error:'invalid order'}` before writes. Syntax-invalid JSON remains400 `{error:'bad json'}`; empty body parses as {} then fails business validation. These replace invalid-field permissiveness, not valid invoice math.
- V2: Creation body limit1MiB (1,048,576 bytes); above limit returns JSON413 `{error:'payload too large'}` before write. Continue accepting parseable JSON independent of Content-Type for compatibility. Abort handling must avoid double-send; no unbounded accumulator.
- V3: API_KEY must be nonempty at HTTP startup or exit1 with a value-free configuration diagnostic before listening. No production/demo key fallback in runtime/pipeline; invoice CLI needs no API key. Keep unauthenticated read/create and x-api-key hold/release boundary; do not add broader auth. Preserve lookup→key→invoiced error precedence.
- V4: Keep informational admin file, but static requests may serve only the tracked admin asset resolved within public/. All other assets, traversal or malformed encodings return plain404 `not found`, never a parent file or process crash. This POC chooses a minimal allowlist, not a general asset server; legitimate admin bytes and the current no-explicit-MIME convention remain. No exploit execution claimed.
- V5: Retain repeated/trailing-segment and health-method behavior of the approved source where not covered by V1/V2/V4; use adapter and explicit errors rather than assuming framework defaults. Unexpected server-side failures return JSON500 `{error:'internal error'}` without stack/path disclosure; do not reuse the legacy broad parser callback catch to mislabel I/O failures as bad JSON.
- V6: Replace Jenkins with build/test Actions; do not copy masked failures or external deployment. Preserve unchanged harness, use per-process generated test keys, record exact dependencies/actions. No actual Actions run until workflow is published during authorized implementation.

## Data ownership, failure and recovery

Preserve record shape/array/property order, ID algorithm, line rounding, threshold, tax and two-save order. No data migration or additional lock/journal. For this repository-only POC, characterization and target runs operate sequentially on isolated copies. Do not run legacy and target against the same writable files concurrently. Shared live-operation concurrency and second-save crash recovery remain known limitations, not claimed fixes. A transaction/lock redesign requires a revised plan. Rollback means reverting code and discarding isolated fixture copies; no promise to reverse a live invoice run. Compiled defaults must point to the same project data/ directory and respect env overrides; no hidden dist/data tree.

## Incremental delivery and discriminating evidence

P1 pilot ports typed store/config-independent invoice arithmetic/job with TypeScript foundation and job launcher; legacy API remains unchanged temporarily. Compare fixed-baseline job and target on independent fixture copies for full invoice bytes, order flags/order, stdout/exit, empty/rerun/existing/held/discount-boundary/fractional cases. Mixed unchanged harness uses legacy API + target job; no shared production state.

P2 consumes independently verified P1. Port API to Express5/TS, keep both normal and compiled entrypoints, externalize API key and implement V1–V5. Shared store becomes one TypeScript implementation; compatibility wrappers may remain without legacy business logic. Preserve invoice comparisons and run unchanged harness with both target commands. Add separate explicit contract/negative checks including custom keys, malformed input, auth precedence, static allowlist, startup/import and storage paths.

P3 consumes independently verified P2. Replace CI with Node22 build/typecheck/parity/comparison/configuration checks, lock and action pins, docs/run instructions. Capture complete target output and exact candidate. Final whole-migration verification independently checks all required behaviors and intentional deltas on one integrated SHA; phase success alone is insufficient.

Any difference in normal HTTP/CLI or invoice bytes outside explicit deltas blocks acceptance and must be repaired or taken to the owning decision stage. Unavailable external production evidence is reported, never converted into a passing claim.

## Review clarifications

Independent review on WORK-024 found no material blocker. Finite-arithmetic validation is pure and causes no write; it applies only to newly created API input, not a new filter on persisted legacy orders. The job retains observed legacy calculation/eligibility/failure semantics for stored data. Implementation must test original and compiled launchers, imports, default/override data locations, and avoid a job API_KEY dependency. These clarify the proposal rather than changing its boundaries.
