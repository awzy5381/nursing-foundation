# Held-entry reconciliation — pass 5

Baseline: 408 held source rows; 2,978 imported questions; 929 CSV-derived items. Checked the original CSV rows and targeted existing-bank matches. Eight new questions and one duplicate teaching-objective match resolve nine held rows.

| CSV row | Disposition | Item / evidence |
|---:|---|---|
| 1381 | ADDED | nf-2979: trained clinician corneal reflex assessment; Merck cranial nerve examination. |
| 1388 | ADDED | nf-2980: carbamazepine common adverse effects and escalation; DailyMed. |
| 1392 | ADDED | nf-2981: equipment for palate inspection during CN IX/X assessment; Merck. |
| 1401 | ADDED | nf-2982: supervised return demonstration of routine cord care; NHS and AHRQ. |
| 1409 | ADDED | nf-2983: foramen ovale functional closure with reversal of atrial pressure gradient; MSD Manual. |
| 1414 | ADDED | nf-2984: hydrocele and urgent scrotal differential; Merck. |
| 1415 | COVERED | Same hydrocele teaching objective as row 1414; no additional duplicate. |
| 1398 | ADDED | nf-2985: circumcision procedural anesthesia with adjunctive comfort; CUA guideline. |
| 1412 | ADDED | nf-2986: post-procedure breastfeeding as comfort alongside assessment and prescribed analgesia; CPS and 2024 review. |

Safety correction: nf-1804 now teaches prompt pregnancy confirmation and prescriber review rather than presuming a false-positive pregnancy test due to carbamazepine. English and Arabic explanations and distinctions updated. New sources checked against retrieved clinical reference pages; new options authored, not original recall options.

Verification after write: all eleven imported bank arrays parsed; 2,986 items and unique IDs, 937 distinct CSV source rows, all eight new normalized stems occur once, four options and rationales, correct-answer rationale, bilingual explanations and distinctions. Verified correction and cache versions; count assertions updated to 2,986 imported and 3,353 expected combined practice IDs. Full application/browser tests, independent clinical review and production deployment not performed. Exact stem checks do not guarantee exhaustive semantic deduplication.

Remaining held rows: 399.
