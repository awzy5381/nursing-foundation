# Held-entry reconciliation — pass 29

Baseline: 103 held; 3,215 imported questions. Reviewed the original CSV and existing questions. Added five sourced maternity questions with authored options, four rationales, bilingual key ideas and answer distinctions. Reconciled six other entries through existing coverage.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1004 | ADDED | nf-3216: primipara and parity conventions; twins count as one pregnancy for parity. |
| 1060 | ADDED | nf-3217: physiological linea nigra and pigmentary changes; distinguish concerning symptoms. |
| 1061 | ADDED | nf-3218: awake supported side-lying breastfeeding after cesarean birth; safe separate infant sleep. |
| 1069 | ADDED | nf-3219: placental and membrane completeness; escalate possible retained tissue and bleeding. |
| 1098 | ADDED | nf-3220: nulliparity as a moderate preeclampsia risk factor under NICE NG133. |
| 373 | COVERED | nf-3205 and nf-3208: prioritization by instability and individualized risk of falls, not blanket injury diagnosis for every older adult. |
| 800 | COVERED | nf-3205: current acuity determines assessment priority, not the label of a postoperative procedure alone; recalled comparison options are unavailable. |
| 956 | COVERED | nf-2732: ovarian cyst management depends on symptoms, ultrasound morphology, size and menopausal status; a 5-cm cyst cannot be assigned a universal follow-up schedule without those details. |
| 1011 | COVERED | nf-2732: small simple ovarian cyst management and the contextual nature of follow-up; size alone does not dictate timing after menstruation. |
| 1087 | COVERED | nf-3218 and nf-2870: side-lying breastfeeding when awake and safe separate infant sleep; no universal nighttime position. |
| 1142 | COVERED | nf-3181: sleeping patient with a PRN hypnotic, and distinction from a scheduled order requiring clarification; no blanket omission rule. |

Remaining: 92 held; reconciled 1,709/1,801 (94.9%); imported 3,220; CSV-derived 1,171; combined expected practice 3,587. Updated count assertions and cache version; corrected stale recovered-length assertion (945 to 1,171). Static checks of part-11 JSON, IDs, source-row uniqueness, four rationales and normalized stems passed; checked new exact stems against earlier parts. Targeted clinical references consulted (Merck, MedlinePlus, NHS, MSF, NICE). Existing coverage does not endorse the original ambiguous or unsafe key. Full clinical review, runtime test execution, browser verification and deployment not completed. Development branch only.
