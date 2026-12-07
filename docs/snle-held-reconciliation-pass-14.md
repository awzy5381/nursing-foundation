# Held-entry reconciliation — pass 14

Baseline: 324 held, 3,045 imported. Three newly adapted questions resolve three held source rows. Original CSV inspected (one-based data rows); options authored. NICE, RCH, Medicines for Children, Leeds Teaching Hospitals and WHO reference pages checked.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1638 | ADDED | nf-3046: safe oral liquid medication administration to preschoolers; no coercion. |
| 1673 | ADDED | nf-3047: PDA closure discharge teaching, individualized instructions and urgent red flags. |
| 1695 | ADDED | nf-3048: varied diet with adequate energy, protein and micronutrients. |

Safety corrections to existing items (not counted as added or additional resolved source rows): nf-1842 (neonatal axillary temperature under NICE NG143), nf-1890 (femoral fracture assessment and radiographs before cast removal), nf-1901 (specified distal radial buckle injury and three-week splint duration). English and Arabic concept teaching and answer distinctions synchronized, references updated. Remaining held: 321; imported: 3,048; CSV-derived: 999; combined expected practice: 3,415. Part 11 JSON parse, unique IDs, normalized exact stems and source rows checked; new question structure and corrected item answer alignment checked. Targeted prior-bank search, not exhaustive semantic deduplication. Test assertions and cache versions updated, but full app/browser tests, independent clinical review, merge and production deployment not performed. Remaining postoperative tonsillectomy positioning questions need consistency review before release.
