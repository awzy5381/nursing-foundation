# Held-entry reconciliation — pass 22

Baseline: 209 held; 3,143 imported. Reviewed original CSV data rows 1251–1378 against initial audit holds and preceding reconciliation logs; inspected 59 unresolved mental-health and neurological entries. Added 26 adapted items with authored distractors, four rationales, bilingual teaching and distinctions, and references located through web searches of NICE, NIMH, OpenStax, and Open RN. Eleven source rows matched existing or safer alternative teaching objectives.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1252 | ADDED | nf-3144: A medically stable inpatient with bipolar disorder declines a voluntary group activity. Which response is most appropriate? |
| 1256 | ADDED | nf-3145: During a planned therapeutic conversation, a patient repeatedly returns to past experiences when discussion turns to an agreed difficult current goal. What is the nurse's most useful initial response? |
| 1267 | ADDED | nf-3146: A patient with paranoid personality disorder is reluctant to share personal details with a new nurse. Which approach is appropriate? |
| 1268 | ADDED | nf-3147: A person with depression asks whether a low serotonin level is the sole proven cause of their illness. Which explanation is accurate? |
| 1273 | ADDED | nf-3148: A patient with acute mania has lost substantial weight, eats very little and is continuously active. What should the nurse include in the care plan? |
| 1277 | ADDED | nf-3149: A patient with abdominal discomfort has had a reassuring initial assessment and reports major recent interpersonal stress. Which interpretation is appropriate? |
| 1281 | ADDED | nf-3150: A patient with obsessive-compulsive disorder spends hours cleaning because of intrusive contamination fears. Which psychological treatment should the nurse support as part of the specialist plan? |
| 1283 | ADDED | nf-3151: A patient describes dissatisfaction with personal identity, abilities and social roles. Which assessment domain is most directly relevant? |
| 1287 | ADDED | nf-3152: An inpatient reports new difficulties seeing and hearing. The chart documents bipolar disorder and recent disorganized speech. What should the nurse do? |
| 1289 | ADDED | nf-3153: An adult has an acute manic episode and is taking neither an antipsychotic nor a mood stabilizer. Under NICE CG185, which prescribed treatment is an appropriate initial option? |
| 1290 | ADDED | nf-3154: A newly admitted psychiatric inpatient has no established nursing baseline. Which initial assessment plan is appropriate? |
| 1291 | ADDED | nf-3155: A patient with OCD is distressed when another inpatient needs to use a shared bathroom that the patient has repeatedly cleaned. What should the nurse do? |
| 1295 | ADDED | nf-3156: A patient refuses prescribed medication, saying the nurse is trying to poison them. Which initial response is best? |
| 1298 | ADDED | nf-3157: An older adult who recently lost a spouse has stopped bathing, frequently misses meals and is no longer taking prescribed medication reliably. Which nursing action is most appropriate? |
| 1299 | ADDED | nf-3158: In a theoretical discussion of defense mechanisms, an adult under stress temporarily resumes a previously outgrown pattern of dependence. Which term describes this psychodynamic concept? |
| 1305 | ADDED | nf-3159: During a therapeutic conversation, a patient becomes tearful and then pauses silently while appearing willing for the nurse to remain. Which response is most therapeutic? |
| 1313 | ADDED | nf-3160: A patient with schizophrenia repeatedly removes an IV cannula. A PRN haloperidol order exists for specific severe agitation criteria. The patient is currently calm. Which nursing action is appropriate? |
| 1319 | ADDED | nf-3161: A patient experiencing psychosis greets the newly introduced nurse as their sister. Which response is most appropriate? |
| 1325 | ADDED | nf-3162: A person with schizophrenia holds a fixed persecutory belief despite contradictory evidence. How is this delusion classified in the conventional positive-negative symptom framework? |
| 1327 | ADDED | nf-3163: A patient fears that hospital meals are poisoned and has begun avoiding food and fluids. Which approach is most appropriate? |
| 1328 | ADDED | nf-3164: What is a primary purpose of a voluntary mental-health peer-support group? |
| 1330 | ADDED | nf-3165: A person presents with several nights without sleep, very little food intake and unusual behavior. What is the most appropriate initial nursing plan? |
| 1340 | ADDED | nf-3166: Which pattern is commonly associated with early typical Alzheimer disease and warrants cognitive assessment? |
| 1357 | ADDED | nf-3167: A stroke survivor with right-sided weakness can transfer with assistance and wants to walk to the bathroom safely. Which rehabilitation goal is appropriate? |
| 1360 | ADDED | nf-3168: A patient being treated for bacterial meningitis has headache and marked photophobia. Which environmental intervention may improve comfort? |
| 1377 | ADDED | nf-3169: A patient with Parkinson disease has difficulty bringing food to the mouth because of tremor and bradykinesia. Swallowing safety has been assessed and oral feeding is appropriate. Which support is most useful? |
| 1259 | COVERED | nf-2854: regular physical activity and individualized ADHD care |
| 1262 | COVERED | nf-3145: past-focused discussion alone does not establish resistance |
| 1263 | COVERED | nf-3145: same resistance objective |
| 1265 | COVERED | nf-3144: explore negative experiences and respect activity preferences |
| 1301 | COVERED | nf-3145: same resistance objective |
| 1309 | COVERED | nf-3151: self-concept domain and open assessment question |
| 1317 | COVERED | nf-3148: individualized nutrition during mania; no universal menu |
| 1329 | COVERED | nf-3158: regression as theoretical concept, clinical caveats |
| 1333 | COVERED | nf-3148: energy- and protein-rich finger foods when safe |
| 1362 | COVERED | nf-3167: mobility depends on assessed function, not hemiplegia alone |
| 1378 | COVERED | nf-3121: stroke-specific blood pressure monitoring and targets |

Remaining in selected batch: 22 holds (1251, 1270, 1272, 1288, 1307, 1314, 1315, 1316, 1318, 1326, 1332, 1335, 1336, 1339, 1345, 1347, 1349, 1358, 1361, 1365, 1369, 1374). Do not treat historical diagnostic terminology or legal criteria as current without a dedicated source.

Remaining held: 172; imported: 3,169; CSV-derived: 1,120; expected combined practice: 3,536. Re-fetched committed Part 11 and parsed JSON; IDs, normalized stems and source rows unique within Part 11. All 26 new items passed checks for four distinct options, four rationales, keyed rationale consistency and bilingual fields. Count assertions and cache version synchronized. Targeted references checked; full cross-bank semantic comparison, application/browser tests and independent clinical review not completed. Development branch only; not merged or deployed.
