# Held-entry reconciliation — pass 12

Baseline: 338 held, 3,035 imported. Three adapted items and two existing coverage matches resolve five held rows. Original CSV rows checked. Options authored; clinical source pages checked.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1586 | COVERED | nf-1829, corrected to explicit NHS pathway (3–6 months); corrupted recall key not reproduced. |
| 1627 | COVERED | nf-1829, same learning objective; corrupted recall key not reproduced. |
| 1629 | ADDED | nf-3036: RCH dehydration guideline, combined severe signs rather than sunken eyes alone. |
| 1642 | ADDED | nf-3037: Nationwide Children's cleft palate postoperative advice, confirm surgeon-specific pacifier restrictions. |
| 1646 | ADDED | nf-3038: EAU pediatric urology, usual repair age 6–18 months, individualized indications. |

Rows 1633 and 1652 were already classified as covered and are not counted again. Remaining held: 333; imported: 3,038; CSV-derived: 989; combined expected practice: 3,405. Part 11 parsed as JSON; exact IDs, stems and source rows checked for uniqueness; targeted existing-bank search only, not exhaustive semantic deduplication. Test counts and cache version updated; full application tests, independent clinical review, merge and deployment not performed.
