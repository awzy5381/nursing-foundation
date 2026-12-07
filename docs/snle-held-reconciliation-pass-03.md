# Held-entry reconciliation — pass 3

Baseline: 415 held rows, 2,974 imported questions, 925 CSV-derived questions. Reviewed six original CSV rows (1160, 1348, 1353, 1364, 1372, 1375) against prior audit and current bank.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1160 | COVERED | Corrected nf-1796: approved substitution and complete medication verification, including strength, formulation, release characteristics, route and regimen; no inference of equivalence from names alone. English rationale, Arabic concept, bilingual answer distinctions and cache versions updated. FDA generic drug FAQ and Orange Book preface. |
| 1364 | COVERED | nf-1814 already explicitly associates right hemiparesis with right-sided weakness; no extra item required. American Stroke Association hemiparesis reference. |
| 1348 | HOLD | Large-vessel atherosclerosis is one mechanism; retain for a properly contextualized stroke mechanism question. |
| 1353 | HOLD | Acute confusion at home warrants urgent assessment, not medication history alone. Requires safe contextualized rewrite. |
| 1372 | HOLD | nf-1816 mentions bradycardia and rising BP, but its stem relies on an unsupported tachycardia inference. Revise before counting as covered; teach the late Cushing triad and avoid using its absence to exclude ICP elevation. |
| 1375 | HOLD | Dedicated normal CSF composition question still needed. |

References: https://www.fda.gov/drugs/generic-drugs/generic-drugs-questions-answers ; https://www.fda.gov/drugs/development-approval-process-drugs/orange-book-preface ; https://www.stroke.org/en/about-stroke/effects-of-stroke/physical-effects/hemiparesis ; https://www.ncbi.nlm.nih.gov/books/NBK549801/ .

Progress: 413 held rows remain; imported bank stays 2,974; CSV-derived bank stays 925; expected combined practice IDs 3,341. No new question IDs or count changes. Static targeted checks only; full application/browser tests, independent clinical review and production deployment not performed.
