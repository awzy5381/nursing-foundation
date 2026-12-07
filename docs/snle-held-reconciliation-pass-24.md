# Held-entry reconciliation — pass 24

Baseline: 163 held; 3,177 imported. Reviewed the 13 remaining mental-health and neurological holds listed in pass 23 using original CSV records. Added 12 adapted items, matched one source objective to the new mania safety question. Sources were checked through targeted web searches, including the Saudi Mental Health Care Law Article 13, NICE, NHS, Open RN, MedlinePlus, Cancer Research UK, and pediatric severe TBI guidelines. Corrected potentially misleading recall keys (diagnosis of FND from stress alone, routine hypnotic omission without an explicit PRN indication, automatic injury risk from hypomania, and nonspecific diuretic therapy after craniotomy). The pediatric question specifies severe TBI and documented intracranial hypertension; it is not a generic postoperative recommendation. Keyword comparison against all imported parts is not exhaustive semantic deduplication.

| CSV row | Disposition | Evidence |
|---:|---|---|
| 1251 | ADDED | nf-3178: A colleague privately tells a nurse that they have stopped prescribed maintenance treatment for bipolar disorder. There is no current evidence of impaired practice or immediate danger. What is the most appropriate initial response? |
| 1270 | ADDED | nf-3179: Under Article 13 of Saudi Arabia's Mental Health Care Law, which situation meets the stated criteria for standard involuntary admission to a mental health treatment facility? |
| 1307 | ADDED | nf-3180: An adult reports sudden visual loss after a major stressful event. Initial tests are unrevealing. Which statement about functional neurological disorder (FND) is accurate? |
| 1314 | ADDED | nf-3181: A hospitalized patient has an order for an as-needed bedtime hypnotic for insomnia. At the scheduled assessment the patient is sleeping normally. What should the nurse do? |
| 1315 | ADDED | nf-3182: A patient with bipolar disorder reports hearing a voice that other people cannot hear. Which assessment is most important before selecting a nursing care priority? |
| 1318 | ADDED | nf-3183: A patient with an acute manic episode is pacing continuously, climbing onto furniture and acting impulsively. Which nursing care priority is most urgent? |
| 1326 | ADDED | nf-3184: A patient with a dissociative disorder reports recurrent gaps in autobiographical memory. Which approach best informs the nursing care plan? |
| 1335 | ADDED | nf-3185: Which history is a recognized association with dissociative disorders, although it does not establish the diagnosis? |
| 1339 | ADDED | nf-3186: Following removal of a brain tumor, which trend is most reassuring during serial neurological observations? |
| 1345 | ADDED | nf-3187: A community nurse discovers that an older adult with dementia has run out of prescribed medication and the primary caregiver is struggling to manage refills. What is the best response? |
| 1347 | ADDED | nf-3188: A stable patient with hemiparesis is positioned supine according to an individualized rehabilitation plan. The nurse uses a trochanter roll alongside the lateral hip and thigh. What is its purpose? |
| 1374 | ADDED | nf-3189: A child with severe traumatic brain injury has undergone neurosurgery and develops documented intracranial hypertension. Which prescribed treatment is supported by pediatric severe TBI guidelines for acute ICP control? |
| 1336 | COVERED | nf-3183: individualized risk in mania/hypomania |

All 13 selected holds resolved. Remaining overall: 150; imported: 3,189; CSV-derived: 1,140; combined expected practice: 3,556. Static checks on new items and Part 11 JSON passed. Count assertions and cache version updated. Full application/browser tests and independent clinical review not completed. Development branch only; not merged or deployed.
