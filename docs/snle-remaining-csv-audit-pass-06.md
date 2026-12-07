# Remaining SNLE CSV audit — pass 6

Data rows 1041–1100 (one-based), reviewed against the imported bank. 10 newly adapted questions; 26 teaching-objective matches; 24 held for more specific reference, context or correction. Covered means the existing bank addresses a related teaching objective, not necessarily identical wording or complete coverage of every nuance. Original CSV supplies recall questions and answers, not four original options: new distractors are authored and recall keys corrected where needed. Each new question includes four rationales, English and Arabic key ideas and answer distinctions, source-row attribution and clinical references checked against NHS, NICE, CDC, RCOG and Merck Manual.

| Row | Disposition | Item / reasoning |
|---:|---|---|
| 1041 | ADDED | nf-2790: reduced movement requires immediate assessment; regular movement is reassuring but not proof of health |
| 1042 | COVERED | nf-2651: WHO eight contacts; schedules vary |
| 1043 | COVERED | nf-2292: use institution-specific pitting edema scale; severity of preeclampsia not graded by edema alone |
| 1044 | COVERED | nf-2677: maternal postbirth observation and stability |
| 1045 | HOLD | Uncontrolled hyperthyroidism and preterm birth risk: distinguish from controlled disease; dedicated reference needed |
| 1046 | COVERED | nf-2670: implantation begins around six to seven days; initiation differs from completion |
| 1047 | COVERED | nf-1772: assess for shoulder dystocia and activate assistance; exhaustion alone does not justify repeated pushing |
| 1048 | COVERED | nf-2748: oxytocin physiology; milk ejection and uterine contraction; milk production is a separate objective |
| 1049 | COVERED | nf-2787: possible uterine enlargement with mole |
| 1050 | ADDED | nf-2791: specialist-planned molar tissue evacuation and surveillance |
| 1051 | HOLD | Strict salt restriction or rest alone is not evidence-based preeclampsia management; individualized monitoring and warning signs required |
| 1052 | ADDED | nf-2792: severe diastolic hypertension even with negative protein dipstick |
| 1053 | HOLD | Emptying bladder may aid routine fundal assessment but should not delay urgent hemorrhage evaluation; dedicated item needed |
| 1054 | COVERED | nf-2654: breastfeeding with COVID precautions |
| 1055 | COVERED | nf-2681: postpartum adaptation; appropriate support seeking is compatible with recovery |
| 1056 | HOLD | Breast tenderness advice needs symptom severity and assessment context |
| 1057 | HOLD | Routine bed rest does not prevent miscarriage; unresolved row 1013 |
| 1058 | HOLD | HELLP-related drug selection requires named drug, platelet count, bleeding risk and indication |
| 1059 | HOLD | Menstrual symptoms and interventions unspecified; avoid universal sodium restriction |
| 1060 | HOLD | Physiological pregnancy pigmentation needs distinct item and reference |
| 1061 | HOLD | Side-lying feeding requires safe sleep counseling, awake supervision and positioning; no bedsharing inference |
| 1062 | COVERED | nf-2783: approximate relationship between fundal height and weeks |
| 1063 | ADDED | nf-2793: placental abruption versus previa/accreta |
| 1064 | ADDED | nf-2794: serious risk of uterine scar rupture in trial of labor |
| 1065 | ADDED | nf-2795: cesarean recovery teaching |
| 1066 | HOLD | Individualized previa counseling needed; avoid blanket restriction; nf-1788 flagged for safety review |
| 1067 | HOLD | Fixed fluid increment depends on reference, total water versus beverage and individual needs |
| 1068 | ADDED | nf-2796: meconium warrants risk assessment; does not independently prove hypoxia |
| 1069 | HOLD | Placental completeness inspection and retained tissue require dedicated item |
| 1070 | HOLD | Same unsafe blanket bed rest advice as 1013 and 1057 |
| 1071 | HOLD | Advanced age is a risk factor, not sufficient to rank labor complications without alternatives |
| 1072 | COVERED | nf-2636: pudendal nerve block region; precise technique not needed for general nursing objective |
| 1073 | COVERED | nf-2704: postmenopausal bleeding requires exclusion of endometrial cancer; not necessarily most common cause |
| 1074 | COVERED | nf-2659: normal-BMI singleton gestational weight gain |
| 1075 | COVERED | nf-2710: smoking cessation and support |
| 1076 | HOLD | Physiological hemodilution versus iron-deficiency anemia needs separate question |
| 1077 | COVERED | nf-1089 and nf-1093: continue breastfeeding as tolerated with mastitis |
| 1078 | HOLD | Guideline- and setting-specific HIV infant feeding counseling; unresolved row 954 |
| 1079 | HOLD | Genitourinary syndrome of menopause and infection susceptibility need distinct reference |
| 1080 | ADDED | nf-2797: severe hypertension before 20 weeks requires immediate escalation |
| 1081 | COVERED | nf-1772: McRoberts first-line maneuver; suprapubic pressure as indicated; do not use fundal pressure |
| 1082 | ADDED | nf-2798: asymptomatic benign fibroids often require no treatment |
| 1083 | COVERED | nf-2714: individualized labor analgesia, no mandatory dilation threshold |
| 1084 | COVERED | nf-2670: approximately six to seven days; corrupted recall value |
| 1085 | COVERED | nf-1818: maturation commonly around 35–36 weeks; variable, not 28 weeks as universal |
| 1086 | ADDED | nf-2799: all three LAM criteria |
| 1087 | HOLD | Same positioning and safe sleep issue as row 1061 |
| 1088 | COVERED | nf-2657: minimize unnecessary digital examinations after membrane rupture |
| 1089 | HOLD | Fetal weight alone cannot establish gestational age; growth chart and reference needed |
| 1090 | COVERED | nf-2660: trichomoniasis symptoms; testing needed |
| 1091 | HOLD | Depression is not a reliable general side effect of endogenous hCG; distinguish hormone physiology from medication effects |
| 1092 | COVERED | nf-2670: implantation timing, but uterine entry precedes implantation; exact entry timing remains separate objective |
| 1093 | COVERED | nf-1591: high mobile presenting part increases cord prolapse risk |
| 1094 | HOLD | No universal contraindication to Leopold maneuvers in HELLP; clinical context and exact options required |
| 1095 | COVERED | nf-1828 and nf-2164: timing if performing self-examination; awareness and recommended screening remain important |
| 1096 | HOLD | Internal fetal scalp electrode prerequisites and contraindications need dedicated item |
| 1097 | COVERED | nf-2656: routine follow-up and labor/warning signs; individualized timing |
| 1098 | HOLD | Nulliparity as preeclampsia risk factor requires distinct objective |
| 1099 | COVERED | nf-2656: routine follow-up with individualized delivery planning |
| 1100 | HOLD | Breast hygiene counseling needs dedicated reference; avoid unnecessary soap and irritation |

Progress: 1,100 of 1,801 data rows reviewed; 701 unreviewed; 84 held cumulatively. Total imported bank 2,799; CSV-derived items 750. Structural validation: JSON parse, unique CSV row IDs and question IDs in part 11, four options and rationales. Expected counts updated in test.js, test-browser.js and test-navigation.js. Full application/browser tests not run. Next data row 1101. Previously identified safety concern nf-1788 remains unresolved; review before release.
