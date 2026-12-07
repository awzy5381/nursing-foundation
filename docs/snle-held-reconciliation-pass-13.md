# Held-entry reconciliation — pass 13

Baseline: 333 held, 3,038 imported. Seven adapted questions and two coverage matches resolve nine held source rows. Original CSV read by one-based data row; distractors authored. Current reference pages checked (RCH, Merck, CDC, NICE, AAP).

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1637 | ADDED | nf-3039: fracture healing varies by fracture type, location and clinical progress (RCH). |
| 1649 | ADDED | nf-3040: approximate 15 cm length gain in first six months (Merck). |
| 1654 | COVERED | nf-3028: age-appropriate noninvasive temperature measurement under NICE NG143; temporal route not assumed universally preferred. |
| 1660 | COVERED | nf-3039: same source objective as row 1637. |
| 1666 | ADDED | nf-3041: viral pharyngitis features, not diagnosis from negative rheumatic fever assessment (CDC). |
| 1682 | ADDED | nf-3042: indication-specific antiseizure medication monitoring (NICE NG217). |
| 1688 | ADDED | nf-3043: individualized independence in daily living for child with Down syndrome (AAP). |
| 1698 | ADDED | nf-3044: approximate tripling of birth weight by one year (Merck). |
| 1702 | ADDED | nf-3045: urgent aspiration/airway assessment in suspected TEF (Merck). |

Remaining held: 324; imported: 3,045; CSV-derived: 996; expected combined practice: 3,412. Part 11 parsed as JSON, IDs, normalized exact stems and source rows unique in Part 11; seven new items checked for four options/rationales, answer consistency and Arabic teaching. Targeted prior-bank stem scan, not exhaustive semantic deduplication. Existing nf-1842, nf-1890 and nf-1901 retain potentially overgeneralized temperature/fracture advice and need a follow-up correction in all languages. Updated count assertions/cache version; full application/browser tests, independent clinical review, merge and deployment not performed.
