
## Arabic localization
- English is the default; the Arabic/English switch persists independently of learning progress.
- Arabic interface and all 201 lesson titles are available. All 201 lesson bodies are translated, including BLS, ACLS and resuscitation teamwork. An explicit English fallback remains available for future untranslated additions. Medical illustrations and linked resources may still be English.
- **All 1,697 practice questions, choices, individual rationales, case stories, and references remain English. General concept explanations (keyIdea) have separate Arabic translations; the original is retained. Coverage: 1,697 questions: 1,366 imported, 201 lesson, 81 revision, 24 clinical scenario and 25 original dedicated bank questions. All general explanations have an Arabic translation; English originals remain accessible. Untranslated explanations explicitly fall back to English.** Hints highlight the unchanged English question. No edits to content.js or question-bank/part-*.js.
- Arabic translations are draft educational translations, not independent clinical approval.
- No third-party translation requests or services.

## Release verification
- Run `node test.js` for complete structural content and translation assertions.
- Install Playwright and its Chromium/WebKit dependencies, then run `NURSING_ARABIC_ONLY=1 node test-browser.js` (PowerShell: `$env:NURSING_ARABIC_ONLY='1'; node test-browser.js`). This checks language switching, English question preservation, RTL and Arabic feedback without downloading or validating images.
- The full `node build-review.js` followed by `node test-browser.js` remains the image-inclusive release check. Unset NURSING_ARABIC_ONLY first.
- GitHub Actions `Arabic localization checks` is configured for native content tests and the isolated browser suite. CI results are not yet confirmed; no deployment is performed by the workflow.
- Numeric fidelity spot-check of all 21 BLS, ACLS and code-team lesson bodies: matching explicit numbers except the child CPR ratios 30:2 and 15:2, which correctly spell the two breaths in Arabic. This is a source-translation check, not independent clinical approval.
