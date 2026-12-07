# Held-entry reconciliation — pass 17

Baseline: 307 held; 3,059 imported. Original CSV inspected by one-based data row. Three new adapted questions and three coverage matches resolve six held rows. Recall answers not presumed correct; distractors authored. Previous reconciliation logs checked for these row numbers.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1735 | COVERED | nf-3055: recurrent UTI hygiene, front-to-back wiping as low-risk advice without claiming proven standalone prevention. |
| 1738 | ADDED | nf-3060: episode counts alone cannot establish gastrointestinal output volume; measure and document accurately. |
| 1743 | COVERED | nf-3025: low sodium and clinical dehydration severity must be evaluated separately; source cutoff and severity claim not adopted. |
| 1745 | ADDED | nf-3061: normal sodium is consistent with isonatremic dehydration when fluid deficit is established. |
| 1769 | ADDED | nf-3062: definition of arterial oxygen partial pressure, distinguished from saturation. |
| 1788 | COVERED | nf-3062: repeated PaO2 definition. |

Remaining held: 301; imported: 3,062; CSV-derived: 1,013; expected combined practice: 3,429. References verified via OpenStax, SAEM, RCH and MedlinePlus. Part 11 JSON parsed before editing; normalized exact stems, IDs and source rows unique within Part 11; new four-option rationale and answer consistency checks passed. Targeted prior-bank search is not exhaustive semantic deduplication. Test count assertions and part-11 cache version updated. Full application/browser tests, independent clinical review, merge and production deployment not performed.
