# Readiness checklist

Baseline and roadmap step 1 recorded 5 December 2026. Local prototype safety and quality verification recorded 6 December 2026. A checked item has evidence in the [foundation report](FOUNDATION-REPORT.md). For each open gate, record the date, revision or archive identity, target mode/host, command and actual result when it closes.

## Foundation evidence

- [x] Read the owner PDF (8 pages) and frontend guide (5 pages), including embedded logos and page references. Reconcile product scope, conflicts and examples in [REQUIREMENTS](REQUIREMENTS.md).
- [x] Compare installed dependency manifests, lockfile, routes, content, local settings and exposed tools. Verify Context7 lookup and a real browser operation.
- [x] Run content, typecheck, build, local home-page smoke and dependency audit. Record failures and unexecuted gates.
- [x] Validate the four Lunar SKILL.md files. Verify with a temporary Git index that all four are trackable and private configuration stays ignored.
- [x] Record owner questions, design tokens, sourced benchmarks and the approved backendless boundary.

## Engineering gate before publishing a prototype

- [x] Maintainer approves build repair, dependency remediation and distribution of the four reviewed skills.
- [x] Verified the authoritative checkout, tracked settings, four distributed skills and two-commit history. Local `main`, `origin/main` and live `origin` matched `f4f2432` on 6 December 2026.
- [ ] Owner and maintainer to approve private-source containment. Anonymous GitHub metadata confirmed public visibility on 7 December 2026. Both PDFs are tracked from the initial commit. See the [remediation options](SECURITY.md#private-requirement-pdfs).
- [x] Clean frozen installs, typecheck and production builds passed with and without Git metadata in paths containing spaces. Generated timestamps and image metadata matched expectations. Invalid content stopped compilation.
- [x] Velite dev watch reflected a post creation, edit and deletion in generated JSON and the corresponding dev route.
- [x] A production browser smoke passed at 390px and 1440px, including the optimized cover and missing-route 404.
- [x] Record affected packages, applicability and fixed versions. Verify the targeted pnpm lockfile changes and rerun production and full audits. Both returned zero known advisories.
- [x] Run ESLint and persistent mode, eligibility and browser regression tests for both local artifacts.
- [ ] Run redacted current-tree and Git-history secret scans on the authoritative checkout.
- [x] Local production builds default to prototype. Invalid mode or origin and non-production Vercel settings fail closed in policy tests. Temporary and unknown request hosts receive noindex in both local artifacts.
- [x] Starter pages identify prototype content. The synthetic inquiry generates a local preview without handoff, submission or persistence. Production returns 404 for the fixture.
- [ ] Verify the final apartment inquiry flow with approved records and destination before enabling live handoff.
- [x] Inspect local response headers, robots meta and robots.txt. Both artifacts exposed no sitemap.
- [ ] Repeat host and HTML indexing checks on the deployed preview aliases. Require deployment protection when a preview includes confidential material.
- [x] Markdown and MDX draft fixtures and unknown slugs return HTTP 404. Generated output omits draft records, derived taxonomy and the draft-only attachment. The production build also excluded existing unverified starter records.
- [x] Verify apartment schema, draft and demo isolation, and direct URLs using the synthetic collection. Strict content rejects invalid duration, duplicate slugs and missing photos.
- [ ] Verify listing, related units, metadata and direct URLs against owner-approved inventory.

## Phase 05 local prototype acceptance

- [x] Verified the landing and catalog use eligible inventory, show location, capacity and rental terms, and link to the unit. The demo inquiry previews the named apartment locally. The production-configured empty homepage and catalog 404 passed.
- [x] Ran strict content, lint, typecheck, both builds and both Playwright suites. Verified raw local noindex directives and apartment links. Inspected both pages with Playwright CLI and Chrome DevTools in both themes at four widths. See the [results and 16 screenshots](FOUNDATION-REPORT.md#phase-05-landing-page-and-apartment-catalog).

## Phase 05.1 local motion acceptance

- [x] Verified static and reduced-motion rendering, keyboard and touch feedback, both themes, mobile/tablet/desktop behavior and the local performance comparison. Prototype and production-configured build suites passed. [Measurements and captures](FOUNDATION-REPORT.md#phase-051-motion-design-and-visual-refinement)

## Phase 06 local acceptance

- [x] Verified the Velite detail and prototype inquiry by keyboard at four widths in both themes, and checked 200% CSS zoom and reduced motion. The approved inventory and asset review remain open. [Phase 06 evidence](FOUNDATION-REPORT.md#phase-06-apartment-detail-and-whatsapp-cta)
- [x] Checked local date, rental option, duration, occupancy, Unicode encoding and stale preview behavior. The prototype exposes no WhatsApp link.
- [x] Verified touch, multi-photo layout and facilities on isolated synthetic inventory. Intercepted the canonical WhatsApp navigation locally and confirmed the alternate origin only previews.
- [ ] Owner and operator confirm the production origin, recipient, rental calendar and eligible inventory before enabling handoff with `APARTMENT_WHATSAPP_VERIFIED=1`.

## Phase 07 local acceptance

- [x] Verified prototype and empty production indexing behavior, plus canonical, social metadata and sitemap eligibility on a separate local production-configured build with temporary synthetic content.
- [x] Verified both local browser suites and the detail form error state in both themes. Reviewed mobile, tablet and desktop layouts and recorded loopback lab results.
- [x] Documented the current architecture, content migration, reusable setup and project-specific boundaries. [Phase 07 results](QA_REPORT.md) · [Template guide](TEMPLATE_GUIDE.md)
- [x] Verified frozen install with a new pnpm store, strict content, lint, the Next build, six targeted browser tests and post-build typecheck in a Git-free temporary copy. [Final handoff verification](QA_REPORT.md#final-handoff-verification)
- [ ] Before release, repeat the host checks with owner-approved content and the approved deployment configuration. Before template distribution, resolve or exclude the private source materials identified in [Security](SECURITY.md#private-requirement-pdfs).

## Design and journey acceptance

- [ ] Confirm a named unit, pricing basis and supported terms are understandable before inquiry. Keyboard and touch can reach the form from its listing.
- [x] Verify prototype rendering at 320, 390, 768 and 1440px in both themes. Record screenshot evidence, dark default, persistent light, keyboard focus and reduced motion settings.
- [ ] Verify the final content at 200% zoom, including approved photo crops, longer localized copy, validation and empty states, and unobscured focus.
- [ ] Playwright Test checks known options, dates, occupancy, duration, Unicode and encoding. Inspect an intercepted approved live handoff without sending a message. No PII in app storage, logs or analytics.
- [x] The synthetic inquiry, apartment listing and apartment detail passed the automated axe check in both themes at 390px.
- [ ] Run axe and manual keyboard/contrast checks across the final website. Record console, hydration and failed resource requests. Resolve serious issues before release.
- [ ] Record production mobile performance trace, image dimensions/sizes, font delivery and repeatable lab baseline. Record field CWV only when sufficient traffic exists.

## Official launch

- [ ] Owner verifies current inventory, contact destination, rights-cleared assets, service terms, business identity and approved public copy. Close or explicitly omit unresolved claims in [OPEN-QUESTIONS](OPEN-QUESTIONS.md).
- [ ] Verify control of official HTTPS origin and Vercel project, correct mode, redirect behavior, deployment aliases and a known-good rollback target.
- [ ] Inspect verified production HTML, language, unique metadata, self-canonicals, sitemap membership, robots, breadcrumb facts and linked photos. Confirm temporary hosts remain protected, redirected or non-indexable.
- [ ] Operator confirms the recipient and the manual-send wording. Record owner launch/indexing approval and post-deployment smoke results. No visitor booking is confirmed by the site.
