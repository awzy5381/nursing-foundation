# Comprehensive nursing curriculum development

Base commit `294a3c2`. The [curriculum inventory](curriculum-inventory.json) records the original word and teaching-point counts, references, and prior clinical and image audit statuses by lesson ID. Those prior statuses record historical work and require fresh verification when the lesson is expanded.

| Pathway | Original lessons | Original expansions drafted | Awaiting expansion |
| --- | ---: | ---: | ---: |
| Year 1 | 44 | 44 | 0 |
| Year 2 | 64 | 64 | 0 |
| Year 3 | 46 | 46 | 0 |
| Year 4 | 29 | 29 | 0 |
| New graduate | 18 | 18 | 0 |
| Total | 201 | 201 | 0 |

The original median is 104 words across the introduction, teaching points, example, application and safety text. The first batch covers all 14 existing anatomy and physiology lessons. Their combined baseline and expanded English text is 252–320 words per lesson. Each receives bilingual structure, physiology, supervised clinical application and exam review. Existing figures and lesson questions remain in place.

Additional sources were checked for cardiac cycle, breathing mechanics, cell membrane, hemostasis, adaptive immunity and stroke care. Additions are original teaching copy. Full lesson-level source verification, educator review, translation review and visual review remain open. The anatomy batch retained existing images.

The second batch adds 15 bilingual Year 1 expansions covering infection prevention, bedside assessment, transfers, pressure injury prevention, patient identification, consent, confidentiality and the student role. Practical sections describe preparation, reasons for key steps, escalation and documentation where relevant. Procedural lessons include exam or practical checks. The content, inventory and navigation suites pass. The Chromium and WebKit runtime blockers remain open.

The third batch covers the final 15 existing Year 1 lessons, including hygiene, nutrition and hydration, bedside safety, infection prevention, and culturally responsive care. Year 1 now has bilingual expanded drafts for all 44 existing lessons. Source, clinical, translation and image reviews remain tracked separately.

The first Year 2 batch expands nine medication foundations lessons. It covers checking and documenting administration, generic names, routes and formulations, labels and units, allergy escalation, as-needed medicines and antibiotics. Three hypothetical medication calculations were checked separately with arithmetic assertions.

The second Year 2 batch adds eight bilingual assessment lessons. Topics include ABCDE, temperature, pulse, respiratory rate, blood pressure, oxygen saturation, alertness and fluid balance documentation. Bedside cases reinforce escalation, reassessment and the limits of individual measurements.

The third Year 2 batch adds six bilingual laboratory lessons covering specimen collection, complete blood count, electrolytes, creatinine, reporting critical results and interpreting cultures. Cases reinforce verifying identity, checking specimen quality, comparing trends and escalating critical findings.

The fourth Year 2 batch expands test preparation, laboratory glucose, urinalysis, bedside glucose, sodium and potassium. Cases cover fasting deviations, specimen contamination, meter infection prevention and critical electrolyte reporting.

The common conditions batch adds twelve bilingual Year 2 drafts covering cardiopulmonary, urinary, gastrointestinal, hematology and metabolic presentations.

The Year 2 resuscitation batch expands all nine existing BLS lessons, including adult and pediatric CPR, AED use and choking, against the 2025 AHA algorithms.

The final Year 2 drafting batch covers medications, wounds, oxygen, vascular and urinary access, nutrition and feeding. All 64 existing Year 2 lessons now have expanded drafts in English and Arabic.

The first Year 3 batch expands seven perioperative lessons, covering preparation, postoperative observations, dressing and drain care, early mobility, discharge and comfort.

The pediatric nursing batch expands nine Year 3 lessons on development, communication, observations, pain, fluids, medication safety, family partnership, respiratory assessment and play.

The maternity and newborn nursing batch expands nine Year 3 lessons, from antenatal visits and labor to postnatal observations, feeding and newborn safety.

The final Year 3 drafting batch expands 21 lessons in mental health, community nursing and older adult care. All 46 existing Year 3 lessons now have expanded drafts in English and Arabic.

The first Year 4 batch expands thirteen lessons on patient communication, clinical placement, reflection, prioritization, handover, documentation, practical assessments and emergency escalation.

The second Year 4 batch adds eight bilingual emergency recognition drafts covering collapse, chest pain, stroke, hypoglycemia, anaphylaxis, seizures, significant bleeding and clinical deterioration.

The final Year 4 batch expands all eight existing adult advanced life support lessons using the current AHA algorithms. All 29 existing Year 4 lessons now have English and Arabic expanded drafts.

The new graduate batch expands all 18 existing lessons on transition to practice, medication reconciliation, documentation, workload, incident response and code teamwork. The initial bilingual drafting pass now covers all 201 existing lessons.

The first new-lesson batch adds four Year 1 nursing fundamentals lessons on ADPIE, diagnosis, care planning and interviewing. Total lesson count is 205, including the 201 original lessons and four new bilingual lessons with practice questions.

## Remaining work

- Review depth and evidence in the expanded drafts and identify gaps across the four years and graduate pathway.
- Add approximately 145–195 additional lessons to reach 350–400. Ship corresponding Arabic text with each lesson.
- Verify medication, dosing, emergency, transfusion, resuscitation, pediatric and maternity teaching against current sources and local policy boundaries.
- Verify current images and add missing visual explanations where justified.
- Complete packaged-media browser checks and the end-to-end SNLE regression suite before preparing a release candidate.
