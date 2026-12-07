# Remaining SNLE CSV audit — pass 4

Reviewed all 59 previously unclassified entries in the first 1,000 data rows of snle_remaining_questions.csv. 45 teaching-objective matches, 14 held for further work; no new questions added in this pass. IDs checked against the development branch part-11.js. This is a coverage review, not a verbatim duplicate or comprehensive clinical-validation claim. Original recall keys are not assumed correct.

| Data row | Disposition | Existing item / reasoning |
|---:|---|---|
| 822 | COVERED | nf-2640 — missed miscarriage requires confirmed nonviability; declining hCG and brown discharge alone insufficient |
| 836 | COVERED | nf-2637 — functional progesterone withdrawal and prostaglandin activity, not universal fall in circulating progesterone |
| 840 | COVERED | nf-2651 — WHO eight contacts |
| 847 | COVERED | nf-2638, nf-2651 — guideline-specific schedule, not universal 8–10 |
| 860 | COVERED | nf-2660 — characteristic trichomoniasis presentation; confirm with testing |
| 864 | COVERED | nf-2681 — pregnancy ambivalence |
| 866 | COVERED | nf-2643 — pica |
| 868 | COVERED | nf-2643 — pica involving nonfood substances |
| 869 | COVERED | nf-2681, nf-2716 — mixed feelings; postpartum distress also warrants assessment |
| 870 | COVERED | nf-2681 — ambivalence |
| 873 | HOLD | Comparative labor-risk options missing; age and parity alone do not determine highest risk |
| 875 | COVERED | nf-2659 — 16 kg may be appropriate for normal prepregnancy BMI in singleton pregnancy |
| 882 | COVERED | nf-2660 — trichomoniasis symptom pattern |
| 884 | COVERED | nf-2643 — clay ingestion is an example; no universal most-common substance |
| 893 | HOLD | Prior preterm labor alone does not establish current contraindication; needs specific current risk and obstetric advice |
| 897 | HOLD | Other comparison patients, age and obstetric details absent |
| 898 | COVERED | nf-2662 — progesterone and implantation |
| 899 | HOLD | Prevalence estimate requires source, population and definition |
| 900 | COVERED | nf-2692 — traditional taking-in phase; assess wellbeing rather than rigidly label |
| 907 | COVERED | nf-2710 — smoking cessation benefits |
| 910 | HOLD | nf-2691 covers nitrazine limitations, but ferning and context-specific membrane assessment merit separate verification |
| 914 | COVERED | nf-2666 — pregnancy travel assessment, hydration and movement |
| 915 | COVERED | nf-2710 — smoking cessation support |
| 920 | HOLD | No universal most common cause of fetal death; timing/population/cause classification unspecified |
| 923 | COVERED | nf-2743 — visceral first-stage labor pain, variable location |
| 926 | COVERED | nf-2715 — approximate maternal blood-volume increase |
| 929 | COVERED | nf-2657 — limit unnecessary digital examinations |
| 934 | HOLD | Adolescent pregnancy can carry increased risk; missing comparator options prevent valid ranking |
| 935 | HOLD | nf-2693 addresses genetic counseling after congenital-anomaly death; dedicated general neonatal bereavement-support item merits review |
| 938 | COVERED | nf-2637 — functional progesterone withdrawal |
| 939 | COVERED | nf-2638, nf-2651 — eight WHO contacts, schedules vary |
| 940 | COVERED | nf-2680 — diabetes-associated fetal overgrowth is a possible complication |
| 949 | COVERED | nf-2710 — antenatal cessation education |
| 950 | COVERED | nf-2703 — expected fundal descent by about two weeks in otherwise normal recovery |
| 952 | HOLD | Health maintenance versus prevention level requires a defined taxonomy and exact intervention |
| 954 | HOLD | nf-2672 covers unsuppressed HIV; add separate sustained viral suppression/shared-decision item using current NIH guidance and local policy |
| 956 | HOLD | Cyst management depends on morphology, symptoms, menopausal status and guideline; nf-2732 is specifically a simple 4-cm cyst |
| 957 | COVERED | nf-2672 — replacement feeding when viral suppression is not achieved; advanced HIV label alone does not establish individualized feeding recommendation |
| 958 | COVERED | nf-2706 — labor pain management as prenatal education |
| 965 | COVERED | nf-2727 — shift hydration earlier, do not cause dehydration |
| 966 | COVERED | nf-2757, nf-2638 — traditional schedule vs risk-based models |
| 967 | HOLD | Occupation does not establish dose of radiation or causality; nf-2719 and nf-2711 cover mechanism and male evaluation |
| 968 | HOLD | Past preterm birth does not automatically justify third-trimester abstinence; need specific indications and clinician guidance |
| 970 | COVERED | nf-2669, nf-2717 — lateral positioning with urgent evaluation of persistent fetal bradycardia |
| 971 | HOLD | ART alone does not establish viral suppression; link to planned shared-decision item for row 954 |
| 972 | COVERED | nf-2661, nf-2717 — labor position changes and circulation |
| 973 | COVERED | nf-2727 — nocturia counseling |
| 974 | COVERED | nf-2728 — arrange safe infant care with parental agreement |
| 976 | COVERED | nf-2710 — cessation education and support |
| 977 | COVERED | nf-2728 — arrange safe infant care without automatic separation |
| 978 | COVERED | nf-2734 — partial expulsion with confirmed retained tissue |
| 979 | COVERED | nf-2710 — smoking cessation support |
| 981 | COVERED | nf-2741 — secondary amenorrhea after excluding pregnancy |
| 985 | COVERED | nf-2654 — breastfeeding with maternal COVID and appropriate precautions |
| 989 | COVERED | nf-2734, nf-2640 — distinguish partial expulsion from retained nonviable pregnancy; positive hCG alone insufficient |
| 990 | COVERED | nf-2640, nf-2734 — retained tissue alone does not distinguish missed from incomplete miscarriage |
| 991 | COVERED | nf-2640, nf-2735 — bleeding color alone does not diagnose miscarriage subtype |
| 995 | COVERED | nf-2752, nf-2639 — characterize discharge, assess infection and possible membrane rupture/labor symptoms |
| 998 | COVERED | nf-2715 — blood-volume increase |

## Corrected scope and next work

The original CSV contains 1,801 data rows (header excluded), not 1,000. Rows 1–1,000 now have dispositions: 733 directly adapted, 221 covered (nonimported), 46 held. Rows 1,001–1,801 (801 additional entries) must still be reconciled against the full bank; do not claim CSV completion. Next start at data row 1001. Resolve held entries separately. Imported bank remains 2,782; no application or browser tests run for this documentation-only commit.

Clinical reference for held HIV feeding items: NIH perinatal guidelines, https://clinicalinfo.hiv.gov/en/guidelines/perinatal/preventing-transmission-infant-feeding — sustained suppression and adherence support shared counseling; replacement feeding eliminates postnatal transmission via breast milk; follow local policy and specialist advice. A blanket prohibition solely based on taking ART is not a valid universal key.
