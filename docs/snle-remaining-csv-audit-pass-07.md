# Remaining SNLE CSV audit — pass 7

Reviewed data rows 1101–1138 (one-based). 8 newly adapted questions, 19 teaching-objective matches, 11 held. Original recall options are unavailable in CSV; authored options and source-row attribution included. Clinical guidance checked against NICE, CDC, NHS, RCOG and Merck Manual. Existing question references indicate conceptual overlap, not necessarily exact duplicates.

| Row | Disposition | Item / reasoning |
|---:|---|---|
| 1101 | ADDED | nf-2800: suprapubic pressure as adjunct to McRoberts; no fundal pressure |
| 1102 | HOLD | Seizure observation and documentation require dedicated pregnancy-specific item; immediate stabilization takes precedence |
| 1103 | HOLD | Routine bed rest is not proven to prevent miscarriage; see earlier holds |
| 1104 | HOLD | Supportive care during crowning requires fetal and maternal assessment context; comfort alone not universally first |
| 1105 | HOLD | Most common condition depends on population and definition |
| 1106 | COVERED | nf-2714: no mandatory cervical dilation threshold for epidural |
| 1107 | HOLD | No blanket Leopold maneuver contraindication for HELLP; prior row 1094 |
| 1108 | COVERED | nf-1783: head-of-bed elevation for heartburn |
| 1109 | ADDED | nf-2801: supported sitting and effective attachment |
| 1110 | COVERED | nf-2669 and nf-2717: position change and urgent escalation for profound bradycardia |
| 1111 | COVERED | nf-2714: individualized labor analgesia |
| 1112 | COVERED | nf-2714: epidural is an available option, not mandatory at 3 cm |
| 1113 | HOLD | Balanced lactation nutrition and fish mercury counseling merit dedicated source |
| 1114 | COVERED | nf-2800: suprapubic pressure specifically for shoulder dystocia, not generic difficult labor |
| 1115 | HOLD | Multiple hormones increase during pregnancy; needs precise comparison |
| 1116 | COVERED | nf-2674: ultrasonography evaluates growth and anatomy; fetal wellbeing may require additional surveillance |
| 1117 | COVERED | nf-2720: decreased lower esophageal sphincter tone |
| 1118 | ADDED | nf-2802: monitored oxytocin augmentation after assessment |
| 1119 | COVERED | nf-1217: molar pregnancy involves abnormal trophoblast; classic appearance is not diagnostic alone |
| 1120 | COVERED | nf-2757: traditional schedule, distinguish WHO contacts and individualized care |
| 1121 | COVERED | nf-1770: tubal ectopic pregnancy, ampulla most common segment |
| 1122 | ADDED | nf-2803: position change and assessment for variable decelerations |
| 1123 | COVERED | nf-2662: estrogen priming precedes progesterone-driven secretory transformation; breast growth is a separate objective |
| 1124 | ADDED | nf-2804: physiological hemodilution |
| 1125 | HOLD | Post-amniocentesis fetal heart assessment and procedure-specific monitoring require dedicated source |
| 1126 | HOLD | Routine enema is not recommended in labor; dedicated source-based item still needed |
| 1127 | COVERED | nf-2724 and nf-2739: hyperemesis, fluid and electrolyte assessment |
| 1128 | COVERED | nf-2804: plasma volume rises disproportionately relative to red cell mass |
| 1129 | ADDED | nf-2805: prolactin synthesis versus oxytocin ejection |
| 1130 | COVERED | nf-2717: lateral positioning reduces aortocaval compression |
| 1131 | ADDED | nf-2806: inactivated influenza vaccine during pregnancy |
| 1132 | COVERED | nf-2717: lateral position reduces compression; not exclusive left-side rule for all rest |
| 1133 | COVERED | nf-2677: postpartum observation schedule according to policy and risk, not universally fixed |
| 1134 | HOLD | HIV infant feeding requires setting-specific shared counseling and viral suppression assessment; prior unresolved rows |
| 1135 | HOLD | Fetal heart detection depends on gestational age and technique; avoid unnecessary Doppler exposure |
| 1136 | COVERED | nf-2677: postpartum monitoring frequency according to risk and approved protocol |
| 1137 | ADDED | nf-2807: NICE second-stage intermittent auscultation at least every 5 minutes, correcting recall key |
| 1138 | COVERED | nf-2677: immediate postpartum observation schedule according to risk and policy |

Progress: 1,138 of 1,801 data rows reviewed; 663 unreviewed; 95 cumulative holds. Total imported bank 2,807; CSV-derived items 758. Static JSON parsing, unique IDs/CSV rows and option/rationale structure checked; count assertions updated in test.js, test-browser.js and test-navigation.js. Full app/browser tests not run. Next: row 1139, pharmacology. Existing nf-1788 remains a known safety review item before release.
