# Held-entry reconciliation — pass 15

Baseline: 321 held; 3,048 imported. Three adapted questions and two existing teaching-objective matches resolve five held source rows. Original CSV inspected by one-based data rows. Source recall answers not presumed correct; new distractors authored. Clinical sources checked via RCH, pediatric recovery literature, Seattle Children's, CHOP, Nationwide Children's and AAP.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1634 | ADDED | nf-3049: assess postoperative hydrocele swelling and bruising; red flags. |
| 1665 | COVERED | nf-2940: safe routine sleep for infant reflux, supine; recalled gastric-emptying position is not safe sleep advice. Coverage is a safety-oriented adaptation, not a claim about gastric emptying physiology. |
| 1677 | ADDED | nf-3050: thin yellow-white healing film after hypospadias repair vs complications. |
| 1686 | COVERED | corrected nf-1857 and nf-1837: appropriate monitored recovery positioning per anesthesia plan, rather than blanket prone advice. |
| 1699 | ADDED | nf-3051: age-appropriate approved soft nutrition after cleft palate repair. |

Existing items nf-1837, nf-1857, nf-1950, nf-1953 and nf-2018 rewritten for safe airway monitoring, individualized recovery and bleeding response; nf-2035 answer distinction clarified. Bilingual teaching and references synchronized where revised. Remaining held: 316; imported: 3,051; CSV-derived: 1,002; expected combined practice: 3,418. Parts 10/11 parse and within-file normalized exact stem/ID checks passed, Part 11 source rows unique and new answer structures checked. No exhaustive cross-bank semantic check. Counts/cache version updated. Full application/browser tests, independent clinical review, merge and production deployment not performed.
