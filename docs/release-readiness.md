# Release readiness

December 1, 2026. No public deployment in this pass.

## Completed
- Return from a quiz-linked lesson with question position, answer and score preserved in all three tested modes (primary, revision, scenario).
- Correct/incorrect answer styling and accessible labels; normal tab navigation preserved.
- Storage write failure notice and duplicate completion ID cleanup.
- CSS changes for narrow screens, sticky-header scroll offset and short landscape viewports.

## Outstanding
- Real browser checks at 320, 360, 390 and 768 CSS pixels, landscape, zoom, keyboard and screen readers. No actual device test performed.
- Full medical source and claim verification, qualified educator review and local scope checks.
- Existing image binaries must be uploaded to a private review environment and clinically reviewed; pending images are hidden in normal mode.
- Student pilot, deployment decision, native apps.

## Browser test runner

Playwright browser checks prepared for Chromium and WebKit at six viewport sizes, using an ephemeral loopback server. Test script checks real UI navigation, visible feedback, persistence, keyboard skip link, resuscitation pathways, image hiding, overflow and JavaScript errors. The local environment cannot fetch the current repository over HTTPS; actual browser execution remains pending until CI or an authorized local checkout can run it. This is not a physical-device, screen-reader or clinical review.

## First CI attempt

Run 46600153766: all Node content and DOM navigation tests passed. Browser tests were skipped because ubuntu-latest resolved to Ubuntu 26.04, unsupported by the pinned Playwright 1.58.2 browser installer. Pin the runner to Ubuntu 24.04; a successful browser run is still required. No deployment.

## Verified browser test results — December 1, 2026

GitHub Actions run [46601203837](https://github.com/awzy5381/nursing-foundation/actions/runs/46601203837) on commit `70920df79b12f28a45a9733f5e0f185f93628141` completed successfully. All Node content and DOM tests passed. Playwright passed 456 browser assertions across all 12 combinations: Chromium and WebKit at 320×640, 360×800, 390×844, 768×1024, 1280×800 and 844×390. This verifies the automated smoke-test paths, not every screen or accessibility criterion. Physical-device, manual screen-reader, educator review, complete source verification, image review, and human learner pilot remain outstanding. No deployment.

## Subsequent browser run

GitHub Actions run [46603033350](https://github.com/awzy5381/nursing-foundation/actions/runs/46603033350) on commit `a70dde24a8feb637905db46ec499371645491b31` completed successfully. This predates the final initial reference pass; new content changes require their own CI run. All 201 lessons have recorded targeted or partial source-check status after the final initial pass, not clinical approval. No deployment.
