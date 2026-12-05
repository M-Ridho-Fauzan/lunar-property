# Quality gates

Run from the project root with the locked pnpm graph. Record the command, exit code, mode, route, browser and exact blocker. The dated results live in [FOUNDATION-REPORT](FOUNDATION-REPORT.md).

| Gate | Command or test | Acceptance |
|---|---|---|
| Content | `pnpm run content` | Clean build without Git and with spaces in the path. Inspect generated JSON and image outputs. Reject duplicate slugs, invalid options, bounds and missing published assets. |
| Types | `pnpm run typecheck` | Strict no-emit TypeScript succeeds after successful content generation. A declarations-only pass is insufficient for release. |
| Production | `pnpm run build`, then `pnpm start` | Single ordered content phase, usable HTML, correct route list, no unhandled rejection. |
| Lint and formatting | Proposed `lint` via ESLint CLI, separate formatting check if adopted | Both run independently of Next build and check only maintained source. |
| Unit | Proposed `test:unit` for pure mode, eligibility and inquiry functions | Missing recipient/invalid mode, bounds, dates in the approved property zone, Unicode, ampersands and newlines. Decode the query once and compare to the input. |
| Functional | Proposed Playwright Test `test:e2e` against a production build | Listing → specific detail → valid/invalid inquiry. Intercept the destination locally, assert exact approved recipient and unit, zero requests in prototype. Unknown and production draft URLs return 404. |
| Responsive and visual | Playwright CLI for exploration, Playwright Test snapshots once a design is accepted | Both themes, phone/tablet/desktop, 320/390/768/1440px, images loaded, stable fonts, focus, empty/error states. Review screenshot diffs manually. |
| Accessibility | Proposed axe-core integration plus keyboard, zoom, reduced motion and contrast | Resolve serious/critical findings. Check labels, reading order, error announcement and focus manually. |
| Search | Request HTML, headers, robots and sitemap per mode | Check every indexability, link and canonical gate in [SEO](SEO.md). |
| Performance | Production mobile trace and repeatable Lighthouse lab runs | Record device/profile, route, median and regression against a reviewed baseline. For sufficient field traffic assess p75 LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 separately by device. |
| Dependencies and secrets | `pnpm audit --prod` plus full graph review for build tools. Proposed Gitleaks on working tree and history in the real checkout | Triage advisories with owner, affected version and fixed range. Resolve release blockers. Scan output must redact matched values. |

The only new executable gate in this phase is the typecheck script. Content and build already exist. ESLint, a test runner, axe, visual baselines, Lighthouse CI and a history scanner require installation/configuration approval. Prefer one browser test suite with accessibility and snapshot assertions. A small deterministic utility can use Node's test runner if supported by the project's chosen TypeScript build path. Add Vitest only if its TS integration earns a separate dependency.

For CI, propose frozen install → content → types/lint/unit → production build → local browser tests. Confirm the production build's own content step works in a clean checkout. Check prototype and official-host behavior independently after deployment. Do not send messages, disclose test inputs, or update screenshot baselines automatically.
