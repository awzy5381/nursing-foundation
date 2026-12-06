# Held-entry reconciliation — pass 4

Baseline: 413 held source rows; 2,974 imported questions; 925 CSV-derived items. Four adapted questions and one existing teaching-objective match resolve five held rows. Original source rows checked against snle_remaining_questions.csv; new distractors authored.

| CSV data row | Disposition | Item / reasoning |
|---:|---|---|
| 1348 | ADDED | nf-2975: in-situ cerebral thrombosis at an atherosclerotic plaque, distinguished from embolism and hemorrhage. American Stroke Association. |
| 1353 | ADDED | nf-2976: sudden confusion at home requires emergency assessment; medication history is supportive, not the first priority. NHS. |
| 1352 | ADDED | nf-2977: visual evoked potentials assess optic nerve/post-retinal pathway function; ISCEV 2025 standard. |
| 1375 | ADDED | nf-2978: normal uncontaminated adult CSF contains no red cells; traumatic tap or bleeding requires contextual interpretation. MedlinePlus. |
| 1372 | COVERED | nf-1595 already tests Cushing response directly. Corrected nf-1816 to urgent reassessment of new confusion after head injury, rather than inferring tachycardia. Cushing response is late and its absence does not exclude intracranial injury. |

## Verification
All 11 imported bank parts parsed as JSON arrays after GitHub write: 2,978 items and 2,978 unique IDs; 929 CSV-derived items. Each new normalized stem occurs once in the imported bank. Verified four options, four rationales, correct-answer rationale and bilingual concepts/distinctions for new items; checked corrected nf-1816 English/Arabic fields and cache versions. Count assertions updated to 2,978 imported and 3,345 expected combined practice IDs. Full application and browser tests, independent clinical review, production merge and deployment not performed. Exact stem checks do not establish exhaustive semantic deduplication.

Remaining held source rows: 408.
