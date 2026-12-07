---
name: lunar-release-check
description: Assess a proposed Lunar prototype or production release by running repository gates and checking mode, inquiry routing and owner sign-off.
---
Read docs/TESTING.md, docs/DEPLOYMENT.md, docs/SECURITY.md and docs/READINESS-CHECKLIST.md. Identify the release candidate and target mode. Inspect package scripts before running checks.

1. Run available content, type, lint, unit and production build gates. Record command, exit status and the first actionable error. Missing or blocked checks remain open.
2. On a working build, exercise listing to detail to inquiry. Use Playwright CLI for exploration and the project's Playwright Test suite for regression. Capture the intended link locally or intercept navigation before handoff. Never submit a WhatsApp message.
3. Verify the mode-specific indexing and contact gates, review dependency and secret scan results, and check owner evidence for production against docs/OPEN-QUESTIONS.md.
4. Report passed, failed and unverified items separately and name the next decision owner. Release readiness requires all applicable gates and approvals. A review invocation grants no deployment, account connection or active security-testing permission.

Follow the [project image sourcing and generation policy](../../../AGENTS.md#image-sourcing-and-generation) when preparing or reviewing visual assets. Verify fixture labels and real-unit photo provenance.
