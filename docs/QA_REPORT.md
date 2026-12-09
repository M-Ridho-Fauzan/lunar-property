# Phase 07 QA and template readiness

9 December 2026 · Local worktree based on `0643ed0` · Next.js 16.4.6, React 19.2.1, Velite 0.4.0, Node.js 22.14.0 and pnpm 10.14.0.

The repository is usable as a local reference for a static publishing project. The route, content and frontend infrastructure is documented for reuse. A production release requires verified inventory, assets, terms, contact, origin and approval, plus checks on the resulting host. No deployment was performed.

## Findings and changes

| Finding | Change |
|---|---|
| Published pages lacked canonical and social URL infrastructure. The layout duplicated the eligibility decision. | The layout, robots and sitemap now use the eligibility in `lib/seo.ts`. Each eligible route builds its metadata from its own content. Approved apartment covers and editorial covers can appear in social previews. |
| Prototype and an empty production build had no discovery endpoint. The indexing response needed explicit regression coverage. | Both now return an empty XML sitemap without a robots advertisement or canonical URL. Root noindex and alternate-host noindex remain tested. The eligible sitemap uses the same records as the static params. |
| Missing URLs had the generic framework view and some editorial and apartment demos rendered a second H1. | A shared 404 provides a link home. The audited route templates and examples produce one main heading. Sample apartment copy now matches the fictional studio record. |
| Demo checkboxes lacked a name, a table header was empty and the style guide had low-contrast syntax. | Labeled the demo checkboxes, named the two name columns, selected the bundled high-contrast Shiki theme and extended automated axe coverage. Centered the first invalid inquiry field to keep the preceding rental dropdown clear of the sticky header in the reproduced 390px error state. |
| The catalog and detail cover were lazy despite repeatedly being the mobile LCP element. The two MDX example images used oversized mobile candidates. | Eager/high image priority applies to the first catalog cover and detail cover. Supporting and landing-card images retain lazy loading. The two MDX images now supply responsive sizes. |
| One example image depended on an unverified external URL, the example media used autoplay and the style guide had a dead fragment. | Keep the demo self-contained with the retained local sample assets and user-controlled audio/video. The style guide example link now goes to the existing top anchor. |
| Older architecture and README described the catalog as planned. Some starter outputs and media are absent from the rendered UI. | Reconciled docs against source and generated output. Retained options, taxonomy, carried assets, fixtures and dependencies. Editorial processing and regression coverage still use the retained starter content. |

No JSON-LD was added. Local placeholder facts are usable only as demo content. All cross-origin requests were blocked during automated exploratory audits and no WhatsApp message was sent.

## Lab measurements

