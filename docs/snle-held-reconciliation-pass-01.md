# Held-entry reconciliation — pass 1

Baseline: 439 unresolved CSV data rows, 2,961 imported questions, 912 CSV-derived questions. Reconciled seven held entries; three adapted into new questions, four covered by corrected existing items or safe alternatives. Seven existing questions were corrected across English stems, keys, rationales, Arabic key ideas and bilingual answer distinctions.

| CSV row | Disposition | Evidence / item |
|---:|---|---|
| 231 | ADDED | nf-2962: postpartum hemorrhage can cause hypovolemic shock; initially normal Hb does not exclude acute bleeding. WHO consolidated PPH guideline. |
| 497 | ADDED | nf-2963: infection risk and immune status determine placement; chemotherapy alone does not mandate a specific room. CDC isolation recommendations. |
| 507 | ADDED | nf-2964: MRSA treatment depends on site, severity, susceptibility and source control. CDC MRSA clinical overview. |
| 364 | COVERED | nf-2293 and nf-2305: skin assessment, appropriate moisture management and barrier protection rather than routine talc; nf-2938 covers infant powder inhalation risk. |
| 1601 | COVERED | Corrected nf-1847: prescribed elbow immobilizers, skin and circulation checks, supervised release per protocol. |
| 1633 | COVERED | Corrected nf-1830: routine supine safe sleep after uncomplicated cleft lip repair; immobilizers individualized. |
| 1674 | COVERED | Corrected nf-2036: avoid pressure on repair, supine routine sleep; no universal side-specific rule. |

## Existing safety corrections
- nf-1788: removed unsupported routine bed rest for placenta previa; urgent assessment for bleeding, contractions or pain; RCOG and SOGC guideline 402.
- nf-1813: replaced outdated CG176 with NICE NG232; half-hourly observations until GCS 15 in the specified head injury setting; urgent evaluation is not replaced by monitoring.
- nf-1830, nf-1847, nf-1853, nf-1957, nf-2036: consistent separation of routine infant safe sleep from monitored postoperative airway positioning; immobilizers according to prescribed plan; avoid unnecessary instrumentation.
- All seven corrections synchronized across the original Arabic general-idea file and content.js bilingual distinctions. Cache-busting query strings updated for safety files.

## Progress
2,964 imported questions; 915 CSV-derived questions; expected 3,331 combined practice IDs. 432 held rows remain. Initial review of 1,801/1,801 source entries unchanged. Static checks of the two changed question-bank parts, unique IDs, source rows, translations and new rationales completed; count assertions updated. Full application and browser tests not executed. Other held entries, including jurisdiction-dependent Saudi law/vaccine items and missing graph, remain unresolved. Continue with remaining holds and partial matches. No production merge or deployment.
