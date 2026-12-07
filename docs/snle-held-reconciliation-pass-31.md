# Held-entry reconciliation — pass 31

Baseline: 88 held; 3,223 imported. Inspected original CSV rows and targeted existing stems across all 11 bank parts. Added six adapted questions with authored options, four rationales, English/Arabic concepts and answer distinctions. Two other rows reconciled against existing/new coverage.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1100 | ADDED | nf-3224: gentle breastfeeding hygiene, avoid routine soap and assess attachment. |
| 1040 | ADDED | nf-3225: postoperative breastfeeding pain assessment, prescribed compatible analgesia and supported positioning. |
| 1175 | ADDED | nf-3226: occlusion alarm patient/site/tubing assessment and safe escalation, no forced flush or override. |
| 1177 | ADDED | nf-3227: sublingual nitroglycerin storage, seated administration and emergency plan. |
| 1196 | ADDED | nf-3228: explicitly verified dose in mg/hour, fixed concentration and calculation of mL/hour; do not assume an ambiguous total dose is a rate. |
| 1215 | ADDED | nf-3229: 600 mL divided by 150 mL per portion = four portions; calculation exercise, not a clinical prescription. |
| 1006 | COVERED | nf-3224 and nf-2785: sore red nipples are nonspecific; assess skin and attachment, escalate persistent symptoms. |
| 1053 | COVERED | nf-2686 and nf-1655: bladder distention affects fundal assessment; assist stable patient to void and reassess; do not delay hemorrhage response. |

Targeted references checked: NHS sore nipples and breastfeeding after cesarean, FDA infusion pump clinician guidance, MedlinePlus nitroglycerin, Open RN Nursing Skills math calculations, Merck postpartum care. JSON parsing, unique part-11 IDs, normalized stems and source-row numbers, and new four-option/rationale structure verified before write. Updated count assertions and cache version; full runtime/browser tests and independent clinical review not performed. Targeted keyword screening is not exhaustive semantic deduplication.

Remaining: 80 held; reconciled 1,721/1,801 (95.6%); imported 3,229; CSV-derived 1,180; combined expected practice 3,596. Development branch only; not deployed.
