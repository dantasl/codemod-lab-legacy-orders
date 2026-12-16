# Lab results · Run 2

**Internal lab, sample app** · 2026-12-15 · Operator approval recorded · Codex `gpt-6.3-astra` · High reasoning effort · Local CodeMod installation

[Full lab report](LAB-REPORT.md) · [Two-run comparison](COMPARISON.md) · [Usage data](usage.csv)

## Time and effort by stage

| Work | Turn duration (min) | Processed tokens | Review |
| --- | ---: | ---: | --- |
| Initialize | 2.78 | 832,658 | Intent accepted |
| Preflight and assessment | 5.30 | 2,518,374 | Preflight recorded and assessment accepted |
| Behaviors | 2.97 | 2,858,360 | All 21 entries approved |
| Brief | 3.36 | 2,839,255 | Two-phase plan approved |
| Invoice and storage | 5.46 | 7,157,318 | Pilot integration and independent results accepted separately |
| API, CI and whole-target verification | 10.17 | 6,491,393 | Reviewed integrations authorized. Verification submitted for acceptance |
| Closeout | 0.98 | 1,070,556 | Final approval recorded |
| **Through closeout** | **31.02** | **23,767,914** | **Accepted** |

Turn time excludes gaps between turns and includes waits during a task. End-to-end wall time was 40m 09s. Human time, credits and dollar costs were unmeasured. Stages sharing a turn remain grouped.

## Quality

| Measure | Result |
| --- | --- |
| Original tests on pinned legacy application | 5/5 |
| Same tests on target | 5/5 |
| Approved behavior entries | 21 |
| Hidden behaviors and security scores | Unscored. The independent migration used only the pinned source. |
| Added committed tests | 16 (9 invoice and storage, 7 API) |
| Additional verifier tests | 6 |
| Final verification | 27/27 distinct tests passed. No implementation repair needed during final verification. |

## Observations for feedback

- The approver controlled intent, assessment, catalog, plan, pilot, delivery and final acceptance.
- A single comparison operator changed the exact-threshold invoice by 54.00. The original five tests did not exercise that boundary.
- Runtime validation preserved previously accepted inputs. An order missing its price can still produce null amounts.
- The evidence supports the tested local workflows. Production scheduling and safe recovery from partial writes require separate work.
