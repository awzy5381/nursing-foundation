# Held-entry reconciliation — pass 32

Baseline: 80 held; 3,229 imported. Inspected original CSV entries and targeted stems in all 11 parts. Five distinct adapted questions added with authored options, four rationales, bilingual concepts and distinctions. One duplicate technique entry reconciled.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1188 | ADDED | nf-3230: product-specific subcutaneous Lovenox technique, skin fold, approximately 90-degree angle and no rubbing. |
| 1209 | COVERED | nf-3230: injection angle depends on product, needle and device; no universal 45-degree rule. |
| 1173 | ADDED | nf-3231: corticosteroids suppress immune responses involved in transplant rejection, with infection and metabolic risks. |
| 1185 | ADDED | nf-3232: organism-specific meningitis treatment, susceptibility and CNS penetration rather than universal penicillin choice. |
| 1009 | ADDED | nf-3233: NHS estimate of about 80% experiencing nausea, vomiting or both, with defined population and clinical red flags. |
| 1125 | ADDED | nf-3234: post-amniocentesis ultrasound confirmation of fetal cardiac activity and procedure-specific follow-up. |

References checked: DailyMed Lovenox instructions, NHS Blood and Transplant, NICE NG240, NHS severe vomiting in pregnancy, Mayo Clinic health information on amniocentesis. JSON parse, unique IDs, normalized stems and source rows within part 11, and new question option/rationale structure checked. Test count assertions and cache version updated. Full application/browser tests and independent clinical review not performed. Development branch only.

Remaining: 74 held; reconciled 1,727/1,801 (95.9%); imported 3,234; CSV-derived 1,185; combined expected practice 3,601. Not deployed.
