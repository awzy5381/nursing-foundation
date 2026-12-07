# Held-entry reconciliation — pass 30

Baseline: 92 held; 3,220 imported. Read the original CSV data rows 893, 968, 1045 and 1113. Added three distinct adapted maternity questions with authored options, four rationales, English/Arabic concepts and decision distinctions. The two prior-preterm-birth recalls share one objective; do not teach blanket abstinence. Checked targeted question text in the existing bank; this is not exhaustive semantic deduplication.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 893 | ADDED | nf-3221: individualized advice on intercourse after previous preterm birth; current symptoms and maternity guidance determine restrictions. |
| 968 | COVERED | nf-3221: same prior-preterm-birth counseling objective; no universal third-trimester abstinence rule. |
| 1045 | ADDED | nf-3222: inadequately controlled overt hyperthyroidism and increased preterm birth risk; distinguish controlled disease. |
| 1113 | ADDED | nf-3223: varied breastfeeding nutrition, adequate protein and lower-mercury fish. |

References checked: UCLH preterm-birth antenatal care, NIDDK thyroid disease in pregnancy, CDC maternal diet and breastfeeding. Part-11 parsed as JSON; unique IDs, normalized stems and CSV row numbers checked within part-11, and four-option/rationale structure checked for the new items. Updated test count assertions and browser cache version. Full runtime and browser tests, independent clinical review and deployment not completed.

Remaining: 88 held; reconciled 1,713/1,801 (95.1%); imported 3,223; CSV-derived 1,174; combined expected practice 3,590. Development branch only.
