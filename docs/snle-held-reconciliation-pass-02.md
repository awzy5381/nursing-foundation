# Held-entry reconciliation — pass 2

Baseline: 432 held source rows, 2,964 imported questions, 915 CSV-derived items. Resolved 17 held rows: 10 newly adapted MCQs and seven duplicate teaching-objective matches. Partial brand/generic equivalence coverage in nf-2969's answer distinction is not counted as resolving row 1160; retain it for dedicated review. References checked in this pass include ACOG early pregnancy loss, NICE NG126 and NG133, RCOG Green-top 27a (2026), WHO intrapartum recommendations, CBAHI consultation text on medication verification, AHRQ/ISMP, Resuscitation Council UK 2025, Moorfields, FDA and DailyMed.

| CSV row | Disposition | Item / reasoning |
|---:|---|---|
| 1013 | ADDED | nf-2965: A patient at 9 weeks has light vaginal bleeding. Ultrasound confirms a viable intrauterine pregnancy and the obstetric team diagnoses threatened miscarriage. She asks whether strict bed rest will prevent miscarriage. What should the nurse explain? |
| 1037 | ADDED | nf-2966: At the 20-week scan, an asymptomatic patient is told her placenta is low lying. Which follow-up advice is appropriate under RCOG guidance? |
| 1051 | ADDED | nf-2967: A patient with preeclampsia without severe features has an individualized obstetric monitoring plan. Which teaching should the nurse prioritize? |
| 1126 | ADDED | nf-2968: A low-risk patient in spontaneous labor asks if a routine cleansing enema is necessary to shorten labor. What should the nurse explain? |
| 1144 | ADDED | nf-2969: While checking a dispensed medication before administration, the nurse finds the prepared concentration differs from the verified prescription. The patient has not received the drug. What should the nurse do? |
| 1156 | ADDED | nf-2970: A time-sensitive prescribed medication is unavailable in ward stock. What is the nurse's safest response? |
| 1165 | ADDED | nf-2971: A handwritten medication order contains the abbreviation HS, and the intended administration time is unclear. What is the safest nursing action? |
| 1171 | ADDED | nf-2972: During an IV antibiotic infusion, a patient suddenly develops wheezing, breathing difficulty and hypotension. What should the nurse do immediately? |
| 1172 | ADDED | nf-2973: After administering prescribed eye drops to a cooperative adult, which technique can reduce drainage into the nose and systemic absorption? |
| 1183 | ADDED | nf-2974: A patient starting simvastatin asks whether grapefruit juice is safe with this medication. Which teaching is correct? |
| 1057 | COVERED | nf-2965: threatened miscarriage, individualized follow-up and urgent warning signs; no routine bed rest. |
| 1070 | COVERED | nf-2965: same threatened miscarriage objective; closed cervix alone does not establish pregnancy location or viability. |
| 1103 | COVERED | nf-2965: same unsafe bed-rest premise; heavy bleeding, clots or pain warrant reassessment. |
| 1066 | COVERED | Corrected nf-1788 and new nf-2966: individualized placenta previa advice, follow-up and urgent warning signs; no blanket restriction. |
| 1166 | COVERED | nf-2970: obtain unavailable medication through the approved pharmacy supply process, not informal borrowing. |
| 1189 | COVERED | nf-2971: HS is ambiguous; clarify rather than assume bedtime. |
| 1184 | COVERED | nf-2972: acute respiratory compromise during antibiotic infusion may represent anaphylaxis; stop trigger and activate emergency response. |

## Progress
Imported bank: 2,974. CSV-derived questions: 925. Expected combined practice IDs: 3,341. Held rows remaining: 415. Initial source review remains 1,801/1,801. Static parsing, unique IDs, distinct normalized stems and source rows within part-11, four options, four rationales and bilingual fields verified after GitHub write; all count assertions and cache version updated. Full application/browser tests and production deployment not executed. Targeted duplicate checks do not establish exhaustive semantic deduplication. Jurisdiction-specific legal/schedule items and unresolved ambiguous or incomplete recall cases remain held.
