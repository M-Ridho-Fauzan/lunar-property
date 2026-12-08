# Quality gates

Run from the project root with the locked pnpm graph. Record the command, exit code, mode, route, browser and exact blocker. The dated results live in [FOUNDATION-REPORT](FOUNDATION-REPORT.md).

| Gate | Command or test | Acceptance |
|---|---|---|
| Content | `pnpm run content` | Clean build without Git and with spaces in the path. Inspect generated JSON and image outputs. Reject duplicate slugs, invalid options, bounds and missing published assets. |
| Types | `pnpm run typecheck` | Strict no-emit TypeScript succeeds after successful content generation. A declarations-only pass is insufficient for release. |
| Production | `pnpm run build`, then `pnpm start` | Single ordered content phase, usable HTML, correct route list, no unhandled rejection. |
| Lint and formatting | `pnpm run lint` | Runs independently of Next build and checks maintained source. |
| Unit | Policy and eligibility cases in `pnpm run test:e2e` | Missing recipient/invalid mode, bounds, dates in the approved property zone, Unicode, ampersands and newlines. Decode the query once and compare to the input. |
| Functional | `pnpm run test:e2e` against a production build | Listing → specific detail → valid/invalid inquiry. Intercept the destination locally, assert exact approved recipient and unit, zero requests in prototype. Unknown and production draft URLs return 404. |
| Responsive and visual | Playwright CLI for exploration, Playwright Test snapshots once a design is accepted | Both themes, phone/tablet/desktop, 320/390/768/1440px, images loaded, stable fonts, focus, empty/error states. Review screenshot diffs manually. |
| Accessibility | axe-core via Playwright plus keyboard, zoom, reduced motion and contrast | Resolve serious/critical findings. Check labels, reading order, error announcement and focus manually. |
| Search | Request HTML, headers, robots and sitemap per mode | Check every indexability, link and canonical gate in [SEO](SEO.md). |
| Performance | Production mobile trace and repeatable Lighthouse lab runs | Record device/profile, route, median and regression against a reviewed baseline. For sufficient field traffic assess p75 LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 separately by device. |
| Dependencies and secrets | `pnpm audit --prod` plus full graph review for build tools. Proposed Gitleaks on working tree and history in the real checkout | Triage advisories with owner, affected version and fixed range. Resolve release blockers. Scan output must redact matched values. |

Run `pnpm exec playwright install chromium` for the default browser, or set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use installed Chrome. Then run `pnpm run test:e2e`. The suite builds and starts a local production artifact with prototype settings. To test the production configuration with a synthetic canonical host, set `LUNAR_TEST_PRODUCTION=1` and rerun. Run these sequentially because they share build output and a loopback port. In PowerShell, set variables with `$env:LUNAR_TEST_PRODUCTION='1'` and clear them with `Remove-Item Env:LUNAR_TEST_PRODUCTION` afterward.

The ESLint stack uses TypeScript ESLint and the version-matched Next Core Web Vitals rules. Playwright checks the Jakarta date boundary, civil dates, option and occupancy limits, local preview invalidation and URL decoding. The axe run exercises the apartment inquiry with visible field errors in both themes. A live-path smoke uses an isolated synthetic inventory and intercepted WhatsApp navigation. Production contact, full accessibility review, approved imagery and copy, performance measurements and history secret scans remain release gates.

For CI, propose frozen install → content → types/lint/unit → production build → local browser tests. Confirm the production build's own content step works in a clean checkout. Check prototype and official-host behavior independently after deployment. Do not send messages, disclose test inputs, or update screenshot baselines automatically.
