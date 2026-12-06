# Remaining SNLE CSV audit — pass 5

Data rows 1001–1040 (one-based), verified against 2,782 existing imported questions across parts 1–11. 7 adapted questions, 19 teaching-objective matches, 14 held. New options are authored because CSV supplies recall stems and answers, not original options. Each new item has four rationales, English and Arabic key ideas and answer distinctions, CSV attribution and a clinical reference. Coverage means teaching-objective overlap, not necessarily verbatim duplication.

| Row | Disposition | Item / reasoning |
|---:|---|---|
| 1001 | COVERED | nf-2714: epidural analgesia; individualized choice, not mandatory at any dilation |
| 1002 | COVERED | nf-2659: 15 kg within the typical singleton normal-BMI range; BMI and trajectory required |
| 1003 | HOLD | Recall answer repeats the stated delivery plan; meaningful preoperative nursing objective needs full scenario |
| 1004 | HOLD | Primipara definition needs source and explicit parity convention |
| 1005 | COVERED | nf-2655: assess maternal stability and bleeding; assess fetus as appropriate; avoid digital examination until previa excluded |
| 1006 | HOLD | Redness alone is nonspecific; distinct nipple assessment objective requires review |
| 1007 | COVERED | nf-2741: secondary amenorrhea; restrictive eating warrants assessment |
| 1008 | COVERED | nf-2657: limit unnecessary digital examinations |
| 1009 | HOLD | Nausea/vomiting frequency varies with definitions and populations; verify source |
| 1010 | COVERED | nf-2741: secondary amenorrhea |
| 1011 | HOLD | A 3 cm cyst alone does not justify follow-up after menstruation; morphology, symptoms and age needed; see nf-2732 |
| 1012 | ADDED | nf-2783: fundus at umbilicus around 20 weeks |
| 1013 | HOLD | Routine bed rest for threatened miscarriage is not established therapy; review safe counseling item |
| 1014 | COVERED | nf-2783 distinction: fundal height in cm approximates gestational weeks after 20 weeks |
| 1015 | COVERED | nf-2726: untreated chlamydia can cause PID |
| 1016 | ADDED | nf-2784: gentle postpartum perineal hygiene |
| 1017 | ADDED | nf-2785: assess attachment/milk transfer rather than rigid three-hour feeding |
| 1018 | COVERED | nf-2758: placental separation signs |
| 1019 | COVERED | nf-2656: follow-up and labor/warning signs |
| 1020 | ADDED | nf-2786: placental trophoblast produces hCG |
| 1021 | COVERED | nf-2651: eight WHO contacts; source answer 89 appears corrupted |
| 1022 | COVERED | nf-2657: minimize unnecessary digital examinations after rupture, not universal ban on indicated examinations |
| 1023 | HOLD | Blanket prohibition on breastfeeding with HIV requires guideline-specific correction; unresolved row 954 also relevant |
| 1024 | HOLD | Negative hCG and dark bleeding do not diagnose missed miscarriage; nf-2640 and nf-2650 address relevant concepts |
| 1025 | HOLD | Unspecified menstrual concern; caffeine reduction is not universally indicated |
| 1026 | ADDED | nf-2787: disproportionate uterine enlargement may suggest complete molar pregnancy |
| 1027 | COVERED | nf-2714 and nf-2701: individualized analgesia; assess concerning severe pain and abnormal fetal status promptly |
| 1028 | ADDED | nf-2788: ICSI versus conventional IVF and IUI |
| 1029 | COVERED | nf-2651: eight WHO contacts |
| 1030 | COVERED | nf-2715: approximately 40–50% blood-volume increase |
| 1031 | COVERED | nf-2669 and nf-2717: lateral positioning, assessment and prompt escalation |
| 1032 | COVERED | nf-2677: postpartum observation schedule depends on risk, policy and timing |
| 1033 | HOLD | Routine screening at 24–28 weeks covered by nf-1404, but screening timing is not identical to disease onset |
| 1034 | COVERED | nf-1772: McRoberts maneuver |
| 1035 | ADDED | nf-2789: suspected ruptured ectopic pregnancy and hemorrhagic shock |
| 1036 | HOLD | Traditional transition terminology requires definition and distinction from contemporary labor phase definitions |
| 1037 | HOLD | Bed rest does not prevent placenta previa; existing nf-1788 also keys bed rest and needs separate safety review before release |
| 1038 | HOLD | Urge to push with rapid labor merits prompt assessment; need safe examination/obstetric response wording |
| 1039 | COVERED | nf-2748: breastfeeding promotes oxytocin-mediated uterine contraction |
| 1040 | HOLD | Postoperative pain-specific breastfeeding support and positioning deserve separate review; nf-2785 addresses attachment |

Progress: 1,040 of 1,801 data rows reviewed; 761 not reviewed; 60 held cumulatively. Total imported bank 2,789; CSV-derived questions 740. Structural checks: parsed JSON, unique IDs and CSV rows, four options and rationales. Updated expected counts in test.js, test-browser.js and test-navigation.js; full application tests not run. Next data row 1041. Existing nf-1788 requires safety review; do not treat historical recall answer as clinical guidance.
