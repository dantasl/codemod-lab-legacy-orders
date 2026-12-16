# Legacy Orders — Local transformation

**Transformed through P2.** The reviewed API and CI changes reached `codex/codemod/legacy-orders-6068ea3` at `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`. A fresh offline build passed all 21 development tests with zero skips. [Local integration](../work/WORK-024.md) · [Final verification](../work/WORK-028.md)

## Scope and evidence

The only migration input was the whole repository at `6068ea38722178b7ddae5ccffa89602c06ec437a`. [Source relationships](../work/WORK-010.md) · [Approved brief](migration-brief.md) 548cc55 · [Catalog](behaviors.md) e059bc7 · [Guidance](target-stack-guidance.md) eda4490 · [Local authorization](intent.md).

| Work | Criteria and implementation | Evidence |
| --- | --- | --- |
| [P1 pilot](../work/WORK-022.md) and [integration](../work/WORK-021.md) | BEH-INV-01–08 and IO-01–02. TypeScript CLI, shared JSON, 8% default and configurable paths. Line-first rounding, strict discount and ordered saves. | [A–D](p1-pilot.md) and [independent E](p1-verification.md) at 4b4a955. Requester accepted both integration and independent evidence. |
| [P2 API](../work/WORK-025.md) | API-01–09, IO-01–02 and OPS-01. Express 5, external key and port, runtime validation with compatible defaults, static admin bytes and lookup before key checks. Retired superseded JavaScript after checking references. | [Six pinned cases](../evidence/p2/characterization.txt) and [compiled checks](../evidence/p2/api.txt) at 269acf9. Suppressing the hold conflict failed two tests. Restoration passed. |
| [P2 CI](../work/WORK-026.md) | OPS-02 replaced under the brief. Local GitHub Actions definition replaces Jenkins. Locked install, build and mandatory suites, no error suppression or deployment. | [Parsed workflow and local runs](../evidence/p2/ci.txt) on 5092765. Expecting 64.78 instead of 64.77 failed the finance test and returned exit 1. Restored file and full pass. |
| [P2 integration](../work/WORK-024.md) | F1–F4 and all three journeys. Shared stores across API creation, holds, release, invoicing and rerun. | [Fresh archive and sample](../evidence/p2/integration.txt). Node 22.23.2, npm 10.9.8, TypeScript 5.9.3, Express 5.3.0. Invoice and storage 9/9, HTTP 7/7, original harness 5/5. Threshold pair totals 1080 and 1026.01 with exact bytes and a zero-count repeat. |

## Review, integration and phase exit

Independent reviewer p2_review examined both P2 diffs and their assertions before local fast-forwards. No blocking findings. The coordinator assigned warning and release edge cases to [independent verification](../work/WORK-029.md). Each issue above retains its branch, tested SHA, review and delivery history. P2 passed the agreed technical gate under the requester's authorization. The requester [accepted the verified local revision](../work/WORK-028.md#final-approval) on 2026-12-15.

No push, PR, destination merge, hosted Actions run, deployment or scheduling occurred. Original tests, sample stores and admin page are unchanged. The API serves the bundled admin file. Nonstandard lines can still cause null amounts or stop invoicing. Concurrent writes and automatic recovery after a partial write remain outside scope. Optional source analyzers were unavailable. [Source review](assessment.md) used direct inspection.

## Try the migrated app

Use [the public target README](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md) on the exact migration revision above. Node.js 22, a POSIX shell, locked dependencies and local HTTP access are required. With cached packages set `npm_config_offline=true`. Run `npm ci --ignore-scripts` and `npm run build`. Follow the example with disposable file paths and a generated key. After stopping the server the job issued one invoice totaling 1080 and zero on repeat. No server is left running.
