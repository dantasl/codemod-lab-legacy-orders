# Legacy Orders — Migration updates

## 2026-12-15 · Codex · Intent ready for review

Verified the pinned baseline in a fresh [local checkout](reports/execution-environment.md). The [draft](reports/intent.md) preserves the HTTP API, invoice CLI and identical nightly invoices. It proposes a byte comparison and leaves any new input rejection subject to review. The application remains unchanged. The requester can accept [WORK-001](work/WORK-001.md) or request edits. Preflight has not started.

[Migration home](README.md)

## 2026-12-15 · Codex · Intent accepted

The requester accepted the [intent](reports/intent.md). [WORK-001](work/WORK-001.md) is Done. The requested work continues through local preflight, legacy test capture and source assessment, then stops for review.

## 2026-12-15 · Codex · Legacy baseline captured

[Preflight](work/WORK-002.md) covered eight checks. The [legacy baseline](work/WORK-007.md) passed all five tests and confirmed the discount boundary on a separate CLI run. The local TypeScript and Express toolchain and automated analysis tools are missing. Direct inspection supports the requested assessment. Full preflight stays open.

## 2026-12-15 · Codex · Assessment ready for the requester

[Assessment](reports/assessment.md) is [In Review](work/WORK-011.md). The [legacy run](work/WORK-007.md) reproduced the strict 1,000 cutoff and stable invoice bytes on repeat. Changing the comparison to include equality would reduce a 1,000 invoice by 54.00 with tax. Review the comparison and open questions. No next stage has started.

## 2026-12-15 · Codex · Assessment accepted

The requester accepted the [assessment](reports/assessment.md) in [WORK-011](work/WORK-011.md). The next requested deliverable is a behavior catalog for human approval. The local tooling limits in [preflight](work/WORK-002.md) remain open.

## 2026-12-15 · Codex · Behavior catalog ready for approval

The [catalog](reports/behaviors.md) at e059bc70a6fe2b01a4cf098b0f4835c4a17567c0 covers 21 descriptions, including eight invoice rules. Direct source review and independent verification are complete. The requester has [WORK-016](work/WORK-016.md) for human review. No implementation planning has started.

## 2026-12-15 · Codex · Behavior catalog approved

The requester approved all 21 [behaviors](reports/behaviors.md) in [WORK-016](work/WORK-016.md). The requested brief puts invoicing and storage first, including an exact-threshold check.

## 2026-12-15 · Codex · Two-phase brief ready for review

[Brief](reports/migration-brief.md) and [queued work](README.md#migration) put invoice CLI and JSON storage first. The exact 1,000.00 order must total 1,080.00. API and CI work wait for the accepted mixed-system result and independent pilot check. The requester reviews [WORK-019](work/WORK-019.md). All execution remains unstarted.

## 2026-12-15 · Codex · Brief approved

The requester accepted [the plan and breakdown](work/WORK-019.md) and requested only the invoice and storage pilot, local checks and a disposable inclusive-threshold control. No API, Express or CI work.

## 2026-12-15 · Codex · Pilot checks complete

The [pilot candidate](work/WORK-022.md) passed 9/9 focused checks and 5/5 unchanged HTTP and CLI tests. [Independent verification](reports/p1-verification.md) caught the 54.00 error from the disposable inclusive comparison. Restoring the strict rule restored all amounts, 13 hashes and nine passing checks. The requester retains review of the [pilot](reports/p1-pilot.md) and independent result. No integration or P2 work.

## 2026-12-15 · P1 accepted and P2 requested

Requester accepted [integration](work/WORK-021.md) and [verification](work/WORK-023.md) independently at 4b4a955. Local branch advanced to that exact commit. [Express preflight](work/WORK-007.md) passed. [Local delivery decision](reports/intent.md) covers reviewed, passing revisions through whole-target verification. Final acceptance stays with the requester.

## 2026-12-15 · P2 integrated locally

[API and CI](reports/transformation.md) passed independent code review, reached 5092765 by local fast-forwards, and passed 21/21 integrated tests. The local workflow command returned 1 on a deliberate failed finance assertion and passed after restoration. [Independent execution](work/WORK-030.md) is separate. No publication or hosted run.

## 2026-12-15 · Independent local verification ready for final acceptance

[Whole-target verification](reports/target-verification.md) at 5092765 passed 27 distinct checks. The disposable inclusive regression failed at 1026 against 1080, then 21/21 passed after restoration. Both invoice fixtures matched their recorded digests. Local commands and workflow definition only. [Requester review](work/WORK-028.md) is the only open decision.

## 2026-12-15 · Requester approved the local proof of concept

[Final approval](work/WORK-028.md#final-approval) covers `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`. The [migration is complete](README.md#completion) with 30 of 30 work items Done. The [verified result](reports/target-verification.md) remains unchanged. Only local records changed at closeout. No open decisions, publication or deployment.
