# Nursing Foundation — first student usability test

Draft testing only. Do not use as a clinical decision tool or collect patient information. Use fictional cases. Clinical educator approval is a separate release requirement.

## Test setup

Use a local copy or authorized private preview. Try a narrow mobile viewport, a tablet and a desktop. Include students from different years and newly qualified nurses. Ask participants to think aloud without giving them the answers.

## Tasks

1. Choose the correct year and open the first lesson.
2. Read a lesson, identify its three key points and complete it.
3. Continue to the next lesson and return to the subject list.
4. Complete a quick quiz, interpret the result and retry a missed question.
5. Open the selected year's revision questions and follow a lesson link.
6. Change year, verify other content is hidden and verify prior progress is retained when switching back.
7. Reload the page and verify saved progress on the same device.
8. View an illustration and explain the concept in simple words.
9. Try keyboard-only navigation, 200% zoom and a screen reader; check visible focus, headings, labels, contrast, overflow and alternative text.

## Acceptance criteria

- Main navigation remains Learn, Practice, Progress.
- No unrelated year content appears in the selected pathway.
- Learners can find a lesson and start practice without help.
- No horizontal overflow, broken images, blocked buttons or data-loss regressions.
- Learners can explain key points after reading the lesson.
- Record usability problems using fictional examples only. Do not collect patient details or require accounts.

## Release gate

Record device/browser, tasks passed, problems and retest result. A qualified nursing educator must review clinical content, illustrations and question answers before public release. Check every external reference and scope-of-practice statement. Do not label this checklist as completed until actual tests have been performed.

## Automated browser checks

Run `node test.js`, `node test-navigation.js` and `node test-browser.js` with Playwright installed. The browser script serves only the local HTML, CSS and JavaScript during testing. Verify its results before scheduling human testing. Include the dedicated BLS/ACLS/code-practice sections in the learner tasks. Draft images are intentionally hidden in normal mode; only test them in the authorized local visual-review workflow after the files are available.

## Automated preflight result

December 1, 2026: [run 46601203837](https://github.com/awzy5381/nursing-foundation/actions/runs/46601203837) passed 456 automated browser assertions across 12 configurations. The automated preflight is complete for the tested paths; the human usability tasks and actual-device checks above have not been performed.