Chromium 158.0.8127.108 on Windows via Playwright, loopback production build in prototype mode at 390 × 844 CSS px, dark theme, reduced motion, no CPU/network throttling, one fresh context per navigation, external requests blocked. Five navigations per apartment route. Resource bytes are encoded response body sizes from Resource Timing. LCP and first optimized-image request refer to navigation start. CLS uses the maximum session window observed before theme interaction. The theme event column is the median longest reported interaction event for a single local theme-button click, with a 16 ms observation threshold. It is a diagnostic sample. [Web Vitals methodology](https://web.dev/articles/vitals)

| Route | LCP median before → after | First optimized image before → after | Worst observed CLS before → after | Theme event median | JS transfer |
|---|---:|---:|---:|---:|---:|
| Home | 480 → 540 ms | 161 → 181 ms | 0.0016 → 0.0016 | 24 → 24 ms | 151,933 → 151,933 B |
| Catalog | 440 → 320 ms | 335 → 32 ms | 0.0003 → 0.0003 | 40 → 40 ms | 156,238 → 156,271 B |
| Apartment detail | 568 → 448 ms | 360 → 44 ms | 0.0320 → 0.0320 | 40 → 40 ms | 150,999 → 151,032 B |

CSS transfer changed from 11,350 to 11,359 B. Fonts totaled 74,572 B across the two runs. In a separate initial-view homepage coverage capture on the final build, Chrome recorded 46,832 of 53,705 CSS source characters exercised. Coverage depends on the current viewport and state and does not justify deleting other selectors. The browser downloaded a 384px candidate for both audited MDX photos after the change, down from 828px before. That editorial sample is a single navigation per page.

The first home sample in each run had a slow local cold start (4,532 ms and 2,920 ms LCP). Home measurements varied without a change to the hero implementation. The catalog and detail request start shifted earlier by about 300 ms. The intermediate post-optimization run measured 388 ms catalog LCP and 540 ms detail LCP. The browser context was reset per sample, while the Next image cache could remain warm. Image cache, local machine scheduling and renderer work contribute to the remaining variance. The measurements establish earlier discovery of the intended images. Field CWV remains unverified. The homepage still server-renders both hero scenes and hydrates the stay-search interaction. Primary route artwork and transitions passed the existing delay, rapid toggle, system preference, no-JS and reduced-motion tests. Phase 07 measured the production artifact, not a Vercel CDN or actual visitor sessions.

A separate unthrottled Chrome DevTools reload with browser cache bypass on the final detail page measured 507 ms LCP and a 0.0226 CLS cluster. The cover request had High priority and queued at 37 ms. The LCP breakdown recorded 416 ms of render delay, so the network change addressed only part of the total. DevTools estimated 23.2 kB of potential image delivery savings and 13.9 kB of legacy JavaScript, with 0 ms estimated LCP savings for this trace. The trace identified no confirmed CLS cause. Final asset sizes and browser support should inform any later optimization.

## Browser and discovery evidence

- Playwright produced 24 captures covering overflows at 320, 390, 768 and 1440 CSS px in light and dark for home, catalog and detail. Representative captures were reviewed at each size. The current gallery layout, CTA, demo labels and hero artwork rendered in those captures. Local files are under `.playwright-cli/phase-07/`.
- At 390px, primary navigation targets measured 44px tall, and each sampled link measured at least 44px wide. On detail at 200% CSS zoom in both themes, there was no page overflow and keyboard activation of the skip link focused the main landmark. This is a CSS zoom check in Chromium.
- Mobile Lighthouse on the final detail returned 100 accessibility, 100 best practices, 66 SEO and 100 agentic browsing. Its single failed audit recorded the expected prototype noindex. This Lighthouse tool did not report performance. The separate DevTools trace and Playwright samples provide performance evidence.
- Prototype HTTP checks returned 200 with header and meta noindex for the sampled HTML routes. Unknown and draft slugs returned 404. Robots allowed crawling to expose the directive, and sitemap was empty. Favicon and touch icon both returned 200.
- Playwright CLI reported zero console errors and one cover preload warning after a navigation in its existing session. A fresh 390px direct visit loaded the selected cover from one preload request and reported no console warnings or errors.
- The audit verified no JSON-LD scripts on the sampled prototype routes and no alternate-host canonical surprises on the empty artifact. The eligible production fixture check confirmed five official canonicals and social URLs on a synthetic host, alternate-host noindex, a fetchable apartment cover, matching sitemap membership and 404 responses for the excluded routes. Its temporary source records were removed.

## Validation

The following commands were run from the repository root. Run builds sequentially when sharing generated outputs. The Chrome and production settings below are PowerShell syntax.

| Command or evidence | Status |
|---|---|
| `pnpm run content` | Passed. Strict Velite content generation. |
| `pnpm run typecheck`, `pnpm run lint` | Passed after correcting a transient metadata syntax error. |
| `pnpm run build` and `pnpm run start --hostname 127.0.0.1 --port 43925` | Passed. Main routes, sitemap and robots listed as static. |
| `$env:PLAYWRIGHT_CHROMIUM_CHANNEL='chrome'; pnpm run test:e2e` | Passed, 24 passed and one production-only skip. |
| `$env:PLAYWRIGHT_CHROMIUM_CHANNEL='chrome'; $env:LUNAR_TEST_PRODUCTION='1'; pnpm run test:e2e` | Passed, 20 passed and five prototype-only skips. |
| `playwright-cli -s=phase07 open http://127.0.0.1:43925/ --browser=chrome`, `playwright-cli -s=phase07 resize 390 844`, `playwright-cli -s=phase07 snapshot --depth=3` | Passed on the baseline. Final detail navigation, snapshot and console inspection passed through the same CLI session. |
| `node .playwright-cli/phase-07-audit.mjs before`, `node .playwright-cli/phase-07-audit.mjs after`, `node .playwright-cli/phase-07-audit.mjs final` | Passed. Comparable lab samples with the final measurements above, plus the visual capture matrix. |
| `node .playwright-cli/phase-07-review.mjs` | Initial exploratory axe found editorial labels/contrast issues. The prototype suite against a production build surfaced a rental-option target in the scrolled validation state. Inspection showed the 51px control behind the 114px sticky header. The final review reported no violations in 18 route/theme scans and placed the dropdown fully below the header in both error-state captures. |
| `node .playwright-cli/phase-07-indexable.mjs` | Passed with temporary verified flags and a reserved synthetic host. The initial assertion required a literal trailing slash on the home canonical. Next emits the equivalent bare origin in HTML, so the rerun compared normalized URLs. |
| Chrome DevTools MCP mobile Lighthouse navigation and cache-bypassed detail trace | Completed. The only Lighthouse failure was expected prototype noindex. The performance trace is a local lab observation. |
| `node .playwright-cli/phase-07-cover-preload.mjs` | Passed on direct mobile navigation, one image resource and zero console messages. |
| `pnpm audit --prod`, `pnpm audit` | Passed. Registry returned zero known advisories for both queries. |
| `git diff --check` | Passed, with Git line-ending warnings. |

The unit-level tests are part of the Playwright suite. No separate unit runner is configured. Local scripts and reports under `.playwright-cli/` are exploratory artifacts and are ignored by Git.

## Reuse and release gates

- [x] Document the retained infrastructure, route layout, content lifecycle and boundaries in [Architecture](ARCHITECTURE.md).
- [x] Document setup, identity replacement, schema migration, removal of business integration and final validation in the [Template guide](TEMPLATE_GUIDE.md).
- [x] Preserve existing publication-safety fixtures and owner draft changes in `.gitignore`, `PRODUCT.md` and `docs/BRAND_CONTENT.md`.
- [ ] Before distributing a template, exclude private PDFs and assets from the source copy. The existing tracked source PDFs need the owner/maintainer decision recorded in [Security](SECURITY.md#private-requirement-pdfs). This audit did not alter Git history or visibility.
- [ ] Obtain verified business facts, licensed real-unit imagery, approved language and terms, official host ownership, approved privacy text and the operator's approved WhatsApp recipient. [Owner decisions](OPEN-QUESTIONS.md)
- [ ] Verify the deployed host, aliases, protections, redirects, sitemap, rendering, social previews and rollback on an approved deployment. Confirm final inventory and contact behavior with a locally intercepted browser flow. [Release checklist](READINESS-CHECKLIST.md)
- [ ] Run manual assistive technology and representative localized-copy checks. An automated axe pass covers the rendered states tested. Full WCAG 2.2 AA conformance, cross-browser device coverage, a Lighthouse performance score, real INP/p75 field CWV, Search Console results and a redacted Git-history secret scan remain unverified.

## File inventory

| Type | Files |
|---|---|
| Added | `app/not-found.tsx`, `app/sitemap.ts`, `lib/seo.ts`, `docs/QA_REPORT.md`, `docs/TEMPLATE_GUIDE.md` |
| Router changes | `app/layout.tsx`, `app/page.tsx`, `app/robots.ts`, `app/[slug]/page.tsx`, `app/posts/[slug]/page.tsx`, `app/apartemen/page.tsx`, `app/apartemen/[slug]/page.tsx`, `app/prototype/inquiry/page.tsx` |
| Components | `components/media-figure.tsx`, `components/apartment-list.tsx`, `components/apartment-inquiry.tsx` |
| Content and test changes | `velite.config.ts`, `tests/prototype.spec.ts`, `content/apartments/sample-apartment/index.mdx`, `content/pages/about/index.mdx`, `content/pages/contact/index.mdx`, `content/posts/1970-01-01-style-guide/index.md`, `content/posts/2024-05-08-hello-world/index.md` |
| Documentation changes | `README.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT.md`, `docs/DEPLOYMENT.md`, `docs/READINESS-CHECKLIST.md`, `docs/SEO.md`, `docs/START-HERE.md`, `docs/TESTING.md` |

## Final handoff verification

9 December 2026 ? Worktree based on `0643ed0` ? Windows, Node.js 22.14.0, pnpm 10.14.0 and installed Chrome.

The internal verification copy contained 119 selected source and documentation files in a fresh temporary directory outside the original working tree. It started without Git metadata, private source documents, local brand notes, environment files, installed packages, Velite/Next output or browser artifacts. A SHA-256 comparison matched 100 runtime, test and tooling input files to the working tree, including the manifest and lockfile. The copy retained the local demo assets and publication-proof fixtures for the smoke checks.

| Gate | Command and result |
|---|---|
| Frozen install | `pnpm install --frozen-lockfile --store-dir <copy>/.pnpm-store` fetched 316 packages with zero reuse. pnpm reported the ignored esbuild install script. The project gates ran with the default build-script policy. |
| Content and source checks | `pnpm run content` and `pnpm run lint` passed. `pnpm run typecheck` initially exited 2 because the fresh copy had no `next-env.d.ts` for the WebP imports. It passed after the Next build generated that file. The setup instructions now use build before standalone typecheck. |
| Production build and prototype smoke | `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` with prototype settings, then the filtered `pnpm run test:e2e` command in the [template guide](TEMPLATE_GUIDE.md#final-validation). Playwright built and served the local artifact on port 43924. All six selected tests passed. Coverage included noindex/empty sitemap, draft route and asset exclusion, unit inquiry preview, no-JavaScript navigation and the delayed hero transition. |
| Documentation and distribution | Local Markdown targets and applicable anchors resolve in the working tree. The [security review](SECURITY.md#template-distribution-review) records the two tracked owner PDFs, selected secret-pattern findings and copying boundaries. |

Phase 07 is closed for the local prototype and internal technical reuse. External distribution requires a separately reviewed copy with approved source and asset rights. Public production gates remain listed in [Readiness](READINESS-CHECKLIST.md#official-launch). The original worktree remains the Lunar reference.
