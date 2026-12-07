# Held-entry reconciliation — pass 23

Baseline: 172 held; 3,169 imported. Reviewed the 22 mental-health and neurological holds listed in pass 22 using original CSV data rows. Eight adapted questions were authored with English/Arabic teaching, distinctions, four rationales and clinical references. One repeated source objective was matched to a new item. Historical schizophrenia subtype terminology, unsafe reliance on fever alone, and blanket device re-zeroing were corrected. References were checked via targeted web searches. Cross-bank comparison used keyword searches over all 11 imported parts; it is not exhaustive semantic deduplication.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1272 | ADDED | nf-3170: A patient being assessed for schizophrenia has markedly disorganized speech and behavior. Which description uses current clinical terminology? |
| 1316 | ADDED | nf-3171: During assessment using Peplau's anxiety model, a patient has a very narrow perceptual field, cannot concentrate on complex instructions and needs repeated simple directions, but can still respond to the nurse. Which level best fits? |
| 1332 | ADDED | nf-3172: In Erikson's psychosocial development theory, which developmental task is conventionally associated with early adulthood? |
| 1349 | ADDED | nf-3173: A patient with an external ventricular drain connected to a fluid-filled ICP transducer is repositioned. What should the trained nurse verify before interpreting the pressure reading? |
| 1358 | ADDED | nf-3174: During observation after a head injury, a child who was previously alert becomes unusually drowsy and repeatedly falls asleep, although still responding when spoken to. What is the priority nursing action? |
| 1361 | ADDED | nf-3175: A patient reports gradually worsening hearing. The nurse notices that the patient sometimes responds to ordinary speech. Which next step best evaluates the reported impairment? |
| 1365 | ADDED | nf-3176: A patient is receiving treatment for bacterial meningitis. Which trend provides the most reassuring evidence of clinical improvement? |
| 1369 | ADDED | nf-3177: An adult with brain metastases has symptomatic vasogenic edema and mass effect. Which prescribed medication is commonly used for temporary relief of edema-related neurological symptoms? |
| 1288 | COVERED | nf-3170: historical disorganized schizophrenia subtype; sudden laughter is nonspecific |

Remaining in selected batch: 13 holds (1251, 1270, 1307, 1314, 1315, 1318, 1326, 1335, 1336, 1339, 1345, 1347, 1374). Remaining overall: 163; imported: 3,177; CSV-derived: 1,128; combined expected practice: 3,544. Static checks on new items and Part 11 JSON passed. Count assertions and cache version updated. Full application/browser tests and independent clinical review not completed. Development branch only; not merged or deployed.
