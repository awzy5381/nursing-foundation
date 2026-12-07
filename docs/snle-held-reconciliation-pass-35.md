# Held-entry reconciliation — pass 35

Baseline: 64 held; 3,244 imported. Inspected original CSV rows 1192, 1202, 1205, 1210, 1212, 1217 and 1178. Checked prior reconciliation tables and targeted stems across all 11 imported parts. Added six adapted questions with authored options, four rationales, bilingual key ideas and answer distinctions; matched one repeated objective.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1192 | ADDED | nf-3245: A prescription specifies two equally spaced doses over each 24-hour period. What is the interval between doses? |
| 1202 | ADDED | nf-3246: Several prescribed medications are due at the same time for a clinically stable inpatient. One is listed as time-critical on the medication administration record. Which approach is safest? |
| 1205 | ADDED | nf-3247: A prescriber has ordered a specifically authorized intramuscular formulation of iron dextran (INFeD). After verifying the product, route and required precautions, which injection technique helps prevent leakage into subcutaneous tissue? |
| 1210 | ADDED | nf-3248: An adult has prescribed lisinopril and furosemide for hypertension. Before giving the scheduled doses, which nursing assessment is most relevant to safe coadministration? |
| 1212 | ADDED | nf-3249: An adult taking prescribed low-dose aspirin develops fatigue and reports dark, tarry stools. The nurse promptly escalates possible gastrointestinal bleeding. Which laboratory test helps assess associated anemia? |
| 1217 | ADDED | nf-3250: An inpatient reports persistent severe pain after a prescribed IV morphine dose. What should the nurse do before considering further opioid administration? |
| 1178 | COVERED | nf-3247: product-specific Z-track technique for authorized IM iron dextran, including hypersensitivity precautions. |

References located through targeted searches: OpenStax, Open RN, DailyMed INFeD/lisinopril/morphine labeling, BMJ practical aspirin prescribing. Corrected unsafe automatic opioid redosing, unconditional administration of antihypertensive combination, blanket priority by TID frequency, and conflation of CBC with aspirin effect monitoring. Original options unavailable.

Validated Part 11 JSON, unique IDs, normalized stems and source rows, keyed rationale and bilingual structure; synchronized test assertions and Part 11 cache version. Targeted cross-bank search not exhaustive; full runtime/browser tests and independent clinical review not performed.

Remaining: 57 held; reconciled 1,744/1,801 (96.8%); imported 3,250; CSV-derived 1,201; combined expected practice 3,617. Development branch only; not deployed.
