# Nursing Foundation

A simple, mobile-friendly learning website for nursing students and newly qualified nurses. No account, backend, payment, AI, or advanced ICU modules are required for the first prototype.

## Run

Open index.html in a browser, or run python -m http.server 8000 in this directory and visit http://localhost:8000. No dependency installation is necessary. Progress is stored in the browser on the current device (browser settings may restrict storage for local files).

## First version

- Year pathway: select Year 1, Year 2, Year 3, Year 4 or New nurse. Learn, Practice and Progress show only the selected stage; change year anytime without losing progress. Suggested structure, not an official university curriculum.
- Learn: 201 original three-minute lessons in twenty-one modules (nursing basics, the body, basic skills, first shift, medication basics, comfort and daily care, common conditions, patient observations, basic laboratory tests, medical-surgical care, infection prevention, children's nursing, maternity and newborn care, mental health basics, community nursing, older adult care, nutrition basics, recognizing emergencies, basic life support, introductory advanced life support, and new-nurse code practice).
- Practice: 201 single-best-answer lesson questions plus 24 scenarios and 81 revision questions (306 items) with explanations and lesson links; answer choices are shuffled on every question and every attempt; quick ten-question practice, module quizzes and retry missed questions.
- Plain-language definitions for selected unfamiliar terms, one-tap completion and next lesson in curriculum order.
- Forty simplified teaching visuals (including thirteen original labeled teaching schematics).
- Fourteen additional Year 1 anatomy revision questions, twenty Year 2 revision questions, twenty Year 3 revision questions, fifteen Year 4 revision questions, and twelve new-nurse revision questions; these do not change the main question progress statistics.
- Twenty-four fictional clinical scenarios across all five learning pathways in Practice with linked lesson review; scenario answers are not included in the lesson progress statistics.
- Progress: completed lessons, answered questions, accuracy on most recent answers; reset option.
- Responsive layout, keyboard navigation, accessible text controls, year and subject progress meters, practice session results, missed-question retry, and no patient data collection.

## Clinical and content guardrails

Draft teaching material; qualified nursing educator review is required before public release. References are further-reading links, not a claim of formal clinical validation. Do not copy licensed diagrams, questions or textbook passages. No procedural sign-off, patient-specific diagnosis, medication dose recommendations or advanced ICU management. Local policy, instructor guidance and professional scope supersede educational examples. No identifiable patient data should be entered or stored.

## Reference and visual audit

December 1, 2026: replaced fifteen broad references with specific MedlinePlus and OpenStax reading pages. Added six original labeled diagrams for digestion, blood, skin, blood pressure, glucose regulation and placental exchange. The visuals replace flow diagrams for those same lessons, so the number of illustrated lessons remains 38. This is a targeted reference and visual improvement, not a full clinical or source-link audit.

December 1, 2026 (second pass): reassigned 33 lessons to more relevant reading pages discovered in OpenStax, MedlinePlus and AHRQ search results; four original schematics for the nervous system, joints, peripheral IV and urinary catheter. Added STUDENT-TESTING.md for usability and release checks. References were selected from retrieved search results, not an exhaustive clinical validation.

## Question quality pass

Revised 39 existing lesson questions with clearer stems and more relevant alternatives. Added twelve short fictional cases, including Year 1 and new-nurse cases. No new menu or advanced clinical management. The changes are educational drafts, not externally validated exam items.

## Generated visual review

21 unique lesson-linked generated image candidates have been curated from existing concept sheets. No new image generation was needed. Six small source crops require quality review or replacement. All are pending educator review; generated images are only visible in local review mode until individually approved. Old hand-drawn SVGs are retained in source for history but not rendered in the student lesson view. The optimized binary files remain separate from the repository due to network limitations. See `assets/generated/README.md`.

## Targeted clinical safety audit

December 1, 2026: checked twelve selected safety-related lessons and updated relevant statements and references. See `docs/clinical-audit.md` and `docs/clinical-audit.json`. This is a partial editorial audit, not clinical sign-off. All lessons and generated images remain draft until qualified educator review.

Second clinical audit batch: 39 additional lesson editorial reviews, including 19 targeted source checks. 17 lesson texts or references updated. One broken urinalysis link replaced. See the clinical audit register for per-lesson status; full clinical validation remains pending.

Third clinical audit batch: 28 pediatric, maternity and emergency-recognition lessons received editorial review; 22 had targeted reference checks and reference or teaching updates. Includes 2025 Resuscitation Council UK guidance, CDC, NHS, NICE and Royal Children's Hospital references. Scope remains introductory; no advanced resuscitation or drug dosing. See the audit register.

Fourth clinical audit batch: 28 surgical, mental health, community and older-adult lessons editorially reviewed; 21 updated, with targeted checks and partial checks distinguished. Added relevant NICE (including 2025 falls guidance), WHO, AHRQ, NIMH, NIA and MedlinePlus sources. All content remains draft.

Fifth clinical audit batch: all remaining 73 lessons received an editorial review. 33 lesson records received text or reference improvements. Editorial coverage is now 180/180; targeted and partial source checks are separately recorded, and full clinical validation remains outstanding. No new lessons, images or advanced procedures.

## Practice bank editorial audit

50 primary lesson questions revised against their current lesson text. More realistic situations and plausible alternatives, with explanations and stable lesson IDs. The total is unchanged (180 primary, 81 revision, 18 cases). This is a documented editorial alignment pass, not independent clinical validation. See `docs/question-audit.md` and `docs/question-audit.json`.

Second practice audit batch: 51 more primary questions revised using the existing lesson as the source. 101/279 practice items now have documented editorial alignment review. No new lessons or questions added. Independent clinical validation and piloting remain outstanding.

Third practice audit batch: reviewed the remaining 79 primary lesson questions; 55 revised, 24 retained. All 180 primary questions have now received documented lesson-alignment editorial review. The remaining 99 items are revision questions and scenarios. No changes to the curriculum or question count.

Final practice editorial audit: 279/279 items reviewed against linked lessons. 62 of the final 99 revision/scenario items were updated; 37 retained. Stable IDs and correct answer positions retained. Clinical validation and learner piloting are not complete.

## Release preparation — usability

Quiz feedback opens the linked lesson with an explicit return to the same answered question, preserving question order, selected answer and score. Main navigation still opens the selected tab normally. Correct and incorrect answers have distinct styling and accessible labels. Storage write failures display a warning. Narrow-screen layouts were improved. DOM-harness tests pass; real-browser and device verification remains outstanding.

## Resuscitation extension — December 1, 2026

201 lessons and 306 practice items: nine BLS lessons in Year 2, eight introductory ACLS lessons in Year 4, four new-nurse team lessons and six fictional cases added. The 180 original lessons and 279 practice items are preserved. New items are guideline-referenced drafts requiring educator review; no certification claimed. See `docs/resuscitation-modules.md`.

Resuscitation follow-up: targeted guideline checks on 21 new lessons, 10 corrected lesson records, 27 lesson-linked items editorially reviewed, and dedicated quiz and scenario shortcuts. All 306 practice items now have editorial alignment review, not independent clinical approval.

## Browser test preparation

Added `test-browser.js` using Playwright with a loopback-only test server. The browser matrix covers Chromium and WebKit at 320, 360, 390, 768 and 1280px widths plus landscape. Checks cover actual navigation, skip-link keyboard focus, quiz return, year isolation, reload persistence, BLS/ACLS practice, horizontal overflow and page errors. Install with `npm install --no-save --no-package-lock playwright@1.58.2`, then `npx playwright install chromium webkit` and `node test-browser.js`. The test is not a website deployment. Browser execution results must be recorded before claiming a pass.

## Next steps

Initial draft target reached (201 lessons, 306 practice items). All five learning stages have received a plain-language edit. Prioritize runtime tests, mobile usability and clinical review, better questions, source validation, mobile browser tests and qualified nursing educator review before expanding. Preserve the simple year-based pathway and allow switching freely because curricula vary. Add original simple visual diagrams only when helpful. Validate content and accessibility. A native iOS/Android build, account sync, hosting and deployment are separate future work.

## Verify

Run `node test.js`, `node test-navigation.js`, `node --check content.js` and `node --check app.js`. The navigation test uses a lightweight DOM harness, not a real browser; physical-device and accessibility testing are separate.

## Verified browser results

December 1, 2026: [GitHub Actions run 46601203837](https://github.com/awzy5381/nursing-foundation/actions/runs/46601203837) passed all existing Node tests and 456 actual-browser assertions across all 12 Chromium/WebKit viewport combinations. The previous installation failure was resolved by pinning Ubuntu 24.04. Manual device/accessibility checks and clinical approval remain outstanding. No website deployment.

Common-condition source recheck: nine references opened, three lessons revised, six targeted checks and three partial checks recorded. Full independent educator review remains pending.

Medication/laboratory reference recheck: 11 lessons checked, 10 records updated; 10 targeted checks and one partial check. Evidence and limitations are documented in the clinical audit ledger. No added questions, lessons or deployment.

Anatomy and nursing fundamentals source pass: 21 lesson references checked in scoped public HTML/indexed passages; 13 targeted checks and 8 partial checks. 16 records updated, including five wording refinements. All previous practice items retained. Clinical educator and local procedure review pending.

Specialty and professional practice reference pass: 29 lessons checked against indexed HTML excerpts, 23 lesson records updated. 11 targeted and 18 partial checks; remaining editorial-only records: 8. Not a full-text clinical validation or local-policy approval.

Final initial source pass: all 201 lessons now have recorded targeted or partial reference-check status. Ten records rechecked using public HTML search excerpts, including the final eight editorial-only records and two partial safety lessons. All 306 practice items retained. Historical checks are not independently reproduced; full validation and local procedures remain pending.

Safety-focused follow-up: 11 partial-reference lessons updated using retrieved HTML and indexed source excerpts; six moved to targeted status and five remain partial. Access errors and clinical scope limitations documented. All 306 practice items preserved; independent educator review pending.

Pediatric and bedside safety follow-up: six lessons revised; four upgraded to targeted checks, two remain partial. Sources and access limitations recorded in the audit ledger. All 201 lessons and 306 practice items preserved; no clinical approval or deployment.

## Latest regression check — December 1, 2026

The latest content.js and app.js were fetched from the repository and exercised using the existing test.js and test-navigation.js scripts in an adapted JavaScript environment. The adapter supplied strict equality, structural equality for the tested values, an in-memory file reader and a simulated VM evaluator; this was not a native Node.js or real-browser run. Results: 1,908 content assertions and 362 DOM-harness navigation assertions passed. All 201 clinical-audit lesson IDs matched the curriculum exactly, with no duplicates, missing records or orphaned records. The 306 practice items passed structural checks, not independent clinical answer validation. The 21 generated-image slots passed fallback and preview checks, not image-file availability or visual review. Direct GitHub cloning from the execution container failed because GitHub DNS resolution was unavailable. Repeat native Node and real-browser tests against the current revision before public release. Recorded clinical audit status at this check: 176 targeted, 25 partial; educator approval remains pending. No deployment performed.

## Private review candidate — December 1, 2026

Run `node test.js`, `node test-navigation.js` and the Playwright browser matrix before release. Run `node build-review.js` to create `review-dist/` with only index.html, style.css, content.js and app.js. It refuses to overwrite an existing output directory or silently omit newly approved visual assets. Use the output only for authorized local/private review until clinical approval. No deployment is performed by the script. Latest adapted JavaScript regression: 1,908 content and 366 navigation assertions passed; build allowlist and existing-directory protection checked in a simulated filesystem using the actual repository files. Native build and fresh real-browser execution remain outstanding. Current clinical audit register: 196 targeted and five partial out of 201 records. All 21 recovered generated images remain pending approval and are excluded. No production release authorization implied.

## Hosted review status — December 1, 2026

A manually uploaded four-file Vercel deployment was created from source revision `c8206d9d8d07e63813953734f5c6b7584a1f9c7d`. Vercel classified the first deployment as production; project authentication was subsequently configured for all deployment targets. Dashboard reports READY and all-target Vercel Authentication enabled. This is intended for restricted review only; anonymous access was not independently verified because DNS resolution in the execution environment failed. Do not assume access protection has been externally tested. Deployment source inventory lists exactly app.js, content.js, index.html and style.css, no generated visuals or internal documents. Deployed index.html matched the repository byte for byte; the connector truncates the other three files after 2,000 base64 characters, and their available prefixes matched. Full integrity and actual hosted browser tests are still outstanding. No automatic Git deployment was connected. Independent educator review is pending; do not remove protection or promote a public release until the release requirements are met.

Project dashboard: https://vercel.com/fawwaz5381-8944s-projects/nursing-foundation

Review URL: https://nursing-foundation.vercel.app

## Visual redesign — December 1, 2026

Reworked the year selector, learning dashboard, subject cards, lesson reading, practice home, answer choices and progress screens into a cohesive responsive visual system. Custom decorative CSS/SVG interface icons, color-coded stages, clearer visual hierarchy, larger touch controls, numbered lesson takeaways and subject progress meters. No new clinical images, external fonts or dependencies; pending image assets remain excluded. All existing button labels, stage isolation and learning progress are retained. Adapted JavaScript regression suite: 1,908 content assertions and 366 navigation assertions passed. Real-browser matrix extended to cover the redesigned screens; actual fresh browser execution remains outstanding because repository cloning is blocked by DNS in the execution environment. This is a restricted review candidate, not clinical approval.

## Learning experience redesign — second pass

Added compact year-level learning metrics, an accessible search field restricted to the selected year's lesson titles and subject names (up to 12 results at once), subject completion percentages, reading context, and next-lesson preview. Existing progress and quiz state behavior retained. No new clinical visuals or content. Adapted JavaScript harness passed 1,908 content and 386 navigation assertions, including new search, focus and reader tests. Real-browser checks were expanded but not executed in this pass.

## Subject visual redesign — third pass

All 21 subjects now use distinct decorative interface glyphs and color covers. Expanded subjects show lesson counts, continuation and practice actions, and numbered lesson rows with completion and reading-time labels. The adapted content/navigation harness passed 1,908 content and 401 navigation assertions (2,309 total). Browser checks added but not executed. No generated clinical imagery added or approved. The design remains a restricted review candidate.

## Practice experience redesign — fourth pass

Practice now has distinct clinical scenario and revision activity cards, year-specific attempt metrics, subject practice progress, a dedicated quiz tracker, fictional patient scenario panels and session results. Missed questions can be retried in the original quiz mode, including revision and scenarios, without changing the existing progress-storage schema. Adapted JS tests passed 1,908 content and 450 navigation assertions. New browser matrix cases are written but not executed. No content, clinical images or public release changes.

## Website image correction — December 1, 2026

All 201 lessons were inventoried in `docs/website-image-audit.json`. The normal reader now displays 19 uniquely sourced pictures (14 anatomy/physiology lessons and five clinical equipment/care examples), with attribution and license links. Twenty-five other lessons have text diagrams only; 157 have no picture yet. Draft AI imagery remains hidden. The review build downloads and validates original image files into `review-dist/assets/educational`; it fails rather than silently deploying missing media. Vercel deployment `dpl_99UWRm8digntFNQjPVKDLborKnqS` reported 19/19 originals packaged and READY. The protected preview is https://nursing-foundation-qh9luv047-fawwaz5381-8944s-projects.vercel.app . Adapted functional regression harness passed 2,495 assertions (1,908 content + 587 navigation). Browser tests now require `node build-review.js` before execution and check all 19 served images plus visible skin illustration. Fresh browser execution and independent educator review remain outstanding; the original site alias was not changed.

## Clinical visual expansion — second image batch

Added 11 distinct image mappings to the existing 19, bringing coverage to 30 lessons. Reviewed the new Commons file descriptions, dimensions and license terms, preserved original files and added relevant educational context. The current `docs/website-image-audit.json` records 30 image mappings, 22 text-diagram-only lessons and 149 lessons with no image. Anatomy remains 14/14. The adapted JavaScript harness passed 2,572 assertions. The first preview build downloaded 24/30 files but failed safely when Wikimedia returned HTTP 429 for the last six. The build script now spaces requests and honors Retry-After with bounded retry behavior; a successful full image build must be confirmed before describing the new preview as ready. Browser rendering and independent educator review remain pending.

## Clinical visual expansion — third image batch

Added nine distinct pictures for urinalysis, bacterial culture, CBC equipment, insulin pen components, oral medicine forms, a Jackson-Pratt drain, nitrile gloves, infant weighing equipment and CPR training equipment. Inspected original Commons file descriptions, image dimensions, author credits and license details. Captions identify examples and limitations, not procedural certification. The all-lesson inventory now records 39 sourced image mappings, 20 text-diagram-only lessons and 142 without pictures; anatomy remains 14/14. Adapted content/navigation regression harness passed 2,635 assertions (1,908 content + 727 navigation). The latest protected preview deployment was initiated from revision `10d5679cf02712c55548eec8e030c8967cf872bc`; full packaging and browser rendering must be verified separately. Existing 30-image preview remains available. Clinical educator approval remains pending.

## Clinical visual expansion — fourth image batch

Nine additional sourced images: type 2 diabetes, hypertension, bladder infection, iron-deficiency anemia blood film, pitting edema, rollator, pressure injury sites, sterile instrument packaging and neonatal incubator. Commons file descriptions, authors, original dimensions and licenses checked on December 1, 2026. The 201-lesson inventory now records 48 sourced pictures, 18 text-diagram-only lessons and 135 without pictures. Anatomy remains 14/14. Adapted regression harness passed 2,698 assertions (1,908 content + 790 navigation). Protected preview deployment `dpl_DKcGwV4c9Hx6vxuT6kpTFTXrYQJx` initiated from revision `543ef2eb7b935523ddaad7dfe12ef7fe06b37b1f`; verify full packaging and browser rendering before claiming availability. No generated draft pictures exposed and independent educator review remains pending.

## Clinical visual expansion — fifth image batch

Added seven sourced visuals for anaphylaxis, bag-valve-mask equipment, ventricular fibrillation, asystole, infant feeding, vaccination and food ingredients. Commons file descriptions, dimensions, creators and licenses checked on December 1, 2026. The lesson inventory now has 55 sourced-image mappings, 17 text-diagram-only lessons and 129 without pictures. All 14 anatomy lessons retain images. Adapted functional regression harness passed 2,747 assertions (1,908 content + 839 navigation). Previous deployment `dpl_DKcGwV4c9Hx6vxuT6kpTFTXrYQJx` confirmed READY with 48/48 packaged originals. New protected preview `dpl_4RZWo9fQj3df8okVstj6oXtWp3vc` started from revision `9e14f14236171e31fb62ce80185fe5ae30e754e7`. Verify build logs before claiming 55-image availability; independent browser rendering and clinical educator review remain pending.
