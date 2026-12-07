# Remaining SNLE CSV audit — pass 13

Reviewed one-based CSV data rows 1331–1380 (mental health and neurological nursing). 9 adapted questions, 16 conceptual matches, 25 held. New options are authored, not recovered original options. References checked: NICE CG185, NG222, NG232, NG240, NG236, NHS hydrocephalus and Merck/MSD Manual. Conceptual matches are targeted stem comparisons, not exhaustive semantic deduplication. The existing hourly neuro-observation recall item nf-1813 needs reconciliation before release; do not interpret its frequency as universally safe.

| Row | Disposition | Item / reasoning |
|---:|---|---|
| 1331 | ADDED | nf-2856: hydration and lithium toxicity prevention |
| 1332 | HOLD | Erikson age stage versus developmental task failure is ambiguous; psychiatric symptoms do not establish stage |
| 1333 | HOLD | individualized nutrient and hydration assessment; finger foods may be useful but need dedicated source |
| 1334 | COVERED | nf-2282: individualized environmental and fall safety; no universal priority without acuity |
| 1335 | HOLD | family history alone is nonspecific; distinguish trauma and other risk factors |
| 1336 | HOLD | hypomania does not automatically establish injury risk; individualized assessment |
| 1337 | ADDED | nf-2857: indications for specialist ECT |
| 1338 | COVERED | nf-1098 and nf-1102: urgent recognition of shunt obstruction and neurological deterioration |
| 1339 | HOLD | improvement must be assessed against preoperative deficits, surgical site and baseline |
| 1340 | HOLD | depression is not the defining sign of Alzheimer disease |
| 1341 | COVERED | nf-593: individualized range of motion, not passive only for all weakness |
| 1342 | COVERED | nf-74 and nf-215: seizure safety and airway protection |
| 1343 | COVERED | nf-2282: individual safety assessment in dementia |
| 1344 | ADDED | nf-2858: guideline-defined half-hourly minimum observations and escalation; nf-1813's hourly recall key flagged for reconciliation |
| 1345 | HOLD | medication identity, urgency and prescribing arrangements unspecified |
| 1346 | COVERED | nf-1814: focal deficits and language symptoms; consider contralateral cerebral lesion |
| 1347 | HOLD | positioning equipment indication and skin safety need source |
| 1348 | HOLD | thrombotic stroke mechanisms include more than large-vessel atherosclerosis; dedicated item needed |
| 1349 | HOLD | invasive ICP device type and institution-specific leveling/zeroing protocol required |
| 1350 | COVERED | nf-212 and nf-2858: individualized postoperative/neurological assessment principles |
| 1351 | ADDED | nf-2859: postoperative meningeal signs and urgent infection assessment |
| 1352 | HOLD | visual evoked potential technique needs distinct source |
| 1353 | HOLD | acute confusion requires urgent assessment, not medication history alone |
| 1354 | COVERED | nf-2858 and nf-2863: neurological monitoring and airway assessment |
| 1355 | COVERED | nf-1814: focal cerebral motor findings; hemiparesis alone does not localize to one lobe |
| 1356 | ADDED | nf-2860: cerebellar ataxia |
| 1357 | HOLD | rehabilitation goals must reflect baseline function and individual assessment |
| 1358 | HOLD | lethargy terminology varies; pediatric consciousness assessment requires explicit context |
| 1359 | ADDED | nf-2861: CSF accumulation and ventricular enlargement |
| 1360 | HOLD | photophobia and symptom comfort require source; environment does not replace treatment |
| 1361 | HOLD | informal response is not a hearing diagnostic test; differentiate screening from audiometry |
| 1362 | HOLD | degree of mobility depends on individualized assessment; no universal outcome |
| 1363 | ADDED | nf-2862: typical bacterial CSF pattern and caveats |
| 1364 | HOLD | direct terminology question not yet sourced |
| 1365 | HOLD | temperature alone does not establish resolution; assess overall course |
| 1366 | ADDED | nf-2863: severe GCS impairment and airway assessment |
| 1367 | COVERED | nf-43 and nf-1606: dysphagia safety; avoid assuming every cause is motor |
| 1368 | ADDED | nf-2864: occupational therapy and ADLs |
| 1369 | HOLD | steroids depend on vasogenic edema, tumor type and clinical plan |
| 1370 | COVERED | nf-2858 and nf-2863: urgent neurological and airway assessment |
| 1371 | COVERED | nf-2858: document and escalate deterioration |
| 1372 | HOLD | Cushing response needs dedicated source and differentiation from early signs |
| 1373 | COVERED | nf-1098, nf-1582 and nf-2858: declining consciousness and raised ICP concern |
| 1374 | HOLD | no universal postoperative diuretic indication; specify agent and clinical context |
| 1375 | HOLD | normal CSF reference ranges and traumatic tap distinction need source |
| 1376 | COVERED | nf-1811: headache can be early sign; vomiting and deterioration are warning signs, not universal sequence |
| 1377 | HOLD | Parkinson dysphagia and feeding assistance require individualized swallowing and medication context |
| 1378 | HOLD | BP targets differ in ischemic stroke, hemorrhage and reperfusion eligibility |
| 1379 | COVERED | nf-2862: CSF infection and interpretation; bacteria not expected in normal CSF |
| 1380 | COVERED | nf-2860: cerebellum and coordination |

Progress: 1,380 / 1,801 source rows reviewed; 421 unreviewed; 220 cumulative holds. Total imported bank 2,864; CSV-derived items 815. Static JSON parsing, ID and source-row uniqueness, option and rationale counts and bilingual explanations checked. Corrected the stale CSV row-bound assertion to 1,801 and synchronized count assertions. Full application/browser tests and deployment not run. Next row 1381. Existing safety flag nf-1788 and new nf-1813 reconciliation remain unresolved before release.
