# Readiness checklist

Baseline and roadmap step 1 remediation recorded 5 December 2026. A checked item has evidence in the [foundation report](FOUNDATION-REPORT.md). For each open gate, record the date, revision or archive identity, target mode/host, command and actual result when it closes.

## Foundation evidence

- [x] Read the owner PDF (8 pages) and frontend guide (5 pages), including embedded logos and page references. Reconcile product scope, conflicts and examples in [REQUIREMENTS](REQUIREMENTS.md).
- [x] Compare installed dependency manifests, lockfile, routes, content, local settings and exposed tools. Verify Context7 lookup and a real browser operation.
- [x] Run content, typecheck, build, local home-page smoke and dependency audit. Record failures and unexecuted gates.
- [x] Validate the four Lunar SKILL.md files. Verify with a temporary Git index that all four are trackable and private configuration stays ignored.
- [x] Record owner questions, design tokens, sourced benchmarks and the approved backendless boundary.

## Engineering gate before publishing a prototype

- [x] Maintainer approves build repair, dependency remediation and distribution of the four reviewed skills.
- [ ] Identify the authoritative Git checkout and verify its tracked settings and history.
- [x] Clean frozen installs, typecheck and production builds passed with and without Git metadata in paths containing spaces. Generated timestamps and image metadata matched expectations. Invalid content stopped compilation.
- [x] Velite dev watch reflected a post creation, edit and deletion in generated JSON and the corresponding dev route.
- [x] A production browser smoke passed at 390px and 1440px, including the optimized cover and missing-route 404.
- [x] Record affected packages, applicability and fixed versions. Verify the targeted pnpm lockfile changes and rerun production and full audits. Both returned zero known advisories.
- [ ] Run the remaining release gates for lint, persistent unit and browser regression tests, and redacted current-tree and Git-history secret scans.
- [ ] With mode unset, a temporary host and a production-mode build on a temporary host remain prototype-safe. Invalid config cannot create live routing.
- [ ] Landing and detail fixtures are visibly labeled. No forwarded message, wa.me link, analytics payload or network request containing form entries is generated in prototype. Test through the normal UI.
- [ ] Inspect raw response/HTML for noindex on each public HTML route. No prototype records appear in a sitemap. Restrict access when owner material is confidential.
- [ ] With valid unit, excluded draft and unknown slug fixtures, assert listing, direct URLs, related units and metadata are consistent. Production draft and unknown routes return 404.

## Design and journey acceptance

- [ ] Confirm a named unit, pricing basis and supported terms are understandable before inquiry. Keyboard and touch can reach the form from its listing.
- [ ] Verify 320, 390, 768 and 1440px, dark default, persisted light theme, 200% zoom, reduced motion, gallery crops, long labels, error/empty states and unobscured focus. Record reviewed screenshot baselines.
- [ ] Playwright Test checks known options, dates, occupancy, duration, Unicode and encoding. Inspect an intercepted approved live handoff without sending a message. No PII in app storage, logs or analytics.
- [ ] Run axe and manual keyboard/contrast checks. Record console, hydration and failed resource requests. Resolve serious issues before release.
- [ ] Record production mobile performance trace, image dimensions/sizes, font delivery and repeatable lab baseline. Record field CWV only when sufficient traffic exists.

## Official launch

- [ ] Owner verifies current inventory, contact destination, rights-cleared assets, service terms, business identity and approved public copy. Close or explicitly omit unresolved claims in [OPEN-QUESTIONS](OPEN-QUESTIONS.md).
- [ ] Verify control of official HTTPS origin and Vercel project, correct mode, redirect behavior, deployment aliases and a known-good rollback target.
- [ ] Inspect verified production HTML, language, unique metadata, self-canonicals, sitemap membership, robots, breadcrumb facts and linked photos. Confirm temporary hosts remain protected, redirected or non-indexable.
- [ ] Operator confirms the recipient and the manual-send wording. Record owner launch/indexing approval and post-deployment smoke results. No visitor booking is confirmed by the site.
